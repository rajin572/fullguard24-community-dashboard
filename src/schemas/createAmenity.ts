import dayjs from "dayjs";
import * as z from "zod";
import { FileWithPreview } from "@/Components/ui/CustomUi/ReuseForm/FileUpload";
import {
  moneyAmount,
  optionalText,
  positiveNumber,
  requiredText,
  requiredTime,
  wholeNumber,
} from "./common";

export const AMENITY_PRICING_TYPES = ["Direct Rental Charge", "Refundable Security Deposit", "Free"] as const;
export const AMENITY_STATUSES = ["active", "inactive"] as const;
export const WEEK_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
export const UNPAID_BOOKING_ACTIONS = [
  "Auto-release slot & notify resident",
  "Keep slot & send reminder",
  "Notify property manager only",
] as const;

const minutesOf = (date: Date) => dayjs(date).hour() * 60 + dayjs(date).minute();

const listItem = z.object({ value: optionalText("Item", 300) });

const bookingSlot = z
  .object({
    slotName: requiredText("Slot name", 60),
    startTime: requiredTime("Start time"),
    endTime: requiredTime("End time"),
  })
  .refine((slot) => minutesOf(slot.endTime) > minutesOf(slot.startTime), {
    path: ["endTime"],
    message: "End time must be after the start time",
  });

export const createAmenitySchema = z
  .object({
    amenityName: requiredText("Amenity name", 255),
    amenityType: optionalText("Amenity type", 100),
    category: requiredText("Category", 100),
    location: requiredText("Location", 255),
    capacity: wholeNumber("Capacity", { min: 1, max: 10000 }),
    openTime: requiredTime("Opening time"),
    closeTime: requiredTime("Closing time"),
    openDay: z.enum(WEEK_DAYS, { error: "First operating day is required" }),
    closeDay: z.enum(WEEK_DAYS, { error: "Last operating day is required" }),
    bookingDuration: positiveNumber("Booking duration", { max: 24 }),
    advanceBookingLimit: wholeNumber("Advance booking limit", { min: 0, max: 365 }),
    pricingType: z.enum(AMENITY_PRICING_TYPES, { error: "Pricing type is required" }),
    rentalFee: z.string().trim(),
    securityMoney: z.string().trim(),
    status: z.enum(AMENITY_STATUSES),
    description: requiredText("Description", 2000),
    cancellationRules: optionalText("Cancellation rules", 2000),
    rulesAndBylaws: z.array(listItem),
    includedItems: z.array(listItem),
    bookingSlots: z.array(bookingSlot).min(1, "Add at least one booking slot"),
    image: z.array(z.custom<FileWithPreview>()).max(1, "Upload one image"),
    allowOnlinePayment: z.boolean(),
    allowPayLater: z.boolean(),
    payByDeadlineHours: z.string().trim(),
    unpaidAction: z.enum(UNPAID_BOOKING_ACTIONS),
    officePaymentLocation: optionalText("Office payment location & hours", 255),
  })
  .refine((values) => minutesOf(values.closeTime) > minutesOf(values.openTime), {
    path: ["closeTime"],
    message: "Closing time must be after the opening time",
  })
  .superRefine((values, ctx) => {
    const checkMoney = (field: "rentalFee" | "securityMoney", label: string) => {
      const result = moneyAmount(label).safeParse(values[field]);
      if (!result.success) {
        ctx.addIssue({ code: "custom", path: [field], message: result.error.issues[0].message });
      }
    };
    if (values.pricingType !== "Free") checkMoney("rentalFee", "Rental fee");
    if (values.pricingType === "Refundable Security Deposit") checkMoney("securityMoney", "Security deposit");

    if (values.pricingType === "Free") return;
    if (!values.allowOnlinePayment && !values.allowPayLater) {
      ctx.addIssue({ code: "custom", path: ["allowPayLater"], message: "Turn on at least one payment option" });
    }
    if (values.allowPayLater) {
      const result = wholeNumber("Pay-by deadline", { min: 1, max: 720 }).safeParse(values.payByDeadlineHours);
      if (!result.success) {
        ctx.addIssue({ code: "custom", path: ["payByDeadlineHours"], message: result.error.issues[0].message });
      }
    }
  });

export type CreateAmenityFormValues = z.infer<typeof createAmenitySchema>;
