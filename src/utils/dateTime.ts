import dayjs from "dayjs";

export const combineDateAndTime = (date: Date, time: Date): Date =>
  dayjs(date)
    .hour(time.getHours())
    .minute(time.getMinutes())
    .second(0)
    .millisecond(0)
    .toDate();
