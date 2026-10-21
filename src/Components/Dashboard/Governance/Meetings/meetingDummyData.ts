import { IMeeting } from "@/types";

export const DUMMY_MEETINGS: IMeeting[] = [
  {
    _id: "meeting-1",
    classification: "AGM",
    title: "2026 Annual General Meeting (AGM) & Community Election",
    startsAt: "2026-09-06T16:00:00",
    endsAt: "2026-09-06T18:30:00",
    status: "Confirmed",
    venue: "Community Clubhouse & Online Hybrid",
    broadcastLabel: "Zoom Video Room",
    broadcastUrl: "",
    rsvpInPerson: 142,
    rsvpOnline: 88,
    agenda: [
      "Welcome, Prayer & Call to Order by President",
      "Review & Confirmation of 2025 AGM Minutes",
      "Annual Audited Financial Statements & 2027 Budget Proposal",
      "Security Infrastructure & New Biometric Gate Arm Report",
      "E-Voting Protocol & Executive Community Committee Elections",
      "Open Resident Q&A Forum",
    ],
  },
  {
    _id: "meeting-2",
    classification: "TOWN_HALL",
    title: "Quarterly Security & Traffic Flow Town Hall",
    startsAt: "2026-09-16T19:00:00",
    endsAt: "2026-09-16T20:30:00",
    status: "Confirmed",
    venue: "Online via Gemini Secure Live",
    broadcastLabel: "Zoom Video Room",
    broadcastUrl: "",
    rsvpInPerson: 42,
    rsvpOnline: 64,
    agenda: [
      "Welcome, Prayer & Call to Order by President",
      "Review & Confirmation of 2025 AGM Minutes",
      "Annual Audited Financial Statements & 2027 Budget Proposal",
    ],
  },
];
