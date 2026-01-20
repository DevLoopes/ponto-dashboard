export interface PointDay {
  date: string;
  entry: string;
  exit: string;
  lunch: string;
  balance: string;
  status: "green" | "yellow" | "red";
}
