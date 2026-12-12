import Link from "next/link";
import { ASSETS } from "@/data/assets";
import { CHANTEL } from "@/data/site-content";
import { ImageReveal } from "@/components/ui/image-reveal";
import { MediaVisual } from "@/components/ui/media-visual";
import { Reveal } from "@/components/ui/reveal";

export const Founder = (): React.JSX.Element => {
  return (
    <section className="founder" id="chantel">
      <div className="founder-bg-text" aria-hidden>
        Chantel
      </div>
      <div className="founder-inner">
        <ImageReveal className="founder-portrait" variant="image-left" delay={1}>
          <div className="founder-accent-line" aria-hidden />
          <div className="founder-portrait-frame interactive-media">
            <MediaVisual
              src={ASSETS.spaceSoundBath}
              ariaLabel="VB Sanctuary sound bath space with mats, singing bowls, and gong"
            />
          </div>
          <p className="founder-portrait-caption">
            {CHANTEL.handle} · Founder &amp; Stylist
          </p>
        </ImageReveal>
        <div className="founder-text">
          <Reveal variant="text">
            <p className="section-label">From Chantel</p>
          </Reveal>
          <Reveal variant="text" delay={1}>
            <h2>
              I Didn&apos;t Just Build a Salon.
              <br />
              I Built a Space for Women
              <br />
              to <em>Come Home</em> to Themselves.
            </h2>
          </Reveal>
          <Reveal variant="text" delay={2}>
            <p className="founder-letter">
              I spent years inside an industry that treated beauty as a
              transaction: walk in, walk out, next client. No one asked how you
              felt, only how you looked. And the cruelty behind so many luxury
              formulas, the disconnect between what we put on our bodies and what
              we claim to believe, never sat right with me. I wanted a space where
              vanity and love for all beings can coexist.
            </p>
          </Reveal>
          <Reveal variant="text" delay={3}>
            <p className="founder-letter">
              So I built one. Vegan &amp; Boujee is a luxury salon rooted in
              conscious beauty, vegan and cruelty-free products, and the kind of
              personal attention that makes every woman feel she matters. But
              beauty was only the beginning. Behind the salon is VB Sanctuary, a
              healing space for sound baths, Pilates, and Grief &amp; Gratitude
              Gatherings — inspired by my daughter, Kenae, and the love that grief
              leaves behind.
            </p>
          </Reveal>
          <Reveal variant="text" delay={4}>
            <div className="founder-quote founder-quote--signature">
              <blockquote>
                &ldquo;Come for the beauty. Stay for the belonging.&rdquo;
              </blockquote>
              <cite>— {CHANTEL.name}</cite>
            </div>
          </Reveal>
          <Reveal variant="fade" delay={4}>
            <Link href="/about" className="founder-story-link motion-glow">
              Read the full story →
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
