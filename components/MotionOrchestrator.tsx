"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function MotionOrchestrator() {
  const pathname = usePathname();

  useEffect(() => {
    const resetScroll = () => window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    resetScroll();
    const frameId = window.requestAnimationFrame(resetScroll);

    return () => window.cancelAnimationFrame(frameId);
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const revealElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    root.classList.add("motion-ready");

    if (reducedMotion.matches) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return () => root.classList.remove("motion-ready");
    }

    const elementsInView = revealElements.filter((element) => {
      const bounds = element.getBoundingClientRect();
      const isInInitialView = bounds.top < window.innerHeight * 1.1 && bounds.bottom > 0;

      if (isInInitialView) element.classList.add("is-visible");
      return !isInInitialView;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10%", threshold: 0.12 },
    );

    elementsInView.forEach((element) => observer.observe(element));

    const tiltCleanups = Array.from(
      document.querySelectorAll<HTMLElement>("[data-tilt]"),
    ).map((element) => {
      const handleMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        element.style.setProperty("--tilt-x", `${x * 5}deg`);
        element.style.setProperty("--tilt-y", `${y * -5}deg`);
        element.style.setProperty("--glow-x", `${(x + 0.5) * 100}%`);
        element.style.setProperty("--glow-y", `${(y + 0.5) * 100}%`);
      };

      const handleLeave = () => {
        element.style.setProperty("--tilt-x", "0deg");
        element.style.setProperty("--tilt-y", "0deg");
        element.style.setProperty("--glow-x", "50%");
        element.style.setProperty("--glow-y", "50%");
      };

      element.addEventListener("pointermove", handleMove);
      element.addEventListener("pointerleave", handleLeave);

      return () => {
        element.removeEventListener("pointermove", handleMove);
        element.removeEventListener("pointerleave", handleLeave);
      };
    });

    return () => {
      observer.disconnect();
      tiltCleanups.forEach((cleanup) => cleanup());
      root.classList.remove("motion-ready");
    };
  }, [pathname]);

  return null;
}
