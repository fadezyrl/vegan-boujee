import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Train With Chantel — Vegan & Boujee",
  description:
    "Learn the craft, build your business, and leave certified. Permanent jewelry, lash lift, and brow lamination training with Chantel Justene.",
};

export default function TrainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.ReactNode {
  return children;
}
