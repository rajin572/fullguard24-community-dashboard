import { useEffect } from "react";
import useUserData from "./useUserData";
import { useLazyGetMeQuery } from "../redux/features/auth/authApi";
import { IJwtPayload } from "../types";
import { extractCommunityId, updateSessionUser } from "../utils/authSession";

/**
 * Asks /auth/me once per dashboard load so a role or permission change made
 * by the community admin applies without signing in again. Also fills in a
 * community id the saved session lacks.
 */
const useSessionSync = () => {
  const user = useUserData();
  const [getMe] = useLazyGetMeQuery();
  const userId = user?.userId;
  const hasCommunity = user?.communityId != null;

  useEffect(() => {
    if (!userId) return;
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
      .catch(() => undefined);
    // Once per signed-in user; hasCommunity is read, not watched.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, getMe]);
};

export default useSessionSync;
