import Image from "next/image";
import { AmbientMotion } from "@/components/AmbientMotion";
import { BookCover } from "@/components/BookCover";
import { BookCtaVisual } from "@/components/BookCtaVisual";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { SectionHeading } from "@/components/SectionHeading";
import { siteContent } from "@/content/site";
import { TrailerSection } from "@/components/TrailerSection";
export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />

      <main id="main-content">
        {/* <section className="hero" id="top" aria-labelledby="hero-title">
          <Image
            className="hero__image"
            src="/images/atmosphere-placeholder.png"
            alt="Abstract black atmosphere crossed by a muted antique-gold light"
            fill
            priority
            sizes="100vw"
          />
          <div className="hero__veil" aria-hidden="true" />
          <div className="hero__grain" aria-hidden="true" />
          <AmbientMotion />

          <div className="hero__inner shell">
            <div className="hero__copy" data-reveal="hero-copy">
              <p className="eyebrow">{siteContent.hero.eyebrow}</p>
              <h1 id="hero-title">
                <span>What lingers</span>
                <em>after the last page.</em>
              </h1>
              <p className="hero__description">{siteContent.hero.description}</p>
              <div className="hero__actions">
                <Button href="/book">Discover the work</Button>
                <Button href="/about" variant="secondary">About the Author</Button>
              </div>
            </div>

            <div className="hero__stage" data-reveal="visual" data-delay="2">
              <div className="hero__portrait-aura" aria-hidden="true" />
              <Image
                className="hero__portrait"
                src="/images/Eric Weinstock.webp"
                alt="Eric Weinstock, author of Bending Time"
                fill
                priority
                sizes="(max-width: 760px) 88vw, 44vw"
              />
              <div className="hero__book" aria-label="Featured Bending Time book cover">
                <BookCover  />
                <p>Bending Time · Coming soon</p>
              </div>
              <p className="hero__name" aria-hidden="true">
                <span>Eric</span>
                <span>Weinstock</span>
              </p>
            </div>

            <p className="hero__art-note">Official author portrait · Bending Time</p>
          </div>
        </section> */}
        <section className="hero" id="top" aria-labelledby="hero-title">
  <Image
    className="hero__image"
    src="/images/atmosphere-placeholder.png"
    alt="Abstract black atmosphere crossed by a muted antique-gold light"
    fill
    priority
    sizes="100vw"
  />
  <div className="hero__veil" aria-hidden="true" />
  <div className="hero__grain" aria-hidden="true" />
  <AmbientMotion />

  <div className="hero__inner shell">
    <div className="hero__copy" data-reveal="hero-copy">
      <p className="eyebrow">{siteContent.book.label}</p>
      <h1 id="hero-title">
        <span>What lingers</span>
        <em>after the last page.</em>
      </h1>
      <p className="hero__description">{siteContent.hero.description}</p>

      <p className="hero__feature">
        <span>New novel </span>
        <strong>{siteContent.book.title}</strong>
        <em>{siteContent.book.tagline}</em>
      </p>

      <div className="hero__actions">
        <Button href="/book">Discover Bending Time</Button>
        <Button href="/#trailer" variant="secondary">Watch the trailer</Button>
      </div>
    </div>

    <div className="hero__stage" data-reveal="visual" data-delay="2">
      <div className="hero__portrait-aura" aria-hidden="true" />

      <div className="hero__time" aria-hidden="true">
        <span className="hero__time-ring" />
        <span className="hero__time-ticks" />
        <span className="hero__time-hand" />
        <span className="hero__time-hand hero__time-hand--slow" />
      </div>

      <div className="hero__cover">
        <BookCover />
      </div>

      <p className="hero__book-caption">
        {/* <span>{siteContent.book.status}</span> */}
        <strong>{siteContent.book.title}</strong>
      </p>
    </div>

    <p className="hero__art-note">{siteContent.book.title} · {siteContent.book.tagline}</p>
  </div>
