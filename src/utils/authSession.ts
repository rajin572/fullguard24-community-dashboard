import Cookies from "js-cookie";
import { CommunityUserType, IJwtPayload, ILoginUser, IMeResponse } from "@/types";
import { decodedToken } from "./jwt";

export const ACCESS_TOKEN_KEY = "gemini_secure_community_accessToken";
export const REFRESH_TOKEN_KEY = "gemini_secure_community_refreshToken";
export const USER_STORAGE_KEY = "gemini_secure_community_user";
export const TOKEN_UPDATED_EVENT = "gemini_secure_community_accessToken_updated";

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

const toSessionUser = (user: ILoginUser, communityId: number | null): IJwtPayload => ({
  userId: String(user.id),
  role: user.role?.name ?? "",
  userType: user.user_type as CommunityUserType,
  permissions: user.role?.permissions ?? [],
  fullName: [user.first_name, user.last_name].filter(Boolean).join(" "),
  profileImage: user.avatar,
  email: user.email,
  phone: user.phone,
  communityId,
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
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(toSessionUser(user, communityId)));
  window.dispatchEvent(new Event(TOKEN_UPDATED_EVENT));
};

/** Fills in the community id of a session saved without one. */
export const setSessionCommunityId = (communityId: number) => {
  const raw = localStorage.getItem(USER_STORAGE_KEY);
  if (!raw) return;
  try {
    const user = JSON.parse(raw) as IJwtPayload;
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify({ ...user, communityId }));
    window.dispatchEvent(new Event(TOKEN_UPDATED_EVENT));
  } catch {
    // Corrupt entry: leave it; getSessionUser treats it as signed out.
  }
};

export const clearSession = () => {
  Cookies.remove(ACCESS_TOKEN_KEY, { path: "/" });
  Cookies.remove(REFRESH_TOKEN_KEY, { path: "/" });
  localStorage.removeItem(USER_STORAGE_KEY);
  window.dispatchEvent(new Event(TOKEN_UPDATED_EVENT));
};

const isTokenExpired = (token: string): boolean => {
  try {
    const { exp } = decodedToken(token) as { exp?: number };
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
    return isAllowedUserType(user.userType)
      ? { ...user, communityId: user.communityId ?? null }
      : null;
  } catch {
    return null;
  }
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
