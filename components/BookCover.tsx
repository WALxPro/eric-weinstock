import Image from "next/image";

type BookCoverProps = {
  compact?: boolean;
};

export function BookCover({ compact = false }: BookCoverProps) {
  return (
    <div
      className={`book-cover ${compact ? "book-cover--compact" : ""}`.trim()}
      data-tilt
    >
      <Image
        className="book-cover__image"
        src="/images/Bending Time Book Cover.webp"
        alt="Bending Time by Eric Weinstock book cover"
        fill
        priority={compact}
        sizes={compact ? "260px" : "(max-width: 760px) 75vw, 354px"}
      />
    </div>
  );
}
