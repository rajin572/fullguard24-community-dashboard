import * as z from "zod";
import {
  moneyAmount,
  optionalText,
  positiveNumber,
  requiredText,
  wholeNumber,
} from "./common";

export const createAmenitySchema = z.object({
  name: requiredText("Amenity name", 100),
  tagline: optionalText("Tagline", 150),
  category: requiredText("Category", 80),
  location: requiredText("Location", 150),
  capacity: wholeNumber("Capacity", { min: 1, max: 10000 }),
  operatingHours: requiredText("Operating hours", 80),
  operatingDays: requiredText("Operating days", 80),
  bookingDuration: positiveNumber("Booking duration", { max: 24 }),
  advanceBookingLimitDays: wholeNumber("Advance booking limit", { min: 0, max: 365 }),
  pricingDeposit: requiredText("Pricing model", 80),
  rentalFee: moneyAmount("Rental fee", { allowZero: true }),
  status: requiredText("Status", 80),
  requireApproval: z.boolean(),
  description: requiredText("Description", 1000),
  cancellationRules: optionalText("Cancellation rules", 1000),
  rulesAndBylaws: optionalText("Rules & bylaws", 2000),
  includedItems: optionalText("Included items", 1000),
  availableBookingSlots: optionalText("Available booking slots", 1000),
});

export type CreateAmenityFormValues = z.infer<typeof createAmenitySchema>;
