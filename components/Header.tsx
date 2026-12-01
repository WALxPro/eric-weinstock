"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/Button";
import { siteContent } from "@/content/site";

function NavLinks({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();

  return (
    <>
      {siteContent.navigation.map((item) => (
        <Link
          aria-current={pathname === item.href ? "page" : undefined}
          className={`${mobile ? "mobile-nav__link" : "site-nav__link"}${pathname === item.href ? " is-active" : ""}`}
          href={item.href}
          key={item.href}
          scroll
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}

export function Header() {
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    let frameId = 0;

    const updateHeader = () => {
      setIsCompact(window.scrollY > 48);
      frameId = 0;
    };

    const handleScroll = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(updateHeader);
    };

    updateHeader();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <header className={`site-header${isCompact ? " site-header--compact" : ""}`}>
      <div className="site-header__inner shell">
        <Link className="wordmark" href="/" scroll aria-label={`${siteContent.author.name}, home`}>
          <Image
            className="site-logo"
            src="/images/eric-weinstock-logo.svg"
            alt=""
            width={420}
            height={96}
            priority
          />
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          <NavLinks />
        </nav>

        {/* <Button className="site-header__cta" href="/book">Coming soon</Button> */}

        <details className="mobile-nav">
          <summary aria-label="Open navigation menu">
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </summary>
          <nav className="mobile-nav__panel" aria-label="Mobile navigation">
            <NavLinks mobile />
            {/* <Button href="/book">Coming soon</Button> */}
          </nav>
        </details>
      </div>
    </header>
  );
}
