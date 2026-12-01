import type { Metadata } from "next";
import Image from "next/image";
import { BookCtaVisual } from "@/components/BookCtaVisual";
import { Button } from "@/components/Button";
import { InteriorHero } from "@/components/InteriorHero";
import { SitePage } from "@/components/SitePage";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "Bending Time | Coming Soon",
  description: "Bending Time, the forthcoming novel by Eric Weinstock, is coming soon. Explore its world of discovery, time, and consequence.",
};

const storySignals = [
  {
    label: "The invitation",
    title: "A discovery beyond the ordinary",
    text: "The cover opens on motion, fractured architecture, and a monumental clock. These are visual signals of a world where the familiar has begun to shift.",
  },
  {
    label: "The tension",
    title: "Knowledge with a cost",
    text: "“Some discoveries should never be made” transforms curiosity into danger. It promises a story concerned not only with revelation, but with what revelation sets in motion.",
  },
  {
    label: "The question",
    title: "How far can time bend?",
    text: "The title places time itself under pressure and asks the reader to imagine what might happen if the most dependable rule of life were no longer fixed.",
  },
];

export default function BookPage() {
  return (
    <SitePage>
      <InteriorHero
        eyebrow="Coming soon · About the book"
        title="Some discoveries"
        accent="should never be made."
        description="Coming soon from Eric Weinstock, Bending Time enters through a fractured city, an impossible clock, and a warning about the cost of discovery."
        visual="book"
      />

      <section className="book-story section" aria-labelledby="book-story-title">
        <div className="book-story__inner shell">
          <div className="book-story__heading" data-reveal>
            <p className="eyebrow">Enter the story</p>
            <h2 id="book-story-title">When curiosity crosses a line.</h2>
          </div>
          <div className="book-story__copy" data-reveal data-delay="1">
            <p className="editorial-lede">{siteContent.book.description}</p>
            <p>
              The official cover establishes the atmosphere before a page is turned: a lone figure in motion, a city bending around him, and time looming over the scene. It is an image of urgency, scale, and a reality no longer behaving as expected.
            </p>
            <p>
              Rather than inventing unreleased plot details, this preview stays with what the book already reveals: its title, its warning, and the visual promise of a mystery shaped by time itself.
            </p>
          </div>
        </div>
      </section>

      <section className="book-world section" aria-labelledby="book-world-title">
        <Image
          className="book-world__image"
          src="/images/bending-time-city.png"
          alt="A rain-darkened city bending upward into a monumental antique clock"
          fill
          sizes="100vw"
        />
        <div className="book-world__veil" aria-hidden="true" />
        <div className="book-world__inner shell">
          <div className="book-world__heading" data-reveal>
            <p className="eyebrow">The visual world</p>
            <h2 id="book-world-title">The signals on the cover.</h2>
            <p>A reading of the book’s published visual language, without revealing or inventing the plot.</p>
          </div>
          <div className="book-world__signals">
            {storySignals.map((signal, index) => (
              <article key={signal.label} data-reveal="line" data-delay={index + 1}>
                <p>{signal.label}</p>
                <h3>{signal.title}</h3>
                <span>{signal.text}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="book-facts section" aria-labelledby="book-facts-title">
        <div className="book-facts__inner shell">
          <div data-reveal>
            <p className="eyebrow">Book information</p>
            <h2 id="book-facts-title">Coming soon.</h2>
            <p className="section-support">Bending Time is forthcoming. Its release date, editions, formats, and retailer destinations will be announced here as they are confirmed.</p>
          </div>
          <dl className="fact-list" data-reveal data-delay="1">
            {siteContent.book.details.map((detail) => (
              <div key={detail.label}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="reader-promise section" aria-labelledby="reader-promise-title">
        <div className="reader-promise__inner shell" data-reveal>
          <p className="eyebrow">For the reader</p>
          <h2 id="reader-promise-title">A mystery built around an irresistible question.</h2>
          <p>
            The strongest speculative stories begin by changing one rule and following the consequences. Bending Time announces that rule in its title, then places a warning beside it before the journey even begins.
          </p>
        </div>
      </section>

      <section className="page-cta" aria-labelledby="book-cta-title">
        <div className="page-cta__inner shell">
          <div className="page-cta__content" data-reveal>
            <p className="eyebrow">Continue exploring</p>
            <h2 id="book-cta-title">Questions before the first page?</h2>
            <p className="page-cta__copy">Find clear answers about the book, formats, availability, excerpts, events, and contacting the author.</p>
            <div className="page-cta__actions">
              <Button href="/faq">Read the FAQ</Button>
              <Button href="/contact" variant="secondary">Contact</Button>
            </div>
          </div>
          <BookCtaVisual />
        </div>
      </section>
    </SitePage>
  );
}
