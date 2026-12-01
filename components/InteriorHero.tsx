import Image from "next/image";
import { AmbientMotion } from "@/components/AmbientMotion";
import { BookCover } from "@/components/BookCover";

type InteriorHeroProps = {
  accent?: string;
  description: string;
  eyebrow: string;
  title: string;
  visual?: "portrait" | "book" | "question" | "contact";
};

export function InteriorHero({
  accent,
  description,
  eyebrow,
  title,
  visual = "question",
}: InteriorHeroProps) {
  const atmosphereByVisual = {
    portrait: "/images/atmosphere-placeholder.png",
    book: "/images/bending-time-city.png",
    question: "/images/atmosphere-placeholder.png",
    contact: "/images/atmosphere-placeholder.png",
  } as const;

  return (
    <section className={`interior-hero interior-hero--${visual}`} id="top">
      <Image
        className="interior-hero__atmosphere"
        src={atmosphereByVisual[visual]}
        alt=""
        fill
        priority
        sizes="100vw"
      />
      <div className="interior-hero__veil" aria-hidden="true" />
      <AmbientMotion />

      <div className="interior-hero__inner shell">
        <div className="interior-hero__copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>
            <span>{title}</span>
            {accent ? <em>{accent}</em> : null}
          </h1>
          <p>{description}</p>
        </div>

        <div className="interior-hero__visual">
          {visual === "portrait" ? (
            <div className="interior-portrait">
              <Image
                src="/images/Eric Weinstock.webp"
                alt="Portrait of author Eric Weinstock"
                fill
                priority
                sizes="(max-width: 760px) 88vw, 38vw"
              />
              <span>Eric Weinstock · Author</span>
            </div>
          ) : null}

          {visual === "book" ? (
            <div className="interior-book">
              <BookCover />
              <p>Bending Time · Coming soon</p>
            </div>
          ) : null}

          {visual === "question" ? (
            <div className="interior-editorial-image">
              <Image
                src="/images/faq-clockwork.png"
                alt="Antique brass clockwork emerging from black shadow"
                fill
                priority
                sizes="(max-width: 760px) 88vw, 38vw"
              />
              <span aria-hidden="true">?</span>
              <p>Answers, clearly stated</p>
            </div>
          ) : null}

          {visual === "contact" ? (
            <div className="interior-editorial-image interior-editorial-image--contact">
              <Image
                src="/images/contact-correspondence.png"
                alt="A letter sheet, black envelope, and fountain pen on a dark desk"
                fill
                priority
                sizes="(max-width: 760px) 88vw, 38vw"
              />
              <span aria-hidden="true">✦</span>
              <p>Begin a conversation</p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
