import { IMeta } from "./common.type";

export type AmenityStatus =
  | "Active (Available for Residents)"
  | "Partial (Maintenance)"
  | "Inactive";

export type AmenityAvailabilityBadge =
  | "Available for Booking"
  | "Partial (Maintenance)"
  | "Under Maintenance";

export type ReservationStatus =
  | "CONFIRMED"
  | "UPCOMING"
  | "PENDING APPROVAL"
  | "COMPLETED"
  | "CANCELLED";

export interface IAmenityRecentBookingItem {
  _id: string;
  residentName: string;
  lotNumber: string;
  dateSlot: string;
  status: ReservationStatus;
}

export interface IAmenityItem {
  _id: string;
  name: string;
  tagline: string;
  category: string;
  location: string;
  description: string;
  includedEquipment: string[];
  capacity: number;
  operatingHours: string;
  operatingDays: string;
  bookingDuration: string;
  feeDeposit: string;
  rentalFee?: number;
  advanceWindow: string;
  advanceBookingLimitDays?: number;
  pricingType?: string;
  approvalType: "Required" | "Instant";
  requireApproval?: boolean;
  status: AmenityStatus;
  availabilityStatus: AmenityAvailabilityBadge;
  upcomingBookingsCount: number;
  cancellationPolicy?: string;
  bylawsAndRules?: string[];
  availableSlots?: string[];
  recentBookings?: IAmenityRecentBookingItem[];
  createdAt?: string;
  updatedAt?: string;
}

export interface IAmenityReservationItem {
  _id: string;
  reservationCode: string;
  amenityName: string;
  amenityId?: string;
  residentName: string;
  lotNumber: string;
  scheduledDate: string;
  timeSlot: string;
  guestCount: number;
  guestCountLabel?: string;
  purpose: string;
  status: ReservationStatus;
  createdDate: string;
  notesAndDeposit?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IFacilitySlotMatrixSlot {
  id: string;
  name: string;
  timeRange: string;
  status: "AVAILABLE" | "BOOKED" | "BLOCKED";
  subtext: string;
}

export interface IFacilityMaintenanceBlock {
  _id: string;
  date: string;
  timeSlot: string;
  facilityName: string;
  reason: string;
}

export interface ICreateAmenityPayload {
  name: string;
  tagline: string;
  category: string;
  location: string;
  capacity: number;
  operatingHours: string;
  operatingDays: string;
  bookingDuration: number;
  advanceBookingLimitDays: number;
  pricingDeposit: string;
  rentalFee: number;
  status: string;
  requireApproval: boolean;
  description: string;
  cancellationRules: string;
  rulesAndBylaws: string;
  includedItems: string;
  availableBookingSlots: string;
}

export interface IBlockSlotPayload {
  facilityId?: string;
  facilityName: string;
  dateToBlock: string;
  timeSlot: string;
  reason: string;
}

export interface IGetAmenitiesResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IAmenityItem[];
    meta: IMeta;
  };
}

export interface IGetReservationsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    data: IAmenityReservationItem[];
    meta: IMeta;
  };
}

export interface IGetAmenityDetailsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IAmenityItem;
}

export interface IGetReservationDetailsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IAmenityReservationItem;
}

