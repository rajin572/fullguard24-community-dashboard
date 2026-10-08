import { ICommunityNotice, IActiveUtilityNotice } from "@/types";

export const DUMMY_ACTIVE_UTILITY_NOTICE: IActiveUtilityNotice = {
  _id: "util-notice-1",
  headline: "JPS Scheduled Substation Maintenance",
  description:
    "Jamaica Public Service has scheduled grid upgrade on Feeder 4. Standby community gate generators and streetlights are running normally.",
  estRestoration: "Est. Restoration: 4:30 PM Today",
  affectedUtility: "JPS Feeder 4",
  isActive: true,
};

export const DUMMY_COMMUNITY_NOTICES: ICommunityNotice[] = [
  {
    _id: "notice-1",
    headline: "Scheduled JPS Power Maintenance & Backup Generator Notice",
    priority: "IMPORTANT",
    category: "Operations",
    content:
      "Jamaica Public Service (JPS) has scheduled grid maintenance on Tuesday, Aug 25, from 9:00 AM to 3:00 PM affecting Greater Portmore and Phoenix Park. GeminiSecure backup battery arrays and solar gate backups will operate normally. Guardhouse intercoms remain 100% active.",
    date: "Aug 23, 2026",
    issuedBy: "Community Executive Committee (Estate Management)",
    senderRole: "Estate Management",
    targetPhases: ["Phase 1", "Phase 2", "Phase 3"],
    targetDescription: "All Residents (Phases 1–3)",
    deliveryRate: 98.4,
    status: "Delivered",
  },
  {
    _id: "notice-2",
    headline: "Perimeter Security Patrol Upgrade - Drone & Night Checkpoints",
    priority: "SECURITY",
    category: "Security",
    content:
      "In collaboration with Marksman Guard Services, nightly scheduled perimeter sweeps with infrared thermal monitoring will commence along the western green belt border starting Sept 1st. Please ensure household perimeter lights are functioning.",
    date: "Aug 21, 2026",
    issuedBy: "Security Directorate (Chief Security Liaison)",
    senderRole: "Security Directorate",
    targetPhases: ["Phase 1", "Phase 2", "Phase 3"],
    targetDescription: "All Residents (Phases 1–3)",
    deliveryRate: 98.4,
    status: "Delivered",
  },
];

