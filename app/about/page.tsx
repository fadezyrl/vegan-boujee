import Link from "next/link";
import { Nav } from "@/components/sections/nav/nav";
import { Footer } from "@/components/sections/footer/footer";
import { AboutHero } from "@/components/sections/about/about-hero";
import { AboutBeginning } from "@/components/sections/about/about-beginning";
import { AboutOfferings } from "@/components/sections/about/about-offerings";
import "./about.css";

export default function AboutPage(): React.JSX.Element {
  return (
    <div className="about-page">
      <Nav />
      <main>
        <AboutHero />
        <AboutBeginning />
        <AboutOfferings />
      </main>
      <Footer variant="about" />
      <Link href="/" className="ab-back-home">
        ← Back to Home
      </Link>
    </div>
  );
}
