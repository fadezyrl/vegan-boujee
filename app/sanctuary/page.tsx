import Link from "next/link";
import { Nav } from "@/components/sections/nav/nav";
import { Footer } from "@/components/sections/footer/footer";
import { SanctuaryHero } from "@/components/sections/sanctuary/sanctuary-hero";
import { SanctuaryOfferings } from "@/components/sections/sanctuary/sanctuary-offerings";
import { SanctuaryAtmosphere } from "@/components/sections/sanctuary/sanctuary-atmosphere";
import { SanctuaryClosing } from "@/components/sections/sanctuary/sanctuary-closing";
import "./sanctuary.css";

export default function SanctuaryPage(): React.JSX.Element {
  return (
    <div className="sanctuary-page">
      <Nav />
      <main>
        <SanctuaryHero />
        <SanctuaryOfferings />
        <SanctuaryAtmosphere />
        <SanctuaryClosing />
      </main>
      <Footer variant="sanctuary" />
      <Link href="/" className="sn-back-home">
        ← Back to Home
      </Link>
    </div>
  );
}
