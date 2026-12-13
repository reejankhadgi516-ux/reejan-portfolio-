export const site = {
  name: "Reejan Khadgi",
  headline: "Creativity meets digital.",
  heroDescription: "Design, content, and artistic curiosity from Kathmandu, Nepal.",
  aboutHeadline: "A creative mind at the intersection of visual culture and the digital world.",
  domain: "https://reejankhadgi.com.np",
  seoDescription: "Reejan Khadgi is a multidisciplinary creative working across design, digital content, and the arts in Kathmandu, Nepal.",
  location: "Kathmandu, Nepal",
  email: "reejankhadgi.516@gmail.com",
  phone: "+977 9864598891",
  showPhone: true,
  resumeUrl: "/Reejan_Khadgi_Resume_Updated.pdf",
  socialLinks: [{ label: "Medium", url: "https://medium.com/@reejankhadgi.516" }, { label: "LinkedIn", url: "https://www.linkedin.com/in/reejan-khadgi-2956a8324/" }],
  titles: ["Graphic Designer", "Digital Marketer", "CMS & Content Curator", "Creative Writer", "Musician"],
  introduction: "I work across graphic design, social media, website content, and the arts, bringing care to both how ideas look and how they reach people.",
  writingUrl: "https://medium.com/@reejankhadgi.516/time-8797bdc2a535",
  mediumProfileUrl: "https://medium.com/@reejankhadgi.516",
  heroImage: "/images/hero-portrait.webp",
  aboutImage: "/images/about-garden.webp",
  musicImage: "/images/music-sunset.webp",
  liveImage: "/images/live-performance.webp",
};

export const disciplines = [
  { number: "01", title: "Graphic Design", href: "/graphic-design", short: "Visual ideas, made tangible.", skills: ["Social media design", "Campaign graphics", "Featured images", "Digital assets"] },
  { number: "02", title: "Digital Marketing", href: "/digital-marketing", short: "The message meets its audience.", skills: ["Social media management", "Meta Ads support", "Content planning", "SEO & content auditing"] },
  { number: "03", title: "CMS Management", href: "/cms-content-management", short: "Thoughtful content, well kept.", skills: ["Website content management", "Content publishing", "Tour and jobs content", "Content organization"] },
  { number: "04", title: "Creative Arts", href: "/journal", short: "A space to stay curious.", skills: ["Creative writing", "Poetry", "Guitar & music", "Live performance"] },
];

export type Project = {
  slug: string;
  organization?: string;
  filters?: string[];
  category: string;
  title: string;
  index: string;
  visual: string;
  image?: string;
  extraImages?: string[];
  role: string;
  sourceUrl?: string;
  overview: string;
  objective: string;
  responsibilities: string[];
  process: string;
  outcomes?: string;
};

// Scope is intentionally limited to the supplied work areas; website ownership is not implied.
export const homeWorkSelection = [
  { slug: "graphic-explorations" },
  { slug: "bytecode-christmas" },
  { slug: "graphic-explorations", galleryIndex: 3, title: "Keep it classic", role: "Graphic explorations · Music-inspired artwork", overview: "A music-inspired piece from the graphic explorations collection." },
  { slug: "maya-wears" },
  { slug: "golden-hours" },
  { slug: "music-performance", galleryIndex: 1, title: "Reason Music", role: "Music & performance · Poster", overview: "A performance-inspired poster from my music and artistic practice." },
];

