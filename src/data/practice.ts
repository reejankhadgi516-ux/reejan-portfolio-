export const practices = {
  design: {
    path: "/graphic-design", title: "Graphic design from Kathmandu, Nepal.",
    seoTitle: "Graphic Designer in Kathmandu, Nepal",
    description: "Explore Reejan Khadgi's graphic design portfolio: social media artwork, campaign graphics, featured images and personal visual experiments from Kathmandu, Nepal.",
    introduction: "I work with imagery, typography and composition to make ideas clear. This collection brings together social media designs, seasonal artwork, featured images and personal graphic explorations. Each case study explains the contribution shown.",
    scope: ["Social media posts and campaign graphics", "Article thumbnails and featured images", "Seasonal brand communication", "Personal typography and poster explorations"],
    questions: [
      { question: "What kind of design work is shown here?", answer: "The collection includes Bytecode Developers social designs, featured-image work for Halkhabarnews and personal pieces such as Golden Hours. Company work is credited by its actual scope; it does not imply ownership of the brand or every asset on its website." },
      { question: "What should I include in a project enquiry?", answer: "Share the purpose, audience, required formats, available brand assets and deadline. We can then discuss a suitable scope, deliverables and revision process." },
    ],
  },
  cms: {
    path: "/cms-content-management", title: "Content, thoughtfully published.",
    seoTitle: "CMS & Website Content Management in Nepal",
    description: "CMS publishing and website content management by Reejan Khadgi in Kathmandu, Nepal. View jobs content, travel pages and website publishing contributions.",
    introduction: "My CMS work focuses on keeping existing websites organised and readable. It includes publishing jobs content, preparing featured images, updating website copy and supporting detailed travel pages. The work sits within existing websites and team workflows.",
    scope: ["Article and website content publishing", "Page formatting, headings and image placement", "Travel and tour content updates", "Content reviews and SEO support"],
    questions: [
      { question: "Which publishing contexts are represented?", answer: "The portfolio includes content contributions associated with Bytecode Developers, Halkhabarnews, Boundless Adventure and Himalaya Heart Treks. The linked case studies describe the publishing role and show the website context." },
      { question: "Does CMS work mean you designed the entire website?", answer: "No. These examples cover content management, publishing, design support or content and SEO support as stated in each case study. Website design and development are not claimed where they were not my responsibility." },
    ],
  },
  marketing: {
    path: "/digital-marketing", title: "Design meets digital communication.",
    seoTitle: "Digital Marketing & Social Content Portfolio, Nepal",
    description: "Reejan Khadgi's digital marketing and social content portfolio from Kathmandu, Nepal: design support, social publishing, Meta Ads internship and content auditing.",
    introduction: "My digital work connects visual communication with day-to-day publishing. Experience at Bytecode Developers includes social media management, graphic design, a Meta Ads internship and website content support. This collection shows that practical contribution without unverified campaign metrics.",
    scope: ["Social content design and publishing support", "Social media content management", "Meta Ads internship experience", "SEO and website content auditing support"],
    questions: [
      { question: "Are campaign results shown in the portfolio?", answer: "Only verified outcomes belong in a case study. Where performance data has not been provided, the portfolio explains the objective, responsibilities and creative process without inventing reach, leads or sales." },
      { question: "Can a project combine design and content work?", answer: "Yes. An enquiry can cover social visuals alongside captions, publishing or website content updates. The exact responsibilities, access requirements and deliverables should be agreed before work begins." },
    ],
  },
} as const;

export type PracticeKey = keyof typeof practices;