</section>

        <section className="availability" aria-label="Publication availability">
          <div className="availability__inner shell" data-reveal="line">
            <p>{siteContent.book.status}</p>
            <div className="availability__rule" aria-hidden="true" />
            <span>Bending Time is on the way. Release details, formats, and retailer links will be announced here.</span>
          </div>
        </section>

        <section className="book-section section" id="book" aria-labelledby="book-title">
          <div className="book-section__inner shell">
            <div className="book-section__visual" data-reveal="visual">
              <span className="book-section__index" aria-hidden="true">The work</span>
              <BookCover />
            </div>

            <div className="book-section__copy" data-reveal data-delay="1">
              <p className="eyebrow">{siteContent.book.label}</p>
              <h2 id="book-title">{siteContent.book.title}</h2>
              <p className="book-section__tagline">{siteContent.book.tagline}</p>
              <p className="book-section__lead">{siteContent.book.description}</p>
              <ul className="book-details" aria-label="Book information">
                {siteContent.book.details.map((detail) => (
                  <li key={detail.label}>
                    <span>{detail.label}</span>
                    <em>{detail.value}</em>
                  </li>
                ))}
              </ul>
              <Button href="/book" variant="text">Explore the book</Button>
            </div>
          </div>
        </section>

        <section className="screen-work section" aria-labelledby="screen-work-title">
          <div className="screen-work__inner shell">
            <div className="screen-work__intro" data-reveal>
              <p className="eyebrow">Beyond the novel</p>
              <h2 id="screen-work-title">Stories built<br />for the screen.</h2>
              <p>
                Before <em>Bending Time</em>, Eric built a produced screenwriting career across genres. His work moves from family adventure to thriller, action, and horror while keeping character at the center.
              </p>
              <Button href="/about" variant="text">Explore Eric’s story</Button>
            </div>

            <p className="screen-work__range" data-reveal="line">
              <span>Across the work</span>
              <strong>Different worlds.<br />One human thread.</strong>
            </p>

            <div className="screen-work__credits">
              <p className="screen-work__credits-label" data-reveal="line">Selected produced credits</p>
              <ul aria-label="Selected produced screenwriting credits">
                {siteContent.screenCredits.map((credit, index) => (
                  <li key={credit} data-reveal="line" data-delay={(index % 3) + 1}>
                    <strong>{credit}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="author-section section" id="author" aria-labelledby="author-title">
          <div className="author-section__inner shell">
            <div className="author-portrait" data-reveal="visual" data-tilt>
              <div className="author-portrait__orbital" aria-hidden="true" />
              <Image
                className="author-portrait__image"
                src="/images/Eric Weinstock.webp"
                alt="Portrait of author Eric Weinstock"
                fill
                sizes="(max-width: 760px) calc(100vw - 40px), 58vw"
              />
              <div className="author-portrait__caption">
                <span>The author</span>
                <strong>Eric Weinstock</strong>
              </div>
            </div>

            <div className="author-section__copy" data-reveal data-delay="1">
              <SectionHeading
                eyebrow="The author"
                title={siteContent.authorIntro.title}
                description={siteContent.authorIntro.description}
              />
              <div className="author-section__aside">
                <span className="author-section__initial">E</span>
                <p>
                  Away from the page and screen, Eric is a Clinical Assistant Professor at Tufts University School of Dental Medicine, with interests in dental ethics and endodontics.
                </p>
              </div>
              <Button href="/about" variant="secondary">Read about the author</Button>
            </div>
          </div>
        </section>

        <TrailerSection />

        <section className="inside-section section" id="inside" aria-labelledby="inside-title">
          <Image
            className="inside-section__image"
            src="/images/atmosphere-placeholder.png"
            alt=""
            fill
            sizes="100vw"
          />
          <div className="inside-section__overlay" aria-hidden="true" />
          <AmbientMotion variant="story" />
          <div className="inside-section__inner shell">
            <div className="inside-section__heading" data-reveal>
              <p className="eyebrow">Inside the work</p>
              <h2 id="inside-title">Every story has<br />a hidden architecture.</h2>
            </div>

            <div className="story-notes">
              {siteContent.storyNotes.map((note, index) => (
                <article className="story-note" key={note.label} data-reveal="line" data-delay={index + 1}>
                  <p>{note.label}</p>
                  <h3>{note.text}</h3>
                  <span>{note.caption}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="author-note section" id="author-note" aria-labelledby="author-note-title">
          <div className="author-note__inner shell" data-reveal>
            <p className="author-note__label">On writing · Eric Weinstock</p>
            <blockquote id="author-note-title">
              “The audience must invest in the character.”
            </blockquote>
            <p className="author-note__disclaimer">From Eric Weinstock’s conversation with InkTip about craft, genre, and An Egypt Affair.</p>
          </div>
        </section>

        <section className="closing-cta" aria-labelledby="closing-title">
          <div className="closing-cta__inner shell">
            <div className="closing-cta__content" data-reveal>
              <p className="eyebrow">Coming soon</p>
              <h2 id="closing-title"><em>Bending Time</em><br />is on the horizon.</h2>
              <p>
                Explore the world of the novel now, and return here for confirmed release, format, and retailer announcements.
              </p>
              <Button href="/book">Preview Bending Time</Button>
            </div>
            <BookCtaVisual />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
