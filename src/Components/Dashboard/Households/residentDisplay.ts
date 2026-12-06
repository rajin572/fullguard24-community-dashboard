import { IResidentListItem } from "@/types";

/** "#143" — the badge is always built from lot_number. */
export const lotBadge = (lotNumber: string | number) => `#${lotNumber}`;

/** "96711 Daugherty Bridge (Phase 2)" */
export const residentAddress = (resident: Pick<IResidentListItem, "street" | "address_line">) =>
  [resident.street, resident.address_line].filter(Boolean).join(" ");

/** API sends "HOMEOWNER"/"TENANT" on the list and "Tenant" on details. */
export const isHomeowner = (residentType: string | null | undefined) =>
  residentType?.toUpperCase() === "HOMEOWNER";

export const residentTypeLabel = (residentType: string | null | undefined) =>
  isHomeowner(residentType) ? "Homeowner" : "Tenant";

export const plateTagsLabel = (count: number) => `${count} Plate Tag${count === 1 ? "" : "s"}`;

/** "100.00" -> "$100 JMD" */
export const formatJmd = (amount: string | number | null | undefined) => {
  const value = Number(amount ?? 0);
  return `$${value.toLocaleString("en-US", { maximumFractionDigits: 2 })} JMD`;
};

/** Error text from an RTK Query error. */
export const apiErrorMessage = (error: unknown, fallback = "Couldn't load this data.") => {
  const data = (error as { data?: { message?: string } } | undefined)?.data;
  return data?.message || fallback;
};
