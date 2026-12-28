import { useMemo } from "react";
import { useGetMeQuery } from "../redux/features/auth/authApi";

/**
 * The signed-in community's phases from GET /v1/auth/me (`data.community.phases`).
 * Every phase select (add, edit, filter) uses this list. The request is shared and
 * cached with the session check, so it adds no extra call.
 */
const useCommunityPhases = () => {
  const { data, isLoading } = useGetMeQuery();
  const raw = data?.data?.community?.phases;
  const phases = useMemo(() => (Array.isArray(raw) ? raw.filter(Boolean) : []), [raw]);
  return { phases, isLoading };
};

export default useCommunityPhases;
