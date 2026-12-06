import { useEffect } from "react";
import useUserData from "./useUserData";
import { useLazyGetMeQuery } from "../redux/features/auth/authApi";
import { extractCommunityId, setSessionCommunityId } from "../utils/authSession";

/**
 * Sessions saved without a community id (signed in before login sent
 * `community_id`) ask /auth/me once. That only has it for community_admin;
 * a community_user has to sign in again.
 */
const useCommunitySync = () => {
  const user = useUserData();
  const [getMe] = useLazyGetMeQuery();
  const needsSync = !!user && user.communityId == null;
  const userId = user?.userId;

  useEffect(() => {
    if (!needsSync) return;
    getMe()
      .unwrap()
      .then((me) => {
        const communityId = extractCommunityId(me.data);
        if (communityId != null) setSessionCommunityId(communityId);
      })
      .catch(() => undefined);
  }, [needsSync, userId, getMe]);
};

export default useCommunitySync;
