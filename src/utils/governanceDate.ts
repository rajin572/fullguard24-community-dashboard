import dayjs from "dayjs";

const toApStyleMonth = (formatted: string) => formatted.replace(/\bSep\b/, "Sept");

export const formatMeetingDay = (date: string | Date): string =>
  toApStyleMonth(dayjs(date).format("dddd, MMM D, YYYY"));

export const formatMeetingTimeRange = (start: string | Date, end: string | Date): string =>
  `${dayjs(start).format("h:mm A")} – ${dayjs(end).format("h:mm A")}`;

export const formatDocumentDate = (date: string | Date): string =>
  toApStyleMonth(dayjs(date).format("MMM DD, YYYY"));

export const formatCertificateTimestamp = (date: string | Date): string =>
  dayjs(date).format("M/D/YYYY, h:mm:ss A");