export const projects: Project[] = [
  { slug: "golden-hours", category: "Graphic Design", filters: ["design", "creative"], title: "Golden Hours", index: "11", visual: "poster", image: "/images/golden-hours-design.webp", role: "Personal graphic design · Music-inspired composition", overview: "A warm, music-inspired visual combining portraiture, layered artwork and a player-inspired composition.", objective: "Explore the feeling of a golden-hour listening session through colour, imagery and type.", responsibilities: ["Graphic composition", "Visual storytelling"], process: "Presented from the supplied finished artwork, preserving its portrait, typography and marks. This is a personal design sample; it does not imply a commission or endorsement from a music platform." },
  { slug: "maya-wears", organization: "Maya Wears", category: "Fashion & Brand Collaboration", filters: ["creative"], title: "In frame with Maya Wears", index: "12", visual: "poster", image: "/images/maya-wears-portrait.webp", extraImages: ["/images/maya-wears-denim.webp"], role: "Photoshoot & modeling", sourceUrl: "https://www.instagram.com/mayawears.np/", overview: "Photoshoot and modeling work with Maya Wears, shown through a studio portrait and the supplied Denim Dynamo product visual.", objective: "Present the clothing through a personal, expressive fashion shoot.", responsibilities: ["Photoshoot participation", "Modeling"], process: "The supplied studio portrait and brand product image document the collaboration. Clothing design, photography and the brand artwork are not claimed as my work." },
  { slug: "bytecode-instagram-cms", organization: "Bytecode Developers", category: "CMS & Social Content", filters: ["cms", "marketing"], title: "Keeping the feed in rhythm", index: "13", visual: "poster", image: "/images/bytecode-instagram-cms.webp", role: "Social media content management · Publishing support", sourceUrl: "https://www.instagram.com/bytecode_developers/", overview: "A view of Bytecode Developers’ Instagram feed, documenting the social content and publishing side of my CMS and content management practice.", objective: "Support a consistent, organised social presence across service and seasonal content.", responsibilities: ["Social media management", "Content publishing support"], process: "The supplied Instagram screenshot is shown as publication context. It documents the wider company feed without claiming sole authorship of every post or ownership of the account." },
  { slug: "graphic-explorations", organization: "Personal collection", category: "Graphic Design", filters: ["design", "creative"], title: "Graphic explorations", index: "10", visual: "poster", image: "/images/graphic-kiss.webp", extraImages: ["/images/graphic-crane.webp", "/images/graphic-spirit.webp", "/images/graphic-label.webp", "/images/graphic-classic.webp"], role: "Supplied graphic design collection", overview: "A collection of supplied graphic experiments, spanning bold lettering, a minimal symbol, expressive typography, label composition and music-inspired illustration.", objective: "Explore visual rhythm, contrast and expressive composition across different formats.", responsibilities: ["Graphic explorations", "Visual composition"], process: "Presented from the supplied files with the original artwork, type and marks preserved. These are personal collection samples; no client commission or brand partnership is implied." },
  { slug: "himalaya-heart-cms", organization: "Himalaya Heart Treks", category: "Travel & Tour CMS", filters: ["cms"], title: "Content for the Himalayas", index: "09", visual: "himalaya", role: "CMS & website content management", sourceUrl: "https://himalayaheart.com/", overview: "CMS and website content management contribution for Himalaya Heart Treks. The live site is presented as the publishing context; website design and development are not claimed.", objective: "Support clear, organized travel content within an established trekking website.", responsibilities: ["CMS content management", "Website content support"], process: "Content work within the existing website. Its public structure includes destinations, trekking regions, trip pages and a journal. Specific pages and editing tasks can be documented as further work samples are supplied." },
  { slug: "bytecode-social", category: "Graphic & Social Media Design", title: "Design for the feed", index: "01", visual: "social", image: "/images/bytecode-social-refund.webp", extraImages: ["/images/bytecode-social-fathers-day.webp"], role: "Graphic design · Social media support", sourceUrl: "https://www.instagram.com/bytecode_developers/", overview: "Graphic design and social media support for Bytecode Developers, shown through two contrasting formats: a website satisfaction campaign and a Father’s Day greeting. The samples connect service communication with occasion-based content for the same brand.", objective: "Make two different messages easy to recognise in a social feed: a service campaign that explains an offer, and a seasonal greeting that feels connected to the brand.", responsibilities: ["Graphic design support", "Social media management"], process: "The website satisfaction visual puts the main Nepali message first, followed by a keyboard-inspired approval and refund image. Blue and cream keep the offer connected to Bytecode’s branding, while the lower call to action gives the post a clear next step.\n\nThe Father’s Day greeting takes a quieter approach. A blue and white palette, a central father-and-child silhouette and Nepali lettering make the occasion the focus while retaining the company identity. Together, the samples show how hierarchy and tone change with the purpose of a post.\n\nMy contribution covers graphic design support and social media management. These are selected work references within Bytecode’s wider output; they do not imply sole ownership of its entire feed.", outcomes: undefined },
  { slug: "bytecode-website", category: "CMS & Website Content", title: "A site in motion", index: "02", visual: "website", image: "/images/bytecode-website.webp", extraImages: ["/images/bytecode-content.webp"], role: "Website content management · CMS publishing", sourceUrl: "https://bytecodedevelopers.com/", overview: "Content and publishing support for Bytecode Developers' website. The screenshots show the wider team website as context.", objective: "Keep service and editorial content accurate, organized, and presentable online.", responsibilities: ["CMS content publishing", "Website content management", "Content and SEO support"], process: "Work across service pages and published content, with attention to structure, presentation, and ongoing updates. This case study does not claim design or development of the entire website.", outcomes: undefined },
  { slug: "halkhabar-jobs", category: "Content & Featured Images", title: "Jobs, made visible", index: "03", visual: "jobs", image: "/images/halkhabar-jobs.webp", extraImages: ["/images/halkhabar-latest.webp"], role: "CMS publishing · Graphic design · Jobs content", sourceUrl: "https://www.halkhabarnews.com/", overview: "CMS content management, jobs publishing and featured-image design for Halkhabarnews. The supplied screenshots show how job stories and their graphics appear together in the publication’s article feed.", objective: "Help readers identify a job topic and destination quickly, then move from the featured image to the article title and published information without losing context.", responsibilities: ["CMS content management", "Jobs content support", "Graphic design & featured images", "Publishing support"], process: "This work brings publishing and visual communication together: CMS content management supports the article, while a featured image introduces its topic in the feed. My contribution includes jobs content support, graphic design and publishing support within the existing website.\n\nThe supplied samples pair prominent job titles with destination cues and relevant imagery. Nursing, teaching, hotel and other job stories use different subjects while retaining a recognisable publication identity. The screenshots let the graphics be read alongside the headlines they accompany.\n\nThe gallery documents the published context rather than ownership of the website or sole authorship of every visible article. Recruitment results, search positions and traffic gains are not claimed.", outcomes: undefined },
  { slug: "travel-cms", category: "Travel & Tour CMS", title: "Boundless Adventure", index: "04", visual: "travel", image: "/images/boundless-cms.webp", role: "Tour content · CMS support", sourceUrl: "https://boundlessadventure.com/", overview: "Tour content publishing and website content support for Boundless Adventure. This contribution focuses on organising detailed travel information within an established trekking and tour website, supported by the supplied page capture and a link to the live publishing context.", objective: "Make a detailed trip page easier to read by giving the overview, itinerary and supporting travel information a clear place within the existing CMS structure.", responsibilities: ["Tour content publishing", "CMS updates", "Website content support"], process: "My contribution covers tour content publishing, CMS updates and website content support. The focus is the information within the page: organising trip copy and supporting sections so a reader can move through a detailed journey description.\n\nThe supplied capture shows a long-form trip page with multiple content sections. It is included as a record of the publishing format, alongside the live website as wider context. The current live page may change as the organisation continues to update its content.\n\nWebsite design, development, tour photography and ownership of the full site remain outside the scope claimed here. The available screenshot is a limited-resolution reference; it is not presented as a new high-resolution design export.", outcomes: undefined },
  { slug: "creative-writing", category: "Creative Writing", title: "Words with room to breathe", index: "05", visual: "writing", role: "Creative writing · Medium", sourceUrl: "https://medium.com/@reejankhadgi.516/time-8797bdc2a535", overview: "A personal writing space for reflective work, including a piece published on Medium.", objective: "Make room for ideas that are best expressed in words.", responsibilities: ["Writing", "Editing"], process: "The linked Medium piece is presented as a writing sample. Add an excerpt here only with Reejan's preferred text.", outcomes: undefined },
  { slug: "music-performance", category: "Music & Performance", title: "Outside the frame", index: "06", visual: "music", image: "/images/live-performance.webp", extraImages: ["/images/music-sunset.webp", "/images/reason-music-poster.webp"], role: "Guitar · Live performance", overview: "Music as an ongoing part of Reejan's creative practice, from quiet guitar sessions to live performance.", objective: "Create and share music through practice and performance.", responsibilities: ["Guitar", "Live musical performance"], process: "A personal artistic practice shown through the supplied performance and sunset photographs.", outcomes: undefined },
  { slug: "bytecode-christmas", category: "Graphic Design", title: "A festive note for Bytecode", index: "07", visual: "poster", image: "/images/bytecode-christmas.webp", role: "Graphic design sample · Bytecode Developers", overview: "A supplied Christmas visual for Bytecode Developers, using a bold festive palette and brand-led message.", objective: "Present a seasonal greeting in Bytecode's visual context.", responsibilities: ["Seasonal graphic design reference", "Social media artwork"], process: "The original supplied artwork is shown intact, including its logo, typography, and contact details. Specific production credits can be refined in the CMS.", outcomes: undefined },
  { slug: "imperial-christmas", category: "Graphic Design", title: "A festive note for Imperial", index: "08", visual: "poster", image: "/images/imperial-christmas.webp", role: "Graphic design sample · Imperial Law Associates", overview: "A supplied Christmas visual for Imperial Law Associates, with a quieter palette and a more formal brand tone.", objective: "Present a seasonal greeting suited to Imperial's identity.", responsibilities: ["Seasonal graphic design reference", "Social media artwork"], process: "The original supplied artwork is shown intact, including its logo, typography, and contact details. Specific production credits can be refined in the CMS.", outcomes: undefined },
];

