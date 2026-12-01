1. Mission
Build a premium, cinematic, dark editorial website for an author and their books. The website must establish the author's identity, communicate the emotional or intellectual appeal of the books, and make purchasing and contacting the author effortless. It should feel like a bespoke literary website, not a generic SaaS landing page or a marketplace template.

Treat this file as persistent project guidance. Read it before implementing any page or modifying the UI. Preserve existing functionality, approved content, and project conventions unless explicitly instructed otherwise.
2. Reference websites
Use these as creative references, not templates to reproduce:
- https://www.authorjaniceflowers.com/ — book-led introduction, author biography, synopsis, thematic highlights, reader praise, retailer links and closing purchase CTA.
- https://www.authordenisegholson.com/ — supplied author-site reference; inspect the actual rendered website if browser access is available before extracting visual patterns.
- https://www.thepersistentpreposition.com/ — narrative-led hero, book and author introductions, subject-specific storytelling sections, endorsements and newsletter.
- https://www.authorjohnrhoads.com/ — supplied author-site reference; inspect the actual rendered website if browser access is available before extracting visual patterns.
The first and third sites' content structures were reviewed; the second and fourth did not expose readable page content during preparation of this guide. Do not claim their specific visual characteristics without inspecting them. The dark visual direction below is the requested original design direction, not a claim about the references' exact appearance.

