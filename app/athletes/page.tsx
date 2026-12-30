import type { Metadata } from "next";
import { RosterPage } from "@/components/athlete/roster-page";

export const metadata: Metadata = {
  title: "The Roster",
  description: "IAG clients Quinton Dunbar and Rashad Greene: two very different roads to the NFL.",
};

export default function AthletesIndex() {
  return <RosterPage />;
}