export const projectOrganizations: Record<string, string> = {
  "bytecode-social": "Bytecode Developers",
  "bytecode-website": "Bytecode Developers",
  "halkhabar-jobs": "Halkhabarnews",
  "travel-cms": "Boundless Adventure",
  "creative-writing": "Personal writing",
  "music-performance": "Personal practice",
  "bytecode-christmas": "Bytecode Developers",
  "imperial-christmas": "Imperial Law Associates",
};

export const projectFilters: Record<string, string[]> = {
  design: ["golden-hours", "graphic-explorations", "bytecode-social", "halkhabar-jobs", "bytecode-christmas", "imperial-christmas"],
  marketing: ["bytecode-instagram-cms", "bytecode-social", "bytecode-website", "halkhabar-jobs", "bytecode-christmas"],
  cms: ["bytecode-instagram-cms", "bytecode-website", "halkhabar-jobs", "travel-cms", "himalaya-heart-cms"],
  creative: ["golden-hours", "maya-wears","creative-writing", "music-performance"],
};

export const journalEntries = [
  { slug: "what-if-it-all-ended-tomorrow", title: "What if it all ended tomorrow?", cover: "/images/journal-tomorrow.webp", preview: "What if it all ended tomorrow?\nNot with thunder,\nNot with the sky falling apart,", excerpt: "A piece by Reejan Khadgi, published on Medium.", externalUrl: "https://medium.com/@reejankhadgi.516/what-if-it-all-ended-tomorrow-b0d3a4effb83" },
  { slug: "time", title: "Time", cover: "/images/journal-time.webp", preview: "Be a time they don’t just pass through,\nBe the kind that lingers,", excerpt: "A reflective piece by Reejan Khadgi, published on Medium.", externalUrl: "https://medium.com/@reejankhadgi.516/time-8797bdc2a535" },
  { slug: "if-you-need-me", title: "If you need me, I’ll be here in the pages", cover: "/images/journal-pages.webp", preview: "Silence greets me\nAnd I’m left here wondering\nHow much more can I really take?", excerpt: "A piece by Reejan Khadgi, published on Medium.", externalUrl: "https://medium.com/@reejankhadgi.516/if-you-need-me-ill-be-here-in-the-pages-d19d3c142e66" },
];

