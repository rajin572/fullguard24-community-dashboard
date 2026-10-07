import {
  IWorkOrderItem,
  IContractorVendorItem,
  ISlaPerformanceData,
} from "@/types";

export const DUMMY_WORK_ORDERS: IWorkOrderItem[] = [
  {
    _id: "wo_8812",
    ticketId: "MT-8812",
    issueTitle: "Flickering Solar Lamp Post #14",
    category: "Street Lighting",
    location: "Palm Crescent, Phase 2, between Lot 140 and Lot 142",
    priority: "medium",
    assignedContractor: "Trevor Bryan",
    status: "IN PROGRESS",
    reportedDate: "Aug 21, 2026 • 7:45 PM",
    description:
      "The solar streetlight directly in front of Lot 140/142 on Palm Crescent is flickering and going completely dark after 9:00 PM.",
    accessInstructions: "Roadside pole access. No gate pass required.",
    createdAt: "2026-08-21T19:45:00Z",
  },
  {
    _id: "wo_8740",
    ticketId: "MT-8740",
    issueTitle: "RFID Sensor delay at Phase 2 Exit Arm",
    category: "Gate & Access Barrier",
    location: "Phase 2 North Exit Gate",
    priority: "high",
    assignedContractor: "GeminiSecure Field Tech Team",
    status: "RESOLVED",
    reportedDate: "Aug 19, 2026 • 2:15 PM",
    description:
      "RFID sensor at Phase 2 Exit Arm experiencing 8-12 second processing delay, causing vehicle queue build-up during peak hours.",
    accessInstructions: "Technician can coordinate with Gate 1 guard.",
    createdAt: "2026-08-19T14:15:00Z",
  },
  {
    _id: "wo_8910",
    ticketId: "MT-8910",
    issueTitle: "Low Water Pressure at Curb Meter Box",
    category: "Water & Plumbing",
    location: "Lot 142 main curb line, Palm Crescent",
    priority: "medium",
    assignedContractor: "Unassigned",
    status: "SUBMITTED",
    reportedDate: "Today • 8:30 AM",
    description:
      "Sub-meter valve shows reduced pressure; resident reports minor leak and damp soil around shutoff curb box.",
    accessInstructions: "Curb box located 2 feet from outer boundary wall.",
    createdAt: "2026-10-07T08:30:00Z",
  },
];

export const DUMMY_CONTRACTOR_VENDORS: IContractorVendorItem[] = [
  {
    _id: "vendor_1",
    companyName: "Kingston Electrical Services Ltd.",
    serviceCategory: "Street Lighting & Power Systems",
    primaryContact: "David Morrison (Master Electrician)",
    phone: "+1 (876) 926-4411",
    email: "dispatch@kingstonelectric.jm",
    activeWorkOrders: 2,
    status: "On-Contract Active",
    createdAt: "2026-01-10T10:00:00Z",
  },
  {
    _id: "vendor_2",
    companyName: "Island Rapid Plumbing & Solar Co.",
    serviceCategory: "Water Mains, Pumps & Hydrants",
    primaryContact: "Althea Gordon",
    phone: "+1 (876) 555-7741",
    email: "contracts@islandrapidplumbing.jm",
    activeWorkOrders: 1,
    status: "On-Contract Active",
    createdAt: "2026-02-15T11:00:00Z",
  },
  {
    _id: "vendor_3",
    companyName: "GreenPalms Grounds & Landscaping",
    serviceCategory: "Common Areas, Mowing & Tree Trimming",
    primaryContact: "Nevilla Campbell",
    phone: "+1 (876) 555-9080",
    email: "admin@greenpalmsja.com",
    activeWorkOrders: 1,
    status: "On-Contract Active",
    createdAt: "2026-03-01T09:00:00Z",
  },
  {
    _id: "vendor_4",
    companyName: "Caribbean Access Automation Systems",
    serviceCategory: "Gate Barriers, RFID Readers & LPR",
    primaryContact: "Leon Richards (Systems Engineer)",
    phone: "+1 (876) 908-1122",
    email: "service@caribaccess.com",
    activeWorkOrders: 1,
    status: "On-Contract Active",
    createdAt: "2026-03-20T14:00:00Z",
  },
];

export const DUMMY_SLA_PERFORMANCE: ISlaPerformanceData = {
  complianceRate: "95.4%",
  averageResolutionTime: "4.2 hrs",
  resolvedTicketsCount: 48,
  openViolationsCount: 0,
  metrics: [
    {
      metric: "Critical Emergency Response SLA (< 1 hr)",
      value: "100%",
      target: "98.0%",
      status: "Compliant",
    },
    {
      metric: "High Priority Resolution SLA (< 4 hrs)",
      value: "96.5%",
      target: "95.0%",
      status: "Compliant",
    },
    {
      metric: "Standard Routine Work Orders (< 24 hrs)",
      value: "94.8%",
      target: "90.0%",
      status: "Compliant",
    },
    {
      metric: "Vendor First-Time Fix Rate",
      value: "92.1%",
      target: "90.0%",
      status: "Compliant",
    },
  ],
};

