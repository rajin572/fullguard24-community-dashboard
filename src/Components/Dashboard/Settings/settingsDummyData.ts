import { ICommunitySettings } from "@/types";

export const DUMMY_COMMUNITY_SETTINGS: ICommunitySettings = {
  _id: "community-1",
  legalName: "Phoenix Park Village 1 (Citizens Association & Community)",
  parish: "St. Catherine, Jamaica",
  postalZone: "Greater Portmore",
  policies: [
    {
      _id: "policy-speed",
      title: "Speed Limit Enforced",
      description: "Strict community roadway safety speed",
      value: "25 km/h",
      tone: "success",
    },
    {
      _id: "policy-quiet",
      title: "Community Quiet Hours",
      description: "By-law 14B sound restriction",
      value: "10:00 PM - 6:00 AM",
      tone: "info",
    },
  ],
};
