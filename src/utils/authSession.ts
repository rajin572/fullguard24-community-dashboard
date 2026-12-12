import Cookies from "js-cookie";
import { CommunityUserType, IJwtPayload, ILoginUser, IMeResponse } from "@/types";
import { decodedToken } from "./jwt";

export const ACCESS_TOKEN_KEY = "gemini_secure_community_accessToken";
export const REFRESH_TOKEN_KEY = "gemini_secure_community_refreshToken";
export const USER_STORAGE_KEY = "gemini_secure_community_user";
export const TOKEN_UPDATED_EVENT = "gemini_secure_community_accessToken_updated";
export const SESSION_EXPIRED_PATH = "/session-expired";

/** Only these user types may use the community dashboard. */
export const ALLOWED_USER_TYPES: CommunityUserType[] = [
  "community_admin",
  "community_user",
];

export const isAllowedUserType = (
  userType: string | null | undefined
): userType is CommunityUserType =>
  ALLOWED_USER_TYPES.includes(userType as CommunityUserType);

/**
 * Community id of a login `user` or a GET /v1/auth/me `data`, or null.
 * Login sends `community_id`; /auth/me only has `community.id` (admins).
 */
export const extractCommunityId = (
  source: Pick<ILoginUser, "community_id"> & Partial<Pick<IMeResponse["data"], "community">> | undefined
): number | null => {
  const id = source?.community_id ?? source?.community?.id;
  return id != null ? Number(id) : null;
};

/**
 * Claims the backend puts in the access token. Only `sub` is certain; the
 * rest are read when present and win over the login response.
 */
interface IAccessTokenClaims {
  sub?: string | number;
  exp?: number;
  role?: string;
  user_type?: string;
  community_id?: number | string | null;
  permissions?: string[];
}

export const readTokenClaims = (token: string | null | undefined): IAccessTokenClaims => {
  if (!token) return {};
  try {
    return decodedToken(token) as IAccessTokenClaims;
  } catch {
    return {};
  }
};

const toSessionUser = (
  user: ILoginUser,
  communityId: number | null,
  claims: IAccessTokenClaims
): IJwtPayload => ({
  userId: String(user.id),
  role: user.role?.name ?? claims.role ?? "",
  userType: (claims.user_type ?? user.user_type) as CommunityUserType,
  permissions: claims.permissions ?? user.role?.permissions ?? [],
  fullName: [user.first_name, user.last_name].filter(Boolean).join(" "),
  profileImage: user.avatar,
  email: user.email,
  phone: user.phone,
  communityId: claims.community_id != null ? Number(claims.community_id) : communityId,
});

export const saveSession = (
  accessToken: string,
  refreshToken: string,
  user: ILoginUser,
  expiresInSeconds: number,
  communityId: number | null
) => {
  const expires = expiresInSeconds / 86400; // js-cookie takes days
  Cookies.set(ACCESS_TOKEN_KEY, accessToken, { path: "/", expires, secure: false });
  Cookies.set(REFRESH_TOKEN_KEY, refreshToken, { path: "/", expires, secure: false });
  localStorage.setItem(
    USER_STORAGE_KEY,
    JSON.stringify(toSessionUser(user, communityId, readTokenClaims(accessToken)))
  );
  window.dispatchEvent(new Event(TOKEN_UPDATED_EVENT));
};

/** Merges fresh values (community id, role, permissions) into the saved user. */
export const updateSessionUser = (patch: Partial<IJwtPayload>) => {
  const raw = localStorage.getItem(USER_STORAGE_KEY);
  if (!raw) return;
  try {
    const user = JSON.parse(raw) as IJwtPayload;
    const next = JSON.stringify({ ...user, ...patch });
    if (next === raw) return;
    localStorage.setItem(USER_STORAGE_KEY, next);
    window.dispatchEvent(new Event(TOKEN_UPDATED_EVENT));
  } catch {
    // Corrupt entry: leave it; getSessionUser treats it as signed out.
  }
};

/**
 * A user is still saved but the session is gone (the token cookie expired):
 * the person was signed in and timed out, rather than never signed in.
 */
export const hasStoredSession = (): boolean => localStorage.getItem(USER_STORAGE_KEY) != null;

export const clearSession = () => {
  Cookies.remove(ACCESS_TOKEN_KEY, { path: "/" });
  Cookies.remove(REFRESH_TOKEN_KEY, { path: "/" });
  localStorage.removeItem(USER_STORAGE_KEY);
  window.dispatchEvent(new Event(TOKEN_UPDATED_EVENT));
};

const isTokenExpired = (token: string): boolean => {
  try {
    const { exp } = decodedToken(token) as IAccessTokenClaims;
    return typeof exp === "number" && exp * 1000 <= Date.now();
  } catch {
    return true;
  }
};

/** The signed-in user, or null when there is no valid, allowed session. */
export const getSessionUser = (token: string | null): IJwtPayload | null => {
  if (!token || isTokenExpired(token)) return null;

  const raw = localStorage.getItem(USER_STORAGE_KEY);
  if (!raw) return null;

  try {
    const user = JSON.parse(raw) as IJwtPayload;
    const claims = readTokenClaims(token);
    const communityId =
      claims.community_id != null ? Number(claims.community_id) : user.communityId ?? null;
    return isAllowedUserType(user.userType)
      ? { ...user, communityId, permissions: user.permissions ?? [] }
      : null;
  } catch {
    return null;
  }
};

/**
 * creator_id for the amenity and booking lists: a community_user sees only
 * their own records, a community_admin sees the whole community.
 */
export const getCreatorScope = (): { creator_id?: string } => {
  const user = getSessionUser(Cookies.get(ACCESS_TOKEN_KEY) ?? null);
  return user?.userType === "community_user" ? { creator_id: user.userId } : {};
};

/** Backend (Laravel) returns at most 10 rows per page. */
export const MAX_PAGE_LIMIT = 10;

const clampPageSize = (value: unknown): number => {
  const size = Number(value);
  return Number.isFinite(size) && size > 0 ? Math.min(size, MAX_PAGE_LIMIT) : MAX_PAGE_LIMIT;
};

/**
 * Adds the API rules to a GET request's query params:
 * - community_id is the signed-in user's community (community_admin and
 *   community_user alike); dropped when the session has none.
 * - per_page / limit never go above MAX_PAGE_LIMIT.
 */
export const applyGetParamRules = (
  params: Record<string, unknown> = {}
): Record<string, unknown> => {
  const next = { ...params };
  const user = getSessionUser(Cookies.get(ACCESS_TOKEN_KEY) ?? null);

  if (user?.communityId != null) {
    next.community_id = user.communityId;
  } else {
    delete next.community_id;
  }

  if (next.per_page != null) next.per_page = clampPageSize(next.per_page);
  if (next.limit != null) next.limit = clampPageSize(next.limit);

  return next;
};
