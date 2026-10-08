import dayjs from "dayjs";
import * as z from "zod";

export const requiredText = (label: string, max = 255) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .max(max, `${label} must be ${max} characters or fewer`);

export const optionalText = (label: string, max = 1000) =>
  z.string().trim().max(max, `${label} must be ${max} characters or fewer`);

export const emailAddress = z
  .string()
  .trim()
  .min(1, "Email address is required")
  .pipe(z.email("Enter a valid email address"));

const PHONE_PATTERN = /^\+?[\d\s().-]+$/;
const PHONE_MIN_DIGITS = 7;
const PHONE_MAX_DIGITS = 15;

export const isValidPhone = (value: string): boolean => {
  const digits = value.replace(/\D/g, "").length;
  return PHONE_PATTERN.test(value) && digits >= PHONE_MIN_DIGITS && digits <= PHONE_MAX_DIGITS;
};

export const phoneNumber = z
  .string()
  .trim()
  .min(1, "Phone number is required")
  .refine(isValidPhone, "Enter a valid phone number");

export const optionalPhoneNumber = z
  .string()
  .trim()
  .refine((value) => value === "" || isValidPhone(value), "Enter a valid phone number");

const MONEY_PATTERN = /^(\d+|\d{1,3}(,\d{3})+)(\.\d{1,2})?$/;
const MAX_MONEY = 1_000_000_000;

export const parseMoney = (value: string): number => Number(value.replace(/,/g, ""));

export const moneyAmount = (label: string, { allowZero = false } = {}) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .refine(
      (value) => value === "" || MONEY_PATTERN.test(value),
      `${label} must be a valid amount (e.g. 15000 or 15,000.50)`
    )
    .refine(
      (value) => !MONEY_PATTERN.test(value) || (allowZero ? parseMoney(value) >= 0 : parseMoney(value) > 0),
      `${label} must be greater than 0`
    )
    .refine(
      (value) => !MONEY_PATTERN.test(value) || parseMoney(value) <= MAX_MONEY,
      `${label} is too large`
    );

export const wholeNumber = (label: string, { min = 0, max }: { min?: number; max?: number } = {}) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .refine((value) => value === "" || /^\d+$/.test(value), `${label} must be a whole number`)
    .refine((value) => !/^\d+$/.test(value) || Number(value) >= min, `${label} must be at least ${min}`)
    .refine(
      (value) => max === undefined || !/^\d+$/.test(value) || Number(value) <= max,
      `${label} must be ${max} or fewer`
    );

export const positiveNumber = (label: string, { max }: { max?: number } = {}) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .refine((value) => value === "" || /^\d+(\.\d+)?$/.test(value), `${label} must be a number`)
    .refine((value) => !/^\d+(\.\d+)?$/.test(value) || Number(value) > 0, `${label} must be greater than 0`)
    .refine(
      (value) => max === undefined || !/^\d+(\.\d+)?$/.test(value) || Number(value) <= max,
      `${label} must be ${max} or fewer`
    );

const isRealIsoDate = (value: string): boolean =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) && dayjs(value).isValid() && dayjs(value).format("YYYY-MM-DD") === value;

export const isoDateString = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} is required`)
    .refine((value) => value === "" || isRealIsoDate(value), `${label} must use the YYYY-MM-DD format`);

export const isoDateNotInPast = (label: string) =>
  isoDateString(label).refine(
    (value) => !isRealIsoDate(value) || !dayjs(value).isBefore(dayjs(), "day"),
    `${label} cannot be in the past`
  );

export const optionalIsoDate = (label: string) =>
  z
    .string()
    .trim()
    .refine((value) => value === "" || isRealIsoDate(value), `${label} must use the YYYY-MM-DD format`);

export const requiredDate = (label: string) => z.date({ error: `${label} is required` });

export const dateNotInPast = (label: string) =>
  requiredDate(label).refine(
    (value) => !dayjs(value).isBefore(dayjs(), "day"),
    `${label} cannot be in the past`
  );

export const requiredTime = (label: string) => z.date({ error: `${label} is required` });

export const lotNumber = z
  .string()
  .trim()
  .min(1, "Lot number is required")
  .refine(
    (value) => value === "" || /^(lot\s*)?\d{1,4}[a-z]?$/i.test(value),
    'Enter a valid lot number (e.g. "Lot 142")'
  );
