import dayjs from "dayjs";

const pluralize = (count: number, unit: string) =>
  `${count} ${unit}${count === 1 ? "" : "s"} ago`;

export const formatLastActive = (date: string | Date): string => {
  const value = dayjs(date);
  const now = dayjs();
  const minutes = now.diff(value, "minute");

  if (minutes < 1) return "Just now";
  if (minutes < 60) return pluralize(minutes, "minute");

  const hours = now.diff(value, "hour");
  if (hours < 24) return pluralize(hours, "hour");
  if (hours < 48) return "Yesterday";

  return value.format("MMM D, YYYY");
};

export const formatAuditTimestamp = (date: string | Date): string => {
  const value = dayjs(date);
  const now = dayjs();

  if (now.diff(value, "minute") < 1) return "Just now";
  if (value.isSame(now, "day")) return `Today, ${value.format("h:mm A")}`;
  if (value.isSame(now.subtract(1, "day"), "day")) {
    return `Yesterday, ${value.format("h:mm A")}`;
  }

  return value.format("YYYY-MM-DD hh:mm A");
};

export const formatApplicationTime = (date: string | Date): string => {
  const value = dayjs(date);
  const now = dayjs();

  if (value.isSame(now, "day")) return `Today, ${value.format("h:mm A")}`;
  if (value.isSame(now.subtract(1, "day"), "day")) {
    return `Yesterday, ${value.format("h:mm A")}`;
  }

  return `${now.startOf("day").diff(value.startOf("day"), "day")} days ago`;
};
