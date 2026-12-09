export type weekday =
  | "saturday"
  | "sunday"
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday";

export type ClassStatus = "scheduled" | "cancceled";

export interface SelectOption<T extends string | number = string> {
  label: string;
  value: T;
}
