import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { FaqAccordion } from "@/components/FaqAccordion";
import { InteriorHero } from "@/components/InteriorHero";
import { SitePage } from "@/components/SitePage";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common reader questions about Eric Weinstock, the forthcoming novel Bending Time, availability, formats, excerpts, and contact.",
};

const questions = [
  {
    question: "What is Bending Time?",
    answer: "Bending Time is the forthcoming novel by Eric Weinstock. Its title, official cover, and tagline, “Some discoveries should never be made,” introduce a story shaped by time, dangerous knowledge, and consequence. The book is coming soon, with additional story and release details to be announced.",
  },
  {
    question: "Who wrote Bending Time?",
    answer: "Bending Time is written by Eric Weinstock, a produced, award-winning screenwriter and film producer. Outside storytelling, he is a Clinical Assistant Professor at Tufts University School of Dental Medicine, with interests in dental ethics and endodontics.",
  },
  {
    question: "What other work is Eric known for?",
    answer: "Eric's produced screenwriting credits span several genres and include Arlo: The Burping Pig, Blood Circus, A Dangerous Date, Amish Abduction, Burial Ground Massacre, Damon's Revenge, and An Egypt Affair.",
  },
  {
    question: "Where can I buy the book?",
    answer: "Bending Time is coming soon and is not yet listed for purchase on this website. Verified retailer links will be added to the Book page when ordering becomes available.",
  },
  {
    question: "Which formats will be available?",
    answer: "Formats and editions have not yet been announced. Confirmed print, digital, or audio options will be listed on the Book page closer to release.",
  },
  {
    question: "Can I read an excerpt?",
    answer: "An approved excerpt has not yet been provided. When one is available, it will appear on the Book page with clear context and without revealing more than the author intends.",
  },
  {
    question: "Does the website reveal the plot?",
    answer: "No. The current editorial material interprets only the published title, cover, and tagline. It does not invent characters, settings, or plot points that have not been approved by the author.",
  },
  {
    question: "Are signed copies or appearances available?",
    answer: "There is no confirmed signed-copy, event, or appearance program at this time. If signings, readings, interviews, or public events are announced, verified details will be published here.",
  },
  {
    question: "Can I invite Eric to an event or interview?",
    answer: "Yes, the Contact page includes a dedicated inquiry type for media, interviews, events, and appearances. Message delivery will be enabled as soon as an approved contact destination is configured.",
  },
  {
    question: "How can readers stay informed?",
    answer: "Return to this website for verified updates. A newsletter has not been added because no subscription service or privacy workflow is configured yet.",
  },
];

export default function FAQPage() {
  return (
    <SitePage>
      <InteriorHero
        eyebrow="Frequently asked questions"
        title="What readers"
        accent="want to know."
        description="Clear answers about the forthcoming novel Bending Time, Eric's screen work, availability, formats, excerpts, events, and correspondence, without guesswork or invented details."
        visual="question"
      />

      <section className="faq-section section" aria-labelledby="faq-title">
        <div className="faq-section__inner shell">
          <div className="faq-section__intro" data-reveal>
            <p className="eyebrow">Reader desk</p>
            <h2 id="faq-title">Straight answers, thoughtfully stated.</h2>
            <p><em>Bending Time</em> is coming soon. Confirmed release, format, and retailer details will be added here without speculation.</p>
          </div>
          <div className="faq-section__content">
            <FaqAccordion items={questions} />
            <aside className="faq-contact" data-reveal>
              <div>
                <p>Still need an answer?</p>
                <span>For reader messages, media requests, or event inquiries, use the contact desk.</span>
              </div>
              <Button href="/contact" variant="secondary">Contact Eric</Button>
            </aside>
          </div>
        </div>
      </section>
    </SitePage>
  );
}
