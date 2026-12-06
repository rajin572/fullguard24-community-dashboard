import { useMemo, useSyncExternalStore } from "react";
import Cookies from "js-cookie";
import { IJwtPayload } from "../types";
import {
  ACCESS_TOKEN_KEY,
  TOKEN_UPDATED_EVENT,
  USER_STORAGE_KEY,
  getSessionUser,
} from "../utils/authSession";

export { TOKEN_UPDATED_EVENT };

const subscribe = (callback: () => void) => {
  window.addEventListener(TOKEN_UPDATED_EVENT, callback);
  return () => window.removeEventListener(TOKEN_UPDATED_EVENT, callback);
};

// Token + stored user, so a later community id update re-renders too.
const getSnapshot = () =>
  `${Cookies.get(ACCESS_TOKEN_KEY) ?? ""}\n${localStorage.getItem(USER_STORAGE_KEY) ?? ""}`;

/** Signed-in community_admin / community_user, or null. */
const useUserData = (): IJwtPayload | null => {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot);
  return useMemo(() => getSessionUser(snapshot.split("\n")[0] || null), [snapshot]);
};

export default useUserData;
