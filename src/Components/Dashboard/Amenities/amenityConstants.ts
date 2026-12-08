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
import { CreateAmenityFormValues, WEEK_DAYS } from "@/schemas/createAmenity";

export const AMENITY_STATUS_FILTER_OPTIONS = [
  { label: "All Statuses", value: "ALL" },
  { label: "Active", value: "active" },
  { label: "Inactive", value: "inactive" },
];

export const BOOKING_STATUS_FILTER_OPTIONS = [
  { label: "All Booking Statuses", value: "ALL" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Pending", value: "pending" },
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
    label: "Pending",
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

export const formatMoney = (value: number | null | undefined) => `JMD $${Number(value ?? 0).toLocaleString()}`;

export const amenityPriceLabel = (amenity: Pick<IAmenity, "pricing_type" | "rental_fee" | "security_money">) => {
  if (amenity.pricing_type === "Free") return "Free";
  if (amenity.pricing_type === "Refundable Security Deposit") {
    return `${formatMoney(amenity.rental_fee)} + ${formatMoney(amenity.security_money)} deposit`;
  }
  return formatMoney(amenity.rental_fee);
};

/** "2026-12-10" or an ISO timestamp → "Dec 10, 2026" */
export const formatDisplayDate = (value: string | null | undefined) =>
  value ? dayjs(value.slice(0, 10)).format("MMM D, YYYY") : "—";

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

const emptySlot = () => ({ slotName: "", startTime: undefined as unknown as Date, endTime: undefined as unknown as Date });

export const AMENITY_FORM_DEFAULT_VALUES: CreateAmenityFormValues = {
  amenityName: "",
  amenityType: "",
  category: "",
  location: "",
  capacity: "",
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
};

const toListItems = (values: string[] | null) =>
  values && values.length > 0 ? values.map((value) => ({ value })) : [{ value: "" }];

const asWeekDay = (value: string | undefined, fallback: (typeof WEEK_DAYS)[number]) =>
  WEEK_DAYS.find((day) => day.toLowerCase() === value?.trim().toLowerCase()) ?? fallback;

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
            startTime: clockToDate(slot.start_time),
            endTime: clockToDate(slot.end_time),
          }))
        : [emptySlot()],
    image: [],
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
  formData.append("operating_hours", `${formatTime12(values.openTime)} - ${formatTime12(values.closeTime)}`);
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
    formData.append(`${key}[slot_name]`, slot.slotName.trim());
    formData.append(`${key}[start_time]`, dayjs(slot.startTime).format("HH:mm:00"));
    formData.append(`${key}[end_time]`, dayjs(slot.endTime).format("HH:mm:00"));
    formData.append(`${key}[label]`, buildSlotLabel(slot.slotName, slot.startTime, slot.endTime));
  });

  const image = values.image[0]?.file;
  if (image) formData.append("amenity_image", image);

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
