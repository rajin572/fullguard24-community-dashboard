import dayjs from "dayjs";
import {
  AmenityBookingStatus,
  IAmenity,
  IAmenityBooking,
  IAmenityBookingSlot,
  ICalendarBooking,
} from "@/types";
import { parseMoney } from "@/schemas/common";
import { BlockTimeSlotFormValues } from "@/schemas/blockTimeSlot";
import { CreateAmenityFormValues, UNPAID_DEADLINE_ACTIONS, WEEK_DAYS } from "@/schemas/createAmenity";
import { RecordOfficePaymentFormValues } from "@/schemas/recordOfficePayment";

export const AMENITY_SELECT_CLASS = "bg-[#0b1324]! border-white/15! text-white! text-[11px]! h-[38px]! rounded-lg!";

export const AMENITY_STATUS_FILTER_OPTIONS = [
  { label: "All Statuses", value: "ALL" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
];

export const BOOKING_STATUS_FILTER_OPTIONS = [
  { label: "All Booking Statuses", value: "ALL" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Pending Approval", value: "pending" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
];

export const BOOKING_STATUS_CONFIG: Record<AmenityBookingStatus, { label: string; className: string; dot: string }> = {
  confirmed: {
    label: "Confirmed",
    className: "bg-[#064e3b]/60 text-[#34d399] border-[#10b981]/30",
    dot: "bg-[#34d399]",
  },
  pending: {
    label: "Pending Approval",
    className: "bg-[#713f12]/50 text-[#facc15] border-[#eab308]/30",
    dot: "bg-[#facc15]",
  },
  completed: {
    label: "Completed",
    className: "bg-[#1e3a8a]/60 text-[#93c5fd] border-[#3b82f6]/30",
    dot: "bg-[#60a5fa]",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-[#7f1d1d]/50 text-[#f87171] border-[#ef4444]/30",
    dot: "bg-[#f87171]",
  },
};

/** Shown instead of "Confirmed" while a Pay Later booking waits for its office payment. */
export const AWAITING_PAYMENT_BADGE = {
  label: "Upcoming",
  className: "bg-[#1e3a8a]/60 text-[#60a5fa] border-[#3b82f6]/30",
};

export const formatMoney = (value: number | null | undefined) => `JMD $${Number(value ?? 0).toLocaleString()}`;

export const amenityPriceLabel = (amenity: Pick<IAmenity, "pricing_type" | "rental_fee" | "security_money">) => {
  if (amenity.pricing_type === "Free") return "Free";
  if (amenity.pricing_type === "Refundable Security Deposit") {
    return `${formatMoney(amenity.rental_fee)} + ${formatMoney(amenity.security_money)} deposit`;
  }
  return formatMoney(amenity.rental_fee);
};

/** "2026-12-10" or an ISO timestamp → "2026-12-10" */
export const formatDisplayDate = (value: string | null | undefined) =>
  value ? dayjs(value.slice(0, 10)).format("YYYY-MM-DD") : "—";

const formatTime12 = (date: Date) => dayjs(date).format("h:mm A");

/** "09:00:00" → Date today at 09:00 */
const clockToDate = (value: string) => {
  const [hours = 0, minutes = 0] = value.split(":").map(Number);
  return dayjs().hour(hours).minute(minutes).second(0).millisecond(0).toDate();
};

/** "9:00 AM" → Date today at 09:00, or undefined */
const twelveHourToDate = (value: string | undefined) => {
  const match = value?.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return undefined;
  const hours = (Number(match[1]) % 12) + (match[3].toUpperCase() === "PM" ? 12 : 0);
  return clockToDate(`${hours}:${match[2]}`);
};

/** "Morning Slot", 09:00, 13:00 → "Morning (9:00 AM – 1:00 PM)", the backend's label format. */
export const buildSlotLabel = (slotName: string, start: Date, end: Date) =>
  `${slotName.trim().replace(/\s*slot$/i, "") || slotName.trim()} (${formatTime12(start)} – ${formatTime12(end)})`;

export const formatSlotTimes = (slot: Pick<IAmenityBookingSlot, "start_time" | "end_time">) =>
  `${formatTime12(clockToDate(slot.start_time))} – ${formatTime12(clockToDate(slot.end_time))}`;

/**
 * "24 Hours" is sent as plain times the backend already understands, with no extra field:
 * a slot as 00:00:00 – 23:59:00, operating hours as "12:00 AM - 11:59 PM".
 */
export const ALL_DAY_START = "00:00:00";
export const ALL_DAY_END = "23:59:00";
const ALL_DAY_OPERATING_HOURS = "12:00 AM - 11:59 PM";

/** Start and end Dates for a 24-hour slot or operating day. */
export const allDayTimes = () => ({ start: clockToDate(ALL_DAY_START), end: clockToDate(ALL_DAY_END) });

export const emptySlot = () => ({
  slotName: "",
  allDay: false,
  startTime: undefined as unknown as Date,
  endTime: undefined as unknown as Date,
});

export const AMENITY_FORM_DEFAULT_VALUES: CreateAmenityFormValues = {
  amenityName: "",
  amenityType: "",
  category: "",
  location: "",
  capacity: "",
  open24Hours: false,
  openTime: undefined as unknown as Date,
  closeTime: undefined as unknown as Date,
  openDay: "Monday",
  closeDay: "Sunday",
  bookingDuration: "",
  advanceBookingLimit: "30",
  pricingType: "Direct Rental Charge",
  rentalFee: "",
  securityMoney: "",
  status: "active",
  description: "",
  cancellationRules: "",
  rulesAndBylaws: [{ value: "" }],
  includedItems: [{ value: "" }],
  bookingSlots: [emptySlot()],
  image: [],
  allowOnlinePayment: true,
  allowPayLater: true,
  payByDeadlineHours: "48",
  unpaidAction: "auto_release_notify",
  officePaymentLocation: "",
  officePaymentHours: "",
};

const toListItems = (values: string[] | null) =>
  values && values.length > 0 ? values.map((value) => ({ value })) : [{ value: "" }];

const asWeekDay = (value: string | undefined, fallback: (typeof WEEK_DAYS)[number]) =>
  WEEK_DAYS.find((day) => day.toLowerCase() === value?.trim().toLowerCase()) ?? fallback;

/** A flag the API may send as true/false, 1/0 or "1"/"0"; the form's z.boolean() rejects anything but a boolean. */
export const apiFlag = (value: unknown, fallback = false) =>
  value == null ? fallback : value === true || value === 1 || value === "1" || value === "true";

export const amenityToFormValues = (amenity: IAmenity): CreateAmenityFormValues => {
  const [open, close] = amenity.operating_hours.split(" - ");
  const [firstDay, lastDay] = amenity.operating_days.split(" - ");
  const pricingType = (["Direct Rental Charge", "Refundable Security Deposit", "Free"] as const).find(
    (type) => type === amenity.pricing_type
  );

  return {
    amenityName: amenity.amenity_name,
    amenityType: amenity.amenity_type ?? "",
    category: amenity.category,
    location: amenity.location,
    capacity: String(amenity.capacity ?? ""),
    open24Hours: amenity.operating_hours.trim() === ALL_DAY_OPERATING_HOURS,
    openTime: twelveHourToDate(open) as Date,
    closeTime: twelveHourToDate(close) as Date,
    openDay: asWeekDay(firstDay, "Monday"),
    closeDay: asWeekDay(lastDay ?? firstDay, "Sunday"),
    bookingDuration: String(amenity.booking_duration ?? ""),
    advanceBookingLimit: String(amenity.advance_booking_limit ?? ""),
    pricingType: pricingType ?? "Direct Rental Charge",
    rentalFee: amenity.rental_fee != null ? String(amenity.rental_fee) : "",
    securityMoney: amenity.security_money != null ? String(amenity.security_money) : "",
    status: amenity.status === "inactive" ? "inactive" : "active",
    description: amenity.description ?? "",
    cancellationRules: amenity.cancellation_rules ?? "",
    rulesAndBylaws: toListItems(amenity.rules_and_bylaws),
    includedItems: toListItems(amenity.included_items_and_gear),
    bookingSlots:
      amenity.available_booking_slots && amenity.available_booking_slots.length > 0
        ? amenity.available_booking_slots.map((slot) => ({
            slotName: slot.slot_name,
            allDay: slot.start_time === ALL_DAY_START && slot.end_time === ALL_DAY_END,
            startTime: clockToDate(slot.start_time),
            endTime: clockToDate(slot.end_time),
          }))
        : [emptySlot()],
    image: [],
    allowOnlinePayment: apiFlag(amenity.allow_online_payment, AMENITY_FORM_DEFAULT_VALUES.allowOnlinePayment),
    allowPayLater: apiFlag(amenity.allow_pay_later, AMENITY_FORM_DEFAULT_VALUES.allowPayLater),
    payByDeadlineHours:
      amenity.pay_by_deadline_hours != null
        ? String(amenity.pay_by_deadline_hours)
        : AMENITY_FORM_DEFAULT_VALUES.payByDeadlineHours,
    unpaidAction:
      UNPAID_DEADLINE_ACTIONS.find((action) => action.value === amenity.unpaid_deadline_action)?.value ??
      AMENITY_FORM_DEFAULT_VALUES.unpaidAction,
    officePaymentLocation: amenity.office_payment_location ?? "",
    officePaymentHours: amenity.office_payment_hours ?? "",
  };
};

/** Form-data for POST /v1/amenities (and the update, which adds _method=PUT). */
export const buildAmenityFormData = (values: CreateAmenityFormValues, communityId: number) => {
  const formData = new FormData();
  const rentalFee = values.pricingType === "Free" ? 0 : parseMoney(values.rentalFee);
  const securityMoney = values.pricingType === "Refundable Security Deposit" ? parseMoney(values.securityMoney) : 0;

  formData.append("community_id", String(communityId));
  formData.append("amenity_name", values.amenityName);
  formData.append("amenity_type", values.amenityType ?? "");
  formData.append("category", values.category);
  formData.append("location", values.location);
  formData.append("capacity", values.capacity);
  formData.append(
    "operating_hours",
    values.open24Hours
      ? ALL_DAY_OPERATING_HOURS
      : `${formatTime12(values.openTime)} - ${formatTime12(values.closeTime)}`
  );
  formData.append("operating_days", `${values.openDay} - ${values.closeDay}`);
  formData.append("booking_duration", values.bookingDuration);
  formData.append("advance_booking_limit", values.advanceBookingLimit);
  formData.append("pricing_type", values.pricingType);
  formData.append("rental_fee", String(rentalFee));
  formData.append("security_money", String(securityMoney));
  formData.append("status", values.status);
  formData.append("description", values.description);
  formData.append("cancellation_rules", values.cancellationRules ?? "");

  values.rulesAndBylaws
    .map((item) => item.value.trim())
    .filter(Boolean)
    .forEach((rule) => formData.append("rules_and_bylaws[]", rule));
  values.includedItems
    .map((item) => item.value.trim())
    .filter(Boolean)
    .forEach((item) => formData.append("included_items_and_gear[]", item));

  values.bookingSlots.forEach((slot, index) => {
    const key = `available_booking_slots[${index}]`;
    const { start, end } = slot.allDay ? allDayTimes() : { start: slot.startTime, end: slot.endTime };
    formData.append(`${key}[slot_name]`, slot.slotName.trim());
    formData.append(`${key}[start_time]`, dayjs(start).format("HH:mm:00"));
    formData.append(`${key}[end_time]`, dayjs(end).format("HH:mm:00"));
    formData.append(`${key}[label]`, buildSlotLabel(slot.slotName, start, end));
  });

  const image = values.image[0]?.file;
  if (image) formData.append("amenity_image", image);

  // Payment options; booleans go as 1 / 0.
  formData.append("allow_online_payment", values.allowOnlinePayment ? "1" : "0");
  formData.append("allow_pay_later", values.allowPayLater ? "1" : "0");
  formData.append("pay_by_deadline_hours", values.payByDeadlineHours);
  formData.append("unpaid_deadline_action", values.unpaidAction);
  formData.append("office_payment_location", values.officePaymentLocation ?? "");
  formData.append("office_payment_hours", values.officePaymentHours ?? "");

  return formData;
};

/** Form-data for POST /v1/amenities/:id/block. slot_name is the slot's label, as the backend stores it. */
export const buildBlockFormData = (values: BlockTimeSlotFormValues) => {
  const formData = new FormData();
  formData.append("blocked_date", dayjs(values.blockedDate).format("YYYY-MM-DD"));
  formData.append("slot_name", values.slotLabel);
  formData.append("reason", values.reason);
  return formData;
};

export const bookingResidentName = (booking: Pick<IAmenityBooking, "user">) =>
  [booking.user?.first_name, booking.user?.last_name].filter(Boolean).join(" ") || null;

export const bookingAmenityName = (booking: IAmenityBooking) => booking.amenity?.amenity_name ?? "Amenity";

/** "Morning Slot (9:10 AM – 11:10 AM)" */
export const bookingSlotLabel = (booking: Pick<IAmenityBooking, "slot_name" | "start_time" | "end_time">) => {
  const times =
    booking.start_time && booking.end_time
      ? formatSlotTimes({ start_time: booking.start_time, end_time: booking.end_time })
      : null;
  if (booking.slot_name && times) return `${booking.slot_name} (${times})`;
  return booking.slot_name ?? times ?? "—";
};

/** "JMD $10,000" from the API's "10000.00" */
export const formatBookingMoney = (value: string | null, currency: string | null) =>
  `${(currency ?? "jmd").toUpperCase()} $${Number(value ?? 0).toLocaleString()}`;

/** A calendar item has fewer fields; this fills the rest so it opens in the review modal. */
export const calendarItemToBooking = (item: ICalendarBooking): IAmenityBooking => ({
  id: item.id,
  amenity_id: item.amenity_id,
  user_id: null,
  vendor_id: null,
  event_title: item.event_title,
  booking_date: item.booking_date,
  slot_name: item.slot_name,
  start_time: item.start.slice(11, 16) || null,
  end_time: item.end.slice(11, 16) || null,
  attendees: null,
  lot_number: item.lot_number,
  pricing_type: null,
  rental_fee: null,
  security_money: null,
  payment_status: null,
  currency: null,
  booking_status: item.booking_status,
  created_at: null,
  updated_at: null,
  user: null,
  amenity: { id: item.amenity_id, amenity_name: item.amenity_name },
});

/** offline_payment_type labels. */
export const OFFLINE_PAYMENT_TYPE_LABELS: Record<string, string> = {
  cash: "Cash at Office",
  bank_transfer: "Bank Transfer at Office",
  cheque: "Cheque at Office",
};

/** Methods staff can record at the office. */
export const OFFICE_PAYMENT_METHODS = [
  { value: "cash", label: "Cash" },
  { value: "bank_transfer", label: "Bank Transfer" },
  { value: "cheque", label: "Cheque" },
] as const;

export interface IBookingPaymentInfo {
  label: string;
  tone: "paid" | "due" | "muted";
  /** Pay Later (offline) booking not settled yet: staff can record the office payment. */
  awaitingOfficePayment: boolean;
}

/** The payment line under a booking's status; null for calendar items, which carry no payment fields. */
export const bookingPaymentInfo = (booking: IAmenityBooking): IBookingPaymentInfo | null => {
  if (booking.pricing_type == null && booking.payment_status == null) return null;
  const info = (label: string, tone: IBookingPaymentInfo["tone"], awaitingOfficePayment = false) => ({
    label,
    tone,
    awaitingOfficePayment,
  });

  if (booking.pricing_type === "Free") return info("No payment required", "muted");
  if (booking.payment_status === "paid") {
    const method =
      booking.payment_method === "offline"
        ? OFFLINE_PAYMENT_TYPE_LABELS[booking.offline_payment_type ?? ""] ?? "At Office"
        : "Online (Card)";
    return info(`Paid · ${method}`, "paid");
  }
  if (booking.booking_status === "cancelled" || booking.booking_status === "completed") {
    return info("Unpaid", "muted");
  }
  if (booking.payment_method === "offline") {
    const due = booking.payment_due_at ? ` · due ${formatDisplayDate(booking.payment_due_at)}` : "";
    return info(`Pay at Office${due}`, "due", true);
  }
  if (booking.booking_status === "pending") return info("Payment after approval", "muted");
  return info("Awaiting online payment", "muted");
};

/** Form-data for POST /v1/amenity_booking/:id/record-office-payment. */
export const buildOfficePaymentFormData = (values: RecordOfficePaymentFormValues) => {
  const formData = new FormData();
  formData.append("amount_received", String(parseMoney(values.amountReceived)));
  formData.append("offline_payment_type", values.paymentMethod);
  formData.append("receipt_no", values.referenceNumber.trim());
  formData.append("payment_date", dayjs(values.paymentDate).format("YYYY-MM-DD"));
  formData.append("note", values.note?.trim() ?? "");
  return formData;
};

/** Rental fee, plus the deposit when it is refundable. */
export const bookingAmountDue = (booking: Pick<IAmenityBooking, "pricing_type" | "rental_fee" | "security_money">) => {
  if (booking.pricing_type === "Free") return 0;
  const deposit = booking.pricing_type === "Refundable Security Deposit" ? Number(booking.security_money ?? 0) : 0;
  return Number(booking.rental_fee ?? 0) + deposit;
};

/** "2026-09-30 · 9:00 AM" */
export const formatDueDateTime = (value: string | null | undefined) =>
  value ? dayjs(value).format("YYYY-MM-DD · h:mm A") : "—";
