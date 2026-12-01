import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner shell">
        <div className="site-footer__brand">
          <Link
            className="wordmark wordmark--footer"
            href="/"
            scroll
            aria-label={`${siteContent.author.name}, home`}
          >
            <Image
              className="site-logo"
              src="/images/eric-weinstock-logo.svg"
              alt=""
              width={420}
              height={96}
            />
          </Link>
          <p className="site-footer__note">{siteContent.authorIntro.description}</p>
        </div>

        <nav className="site-footer__col" aria-label="Footer navigation">
          <p className="site-footer__label">Explore</p>
          <ul className="site-footer__list">
            {siteContent.navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} scroll>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <section className="site-footer__col site-footer__book" aria-labelledby="site-footer-book-title">
          <p className="site-footer__label">{siteContent.book.label}</p>
          <h2 id="site-footer-book-title">{siteContent.book.title}</h2>
          <p className="site-footer__book-tagline">{siteContent.book.tagline}</p>
          <Link className="site-footer__book-link" href="/book" scroll>
            Discover the book <span aria-hidden="true">→</span>
          </Link>
        </section>
      </div>

      <div className="site-footer__bottom">
        <p className="site-footer__watermark" aria-hidden="true">
          {siteContent.author.name}
        </p>
        <p className="site-footer__copyright shell">
          © {siteContent.author.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}