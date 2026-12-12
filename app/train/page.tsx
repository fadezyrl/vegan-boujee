import Link from "next/link";
import { Nav } from "@/components/sections/nav/nav";
import { Footer } from "@/components/sections/footer/footer";
import { TrainHero } from "@/components/sections/train/train-hero";
import { TrainIncludes } from "@/components/sections/train/train-includes";
import { TrainPrograms } from "@/components/sections/train/train-programs";
import { TrainClosing } from "@/components/sections/train/train-closing";
import "./train.css";

export default function TrainPage(): React.JSX.Element {
  return (
    <div className="train-page">
      <Nav />
      <main>
        <TrainHero />
        <TrainIncludes />
        <TrainPrograms />
        <TrainClosing />
      </main>
      <Footer variant="train" />
      <Link href="/" className="tr-back-home">
        ← Back to Home
      </Link>
    </div>
  );
}