export type ExperienceEntry = { place: string; detail: string; images?: string[]; projectSlug?: string };
export const experience: ExperienceEntry[] = [
  { place: "Maya Wears", detail: "Photoshoot and modeling collaboration with the clothing brand, shown through a studio portrait and Denim Dynamo product imagery.", images: ["/images/maya-wears-portrait.webp", "/images/maya-wears-denim.webp"], projectSlug: "maya-wears" },
  { place: "Bytecode Developers", detail: "Graphic design, branded social media content, CMS publishing and website content management, SEO metadata and content audits, social media management, and Meta Ads support." },
  { place: "SN Second-Hand Books", detail: "Book supply, product handling and sales, and relationships with publishers and customers." },
  { place: "Arossence & Herbal Products", detail: "Product promotion and event participation at Area13 marketplace and cultural events." },
  { place: "Live events", detail: "Band performances with local artists, guitar, and live music." },
];

export const education = [
  { title: "Bachelor of Business Administration", detail: "Currently pursuing" },
  { title: "+2 in Computer Science", detail: "Premier International College · 2022" },
  { title: "Basic Graphic Design Course", detail: "" },
  { title: "Advanced Guitar Certification", detail: "Nepal Music College" },
];

export const musicEntries = [{ title: "Reason Music", description: "A performance-inspired poster combining portraiture, expressive typography and a live music atmosphere. Shown as artwork, with no event date or audio release claimed.", image: "/images/reason-music-poster.webp" }];
