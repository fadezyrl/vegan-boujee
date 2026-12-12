import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery — Vegan & Boujee",
  description:
    "Recent hair, lash, and brow work from Vegan & Boujee in Glendora, CA. See more on Instagram.",
};

export default function GalleryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.ReactNode {
  return children;
}
