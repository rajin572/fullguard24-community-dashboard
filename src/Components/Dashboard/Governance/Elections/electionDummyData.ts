import { IElection, IElectionCandidate, IElectionPost } from "@/types";

const DEFAULT_HIGHLIGHTS = [
  "Automated community improvements & transparent reports",
  "Quarterly audited online budget reports published on resident portal",
  "Zero tolerance for unauthorized commercial nuisance & speeding deterrents",
];

const DEFAULT_PILLARS = [
  "Automated 2nd Gatehouse opening & dual exit lanes",
  "Quarterly audited online budget reports published on resident portal",
  "Zero tolerance for unauthorized commercial nuisance & speeding deterrents",
];

const DEFAULT_STATEMENT =
  "Serving on the legal oversight committee since 2022. Committed to complete gate perimeter fencing, speed bumps, and transparent financial audit quarterly.";

const candidate = (
  id: string,
  fullName: string,
  lot: string,
  background: string,
  votes: number
): IElectionCandidate => ({
  _id: id,
  fullName,
  lot,
  background,
  photo: null,
  votes,
  highlights: DEFAULT_HIGHLIGHTS,
  statement: DEFAULT_STATEMENT,
  pillars: DEFAULT_PILLARS,
});

const POST_DESCRIPTION =
  "Official executive officer of the Community. Leads the Executive Committee...";

const DUMMY_POSTS: IElectionPost[] = [
  {
    _id: "post-president",
    title: "President",
    description: POST_DESCRIPTION,
    candidates: [
      candidate("cand-1", "Claudette Sterling, J.P.", "Lot 78, Poinciana Drive", "Attorney-at-Law & PPV1 Resident (5 Years)", 142),
      candidate("cand-2", "Donovan Blake, P.Eng.", "Lot 204, Hibiscus Close", "Civil Infrastructure Engineer (4 Years Resident)", 96),
    ],
  },
  {
    _id: "post-secretary",
    title: "Secretary",
    description: POST_DESCRIPTION,
    candidates: [
      candidate("cand-3", "Karen Richards, BSc, CMC", "Lot 56, Poinciana Drive", "Executive Administrator & Corporate Secretary (7 Years)", 155),
      candidate("cand-4", "Althea Morrison", "Lot 188, Bougainvillea Way", "Senior Paralegal & Records Specialist (4 Years)", 83),
    ],
  },
  {
    _id: "post-treasurer",
    title: "Treasurer",
    description: POST_DESCRIPTION,
    candidates: [
      candidate("cand-5", "Sherona McFarlane, FCA", "Lot 112, Palm Crescent", "Chartered Accountant (PPMG / Private Practice, 5 Years)", 168),
      candidate("cand-6", "Wayne Vassell, MBA", "Lot 315, Orchid Way", "Commercial Banking Director (4 Years)", 70),
    ],
  },
  {
    _id: "post-security",
    title: "Security Coordinator",
    description: POST_DESCRIPTION,
    candidates: [
      candidate("cand-7", "Major (Ret.) Clive Tomlinson", "Lot 94, Poinciana Drive", "Former JDF Signals & Security Director (6 Years)", 172),
      candidate("cand-8", "Gregory Campbell", "Lot 245, Hibiscus Close", "Private Security Operations Consultant (3 Years)", 66),
    ],
  },
  {
    _id: "post-pr",
    title: "Public Relations Officer",
    description: POST_DESCRIPTION,
    candidates: [
      candidate("cand-9", "Michelle Bennett, MA", "Lot 133, Palm Crescent", "Communications & Digital Media Strategist (4 Years)", 148),
      candidate("cand-10", "Leon Crawford", "Lot 82, Orchid Way", "Broadcaster & Community Relations Liaison (2 Years)", 90),
    ],
  },
  {
    _id: "post-events",
    title: "Events and Fundraising Coordinator",
    description: POST_DESCRIPTION,
    candidates: [
      candidate("cand-11", "Janice Miller-Smith", "Lot 167, Bougainvillea Way", "Certified Event Planner & Community Volunteer (5 Years)", 162),
      candidate("cand-12", "Terrence Sterling", "Lot 288, Hibiscus Close", "Youth Sports Organizer & Hospitality Director (3 Years)", 76),
    ],
  },
];

export const DUMMY_ELECTION: IElection = {
  _id: "election-1",
  eyebrow: "ANNUAL GENERAL MEETING 2026 • OFFICIAL ELECTION",
  title: "2026–2028 Executive Community Committee Election",
  description:
    "Cast your household vote for the Executive Board of Phoenix Park Village 1. In accordance with Community By-Law Section 4.2, exactly ONE secret ballot is permitted per registered household lot.",
  stage: "NOMINATIONS_OPEN",
  eligibleLots: 320,
  verifiedLotsVoted: 238,
  requiredQuorumPercent: 50,
  resultsCertified: false,
  posts: DUMMY_POSTS,
  certification: {
    certifiedBy: "Beverley Taylor-Rattray",
    certifiedByRole: "Secretary",
    certifiedAt: "2026-10-02T22:39:00",
    legalPercent: 100,
    verificationHash: "SHA-256:rmoi6fth1m91790959140328",
    hashStatus: "Blockchain signed synced",
    auditNotes:
      "All 184 digital ballots cryptographically audited against cadastral lot registry. Zero tampering detected.",
  },
};
