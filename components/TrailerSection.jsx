"use client";

import { useState } from "react";
import { siteContent } from "@/content/site";

const VIDEO_ID = "5FJeI9M5ZgE";

export function TrailerSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="trailer-section section" id="trailer" aria-labelledby="trailer-title">
      <div className="trailer-section__inner shell">
        <div className="trailer-section__heading" data-reveal="line">
          <p className="eyebrow">Official trailer</p>
          <h2 id="trailer-title">{siteContent.book.title}</h2>
          <p className="trailer-section__tagline">{siteContent.book.tagline}</p>
        </div>

        <div className="trailer-frame" data-reveal="visual" data-delay="1">
          {playing ? (
            <iframe
              className="trailer-frame__video"
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
              title={`${siteContent.book.title} official trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className="trailer-frame__poster"
              onClick={() => setPlaying(true)}
              aria-label={`Play ${siteContent.book.title} trailer`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                alt=""
                loading="lazy"
              />
              <span className="trailer-frame__play" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span className="trailer-frame__label">Watch the trailer</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}