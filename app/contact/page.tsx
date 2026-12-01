import type { Metadata } from "next";
import { InteriorHero } from "@/components/InteriorHero";
import { SitePage } from "@/components/SitePage";

export const metadata: Metadata = {
  title: "Contact Eric Weinstock",
  description: "Contact author and screenwriter Eric Weinstock about the forthcoming novel Bending Time, reader correspondence, film, media, interviews, and events.",
};

export default function ContactPage() {
  return (
    <SitePage>
      <InteriorHero
        eyebrow="Contact"
        title="Begin a"
        accent="conversation."
        description="A dedicated desk for reader messages, questions about Bending Time, film and screenwriting correspondence, media requests, and event invitations."
        visual="contact"
      />

      <section className="contact-section section" aria-labelledby="contact-title">
        <div className="contact-section__form shell">
          <header className="contact-form__heading" data-reveal>
            <p className="eyebrow">Correspondence</p>
            <h2 id="contact-title">Send a message.</h2>
            <p>
              Choose the inquiry type that best matches your message and include any useful dates or context.
            </p>
          </header>

          <form className="contact-form" data-reveal data-delay="1">
            <div className="form-field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" autoComplete="name" placeholder="Your name" required />
            </div>
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
            </div>
            <div className="form-field">
              <label htmlFor="subject">Inquiry type</label>
              <select id="subject" name="subject" defaultValue="" required>
                <option value="" disabled>Select an inquiry</option>
                <option value="reader">Reader message</option>
                <option value="media">Media or interview</option>
                <option value="event">Event or appearance</option>
                <option value="professional">Professional inquiry</option>
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={7} placeholder="Tell us what you are writing about, including any relevant dates or context." required />
            </div>
            <button className="button button--primary form-submit" type="submit" disabled>
              Send message
            </button>
          </form>
        </div>
      </section>
    </SitePage>
  );
}