Borrow editorial pacing, narrative structure, clear purchase paths and the balance of imagery and typography. Never copy another author's text, images, logos, or exact layouts. Adapt the design to the actual author's genre, book cover and supplied assets.
3. Design direction
- Dark, sophisticated, literary, cinematic, restrained and timeless.
- Black is the dominant background, antique gold (#8C7441) the signature accent, and white the primary text color.
- Use full-bleed imagery selectively, generous negative space, elegant serif headlines, fine rules and asymmetric editorial compositions.
- Give each section a deliberate composition; alternate image-led, text-led and immersive sections rather than repeating identical two-column blocks.
- Prefer authentic book covers, author portraits and genre-appropriate atmospheric photography. Preserve actual book-cover artwork and legibility.
- Avoid generic dashboard cards, excessive rounded rectangles, neon glows, rainbow gradients, glassmorphism, gratuitous badges, excessive icons and decorative clutter.
- Avoid an all-gold interface. Gold should guide attention, not compete with content.
Design tokens
Use CSS custom properties or the project's existing token system. These are starting defaults:
:root {
  color-scheme: dark;
  --bg: #000000;
  --surface: #101010;
  --surface-raised: #171717;
  --gold: #8C7441;
  --gold-hover: #A58C56;
  --gold-readable: #C4AB73;
  --text: #FFFFFF;
  --text-secondary: #C5C5C5;
  --text-muted: #A3A3A3;
  --border: #303030;
  --border-gold: rgba(140, 116, 65, .38);
  --font-display: 'Cormorant Garamond', Georgia, serif;
  --font-body: 'Inter', Arial, sans-serif;
  --container: 1280px;
  --gutter: clamp(20px, 5vw, 72px);
  --section-space: clamp(64px, 9vw, 128px);
  --radius: 4px;
}
The exact gold is the brand color. Use black text on solid brand-gold buttons; verify contrast for the actual font and background. White text on #8C7441 does not meet WCAG AA for normal-sized text. Use the lighter gold token for small accent text on dark raised surfaces when needed. Check all combinations, including hover and focus states.
Typography
- Display: Cormorant Garamond (500–600), or Playfair Display as an alternative if appropriate to genre. Body: Inter (400–500). Choose one pairing and use consistently.
- H1: clamp(44px, 6.5vw, 88px), line-height 1.02–1.12.
- H2: clamp(34px, 4.5vw, 60px), line-height 1.1–1.2.
- H3: 24–32px; body: 16–18px, line-height 1.65–1.8.
- Eyebrows: 11–13px, medium weight, tracked uppercase; use sparingly.
- Keep paragraphs around 55–75 characters per line. Do not center long prose or use ultra-thin fonts.
- Prefer self-hosted/subset fonts or framework font optimization with appropriate fallbacks.
Layout and components
Use a consistent max-width container, a flexible 12-column desktop grid, and a 4/8px spacing rhythm. Use small corner radii (0–6px) and subtle shadows only where justified. Primary buttons: solid gold, black label, minimum 48px height. Secondary buttons: transparent with a gold outline or simple editorial text link. Use visible hover and keyboard focus states. Use the same header, footer, buttons and typography system throughout.
4. Information architecture
Default routes, adapted to the existing routing system:
Route	Purpose
/	Author and featured-book landing page
/about	Full author biography and writing journey
/books	Books catalog or featured-book detail for a single-book author
/books/[slug]	Individual book detail when multiple titles warrant it
/faq	Genuine reader and purchase questions
/contact	Reader, media and event inquiries
/privacy	Accurate privacy notice when collecting information
Optional: /events, /media, /blog or /press only when real content exists. Do not build empty pages merely to fill navigation. For one book, use a simple About the Book navigation link rather than a redundant catalog and detail route.
5. Homepage blueprint
1. Header: author wordmark or supplied logo, Home, About the Author, About the Book / Books, FAQ, Contact and one prominent Buy the Book CTA. Use a discreet dark header; a transparent overlay is acceptable only with adequate contrast. Provide an accessible mobile menu.
2. Hero: cinematic dark backdrop, subtle black overlay, author name or featured-book title as the H1, concise hook, brief description and two clear actions (Buy the Book and Explore the Book). Place the actual cover or approved author imagery opposite the text. Keep the title and CTA visible without forcing a fixed viewport height. Avoid fake book covers and oversized empty hero areas.
3. Retailer availability: compact strip of verified retailer links or logos with appropriate permissions. Only list stores that actually carry the book.
4. Featured book / synopsis: large cover, short hook, meaningful description and purchase link. Use an elegant split layout with visual breathing room; include genre, format or publication details only if known.
5. About the Author: authentic portrait, short biography, personal writing motivation and Read Full Bio link. Use a composition different from the previous section.
6. Inside the story: editorial feature highlighting the book's actual themes, characters, setting, research or reader benefits, depending on genre. Use a full-width atmospheric image or carefully composed columns. Do not force generic feature cards onto literary content.
7. Excerpt or author note: a supplied passage, meaningful quote or personal message in an elegant typographic treatment. Never invent a quotation attributed to the author.
8. Reader praise: verified endorsements, reviews or testimonials only. Show attribution and permission where needed. Omit the section if no approved reviews exist; do not fabricate star ratings.
9. Closing CTA: compelling book-related headline, a short sentence and direct purchase button. Optionally include a newsletter if a functioning subscription service is configured.
10. Footer: author identity, short description, navigation, verified retailer and social links, privacy link when relevant, and copyright. Add agency credit only if requested.
This is a flexible narrative sequence, not a rigid section count. Merge or omit sections when content is insufficient. Do not repeat the same copy between sections.
6. Interior pages
- About: editorial portrait-led introduction, verified biography, writing journey, inspiration, relevant credentials and book CTA. Use readable prose rather than a resume-style wall of cards.
- Book detail: cover, title, subtitle, author, synopsis, verified retailer links, formats/ISBN where supplied, approved excerpt and genuine reviews. Maintain a clear purchase path near the top and bottom.
- FAQ: accessible accordion with actual questions, keyboard support, expanded-state indicators and useful answers. Avoid speculative claims about shipping, availability or signed copies.
- Contact: concise introduction, relevant contact details and a form with name, email, subject and message. Include labels, validation, loading, success and error states. If submission is not configured, do not pretend it works; document the missing integration.
- Keep interior heroes more compact than the homepage, using the same dark editorial language.
7. Imagery and motion
- Use supplied imagery first. If assets are missing, use clearly identified local development placeholders and record what needs replacement. Never hotlink reference-site assets or substitute a fabricated author portrait.
- Keep imagery genre-appropriate and avoid generic stock-photo compositions. Use subtle dark overlays, not filters that obscure faces or book covers.
- Preserve book-cover aspect ratios and use object-fit: contain where necessary. Specify image dimensions to prevent layout shifts; optimize photo assets as WebP/AVIF where appropriate.
- Motion should enhance reading: optional 180–300ms button transitions and subtle 400–650ms section reveals. Avoid scroll hijacking, forced parallax, autoplay audio, constant marquees and distracting effects.
- Respect prefers-reduced-motion; ensure content remains visible if JavaScript or animations fail.
8. Responsive and accessibility requirements
- Mobile-first; test at 320, 375/390, 768, 1024 and 1440px widths. Also inspect ultrawide layout.
- Stack split layouts thoughtfully on mobile, with the title and purchase action early. Avoid horizontal overflow, clipped headings and distorted imagery.
- Keep touch targets at least 44px where practical, comfortable spacing and an easy-to-dismiss mobile menu.
- Target WCAG 2.2 AA: semantic landmarks, logical heading order, one clear H1, meaningful alt text, accessible names, keyboard navigation, skip link, visible focus, and sufficient contrast (4.5:1 normal text; 3:1 large text and applicable non-text controls).
- Use anchors for navigation and buttons for actions. Accordions and menus must expose their actual state. Forms must provide accessible error and status messages.
9. Implementation rules
- Inspect the repository, package manifest, existing components, assets and content before coding. Retain the current framework and dependencies unless a change is explicitly justified.
- For an empty project, Next.js App Router, TypeScript and either Tailwind CSS or CSS modules are reasonable defaults; use one coherent styling approach. Do not migrate an existing WordPress or other project just to match these defaults.
- Keep shared UI reusable: Header, Footer, Button, SectionHeading, BookCover, RetailerLinks, AuthorIntro, Quote and FAQ where useful. Avoid unnecessary abstraction.
- Keep author data, book metadata, retailer URLs and social links in a central content source or existing CMS. Avoid duplicating values across pages. Render missing optional content conditionally.
- Prefer server-rendered/static content where suitable; only use client JavaScript for real interactions. Avoid new dependencies for simple CSS effects.
- Validate forms server-side, protect submissions from abuse, keep secrets in environment variables and never expose private API keys. Do not add tracking or collect newsletter information without the required configuration and disclosures.
- Do not invent author names, biographies, book titles, awards, ISBNs, reviews, links or publishing claims. Use explicit placeholders only during development and flag them before launch.
- No nonfunctional links, fake form submissions, empty hrefs or silent errors. Do not change approved content or external integrations without permission.
10. SEO and performance
- Add unique page titles, descriptions, canonical URLs when the production domain is known, Open Graph metadata, favicon and social preview images.
- Generate a sitemap and robots rules appropriate to deployment. Prevent unintended indexing of staging environments.
- Use valid JSON-LD for Person, Book and WebSite as applicable, based on verified metadata; never invent review markup or ratings.
- Optimize the hero image, reserve media dimensions, lazy-load below-fold imagery and avoid unnecessary JavaScript or heavy animation libraries.
- Aim for good Core Web Vitals: LCP <= 2.5s, INP <= 200ms and CLS <= 0.1 at the 75th percentile when field data is available. Lab measurements are diagnostic, not proof of field performance.
11. Agent workflow and definition of done
Before editing: identify the current framework, available assets, author/book content, target page and existing design system. Record assumptions and missing inputs; proceed with reversible defaults when safe.

During implementation: build shared tokens and components, establish the homepage hierarchy, implement interior pages, then refine responsive behavior and interactions. For existing sites, make scoped changes and preserve behavior. Use the reference sites for inspiration only.

Before reporting completion:
- [ ] Brand palette is consistent; exact #8C7441 is present as the signature accent.
- [ ] Design reads as a premium literary website, not a SaaS template.
- [ ] Book covers, portraits and content are authentic or clearly marked development placeholders.
- [ ] Typography, spacing, image crops and hierarchy are consistent across pages.
- [ ] Mobile and desktop layouts have been inspected; no horizontal overflow.
- [ ] Keyboard navigation, contrast, reduced motion and form states have been checked.
- [ ] Navigation, retailer links and actual integrations work, or missing configuration is documented.
- [ ] Existing build, lint, type checks and tests have been run where available.
- [ ] Browser screenshots have been inspected where browser tooling is available; do not claim visual verification if not performed.
- [ ] SEO metadata is present and no invented marketing claims or placeholder links remain for production.
Report the files changed, implemented behavior, checks actually run, unresolved issues and any assumptions. Do not claim tests, integrations or deployments succeeded without evidence. Do not commit, push or deploy unless requested.
12. Final design principle
Every page should feel like an invitation into the author's world. The book and its story are the primary visual and emotional focus; black, antique gold, white, typography and imagery should support that focus rather than compete with it.
