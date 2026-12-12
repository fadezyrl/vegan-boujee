import Link from "next/link";
import { Nav } from "@/components/sections/nav/nav";
import { Footer } from "@/components/sections/footer/footer";
import { ServicesHeader } from "@/components/sections/services/services-header";
import { ServicesMenu } from "@/components/sections/services/services-menu";
import { ServicesCta } from "@/components/sections/services/services-cta";
import "./services.css";

export default function ServicesPage(): React.JSX.Element {
  return (
    <div className="services-page">
      <Nav />
      <main>
        <ServicesHeader />
        <ServicesMenu />
        <ServicesCta />
      </main>
      <Footer variant="services" />
      <Link href="/" className="sv-back-home">
        ← Back to Home
      </Link>
    </div>
  );
}
