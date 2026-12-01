export const siteContent = {
  author: {
    name: "Eric Weinstock",
    shortName: "EW",
    role: "Author · Screenwriter · Film producer",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "About the Book", href: "/book" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
  hero: {
    eyebrow: "Author · Screenwriter",
    title: "What lingers after the last page.",
    description:
      "The literary home of Eric Weinstock, produced screenwriter, film producer, and author of the forthcoming novel Bending Time. Across genres, his work returns to compelling characters, high stakes, and consequence.",
  },
  book: {
    label: "Coming soon · Featured novel",
    title: "Bending Time",
    tagline: "Some discoveries should never be made.",
    status: "Coming soon",
    description:
      "Coming soon, Bending Time approaches the dangerous edge of curiosity, consequence, and the unknown. Its warning, Some discoveries should never be made, opens the door to a mystery shaped by time itself.",
    details: [
      { label: "Title", value: "Bending Time" },
      { label: "Author", value: "Eric Weinstock" },
      { label: "Tagline", value: "Some discoveries should never be made" },
      { label: "Publication status", value: "Coming soon" },
      { label: "Formats", value: "To be announced" },
    ],
  },
  authorIntro: {
    title: "Character before spectacle.",
    description:
      "Eric Weinstock is a produced, award-winning screenwriter whose credits span family film, thrillers, action, and horror. Whatever the genre, he describes compelling characters as the essential thread.",
  },
  screenCredits: [
    "Arlo: The Burping Pig",
    "Blood Circus",
    "A Dangerous Date",
    "Amish Abduction",
    "Burial Ground Massacre",
    "Damon’s Revenge",
    "An Egypt Affair",
  ],
  storyNotes: [
    {
      label: "Character",
      text: "Give the audience someone worth investing in.",
      caption: "The constant across every genre",
    },
    {
      label: "Structure",
      text: "Begin with the idea, twist, or ending. Then build backward.",
      caption: "A screenwriter's architectural eye",
    },
    {
      label: "Tension",
      text: "Put recognizably human characters under real pressure.",
      caption: "Where jeopardy reveals character",
    },
  ],
} as const;
