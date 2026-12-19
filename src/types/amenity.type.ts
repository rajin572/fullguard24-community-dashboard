export type AmenityStatus = "active" | "inactive";

export type AmenityPricingType = "Direct Rental Charge" | "Refundable Security Deposit" | "Free";

export interface IAmenityBookingSlot {
  slot_name: string;
  /** "HH:mm:ss" */
  start_time: string;
  end_time: string;
  /** e.g. "Morning (9:00 AM – 1:00 PM)"; also the value a block's slot_name is sent as. */
  label: string;
  /** Only on GET /v1/amenities/:id?date= */
  status?: string;
  is_available?: boolean;
}

export interface IAmenity {
  id: number;
  community_id: number;
  created_by: number;
  amenity_image: string | null;
  amenity_name: string;
  amenity_type: string | null;
  category: string;
  location: string;
  capacity: number;
  /** "9:00 AM - 10:00 PM" */
  operating_hours: string;
  /** "Monday - Sunday" */
  operating_days: string;
  /** Hours */
  booking_duration: number;
  /** Days */
  advance_booking_limit: number;
  pricing_type: string;
  rental_fee: number | null;
  security_money: number | null;
  status: AmenityStatus;
  description: string;
  cancellation_rules: string | null;
  rules_and_bylaws: string[] | null;
  included_items_and_gear: string[] | null;
  available_booking_slots: IAmenityBookingSlot[] | null;
  // Payment options (sent as form-data on create/update).
  allow_online_payment: boolean;
  allow_pay_later: boolean;
  /** Hours before the booking starts */
  pay_by_deadline_hours: number | null;
  /** e.g. "auto_release_notify" (see UNPAID_DEADLINE_ACTIONS) */
  unpaid_deadline_action: string | null;
  office_payment_location: string | null;
  office_payment_hours: string | null;
  created_at: string;
  updated_at: string;
}

export interface IAmenityDetails extends IAmenity {
  selected_date?: string;
}

export interface IAmenityCount {
  total_amenity: number;
  total_bookable_amenity: number;
  upcoming_confirmed: number;
}

export type AmenityBookingStatus = "confirmed" | "cancelled" | "pending" | "completed";

/** How the resident chose to pay: by card while booking, or later at the office. */
export type BookingPaymentMethod = "online" | "offline";

/** How an office (offline) payment was settled. */
export type OfflinePaymentType = "cash" | "bank_transfer" | "cheque";

/** Booking row of GET /v1/booking-and-reservations. */
export interface IAmenityBooking {
  id: number;
  amenity_id: number;
  user_id: number | null;
  vendor_id: number | null;
  event_title: string | null;
  /** YYYY-MM-DD */
  booking_date: string;
  slot_name: string | null;
  /** "HH:mm" */
  start_time: string | null;
  end_time: string | null;
  attendees: number | null;
  /** Already prefixed, e.g. "Lot 125" */
  lot_number: string | null;
  pricing_type: string | null;
  /** Decimal strings, e.g. "10000.00" */
  rental_fee: string | null;
  security_money: string | null;
  /** "paid" | "unpaid" */
  payment_status: string | null;
  currency: string | null;
  // Payment details. Optional: calendar items (calendarItemToBooking) don't carry them.
  /** e.g. "AMN-ZKY9-2026-1219"; null on older bookings */
  booking_reference?: string | null;
  payment_method?: BookingPaymentMethod | string | null;
  offline_payment_type?: OfflinePaymentType | null;
  /** Decimal string recorded at the office */
  amount_received?: string | null;
  /** ISO timestamp the office payment is due by */
  payment_due_at?: string | null;
  receipt_no?: string | null;
  received_by?: string | number | null;
  paid_at?: string | null;
  payment_note?: string | null;
  payment_intent_id?: string | null;
  transfer_id?: string | null;
  booking_status: AmenityBookingStatus;
  created_at: string | null;
  updated_at: string | null;
  user: {
    id: number;
    first_name: string | null;
    last_name: string | null;
    email: string | null;
    phone: string | null;
    avatar: string | null;
  } | null;
  amenity: { id: number; amenity_name: string } | null;
}

/** Item of GET /v1/bookings/calendar (grouped by YYYY-MM-DD). */
export interface ICalendarBooking {
  id: number;
  amenity_id: number;
  amenity_name: string;
  event_title: string | null;
  booking_date: string;
  /** "2026-12-13T09:10" */
  start: string;
  end: string;
  slot_name: string | null;
  lot_number: string | null;
  booking_status: AmenityBookingStatus;
}

/** `{ "2026-12-13": [...] }`, or `[]` when the range has no bookings. */
export type CalendarBookingsByDay = Record<string, ICalendarBooking[]> | [];

export interface IAmenityBlockedDate {
  id: number;
  amenity_id: number;
  blocked_date: string;
  slot_name: string;
  reason: string;
  created_at: string;
  updated_at: string;
}

export interface IGetAmenitiesArgs {
  page?: number;
  per_page?: number;
  search?: string;
  status?: AmenityStatus;
  category?: string;
}

export interface IGetAmenityBookingsArgs {
  page?: number;
  per_page?: number;
  search?: string;
  booking_status?: AmenityBookingStatus;
  /** YYYY-MM-DD */
  date?: string;
}

export interface IGetCalendarBookingsArgs {
  start_date: string;
  end_date: string;
  amenity_id?: number;
  status?: AmenityBookingStatus;
}

export interface IGetBlockedDatesArgs {
  amenityId: number;
  page?: number;
  per_page?: number;
  /** YYYY-MM */
  month?: string;
}
