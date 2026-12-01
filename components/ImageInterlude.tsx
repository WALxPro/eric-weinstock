import Image from "next/image";

type ImageInterludeProps = {
  alt: string;
  description: string;
  eyebrow: string;
  image: string;
  layout?: "left" | "right" | "center";
  notes?: readonly string[];
  title: string;
};

export function ImageInterlude({
  alt,
  description,
  eyebrow,
  image,
  layout = "left",
  notes = [],
  title,
}: ImageInterludeProps) {
  return (
    <section className={`image-interlude image-interlude--${layout}`} aria-label={eyebrow}>
      <Image
        className="image-interlude__image"
        src={image}
        alt={alt}
        fill
        sizes="100vw"
      />
      <div className="image-interlude__veil" aria-hidden="true" />
      <div className="image-interlude__frame" aria-hidden="true" />
      <div className="image-interlude__inner shell">
        <div className="image-interlude__copy" data-reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          <p>{description}</p>
          {notes.length ? (
            <ul>
              {notes.map((note) => <li key={note}>{note}</li>)}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
