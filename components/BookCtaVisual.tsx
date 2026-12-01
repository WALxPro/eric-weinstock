import { BookCover } from "@/components/BookCover";

export function BookCtaVisual() {
  return (
    <div className="book-cta-visual" data-reveal="visual" data-delay="1">
      <div className="book-cta-visual__orbit" aria-hidden="true" />
      <div className="book-cta-visual__cover">
        <BookCover />
      </div>
      <p className="book-cta-visual__caption">
        <span>Forthcoming novel</span>
        <strong>Bending Time</strong>
      </p>
    </div>
  );
}
