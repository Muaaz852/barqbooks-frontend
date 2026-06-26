import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);
class DateTimeFormatter {
  static getFormattedDateTime() {
    const now = new Date();

    const formattedTime = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(now);

    const formattedDate = new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(now);

    return `${formattedTime} ${formattedDate}`;
  }

  static getFormatedDate(date: Date) {
    const formattedDate = new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(date);
    return formattedDate;
  }

  static getDateDescription(date: Date) {
    const now = dayjs();
    const targetDate = dayjs(date);

    if (targetDate.isSame(now, "day")) return "Today";
    if (targetDate.isSame(now.subtract(1, "day"), "day")) return "Yesterday";

    return targetDate.from(now);
  };

  static formatDateRange(dateRange?: (Date | null)[] | null) {
    if (!dateRange || dateRange.length !== 2 || !dateRange[0] || !dateRange[1]) return "";

    return dateRange
      .map((date) =>
        new Date(date!).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      )
      .join(" - ");
  }
}
export default DateTimeFormatter;
