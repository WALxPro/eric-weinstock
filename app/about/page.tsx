import type { Metadata } from "next";
import { BookCtaVisual } from "@/components/BookCtaVisual";
import { Button } from "@/components/Button";
import { ImageInterlude } from "@/components/ImageInterlude";
import { InteriorHero } from "@/components/InteriorHero";
import { SitePage } from "@/components/SitePage";

export const metadata: Metadata = {
  title: "About Eric Weinstock",
  description: "Meet Eric Weinstock, produced screenwriter, film producer, Tufts faculty member, and author of the forthcoming novel Bending Time.",
};

const creativePractice = [
  {
    label: "Character",
    title: "Give the audience someone to invest in.",
    text: "Across family film, action, thriller, and horror, Eric identifies compelling characters as the through-line and the human reason an audience stays with a story.",
  },
  {
    label: "Structure",
    title: "Treat the story as a puzzle.",
    text: "His process often begins with an idea, a twist, or an ending. From that fixed point, he works backward to create the structure that makes the moment feel inevitable.",
  },
  {
    label: "Inspiration",
    title: "Find the extraordinary inside ordinary life.",
    text: "Everyday situations and memorable, sometimes quirky people become story material when they are placed in jeopardy and the stakes begin to rise.",
  },
];

export default function AboutPage() {
  return (
    <SitePage>
      <InteriorHero
        eyebrow="About the author"
        title="The mind behind"
        accent="the stories."
        description="Eric Weinstock is a produced, award-winning screenwriter and film producer whose work crosses genres, from family film to thrillers, action, and horror. His novel Bending Time is coming soon."
        visual="portrait"
      />

      <section className="editorial-section section" aria-labelledby="about-story-title">
        <div className="editorial-grid shell">
          <p className="editorial-index" data-reveal="line">The author</p>
          <div className="editorial-copy" data-reveal>
            <p className="eyebrow">Behind the work</p>
            <h2 id="about-story-title">A storyteller across genres and disciplines.</h2>
            <p className="editorial-lede">
              Eric Weinstock has built a screen career around stories that move: family adventures, dangerous encounters, thrillers, and horror. His produced credits include <em>Arlo: The Burping Pig</em>, <em>Blood Circus</em>, <em>A Dangerous Date</em>, <em>Amish Abduction</em>, <em>Burial Ground Massacre</em>, <em>Damon’s Revenge</em>, and <em>An Egypt Affair</em>.
            </p>
            <p>
              Genre changes, but his creative center does not. Eric has described compelling characters as the thread running through his work. He often starts with an idea, twist, or ending and then works backward, approaching structure as a puzzle whose pieces must lock into place.
            </p>
            <p>
              His professional life also follows an unusual parallel path. Eric is a Clinical Assistant Professor at Tufts University School of Dental Medicine, where his areas of interest include dental ethics and endodontics. He earned his BA from Brandeis University, JD from the University of Virginia, and DMD from Tufts University.
            </p>
          </div>
          <aside className="editorial-aside" data-reveal data-delay="1">
            <span>Author profile</span>
            <p>Author of the forthcoming novel <em>Bending Time</em>. Produced screenwriter and film producer. Clinical Assistant Professor at Tufts University School of Dental Medicine.</p>
          </aside>
        </div>
      </section>

      <ImageInterlude
        image="/images/about-study.png"
        alt="A dark writer’s study with manuscript pages beneath an antique brass lamp"
        eyebrow="The writing room"
        title="An ending can be the beginning."
        description="Eric's process may begin with the final turn: an idea, a twist, or an ending vivid enough to build toward. The work then moves backward, testing character, structure, and consequence."
        notes={["Start with the central idea", "Work backward from the turn", "Let character carry the stakes"]}
        layout="right"
      />

      <section className="theme-section section" aria-labelledby="creative-lens-title">
        <div className="theme-section__inner shell">
          <div className="theme-section__heading" data-reveal>
            <p className="eyebrow">A creative lens</p>
            <h2 id="creative-lens-title">Three instincts behind the work.</h2>
            <p>Drawn from Eric’s public conversation about his screenwriting process, these principles reveal how he approaches story without disclosing the plot of <em>Bending Time</em>.</p>
          </div>
          <div className="theme-list">
            {creativePractice.map((item, index) => (
              <article className="theme-entry" key={item.label} data-reveal="line" data-delay={index + 1}>
                <p>{item.label}</p>
                <h3>{item.title}</h3>
                <span>{item.text}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pull-quote section" aria-labelledby="about-quote-title">
        <div className="pull-quote__inner shell" data-reveal>
          <p className="eyebrow">On writing</p>
          <blockquote id="about-quote-title">“The audience must invest in the character.”</blockquote>
          <p className="pull-quote__note">Eric Weinstock, in conversation with InkTip.</p>
        </div>
      </section>

      <section className="page-cta" aria-labelledby="about-cta-title">
        <div className="page-cta__inner shell">
          <div className="page-cta__content" data-reveal>
            <p className="eyebrow">The featured work</p>
            <h2 id="about-cta-title">Step inside <em>Bending Time.</em></h2>
            <p className="page-cta__copy">Explore the visual world and central questions of the forthcoming novel, then return for confirmed release updates.</p>
            <Button href="/book">About the book</Button>
          </div>
          <BookCtaVisual />
        </div>
      </section>
    </SitePage>
  );
}
