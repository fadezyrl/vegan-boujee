import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services — Vegan & Boujee",
  description:
    "Menu and pricing for hair, brows, lashes, and beauty enhancing treatments at Vegan & Boujee in Glendora, CA.",
};

export default function ServicesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.ReactNode {
  return children;
}
