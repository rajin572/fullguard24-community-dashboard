import { useEffect, useState } from "react";
import useUserData from "./useUserData";
import { useLazyGetMeQuery } from "../redux/features/auth/authApi";
import { IJwtPayload } from "../types";
import { extractCommunityId, updateSessionUser } from "../utils/authSession";

/** Longest the startup loader waits for /auth/me before showing the dashboard anyway. */
const SYNC_TIMEOUT_MS = 5000;

/**
 * Asks /auth/me once per dashboard load so a role or permission change made
 * by the community admin applies without signing in again. Also fills in a
 * community id the saved session lacks.
 *
 * Returns false until that check settles (or times out), so the dashboard
 * can show the startup loader instead of pages gated by stale permissions.
 */
const useSessionSync = (): boolean => {
  const user = useUserData();
  const [getMe] = useLazyGetMeQuery();
  const userId = user?.userId;
  const hasCommunity = user?.communityId != null;
  const [syncedUserId, setSyncedUserId] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) return;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setSyncedUserId(userId);
    };
    const timer = window.setTimeout(finish, SYNC_TIMEOUT_MS);

    getMe()
      .unwrap()
      .then((me) => {
        const patch: Partial<IJwtPayload> = {};
        const communityId = extractCommunityId(me.data);
        if (!hasCommunity && communityId != null) patch.communityId = communityId;
        if (me.data?.role) {
          patch.role = me.data.role.name ?? "";
          if (Array.isArray(me.data.role.permissions)) {
            patch.permissions = me.data.role.permissions;
          }
        }
        updateSessionUser(patch);
      })
      .catch(() => undefined)
      .finally(finish);

    return () => {
      done = true;
      window.clearTimeout(timer);
    };
    // Once per signed-in user; hasCommunity is read, not watched.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, getMe]);

  return !userId || syncedUserId === userId;
};

export default useSessionSync;
