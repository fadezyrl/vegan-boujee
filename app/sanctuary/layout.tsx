import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VB Sanctuary — Vegan & Boujee",
  description:
    "A healing and wellness space inside the salon. Sound baths, Pilates, and healing gatherings at Vegan & Boujee.",
};

export default function SanctuaryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.ReactNode {
  return children;
}
