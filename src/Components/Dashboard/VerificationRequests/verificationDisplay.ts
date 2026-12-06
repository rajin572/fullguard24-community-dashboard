import dayjs from "dayjs";
import { IDocumentProof, IPendingVerification } from "@/types";

export const applicantName = (item: IPendingVerification) =>
  `${item.user.first_name} ${item.user.last_name}`.trim();

export const applicantInitials = (item: IPendingVerification) =>
  `${item.user.first_name?.[0] ?? ""}${item.user.last_name?.[0] ?? ""}`.toUpperCase();

/** "Lot 143" */
export const verificationLot = (item: IPendingVerification) => `Lot ${item.lot_number}`;

/** "96711 Daugherty Bridge (Phase 2)" */
export const verificationAddress = (item: IPendingVerification) =>
  [item.street, item.phase && `(${item.phase})`].filter(Boolean).join(" ");

/** "6 Dec 2026, 1:47 PM" in the viewer's local time. */
export const formatSubmittedAt = (iso: string) => {
  const date = dayjs(iso);
  return date.isValid() ? date.format("D MMM YYYY, h:mm A") : iso;
};

/** Last path segment of a file URL, decoded: "FB_IMG_1767294166632 (3).webp". */
const fileNameFromUrl = (url: string) => {
  const last = url.split("?")[0].split("/").pop() ?? url;
  try {
    return decodeURIComponent(last);
  } catch {
    return last;
  }
};

/** The `identities` URLs as attachments for the card and the viewer. */
export const identityProofs = (item: IPendingVerification): IDocumentProof[] =>
  (item.identities ?? []).map((url, index, all) => ({
    id: `${item.id}-${index}`,
    name: all.length > 1 ? `Proof of Identity ${index + 1}` : "Proof of Identity",
    fileName: fileNameFromUrl(url),
    url,
  }));
