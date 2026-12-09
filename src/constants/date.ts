export const WEEKDAYS = [
  { label: "یکشنبه", value: "sunday" },
  { label: "دوشنبه", value: "monday" },
  { label: "سه شنبه", value: "tuesday" },
  { label: "چهارشنبه", value: "wednesday" },
  { label: "پنج شنبه", value: "thursday" },
  { label: "جمعه", value: "friday" },
  { label: "شنبه", value: "saturday" },
];

export function weekdayFa(value: string) {
  return WEEKDAYS.find((item) => item.value === value)?.label;
}
export function weekdayEn(label: string) {
  return WEEKDAYS.find((item) => item.label === label)?.value;
}
export const MONTH = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];
