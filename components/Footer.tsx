import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner shell">
        <Link className="wordmark wordmark--footer" href="/" scroll aria-label={`${siteContent.author.name}, home`}>
          <Image
            className="site-logo"
            src="/images/eric-weinstock-logo.svg"
            alt=""
            width={420}
            height={96}
          />
        </Link>

        <p className="site-footer__note">
          Author, produced screenwriter, and film producer. Featuring Bending Time, coming soon.
        </p>

        <nav className="site-footer__nav" aria-label="Footer navigation">
          {siteContent.navigation.map((item) => (
            <Link href={item.href} key={item.href} scroll>{item.label}</Link>
          ))}
        </nav>

        <p className="site-footer__copyright">
          © {siteContent.author.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
