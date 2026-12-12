import Link from "next/link";
import { Nav } from "@/components/sections/nav/nav";
import { Footer } from "@/components/sections/footer/footer";
import { GalleryHeader } from "@/components/sections/gallery/gallery-header";
import { GalleryGrid } from "@/components/sections/gallery/gallery-grid";
import { GalleryCta } from "@/components/sections/gallery/gallery-cta";
import "./gallery.css";

export default function GalleryPage(): React.JSX.Element {
  return (
    <div className="gallery-page">
      <Nav />
      <main>
        <GalleryHeader />
        <GalleryGrid />
        <GalleryCta />
      </main>
      <Footer variant="gallery" />
      <Link href="/" className="gl-back-home">
        ← Back to Home
      </Link>
    </div>
  );
}
