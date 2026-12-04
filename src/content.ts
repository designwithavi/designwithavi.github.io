import type { GalleryImage } from "@/components/project-gallery"

// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to change everything written on your portfolio.
//  Only change the text inside the quotes "like this".
//  Save the file and the website updates by itself.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Avishkar Kale",
  nickname: "avixkar", // the big word on the landing page
  location: "Mumbai, India",
  // Your cut-out photo (PNG, transparent background). public/me.png is the original;
  // the site loads a smaller copy, me-web.png — ask to regenerate it if you swap the photo.
  portrait: "me-web.png",
  role: "Photographer & visual designer · NIFT Mumbai",
  tagline: "I shoot and design thoughtful things where craft meets culture.",
  availability: "Open to freelance & internship opportunities",

  about:
    "I think in frames, colours, shapes, and occasionally complete sentences. " +
    "Always looking at things differently, sometimes through a lens, sometimes through 37 open tabs.",

  // from your projects and the tools tagged on Behance
  skills: [
    "Photography",
    "Styling",
    "Visual Merchandising",
    "Set & Prop Design",
    "Branding",
    "Typography",
    "Editorial Design",
    "UX Design",
    "3D (Blender)",
    "Photoshop",
    "Illustrator",
    "InDesign",
    "Lightroom",
    "Capture One",
    "Figma",
  ],

  education: [
    { title: "B.Des, Fashion Communication", detail: "NIFT Mumbai", years: "2023 – 2027" },
    { title: "Visual Design Intern", detail: "Sipwise Technologies Pvt. Ltd · 8 weeks", years: "Jun – Jul 2026" },
  ],

  // Put your CV PDF inside the "public" folder and name it cv.pdf
  cvFile: "avishkar-kale-cv.pdf", // the CV in the "public" folder; "" hides the button

  contact: {
    email: "kaleavishkar11@gmail.com",
    phone: "", // leave empty to hide the phone number
    instagram: "https://www.instagram.com/avixkar",
    linkedin: "https://www.linkedin.com/in/avishkar-kale-b018b3296/",
    behance: "https://www.behance.net/avishkarkale1",
  },
}

// ─────────────────────────────────────────────────────────────
//  CATEGORIES — each one is shown as a glass folder.
//  art:   the swirl pattern on the folder — "aurora", "ember", "dusk", "glacier" or "verdant"
//  tone:  "light" (milk glass) or "dark" (smoked glass)
//  image: put a photo path here (e.g. "work/visual-merchandising/cover.jpg") to use it instead of the swirl
// ─────────────────────────────────────────────────────────────

export type ArtStyle = "aurora" | "ember" | "dusk" | "glacier" | "verdant"

export type Category = {
  name: string
  art: ArtStyle
  tone: "light" | "dark"
  image: string
}

export const categories: Category[] = [
  { name: "Photography & Videography", art: "aurora", tone: "light", image: "" },
  { name: "Branding", art: "verdant", tone: "light", image: "" },
  { name: "Graphics & Publication Design", art: "glacier", tone: "light", image: "" },
  { name: "Internship", art: "glacier", tone: "dark", image: "" },
  { name: "Product Design", art: "dusk", tone: "dark", image: "" },
  { name: "UX Design", art: "ember", tone: "dark", image: "" },
  { name: "Motion Graphics & 2D Animation", art: "ember", tone: "dark", image: "" },
  { name: "Visual Merchandising", art: "dusk", tone: "light", image: "" },
]

// ─────────────────────────────────────────────────────────────
//  PROJECTS
//  category: must match one of the category names above exactly.
//  To add images: put them in  public/work/<project-folder>/
//  then write the file names below, e.g.  "work/kalamkari/cover.jpg"
//  Leave  cover: ""  to show a placeholder instead.
// ─────────────────────────────────────────────────────────────

export type Project = {
  title: string
  category: string
  year: string
  summary: string
  description: string
  cover: string
  /** the bigger project this one belongs to (e.g. one piece of an internship) */
  partOf?: string
  /** a wide picture for the top of the project page (otherwise one is picked) */
  backdrop?: string
  /** a label shown on the project's cards and banner, e.g. "Internship" */
  badge?: string
  /** About page: was it made by hand / shot ("hands") or made on screen ("screen")? */
  medium?: "hands" | "screen"
  /** About page: skills this project used — they draw the skill radar. */
  skills?: string[]
  /** About page: a team project? */
  team?: boolean
  /** About page: Behance views and appreciations. */
  stats?: { views: number; appreciations: number }
  /** Optional link to the full project on Behance — adds a button at the end of the project page. */
  behance?: string
  /** Optional film, played at the top of the project page (poster = its still). */
  video?: { src: string; poster: string; /** play on repeat */ loop?: boolean }
  /** Optional embedded viewer (e.g. a Heyzine flipbook) shown after the description. */
  embed?: {
    src: string
    label: string
    /** where "Open full screen" goes, if not src */
    link?: string
    /** a guided walkthrough built from the prototype's real screens: only the glowing spot responds */
    walkthrough?: { src: string; say: string; stage: string; spot?: [number, number, number, number]; round?: boolean; clip?: string; fill?: string; bottle?: boolean }[]
  }
  /** big pictures shown first on the page, before the embed and the chapters */
  showcase?: { src: string; w: number; h: number }[]
  /** Optional magazine to page through, shown after the description: pages in reading order, page width ÷ height. */
  /** show the internship journey (the milestone timeline) on this project's page */
  journey?: boolean
  flipbook?: { label: string; pages: string[]; ratio: number; /** one page at a time, even on wide screens */ single?: boolean; /** each page is already a whole two-page spread */ spreads?: boolean }
  /**
   * Optional chapters: the project page is laid out section by section, with a
   * menu to jump between them. Sections that share a `group` (e.g. the looks) are shown
   * together as vertical tabs; `columns: 2` shows a section's images two to a row.
   */
  sections?: { nav: string; group?: string; title: string; intro?: string; columns?: 1 | 2; layout?: "carousel" | "scroll-grid"; images: GalleryImage[] }[]
  /** Optional cut-out (transparent PNG/WebP) shown full screen at the top of the project page. */
  hero?: string
  /** Optional label for the cover in the image grid. */
  coverCaption?: string
  /** More images, shown in the grid after the cover. Each can be just a path, or { src, caption }. */
  images: GalleryImage[]
  color: string // tints the image cards (and is the placeholder colour when there's no cover)
}

export const projects: Project[] = [
  {
    title: "Sipwise — Visual Design Internship",
    backdrop: "about/sipwise/booth-3d.webp",
    journey: true,
    category: "Internship",
    year: "2026",
    badge: "Internship",
    medium: "screen", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Branding", "Props", "UX", "3D", "Editorial"],
    summary: "Eight weeks as a visual design intern: an exhibition booth, a website, social campaigns, packaging and print.",
    description: "My eight-week industry internship at Sipwise Technologies (1 June – 24 July 2026) as a Visual / Communication Design Intern, mentored by Suraj Kinare, Head of Product. I worked across set design, website UI, social media, packaging, branding and print — from research and concepts to iterations and print- or build-ready outputs.",
    cover: "about/sipwise/booth-3d.webp",
    images: [],
    sections: [
      {
        nav: "Brief",
        title: "The brand & my role",
        intro: "Sipwise, born in IIT Bombay's innovation ecosystem, builds smart hydration products. Its competitive landscape, how the team is organised, my role in it, and what I set out to learn.",
        images: [
          { src: "work/internship/sipwise/report/013.webp", w: 1400, h: 990 },
          { src: "work/internship/sipwise/report/014.webp", w: 1400, h: 990 },
          { src: "work/internship/sipwise/report/015.webp", w: 1400, h: 990 },
          { src: "work/internship/sipwise/report/016.webp", w: 1400, h: 990 },
          { src: "work/internship/sipwise/report/017.webp", w: 1400, h: 990 },
          { src: "work/internship/sipwise/report/018.webp", w: 1400, h: 990 },
          { src: "work/internship/sipwise/report/019.webp", w: 1400, h: 990 },
          { src: "work/internship/sipwise/report/020.webp", w: 1400, h: 990 },
          { src: "work/internship/sipwise/report/021.webp", w: 1400, h: 990 },
        ],
      },
    ],
    flipbook: {
      label: "Read the full internship report",
      ratio: 1400 / 990,
      pages: [
        "work/internship/sipwise/report/001.webp",
        "work/internship/sipwise/report/004.webp",
        "work/internship/sipwise/report/005.webp",
        "work/internship/sipwise/report/006.webp",
        "work/internship/sipwise/report/007.webp",
        "work/internship/sipwise/report/009.webp",
        "work/internship/sipwise/report/011.webp",
        "work/internship/sipwise/report/012.webp",
        "work/internship/sipwise/report/013.webp",
        "work/internship/sipwise/report/014.webp",
        "work/internship/sipwise/report/015.webp",
        "work/internship/sipwise/report/016.webp",
        "work/internship/sipwise/report/017.webp",
        "work/internship/sipwise/report/018.webp",
        "work/internship/sipwise/report/019.webp",
        "work/internship/sipwise/report/020.webp",
        "work/internship/sipwise/report/021.webp",
        "work/internship/sipwise/report/022.webp",
        "work/internship/sipwise/report/023.webp",
        "work/internship/sipwise/report/024.webp",
        "work/internship/sipwise/report/025.webp",
        "work/internship/sipwise/report/026.webp",
        "work/internship/sipwise/report/027.webp",
        "work/internship/sipwise/report/028.webp",
        "work/internship/sipwise/report/029.webp",
        "work/internship/sipwise/report/030.webp",
        "work/internship/sipwise/report/031.webp",
        "work/internship/sipwise/report/032.webp",
        "work/internship/sipwise/report/033.webp",
        "work/internship/sipwise/report/034.webp",
        "work/internship/sipwise/report/035.webp",
        "work/internship/sipwise/report/036.webp",
        "work/internship/sipwise/report/037.webp",
        "work/internship/sipwise/report/038.webp",
        "work/internship/sipwise/report/039.webp",
        "work/internship/sipwise/report/040.webp",
        "work/internship/sipwise/report/041.webp",
        "work/internship/sipwise/report/042.webp",
        "work/internship/sipwise/report/043.webp",
        "work/internship/sipwise/report/044.webp",
        "work/internship/sipwise/report/045.webp",
        "work/internship/sipwise/report/046.webp",
        "work/internship/sipwise/report/047.webp",
        "work/internship/sipwise/report/048.webp",
        "work/internship/sipwise/report/049.webp",
        "work/internship/sipwise/report/050.webp",
        "work/internship/sipwise/report/051.webp",
        "work/internship/sipwise/report/052.webp",
        "work/internship/sipwise/report/053.webp",
        "work/internship/sipwise/report/054.webp",
        "work/internship/sipwise/report/055.webp",
        "work/internship/sipwise/report/056.webp",
        "work/internship/sipwise/report/057.webp",
        "work/internship/sipwise/report/058.webp",
        "work/internship/sipwise/report/059.webp",
        "work/internship/sipwise/report/060.webp",
        "work/internship/sipwise/report/061.webp",
        "work/internship/sipwise/report/062.webp",
        "work/internship/sipwise/report/063.webp",
        "work/internship/sipwise/report/064.webp",
        "work/internship/sipwise/report/065.webp",
        "work/internship/sipwise/report/066.webp",
        "work/internship/sipwise/report/067.webp",
        "work/internship/sipwise/report/068.webp",
        "work/internship/sipwise/report/069.webp",
        "work/internship/sipwise/report/070.webp",
        "work/internship/sipwise/report/071.webp",
        "work/internship/sipwise/report/072.webp",
        "work/internship/sipwise/report/073.webp",
        "work/internship/sipwise/report/074.webp",
        "work/internship/sipwise/report/075.webp",
        "work/internship/sipwise/report/076.webp",
        "work/internship/sipwise/report/077.webp",
        "work/internship/sipwise/report/078.webp",
        "work/internship/sipwise/report/079.webp",
        "work/internship/sipwise/report/080.webp",
        "work/internship/sipwise/report/081.webp",
        "work/internship/sipwise/report/082.webp",
        "work/internship/sipwise/report/083.webp",
        "work/internship/sipwise/report/084.webp",
        "work/internship/sipwise/report/085.webp",
        "work/internship/sipwise/report/086.webp",
        "work/internship/sipwise/report/087.webp",
        "work/internship/sipwise/report/088.webp",
        "work/internship/sipwise/report/089.webp",
        "work/internship/sipwise/report/090.webp",
        "work/internship/sipwise/report/091.webp",
        "work/internship/sipwise/report/092.webp",
        "work/internship/sipwise/report/093.webp",
        "work/internship/sipwise/report/094.webp",
        "work/internship/sipwise/report/095.webp",
        "work/internship/sipwise/report/096.webp",
        "work/internship/sipwise/report/097.webp",
        "work/internship/sipwise/report/098.webp",
        "work/internship/sipwise/report/099.webp",
        "work/internship/sipwise/report/100.webp",
        "work/internship/sipwise/report/101.webp",
        "work/internship/sipwise/report/102.webp",
        "work/internship/sipwise/report/103.webp",
        "work/internship/sipwise/report/104.webp",
        "work/internship/sipwise/report/105.webp",
        "work/internship/sipwise/report/106.webp",
        "work/internship/sipwise/report/107.webp",
        "work/internship/sipwise/report/108.webp",
        "work/internship/sipwise/report/109.webp",
        "work/internship/sipwise/report/110.webp",
        "work/internship/sipwise/report/111.webp",
        "work/internship/sipwise/report/112.webp",
        "work/internship/sipwise/report/113.webp",
        "work/internship/sipwise/report/114.webp",
        "work/internship/sipwise/report/115.webp",
        "work/internship/sipwise/report/116.webp",
        "work/internship/sipwise/report/117.webp",
        "work/internship/sipwise/report/118.webp",
        "work/internship/sipwise/report/119.webp",
        "work/internship/sipwise/report/120.webp",
        "work/internship/sipwise/report/121.webp",
        "work/internship/sipwise/report/122.webp",
        "work/internship/sipwise/report/123.webp",
        "work/internship/sipwise/report/124.webp",
        "work/internship/sipwise/report/125.webp",
        "work/internship/sipwise/report/129.webp",
      ],
    },
    color: "#3b5bff",
  },  {
    title: "Sipwise Exhibition Booth — GIFT India 2026",
    category: "Internship",
    partOf: "Sipwise — Visual Design Internship", // one of the internship's projects (counted once, as the internship, on the About page)
    year: "2026",
    badge: "Internship · Set design",
    summary: "A compact 8 sq. m trade-show booth, from site research and a Blender 3D model to the built stall.",
    description: "To design a compact exhibition booth for Sipwise that communicates the brand's identity, product offering, and positioning within a high-traffic trade exhibition environment. I researched the exhibition, planned circulation and space, explored structure and fascia, built the 3D model, prepared costing and the event creatives — and documented the on-site build.",
    backdrop: "about/sipwise/booth-3d.webp",
    cover: "about/sipwise/booth-real.webp",
    images: [],
    sections: [
      {
        nav: "Project",
        title: "The project",
        images: [
          { src: "work/internship/sipwise/booth/01.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/booth/02.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/booth/03.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/booth/04.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/booth/05.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/booth/06.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/booth/07.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/booth/08.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/booth/09.webp", w: 1920, h: 1080 },
        ],
      },
    ],
    color: "#3b5bff",
  },
  {
    title: "World Hydration Day — Website",
    category: "Internship",
    partOf: "Sipwise — Visual Design Internship", // one of the internship's projects (counted once, as the internship, on the About page)
    year: "2026",
    badge: "Internship · Website UI",
    summary: "A responsive campaign website that takes visitors from awareness to action.",
    description: "To design and build a responsive website for World Hydration Day that brings the campaign, competitions, resources, and event information together in one accessible digital platform — from the site map and user journey to the desktop and mobile designs.",
    backdrop: "about/sipwise/website.webp",
    cover: "about/sipwise/website.webp",
    images: [],
    sections: [
      {
        nav: "Project",
        title: "The project",
        images: [
          { src: "work/internship/sipwise/website/01.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/website/02.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/website/03.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/website/04.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/website/05.webp", w: 1920, h: 1080 },
        ],
      },
    ],
    color: "#3b5bff",
  },
  {
    title: "World Hydration Day — \"Hydration Hero\" Carousel",
    category: "Internship",
    partOf: "Sipwise — Visual Design Internship", // one of the internship's projects (counted once, as the internship, on the About page)
    year: "2026",
    badge: "Internship · Social media",
    summary: "A story-led Instagram launch carousel built around a character's origin story.",
    description: "To introduce World Hydration Day's Instagram page with a scroll-stopping opening post: one designed to hook attention through storytelling rather than a straightforward announcement, and to seed the core message — small, consistent hydration habits — through narrative rather than instruction.",
    backdrop: "about/sipwise/carousel.webp",
    cover: "about/sipwise/carousel.webp",
    images: [],
    sections: [
      {
        nav: "Project",
        title: "The project",
        images: [
          { src: "work/internship/sipwise/hydration-hero/01.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/hydration-hero/02.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/hydration-hero/03.webp", w: 1920, h: 1080 },
        ],
      },
    ],
    color: "#3b5bff",
  },
  {
    title: "World Hydration Day — Competition Series",
    category: "Internship",
    partOf: "Sipwise — Visual Design Internship", // one of the internship's projects (counted once, as the internship, on the About page)
    year: "2026",
    badge: "Internship · Social media",
    summary: "Announcement posts for five age-wise competitions, one system with five looks.",
    description: "To design a cohesive series of Instagram announcement posts for five age-specific competitions, creating a distinct visual identity for each concept while maintaining consistency across the overall campaign.",
    backdrop: "about/sipwise/competition.webp",
    cover: "about/sipwise/competition.webp",
    images: [],
    sections: [
      {
        nav: "Project",
        title: "The project",
        images: [
          { src: "work/internship/sipwise/competitions/01.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/competitions/02.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/competitions/03.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/competitions/04.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/competitions/05.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/competitions/06.webp", w: 1920, h: 1080 },
        ],
      },
    ],
    color: "#3b5bff",
  },
  {
    title: "Sipwise NEO × Axis Max Life — Diwali Gifting",
    category: "Internship",
    partOf: "Sipwise — Visual Design Internship", // one of the internship's projects (counted once, as the internship, on the About page)
    year: "2026",
    badge: "Internship · Packaging",
    summary: "Premium festive packaging for a corporate Diwali gift, in maroon and gold.",
    description: "To design a festive, premium retail-style packaging system for Sipwise NEO as a corporate Diwali gift — communicating the product's technology, wellness benefits and festive relevance with a sophisticated identity suited to corporate gifting.",
    backdrop: "about/sipwise/diwali.webp",
    cover: "about/sipwise/diwali.webp",
    images: [],
    sections: [
      {
        nav: "Project",
        title: "The project",
        images: [
          { src: "work/internship/sipwise/diwali/01.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/diwali/02.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/diwali/03.webp", w: 1920, h: 1080 },
        ],
      },
    ],
    color: "#3b5bff",
  },
  {
    title: "Sipwise — Founder & CEO Visiting Card",
    category: "Internship",
    partOf: "Sipwise — Visual Design Internship", // one of the internship's projects (counted once, as the internship, on the About page)
    year: "2026",
    badge: "Internship · Branding",
    summary: "A clean, tech-forward card balancing personal identity and the brand.",
    description: "To design a professional business card for Sipwise's Founder & CEO that communicates the brand's clean, tech-forward identity while balancing personal identity and brand recognition.",
    backdrop: "about/sipwise/card.webp",
    cover: "about/sipwise/card.webp",
    images: [],
    sections: [
      {
        nav: "Project",
        title: "The project",
        images: [
          { src: "work/internship/sipwise/card/01.webp", w: 1920, h: 1080 },
          { src: "work/internship/sipwise/card/02.webp", w: 1920, h: 1080 },
        ],
      },
    ],
    color: "#3b5bff",
  },
  {
    title: "Sipwise Lite+ — Launch Brochure",
    category: "Internship",
    partOf: "Sipwise — Visual Design Internship", // one of the internship's projects (counted once, as the internship, on the About page)
    year: "2026",
    badge: "Internship · Print",
    summary: "A print-ready brochure introducing the bottle and its app-connected features.",
    description: "To design a print-ready launch brochure for Sipwise Lite+, communicating the bottle's features, smart hydration capabilities and app-connected experience — balancing product information with lifestyle imagery so the technology feels approachable.",
    backdrop: "about/sipwise/brochure.webp",
    cover: "about/sipwise/brochure.webp",
    images: [],
    sections: [
      {
        nav: "Report",
        title: "From the internship report",
        images: [
          { src: "work/internship/sipwise/report/113.webp", w: 1400, h: 990 },
          { src: "work/internship/sipwise/report/114.webp", w: 1400, h: 990 },
          { src: "work/internship/sipwise/report/115.webp", w: 1400, h: 990 },
        ],
      },
    ],
    color: "#3b5bff",
  },
  {
    title: "Sipwise — Product Catalogue",
    category: "Internship",
    partOf: "Sipwise — Visual Design Internship", // one of the internship's projects (counted once, as the internship, on the About page)
    year: "2026",
    badge: "Internship · Print",
    summary: "The full product range in one modular, print-ready catalogue.",
    description: "To create a comprehensive, print-ready product catalogue that presents Sipwise's complete range of smart hydration products in a clear, structured and consistent format — both a customer-facing tool and a reference guide to the products and their features.",
    backdrop: "about/sipwise/catalogue.webp",
    cover: "about/sipwise/catalogue.webp",
    images: [],
    sections: [
      {
        nav: "Report",
        title: "From the internship report",
        images: [
          { src: "work/internship/sipwise/report/117.webp", w: 1400, h: 990 },
          { src: "work/internship/sipwise/report/118.webp", w: 1400, h: 990 },
          { src: "work/internship/sipwise/report/119.webp", w: 1400, h: 990 },
          { src: "work/internship/sipwise/report/120.webp", w: 1400, h: 990 },
          { src: "work/internship/sipwise/report/121.webp", w: 1400, h: 990 },
          { src: "work/internship/sipwise/report/122.webp", w: 1400, h: 990 },
          { src: "work/internship/sipwise/report/123.webp", w: 1400, h: 990 },
        ],
      },
    ],
    color: "#3b5bff",
  },

  {
    title: "Crunchyroll × Comic Con",
    category: "Visual Merchandising",
    year: "2026",
    medium: "hands", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Props", "3D"],
    // DRAFT — written from the concept note; check it
    summary: "The One Piece ship, reimagined as a walk-in Crunchyroll pavilion for Comic Con — built as a scale model.",
    description:
      "The installation reimagines the iconic One Piece ship as an immersive, experiential pavilion at Comic Con. Inspired by the idea of a “Merry-Go Voyage”, " +
      "the space blends adventure, play and fandom: visitors don't just walk into a booth, they board a journey through curated touchpoints — merchandise, gaming, VR and social interaction. " +
      "Intentionally quirky, vibrant and theatrical, it echoes the playful world of anime while positioning Crunchyroll as a gateway to anime culture. " +
      "Planned in Blender at 1 square = 1 sq ft, then built as a lit scale model (0.59 in = 1 ft).",
    cover: "work/visual-merchandising/crunchyroll/model/01.webp",
    images: [],
    sections: [
      {
        nav: "Model",
        title: "The model",
        images: [
          { src: "work/visual-merchandising/crunchyroll/model/01.webp", w: 1600, h: 900 },
          { src: "work/visual-merchandising/crunchyroll/model/02.webp", w: 1600, h: 900 },
          { src: "work/visual-merchandising/crunchyroll/model/03.webp", w: 1600, h: 900 },
          { src: "work/visual-merchandising/crunchyroll/model/04.webp", w: 1600, h: 900 },
        ],
      },
      {
        nav: "Presentation",
        title: "Concept & process",
        intro: "The concept, how the ship carries the brand, the set worked out to scale, the making and the lighting.",
        images: [
          { src: "work/visual-merchandising/crunchyroll/01.webp", w: 1600, h: 900 },
          { src: "work/visual-merchandising/crunchyroll/02.webp", w: 1600, h: 900 },
          { src: "work/visual-merchandising/crunchyroll/03.webp", w: 1600, h: 900 },
          { src: "work/visual-merchandising/crunchyroll/04.webp", w: 1600, h: 900 },
          { src: "work/visual-merchandising/crunchyroll/05.webp", w: 1600, h: 900 },
          { src: "work/visual-merchandising/crunchyroll/06.webp", w: 1600, h: 900 },
          { src: "work/visual-merchandising/crunchyroll/07.webp", w: 1600, h: 900 },
        ],
      },
      {
        nav: "Final",
        title: "The final model",
        images: [
          { src: "work/visual-merchandising/crunchyroll/08.webp", w: 1600, h: 900 },
        ],
      },
      {
        nav: "Blender",
        title: "Blocking it out in Blender",
        images: [
          { src: "work/visual-merchandising/crunchyroll/blender/01.webp", w: 1600, h: 1039 },
          { src: "work/visual-merchandising/crunchyroll/blender/02.webp", w: 1600, h: 1039 },
          { src: "work/visual-merchandising/crunchyroll/blender/03.webp", w: 1600, h: 1039 },
        ],
      },
    ],
    color: "#f47521",
  },
  {
    title: "Chumbak",
    category: "Visual Merchandising",
    year: "2024",
    medium: "hands", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Props", "3D"],
    stats: { views: 357, appreciations: 17 }, // Behance, 14 Nov 2026
    summary: "Mumbai's auto-rickshaw meets the Chumbak owl in a moving in-store display.",
    description:
      "Designed for a Chumbak store in Mumbai, this set draws its inspiration from the city. " +
      "The auto-rickshaw — an icon of Mumbai's local commute — is the main element: its traditional form " +
      "is combined with the Chumbak owl to give it a quirky character. The moving backdrop makes the prop dynamic, " +
      "and the motifs on the border follow a dawn-to-dusk colour scheme, reflecting the relentless elegance of Chumbak.",
    behance: "https://www.behance.net/gallery/215517643/CHUMBAK-IN-MUMBAI-FROM-DAWN-TO-DUSK",
    hero: "work/visual-merchandising/chumbak/00-hero-cutout.webp",
    cover: "work/visual-merchandising/chumbak/01-in-store.jpg",
    coverCaption: "In store",
    images: [
      { src: "work/visual-merchandising/chumbak/02-model-and-process.jpg", caption: "The set, in studio and against the city" },
      // from Behance: the full process board
      { src: "work/visual-merchandising/chumbak/behance-01.webp", w: 1600, h: 11453, caption: "Process — brief, ideation, mechanism and making" },
    ],
    color: "#c9b8c8",
  },
  // ── Projects from Behance ───────────────────────────────────
  // Years are when each was posted on Behance — correct them if they differ.
  // Text is from Behance where there was any; entries marked DRAFT were written from the images.
  {
    title: "i-DOLL: K-pop Idol Shoot",
    category: "Photography & Videography",
    year: "2026",
    medium: "hands", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Photography", "Styling"],
    summary: "A K-pop idol in two worlds, shot from the practice room to the concert stage.",
    description:
      "A photography project on K-pop subculture, following a fourth-generation idol, AKMU, across the two sides of an idol's life — lit and framed for each world: cold, quiet light in the practice room; hard red light and low angles on stage. " +
      "Look 1, the practice session — varsity jacket, baggy jeans, bandana, silver chain and no-makeup makeup, built for comfort in the same silhouette as the stage. " +
      "Look 2, the live concert — padded-shoulder blazer, red satin deep-V shirt, layered chains, rings, oversized lowers and Chelsea boots. " +
      "I styled the looks, shot the series and laid it out as a lookbook.",
    cover: "work/photography-videography/i-doll/shoot/05.webp",
    images: [],
    sections: [
      {
        nav: "Shoot",
        title: "The shoot",
        layout: "scroll-grid",
        images: [
          { src: "work/photography-videography/i-doll/shoot/01.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/i-doll/shoot/02.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/i-doll/shoot/03.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/i-doll/shoot/04.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/i-doll/shoot/05.webp", w: 2100, h: 1400 },
          { src: "work/photography-videography/i-doll/shoot/06.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/i-doll/shoot/07.webp", w: 2100, h: 1400 },
          { src: "work/photography-videography/i-doll/shoot/08.webp", w: 2100, h: 1400 },
          { src: "work/photography-videography/i-doll/shoot/09.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/i-doll/shoot/10.webp", w: 2100, h: 1400 },
          { src: "work/photography-videography/i-doll/shoot/11.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/i-doll/shoot/12.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/i-doll/shoot/13.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/i-doll/shoot/14.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/i-doll/shoot/15.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/i-doll/shoot/16.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/i-doll/shoot/17.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/i-doll/shoot/18.webp", w: 1400, h: 2100 },
        ],
      },
    ],
    flipbook: {
      label: "The lookbook",
      ratio: 1200 / 1698,
      pages: [
        "work/photography-videography/i-doll/book/01.webp",
        "work/photography-videography/i-doll/book/02.webp",
        "work/photography-videography/i-doll/book/03.webp",
        "work/photography-videography/i-doll/book/04.webp",
        "work/photography-videography/i-doll/book/05.webp",
        "work/photography-videography/i-doll/book/06.webp",
        "work/photography-videography/i-doll/book/07.webp",
        "work/photography-videography/i-doll/book/08.webp",
        "work/photography-videography/i-doll/book/09.webp",
        "work/photography-videography/i-doll/book/10.webp",
        "work/photography-videography/i-doll/book/11.webp",
        "work/photography-videography/i-doll/book/12.webp",
        "work/photography-videography/i-doll/book/13.webp",
        "work/photography-videography/i-doll/book/14.webp",
        "work/photography-videography/i-doll/book/15.webp",
        "work/photography-videography/i-doll/book/16.webp",
        "work/photography-videography/i-doll/book/17.webp",
        "work/photography-videography/i-doll/book/18.webp",
        "work/photography-videography/i-doll/book/19.webp",
        "work/photography-videography/i-doll/book/20.webp",
        "work/photography-videography/i-doll/book/21.webp",
        "work/photography-videography/i-doll/book/22.webp",
      ],
    },
    color: "#2b4a6b",
  },
  {
    title: "Spotify × Converse",
    category: "Motion Graphics & 2D Animation",
    year: "2026",
    medium: "screen", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Film", "Illustration"],
    summary: "A concept ad film: what if Spotify and Converse collaborated on Wrapped Day?",
    description:
      "A concept 2D animated ad film imagining a Spotify × Converse collaboration. It unfolds on Wrapped Day, the moment each year when listeners finally see their year in music. " +
      "It starts in one listener's room, travels inward through her headphones into her own music, then opens out into a shared world where everyone's Wrapped comes alive at once: " +
      "skateboards, bicycle pedals in high-tops, a basketball under the afternoon sun, and friends meeting under a starry sky. The look is flat, illustrated spaces built from simple shapes, " +
      "where headphones, records and screens become the landscape. A concept piece, not an official Spotify or Converse campaign.",
    video: { src: "work/motion-graphics/spotify-converse/film.mp4", poster: "work/motion-graphics/spotify-converse/cover.webp", loop: true },
    cover: "work/motion-graphics/spotify-converse/cover.webp",
    images: [{ src: "work/motion-graphics/spotify-converse/concept-note.webp", w: 728, h: 742, caption: "Concept note: when, where and the look" }],
    color: "#1db954",
  },
  {
    title: "Aircode — Product Film",
    category: "Motion Graphics & 2D Animation",
    year: "2026",
    medium: "screen", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Film", "UX"],
    // DRAFT — written from the film itself; check it
    summary: "A motion-graphics product film for Aircode, a browser-based tool that turns flowcharts into microcontroller code.",
    description:
      "A 67-second motion-graphics launch film for Aircode, a browser-based IDE that creates production-ready microcontroller code from plain-language prompts and flowcharts. " +
      "Kinetic type and interface animation walk through the product: typing a prompt, the flowchart that builds from it, working completely in the browser, pre-tested modules, " +
      "support across UART, TCP, AES, BLE and more, and the Code → Flash → Validate autopilot loop, before closing on the logo and a call to try it free.",
    video: { src: "work/motion-graphics/aircode/film.mp4", poster: "work/motion-graphics/aircode/poster.webp", loop: true },
    cover: "work/motion-graphics/aircode/poster.webp",
    images: [],
    color: "#3a3a3a",
  },
  {
    title: "Editorial Shoot II",
    category: "Photography & Videography",
    year: "2026",
    medium: "hands", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Photography", "Styling"],
    // DRAFT — written from the photos alone; check it
    summary: "Ivory textures in a green park: an outdoor editorial with two models.",
    description: "An outdoor fashion editorial shot in a park in soft daylight. Two models wear ivory pieces with sculptural texture: a fluted knit gown that breaks into a feathered hem, and a cropped jacket and bandeau over a textured skirt. The frames move between solo portraits and pairs, posed against a fallen tree trunk, under the canopy and against the bark, letting the cream fabrics glow against deep greens.",
    cover: "work/photography-videography/editorial-2/06.webp",
    images: [],
    sections: [
      {
        nav: "Shoot",
        title: "The shoot",
        layout: "scroll-grid",
        images: [
          { src: "work/photography-videography/editorial-2/01.webp", w: 1600, h: 1067 },
          { src: "work/photography-videography/editorial-2/02.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/editorial-2/03.webp", w: 1600, h: 1067 },
          { src: "work/photography-videography/editorial-2/04.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/editorial-2/05.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/editorial-2/06.webp", w: 1600, h: 1067 },
          { src: "work/photography-videography/editorial-2/07.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/editorial-2/08.webp", w: 1600, h: 1067 },
          { src: "work/photography-videography/editorial-2/09.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/editorial-2/10.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/editorial-2/11.webp", w: 1600, h: 1067 },
          { src: "work/photography-videography/editorial-2/12.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/editorial-2/13.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/editorial-2/14.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/editorial-2/15.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/editorial-2/16.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/editorial-2/17.webp", w: 1400, h: 2100 },
        ],
      },
    ],
    color: "#c9b89a",
  },
  {
    title: "Talkies Era Reimagined",
    category: "Photography & Videography",
    year: "2026",
    medium: "hands", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Photography", "Styling", "Editorial"],
    team: true,
    summary: "Five heroines of 1930s Indian cinema, each paired with an artist of her decade, styled and shot as a 32-page fashion magazine.",
    description:
      "Escapist Modernity. The 1930s were a decade caught between economic uncertainty and an intense desire for progress. As the Depression, censorship and the freedom struggle pressed in, " +
      "Indian cinema found its voice, and its women stepped forward as heroines for the first time. Across the world, the same hunger for escape gave rise to Surrealism, the golden age of comics, " +
      "Hollywood glamour and Broadway. Drawing from these, the theme explores the tension between modernity and fantasy, and asks how far the decade's heroines could have gone if they had been free to dream. " +
      "Five of them each meet an artist of her decade: Alam Ara and Frida Kahlo, Devika Rani's princess and Picasso, the President and Schiaparelli, Fearless Nadia and Wonder Woman, the Street Singer and Dalí. " +
      "Keywords: escapism, surrealism, feminism, transition. Styled, shot and laid out as \"The Escape Issue\", a Harper's Bazaar–style magazine (an academic concept, not an official Bazaar publication). " +
      "Styling & photography team: Aashana, Akash, Avishkar, Jyotsana, Keerti, Sivanandan; models: Janvi Sivanandan, Dhiya Prarambhi, Aashana.",
    cover: "work/photography-videography/talkies-era/07.webp",
    images: [],
    sections: [
      {
        nav: "Shoot",
        title: "The shoot",
        layout: "scroll-grid",
        images: [
          { src: "work/photography-videography/talkies-era/01.webp", w: 1024, h: 1536 },
          { src: "work/photography-videography/talkies-era/02.webp", w: 1024, h: 1536 },
          { src: "work/photography-videography/talkies-era/03.webp", w: 1365, h: 2048 },
          { src: "work/photography-videography/talkies-era/04.webp", w: 1086, h: 1448 },
          { src: "work/photography-videography/talkies-era/05.webp", w: 1024, h: 1536 },
          { src: "work/photography-videography/talkies-era/06.webp", w: 1024, h: 1536 },
          { src: "work/photography-videography/talkies-era/07.webp", w: 1489, h: 801 },
          { src: "work/photography-videography/talkies-era/08.webp", w: 1024, h: 1536 },
          { src: "work/photography-videography/talkies-era/09.webp", w: 1200, h: 1600 },
        ],
      },
    ],
    flipbook: {
      label: "The Escape Issue",
      ratio: 1000 / 1416,
      pages: [
        "work/photography-videography/talkies-era/book/01.webp",
        "work/photography-videography/talkies-era/book/02.webp",
        "work/photography-videography/talkies-era/book/03.webp",
        "work/photography-videography/talkies-era/book/04.webp",
        "work/photography-videography/talkies-era/book/05.webp",
        "work/photography-videography/talkies-era/book/06.webp",
        "work/photography-videography/talkies-era/book/07.webp",
        "work/photography-videography/talkies-era/book/08.webp",
        "work/photography-videography/talkies-era/book/09.webp",
        "work/photography-videography/talkies-era/book/10.webp",
        "work/photography-videography/talkies-era/book/11.webp",
        "work/photography-videography/talkies-era/book/12.webp",
        "work/photography-videography/talkies-era/book/13.webp",
        "work/photography-videography/talkies-era/book/14.webp",
        "work/photography-videography/talkies-era/book/15.webp",
        "work/photography-videography/talkies-era/book/16.webp",
        "work/photography-videography/talkies-era/book/17.webp",
        "work/photography-videography/talkies-era/book/18.webp",
        "work/photography-videography/talkies-era/book/19.webp",
        "work/photography-videography/talkies-era/book/20.webp",
        "work/photography-videography/talkies-era/book/21.webp",
        "work/photography-videography/talkies-era/book/22.webp",
        "work/photography-videography/talkies-era/book/23.webp",
        "work/photography-videography/talkies-era/book/24.webp",
        "work/photography-videography/talkies-era/book/25.webp",
        "work/photography-videography/talkies-era/book/26.webp",
        "work/photography-videography/talkies-era/book/27.webp",
        "work/photography-videography/talkies-era/book/28.webp",
        "work/photography-videography/talkies-era/book/29.webp",
        "work/photography-videography/talkies-era/book/30.webp",
        "work/photography-videography/talkies-era/book/31.webp",
        "work/photography-videography/talkies-era/book/32.webp",
      ],
    },
    color: "#8a1c1c",
  },
  {
    title: "Fashion Editorial Shoot",
    category: "Photography & Videography",
    year: "2026",
    medium: "hands", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Photography", "Styling"],
    stats: { views: 107, appreciations: 7 }, // Behance, 14 Nov 2026
    summary: "An editorial shoot for a designer collection, built on mood and atmosphere.",
    description: "An editorial fashion shoot for a designer collection, built on mood and atmosphere: golden-hour light, open grassland and pylons on the hills, and the slow hour after sunset.",
    behance: "https://www.behance.net/gallery/250810673/Fashion-Editorial-Shoot",
    cover: "work/photography-videography/fashion-editorial/01.webp",
    images: [],
    sections: [
      {
        nav: "Shoot",
        title: "The shoot",
        layout: "scroll-grid",
        images: [
          { src: "work/photography-videography/fashion-editorial/01.webp", w: 1600, h: 1067 },
          { src: "work/photography-videography/fashion-editorial/02.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/fashion-editorial/03.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/fashion-editorial/04.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/fashion-editorial/05.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/fashion-editorial/06.webp", w: 1600, h: 1067 },
          { src: "work/photography-videography/fashion-editorial/07.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/fashion-editorial/08.webp", w: 1400, h: 2488 },
          { src: "work/photography-videography/fashion-editorial/09.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/fashion-editorial/10.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/fashion-editorial/11.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/fashion-editorial/12.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/fashion-editorial/13.webp", w: 1600, h: 1067 },
          { src: "work/photography-videography/fashion-editorial/14.webp", w: 1400, h: 2488 },
          { src: "work/photography-videography/fashion-editorial/15.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/fashion-editorial/16.webp", w: 513, h: 770 },
          { src: "work/photography-videography/fashion-editorial/17.webp", w: 514, h: 770 },
          { src: "work/photography-videography/fashion-editorial/18.webp", w: 514, h: 770 },
          { src: "work/photography-videography/fashion-editorial/19.webp", w: 700, h: 1051 },
          { src: "work/photography-videography/fashion-editorial/20.webp", w: 629, h: 419 },
        ],
      },
    ],
    color: "#cfc4d9",
  },
  {
    title: "#WhatIsSexy? — Campaign Shoot",
    category: "Photography & Videography",
    year: "2026",
    medium: "hands", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Photography", "Styling", "Branding"],
    team: true,
    stats: { views: 14, appreciations: 1 }, // Behance, 14 Nov 2026
    summary: "A five-look campaign shoot for Durex on consent, respect and confidence — from brand research to billboards.",
    description: "An academic campaign shoot exploring the intersection of fashion photography, visual storytelling, and responsible brand communication. Inspired by Durex's bold communication identity, #WhatIsSexy? challenges conventional perceptions of attraction by highlighting consent, respect, confidence, personal boundaries, and emotional safety. An independent academic concept developed for educational purposes, not an official Durex campaign. Team: Aashana Ramavat, Avishkar Kale, Prajakta Mahindrakar, Paraj Parikh, Sanskruti Zankar.",
    behance: "https://www.behance.net/gallery/257582083/Fashion-Styling-ft-Durex",
    cover: "work/photography-videography/durex-styling/cover.webp", // the Behance cover
    images: [],
    sections: [
      {
        nav: "Shoot",
        title: "The shoot",
        intro: "Raw frames from the studio shoot, look by look.",
        layout: "scroll-grid",
        images: [
          { src: "work/photography-videography/durex-styling/shoot/01.webp", w: 1190, h: 1684 },
          { src: "work/photography-videography/durex-styling/shoot/02.webp", w: 1190, h: 1684 },
          { src: "work/photography-videography/durex-styling/shoot/03.webp", w: 1190, h: 1684 },
          { src: "work/photography-videography/durex-styling/shoot/04.webp", w: 1094, h: 728 },
          { src: "work/photography-videography/durex-styling/shoot/05.webp", w: 1190, h: 1684 },
          { src: "work/photography-videography/durex-styling/shoot/06.webp", w: 1190, h: 1684 },
          { src: "work/photography-videography/durex-styling/shoot/07.webp", w: 1094, h: 686 },
          { src: "work/photography-videography/durex-styling/shoot/08.webp", w: 1400, h: 933 },
          { src: "work/photography-videography/durex-styling/shoot/09.webp", w: 1190, h: 1684 },
          { src: "work/photography-videography/durex-styling/shoot/10.webp", w: 1190, h: 1684 },
          { src: "work/photography-videography/durex-styling/shoot/11.webp", w: 1190, h: 1684 },
          { src: "work/photography-videography/durex-styling/shoot/12.webp", w: 1190, h: 1684 },
          { src: "work/photography-videography/durex-styling/shoot/13.webp", w: 1190, h: 1684 },
          { src: "work/photography-videography/durex-styling/shoot/14.webp", w: 1190, h: 1684 },
          { src: "work/photography-videography/durex-styling/shoot/15.webp", w: 1190, h: 1684 },
          { src: "work/photography-videography/durex-styling/shoot/16.webp", w: 1190, h: 1684 },
          { src: "work/photography-videography/durex-styling/shoot/17.webp", w: 1190, h: 1684 },
          { src: "work/photography-videography/durex-styling/shoot/18.webp", w: 1190, h: 1684 },
          { src: "work/photography-videography/durex-styling/shoot/19.webp", w: 1094, h: 728 },
        ],
      },
      {
        nav: "Research",
        title: "Brand research & campaign",
        intro: "Who Durex is and how it speaks — product range, audience, communication style, packaging and social media — leading to the #WhatIsSexy? campaign, its elements, lighting, moodboard and personas.",
        images: [
          { src: "work/photography-videography/durex-styling/02.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/03.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/04.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/05.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/06.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/07.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/08.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/09.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/10.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/11.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/12.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/13.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/14.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/15.webp", w: 1600, h: 900 },
        ],
      },
      {
        nav: "Look 1",
        group: "Look ideation",
        title: "A Date Gone Wrong",
        intro: "A girl on a first date who wants comfort, choice and clear communication instead of pressure. Her persona shows that consent is sexy and attraction should never feel forced.",
        images: [
          { src: "work/photography-videography/durex-styling/16.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/17.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/18.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/19.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/20.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/21.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/22.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/23.webp", w: 1600, h: 900 },
        ],
      },
      {
        nav: "Look 2",
        group: "Look ideation",
        title: "Crashing the Party",
        intro: "A social, outgoing guy in a party setting who learns that confidence is not about pushing limits. His persona shows that knowing when to stop is sexy.",
        images: [
          { src: "work/photography-videography/durex-styling/24.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/25.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/26.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/27.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/28.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/29.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/30.webp", w: 1600, h: 900 },
        ],
      },
      {
        nav: "Look 3",
        group: "Look ideation",
        title: "Unplugging at Midnight",
        intro: "A girl who unwinds after a long day by scrolling on her bed, and gets an unsolicited image from an unknown number without consent.",
        images: [
          { src: "work/photography-videography/durex-styling/31.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/32.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/33.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/34.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/35.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/36.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/37.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/38.webp", w: 1600, h: 900 },
        ],
      },
      {
        nav: "Look 4",
        group: "Look ideation",
        title: "Campus Catwalk",
        intro: "A confident queer student expressing identity through fashion, body language and self-assurance. Their storyline shows that acceptance and boundaries are sexy, especially in spaces where people are often judged.",
        images: [
          { src: "work/photography-videography/durex-styling/39.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/40.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/41.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/42.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/43.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/44.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/45.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/46.webp", w: 1600, h: 900 },
        ],
      },
      {
        nav: "Look 5",
        group: "Look ideation",
        title: "The Cubicle Chronicles",
        intro: "A young intern navigating workplace attention, power dynamics and uncomfortable comments. Their storyline shows that respect is sexy, especially in professional spaces.",
        images: [
          { src: "work/photography-videography/durex-styling/47.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/48.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/49.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/50.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/51.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/52.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/53.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/54.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/55.webp", w: 1600, h: 900 },
        ],
      },
      {
        nav: "Application",
        title: "The campaign in application",
        intro: "The looks carried into Instagram posts and billboards.",
        images: [
          { src: "work/photography-videography/durex-styling/56.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/57.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/58.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/59.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/60.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/durex-styling/61.webp", w: 1600, h: 900 },
        ],
      },
    ],
    color: "#c6d6e8",
  },
  {
    title: "Sthetix in Stone",
    category: "Photography & Videography",
    year: "2026",
    medium: "hands", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Photography"],
    stats: { views: 5, appreciations: 2 }, // Behance, 14 Nov 2026
    summary: "Product photography of carved marble objects — form, texture and light on black.",
    description: "STHETIX IN STONE is a product photography project that explores the timeless beauty of sculptural stone objects through form, texture, and light. The series captures the intricate craftsmanship, organic curves, and natural patterns of marble, transforming functional objects into artistic statements.\\n\\nSet against a minimal black backdrop, the photographs emphasize the contrast between light and shadow, highlighting the unique textures, polished surfaces, and intricate detailing of each piece. Carefully controlled lighting brings out the depth and dimensionality of the stone, while thoughtfully composed frames create a sense of sophistication and exclusivity.\\n\\nThe project combines minimalist product photography with an editorial luxury aesthetic, celebrating the relationship between material, craftsmanship, and visual storytelling. Through dramatic contrasts and refined compositions, STHETIX IN STONE presents everyday objects as timeless pieces of art.",
    behance: "https://www.behance.net/gallery/258007489/Product-Shoot-STHETIX-IN-STONE",
    cover: "work/photography-videography/sthetix-in-stone/cover.webp",
    images: [],
    sections: [
      {
        nav: "Shoot",
        title: "The shoot",
        layout: "scroll-grid",
        images: [
          { src: "work/photography-videography/sthetix-in-stone/02.webp", w: 1400, h: 934 },
          { src: "work/photography-videography/sthetix-in-stone/03.webp", w: 1400, h: 933 },
          { src: "work/photography-videography/sthetix-in-stone/04.webp", w: 1600, h: 1068 },
          { src: "work/photography-videography/sthetix-in-stone/05.webp", w: 1400, h: 936 },
          { src: "work/photography-videography/sthetix-in-stone/06.webp", w: 1400, h: 936 },
          { src: "work/photography-videography/sthetix-in-stone/07.webp", w: 1600, h: 1068 },
        ],
      },
    ],
    color: "#3a3a3a",
  },

  {
    title: "WIPO Documentary",
    category: "Photography & Videography",
    year: "2026",
    medium: "hands", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Film", "Photography"],
    team: true,
    summary: "A 3-minute documentary on the WIPO-sponsored BioDesign fellowship, which brings innovators from Africa to IIT Bombay — which I directed and shot.",
    // written from the film's testimonial and the CV
    description:
      "A short documentary on the WIPO-sponsored BioDesign fellowship, run with India's Department of Biotechnology, which brings innovators from Africa and other developing countries to India " +
      "to learn the art of innovation — taking ideas from the lab to the market. The film follows one fellow through her days at IIT Bombay: the CAD room, " +
      "the lab bench and the hardware she builds, conversations with mentors and fellow innovators, and the quieter moments in between. " +
      "It is anchored by a testimonial from Prof. Rohit Srivastava of IIT Bombay's Department of Biosciences and Bioengineering, one of the fellowship's hosts, on how the fellows work on real-life problems — " +
      "finding a solution, building and testing a prototype and taking it to market — mentored by senior clinicians and industry experts. " +
      "I directed and filmed it, working with an 8–10 member production team from November 2025 to January 2026.",
    video: { src: "work/photography-videography/wipo-documentary/film.mp4", poster: "work/photography-videography/wipo-documentary/poster.webp" },
    cover: "work/photography-videography/wipo-documentary/poster.webp",
    images: [],
    color: "#a9bfa4",
  },
  {
    title: "Shorona: Character Shoot",
    category: "Photography & Videography",
    year: "2026",
    medium: "hands", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Photography", "Styling"],
    team: true,
    stats: { views: 81, appreciations: 3 }, // Behance, 14 Nov 2026
    summary: "Helena from A Midsummer Night's Dream, reimagined in 1880s colonial Bengal and photographed on location.",
    description: "This project reimagines A Midsummer Night's Dream by adapting the character of Helena into the setting of 1880s colonial Bengal (Alipore, Calcutta). The goal was to reconstruct her identity within a new cultural and historical context, blending Bengali traditions with British colonial influences. Through character study and research on textiles, folktales, and social dynamics, a new visual interpretation of Helena was developed. The character was then brought to life in a location shoot — light, setting and pose working with the costume to tell her story in a series of portraits. Team: Aashana Ramavati, Avishkar Kale, Prajakta Mahindrakar, Paraj Parikh, Sanskruti Zankar.",
    behance: "https://www.behance.net/gallery/248551049/Shorona-Costume-Styling",
    cover: "work/photography-videography/shorona/01.webp",
    images: [],
    sections: [
      {
        nav: "Shoot",
        title: "The shoot",
        layout: "scroll-grid",
        images: [
          { src: "work/photography-videography/shorona/shoot/01.webp", w: 1400, h: 934 },
          { src: "work/photography-videography/shorona/shoot/02.webp", w: 1400, h: 2099 },
          { src: "work/photography-videography/shorona/shoot/03.webp", w: 1400, h: 934 },
          { src: "work/photography-videography/shorona/shoot/04.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/shorona/shoot/05.webp", w: 1400, h: 2099 },
          { src: "work/photography-videography/shorona/shoot/06.webp", w: 1400, h: 2099 },
          { src: "work/photography-videography/shorona/shoot/07.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/shorona/shoot/08.webp", w: 1400, h: 2101 },
          { src: "work/photography-videography/shorona/shoot/09.webp", w: 1400, h: 934 },
          { src: "work/photography-videography/shorona/shoot/10.webp", w: 1400, h: 788 },
          { src: "work/photography-videography/shorona/shoot/11.webp", w: 1400, h: 1867 },
          { src: "work/photography-videography/shorona/shoot/12.webp", w: 1400, h: 1867 },
          { src: "work/photography-videography/shorona/shoot/13.webp", w: 1400, h: 2488 },
          { src: "work/photography-videography/shorona/shoot/14.webp", w: 1400, h: 2488 },
          { src: "work/photography-videography/shorona/shoot/15.webp", w: 1400, h: 2488 },
          { src: "work/photography-videography/shorona/shoot/16.webp", w: 1400, h: 2488 },
        ],
      },
      {
        nav: "Story",
        title: "The story",
        intro: "Helena from A Midsummer Night's Dream, carried into 1880s colonial Bengal — the brief, her role in the play and who she is.",
        images: [
          { src: "work/photography-videography/shorona/02.webp", w: 1600, h: 1067 },
          { src: "work/photography-videography/shorona/04.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/shorona/05.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/shorona/06.webp", w: 1600, h: 900 },
        ],
      },
      {
        nav: "Petni",
        title: "Helena × Petni",
        intro: "The Bengali folk spirit she becomes: why the Petni, and where the two meet.",
        images: [
          { src: "work/photography-videography/shorona/07.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/shorona/08.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/shorona/09.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/shorona/10.webp", w: 1600, h: 900 },
        ],
      },
      {
        nav: "Shorona",
        title: "Becoming Shorona",
        intro: "The character, her sketch and the transformation from Helena to Shorona.",
        images: [
          { src: "work/photography-videography/shorona/11.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/shorona/12.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/shorona/14.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/shorona/19.webp", w: 1600, h: 900 },
        ],
      },
      {
        nav: "Boards",
        title: "Boards",
        intro: "Character, mood, look and accessories, hair and makeup, pose and lighting.",
        images: [
          { src: "work/photography-videography/shorona/13.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/shorona/15.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/shorona/16.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/shorona/17.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/shorona/18.webp", w: 1600, h: 900 },
        ],
      },
      {
        nav: "BTS",
        title: "Behind the scenes",
        images: [
          { src: "work/photography-videography/shorona/23.webp", w: 1600, h: 900 },
        ],
      },
    ],
    color: "#d9b8b0",
  },  {
    title: "Sanganeri Block Print",
    category: "Photography & Videography",
    year: "2025",
    medium: "hands", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Film", "Photography"],
    team: true,
    summary: "A craft documentary on Sanganeri block printing, filmed over two months (9 June – 14 August 2025).",
    description:
      "Aakruti — The Sanganeri Legacy: craft research and documentation of Sanganeri hand block printing in Sanganer, Jaipur, a living tradition rooted in Rajasthan for over four centuries. " +
      "Through fieldwork and conversations with master artisans, institutions and stakeholders, we traced the craft's history, techniques and contemporary changes — from the Chhipa community and natural dyes to markets, schemes and the artisans' own voices. " +
      "My role: geographical research, artisan connect and photography. Team: Anusha Pujari, Gauri Rajguru, Avishkar Kale, Kartik Kalbande, Palak Birla, Pratika Gupta, Shreya Arya; mentor: Shruti Soharia Singh, NIFT Mumbai.",
    video: { src: "work/photography-videography/craft-documentation/film.mp4", poster: "work/photography-videography/craft-documentation/poster.webp" },
    cover: "work/photography-videography/craft-documentation/poster.webp",
    images: [],
    flipbook: {
      label: "Aakruti — the craft documentation",
      // the document is laid out in spreads: each page here is a whole spread
      spreads: true,
      ratio: 2000 / 707,
      pages: [
        "work/photography-videography/craft-documentation/book/01.webp",
        "work/photography-videography/craft-documentation/book/02.webp",
        "work/photography-videography/craft-documentation/book/03.webp",
        "work/photography-videography/craft-documentation/book/04.webp",
        "work/photography-videography/craft-documentation/book/05.webp",
        "work/photography-videography/craft-documentation/book/06.webp",
        "work/photography-videography/craft-documentation/book/07.webp",
        "work/photography-videography/craft-documentation/book/08.webp",
        "work/photography-videography/craft-documentation/book/09.webp",
        "work/photography-videography/craft-documentation/book/10.webp",
        "work/photography-videography/craft-documentation/book/11.webp",
        "work/photography-videography/craft-documentation/book/12.webp",
        "work/photography-videography/craft-documentation/book/13.webp",
        "work/photography-videography/craft-documentation/book/14.webp",
        "work/photography-videography/craft-documentation/book/15.webp",
        "work/photography-videography/craft-documentation/book/16.webp",
        "work/photography-videography/craft-documentation/book/17.webp",
        "work/photography-videography/craft-documentation/book/18.webp",
        "work/photography-videography/craft-documentation/book/19.webp",
        "work/photography-videography/craft-documentation/book/20.webp",
        "work/photography-videography/craft-documentation/book/21.webp",
        "work/photography-videography/craft-documentation/book/22.webp",
        "work/photography-videography/craft-documentation/book/23.webp",
        "work/photography-videography/craft-documentation/book/24.webp",
        "work/photography-videography/craft-documentation/book/25.webp",
        "work/photography-videography/craft-documentation/book/26.webp",
        "work/photography-videography/craft-documentation/book/27.webp",
        "work/photography-videography/craft-documentation/book/28.webp",
        "work/photography-videography/craft-documentation/book/29.webp",
        "work/photography-videography/craft-documentation/book/30.webp",
        "work/photography-videography/craft-documentation/book/31.webp",
        "work/photography-videography/craft-documentation/book/32.webp",
        "work/photography-videography/craft-documentation/book/33.webp",
        "work/photography-videography/craft-documentation/book/34.webp",
        "work/photography-videography/craft-documentation/book/35.webp",
        "work/photography-videography/craft-documentation/book/36.webp",
        "work/photography-videography/craft-documentation/book/37.webp",
        "work/photography-videography/craft-documentation/book/38.webp",
        "work/photography-videography/craft-documentation/book/39.webp",
        "work/photography-videography/craft-documentation/book/40.webp",
        "work/photography-videography/craft-documentation/book/41.webp",
        "work/photography-videography/craft-documentation/book/42.webp",
        "work/photography-videography/craft-documentation/book/43.webp",
        "work/photography-videography/craft-documentation/book/44.webp",
        "work/photography-videography/craft-documentation/book/45.webp",
        "work/photography-videography/craft-documentation/book/46.webp",
        "work/photography-videography/craft-documentation/book/47.webp",
        "work/photography-videography/craft-documentation/book/48.webp",
        "work/photography-videography/craft-documentation/book/49.webp",
        "work/photography-videography/craft-documentation/book/50.webp",
        "work/photography-videography/craft-documentation/book/51.webp",
        "work/photography-videography/craft-documentation/book/52.webp",
        "work/photography-videography/craft-documentation/book/53.webp",
        "work/photography-videography/craft-documentation/book/54.webp",
        "work/photography-videography/craft-documentation/book/55.webp",
        "work/photography-videography/craft-documentation/book/56.webp",
        "work/photography-videography/craft-documentation/book/57.webp",
        "work/photography-videography/craft-documentation/book/58.webp",
        "work/photography-videography/craft-documentation/book/59.webp",
        "work/photography-videography/craft-documentation/book/60.webp",
        "work/photography-videography/craft-documentation/book/61.webp",
        "work/photography-videography/craft-documentation/book/62.webp",
        "work/photography-videography/craft-documentation/book/63.webp",
        "work/photography-videography/craft-documentation/book/64.webp",
        "work/photography-videography/craft-documentation/book/65.webp",
      ],
    },
    color: "#c9a48c",
  },
  {
    title: "Studio Photography: Keibu Keioiba",
    category: "Photography & Videography",
    year: "2025",
    medium: "hands", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Photography", "Styling"],
    stats: { views: 52, appreciations: 5 }, // Behance, 14 Nov 2026
    summary: "Characters from the Manipuri folktale Keibu Keioiba, brought to life in the studio.",
    // DRAFT — written from the images; check it
    description: "A studio photography project that showcases characters from the Manipuri folklore Keibu Keioiba — from the story and its characters to the moodboard, makeup and final portraits.",
    behance: "https://www.behance.net/gallery/248127531/STUDIO-PHOTOGRAPHY-KEIBU-KEIOIBA",
    cover: "work/photography-videography/keibu-keioiba/01.webp",
    images: [],
    sections: [
      {
        nav: "Shoot",
        title: "The shoot",
        layout: "scroll-grid",
        images: [
          { src: "work/photography-videography/keibu-keioiba/shoot/01.webp", w: 1400, h: 932 },
          { src: "work/photography-videography/keibu-keioiba/shoot/02.webp", w: 1400, h: 934 },
          { src: "work/photography-videography/keibu-keioiba/shoot/03.webp", w: 1400, h: 2099 },
          { src: "work/photography-videography/keibu-keioiba/shoot/04.webp", w: 1400, h: 2100 },
          { src: "work/photography-videography/keibu-keioiba/shoot/05.webp", w: 1400, h: 934 },
          { src: "work/photography-videography/keibu-keioiba/shoot/06.webp", w: 1400, h: 934 },
          { src: "work/photography-videography/keibu-keioiba/shoot/07.webp", w: 1400, h: 2098 },
          { src: "work/photography-videography/keibu-keioiba/shoot/08.webp", w: 1318, h: 1976 },
          { src: "work/photography-videography/keibu-keioiba/shoot/09.webp", w: 1126, h: 1688 },
          { src: "work/photography-videography/keibu-keioiba/shoot/10.webp", w: 1400, h: 934 },
          { src: "work/photography-videography/keibu-keioiba/shoot/11.webp", w: 1140, h: 1710 },
          { src: "work/photography-videography/keibu-keioiba/shoot/12.webp", w: 1024, h: 1536 },
        ],
      },
      {
        nav: "Process",
        title: "Story, characters & styling",
        intro: "The folktale and its characters, the moodboard, makeup, styling and pose references behind the shoot.",
        images: [
          { src: "work/photography-videography/keibu-keioiba/01.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/keibu-keioiba/02.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/keibu-keioiba/03.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/keibu-keioiba/04.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/keibu-keioiba/05.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/keibu-keioiba/06.webp", w: 1600, h: 900 },
          { src: "work/photography-videography/keibu-keioiba/07.webp", w: 1600, h: 900 },
        ],
      },
    ],
    color: "#d9cbb6",
  },
  {
    title: "Studio Photography: Buldak Ramen",
    category: "Photography & Videography",
    year: "2025",
    medium: "hands", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Photography", "Styling"],
    stats: { views: 121, appreciations: 5 }, // Behance, 14 Nov 2026
    summary: "Concept-based food photography that turns Buldak's heat into image.",
    description: "This project explores concept-based food photography for Buldak, focusing on visually expressing the intensity of spice. Combining studio photography with illustrative elements, the visuals highlight texture, movement, and heat through bold compositions and high-contrast lighting. By blending real imagery with expressive overlays, the project moves beyond traditional food photography to create a dynamic and sensory representation of Buldak's fiery identity.",
    behance: "https://www.behance.net/gallery/248170591/Studio-Photography-Buldak-Ramen",
    cover: "work/photography-videography/buldak-ramen/01.webp",
    images: [
      { src: "work/photography-videography/buldak-ramen/02.webp", w: 1600, h: 2170 },
      { src: "work/photography-videography/buldak-ramen/03.webp", w: 1600, h: 1948 },
      { src: "work/photography-videography/buldak-ramen/04.webp", w: 1600, h: 1744 },
      { src: "work/photography-videography/buldak-ramen/05.webp", w: 1600, h: 3753 },
    ],
    color: "#e8c3a8",
  },
  {
    title: "Faredoon's Food Photography",
    category: "Photography & Videography",
    year: "2025",
    medium: "hands", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Photography", "Styling", "Props", "3D"],
    team: true,
    stats: { views: 41, appreciations: 5 }, // Behance, 14 Nov 2026
    summary: "Food photography and styling for Faredoon's, from moodboard to a planned set.",
    // DRAFT — written from the images; check it
    description: "A food photography and styling project for Faredoon's — from the moodboard and colour palette to a 3D-planned set and the final shoot. Shot on a Sony A7 III and edited in Capture One, Lightroom and Photoshop.",
    behance: "https://www.behance.net/gallery/256987947/Faredoons-Food-Photography",
    cover: "work/photography-videography/faredoons/01.webp",
    images: [],
    sections: [
      {
        nav: "Shoot",
        title: "The shoot",
        intro: "The final photographs, shot on a miniature café set.",
        layout: "scroll-grid",
        images: [
          { src: "work/photography-videography/faredoons/shoot/01.webp", w: 794, h: 525 },
          { src: "work/photography-videography/faredoons/shoot/02.webp", w: 792, h: 525 },
          { src: "work/photography-videography/faredoons/shoot/03.webp", w: 1594, h: 1061 },
          { src: "work/photography-videography/faredoons/shoot/04.webp", w: 794, h: 527 },
          { src: "work/photography-videography/faredoons/shoot/05.webp", w: 792, h: 527 },
          { src: "work/photography-videography/faredoons/shoot/06.webp", w: 1594, h: 1064 },
          { src: "work/photography-videography/faredoons/shoot/07.webp", w: 794, h: 526 },
          { src: "work/photography-videography/faredoons/shoot/08.webp", w: 792, h: 526 },
          { src: "work/photography-videography/faredoons/shoot/09.webp", w: 1594, h: 1068 },
          { src: "work/photography-videography/faredoons/shoot/10.webp", w: 793, h: 526 },
          { src: "work/photography-videography/faredoons/shoot/11.webp", w: 793, h: 526 },
        ],
      },
      {
        nav: "Process",
        title: "Concept & set",
        intro: "The brand, palette, menu picks and the 3D-planned miniature set, from design to setup.",
        images: [
          { src: "work/photography-videography/faredoons/01.webp", w: 1600, h: 856 },
          { src: "work/photography-videography/faredoons/02.webp", w: 1600, h: 585 },
          { src: "work/photography-videography/faredoons/03.webp", w: 1600, h: 806 },
          { src: "work/photography-videography/faredoons/04.webp", w: 1600, h: 1032 },
          { src: "work/photography-videography/faredoons/05.webp", w: 1600, h: 1013 },
          { src: "work/photography-videography/faredoons/06.webp", w: 1600, h: 913 },
        ],
      },
      {
        nav: "In use",
        title: "Photographs in use",
        images: [
          { src: "work/photography-videography/faredoons/12.webp", w: 1600, h: 2326 },
          { src: "work/photography-videography/faredoons/13.webp", w: 1600, h: 2307 },
        ],
      },
    ],
    color: "#e2d0b0",
  },
  {
    title: "Experience Nashik: Photobook",
    category: "Photography & Videography",
    year: "2024",
    medium: "hands", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Photography", "Editorial"],
    stats: { views: 213, appreciations: 8 }, // Behance, 14 Nov 2026
    summary: "A coffee table book: a slow walk through Nashik.",
    description: "This coffee table book is a slow walk through Nashik, seen through my lens and shaped by instinct rather than intent. The photographs move between the sacred and the ordinary — early mornings, restless streets, fading light, and unnoticed details that often go unrecorded. Each image lingers like a pause, inviting the viewer to experience the city not as a destination, but as a feeling: layered, lived-in, and quietly enduring.",
    behance: "https://www.behance.net/gallery/215579545/EXPERIENCE-NASHIK-PHOTOBOOK",
    cover: "work/photography-videography/experience-nashik/01.webp",
    images: [
      { src: "work/photography-videography/experience-nashik/02.webp", w: 1600, h: 896 },
      { src: "work/photography-videography/experience-nashik/03.webp", w: 1600, h: 1024 },
      { src: "work/photography-videography/experience-nashik/04.webp", w: 1600, h: 948 },
      { src: "work/photography-videography/experience-nashik/05.webp", w: 1600, h: 1024 },
      { src: "work/photography-videography/experience-nashik/06.webp", w: 1600, h: 1024 },
      { src: "work/photography-videography/experience-nashik/07.webp", w: 1600, h: 948 },
      { src: "work/photography-videography/experience-nashik/08.webp", w: 1600, h: 948 },
      { src: "work/photography-videography/experience-nashik/09.webp", w: 1600, h: 1024 },
      { src: "work/photography-videography/experience-nashik/10.webp", w: 1600, h: 1024 },
      { src: "work/photography-videography/experience-nashik/11.webp", w: 1600, h: 1152 },
      { src: "work/photography-videography/experience-nashik/12.webp", w: 1600, h: 1152 },
      { src: "work/photography-videography/experience-nashik/13.webp", w: 1600, h: 5768 },
    ],
    color: "#c4d3d9",
  },
  {
    title: "Product Advertisement: Sprite Can",
    category: "Photography & Videography",
    year: "2023",
    medium: "screen", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Photography"],
    stats: { views: 166, appreciations: 13 }, // Behance, 14 Nov 2026
    summary: "A bold product poster for Sprite, made in Semester 1 of the Foundation Programme at NIFT Hyderabad.",
    description: "A product advertisement for Sprite, made for the Digital Design and Communication course in Semester 1 of the Foundation Programme at NIFT Hyderabad.",
    behance: "https://www.behance.net/gallery/203334665/Product-advertisement-Sprite-Can",
    cover: "work/photography-videography/sprite-can/01.webp",
    images: [],
    color: "#cfe3c4",
  },
  {
    title: "Product Advertisement: Zudio Nail Paint",
    category: "Photography & Videography",
    year: "2023",
    medium: "screen", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Photography"],
    stats: { views: 144, appreciations: 12 }, // Behance, 14 Nov 2026
    summary: "A product poster for Zudio's nail paint, made in Semester 1 at NIFT Hyderabad.",
    description: "A product advertisement for Zudio nail paint, made for the Digital Design and Communication course in Semester 1 of the Foundation Programme at NIFT Hyderabad.",
    behance: "https://www.behance.net/gallery/203398089/Product-Advertisement-Zudio-Nail-Paint",
    cover: "work/photography-videography/zudio-nail-paint/01.webp",
    images: [],
    color: "#e7c4cf",
  },







  {
    title: "Xyricon",
    category: "Branding",
    year: "2026",
    medium: "screen", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Branding", "Typography"],
    stats: { views: 13, appreciations: 2 }, // Behance, 14 Nov 2026
    summary: "Room Tone: an identity for a one-night electronic music festival in a warehouse.",
    description: "Room Tone is a visual identity for Xyricon, a one-night electronic music festival imagined inside the East Dock warehouse. A jagged waveform runs through the experience, small enough to fit on a wristband and large enough to hang in acid-lime light above the crowd. The warehouse has three rooms, each with its own sound, number and colour. SUB carries the bass, WIRE hosts live electronics, and AIR closes the night with an ambient set. Violet 02 always leads to WIRE, whether you spot it on a street poster, check it in the mobile programme, or follow it through a dark corridor.",
    behance: "https://www.behance.net/gallery/257932255/Logo-Design-Xyricon",
    cover: "work/branding/xyricon/cover.webp",
    images: [
      { src: "work/branding/xyricon/01.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/02.webp", w: 1400, h: 470 },
      { src: "work/branding/xyricon/03.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/04.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/05.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/06.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/07.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/08.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/09.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/10.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/11.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/12.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/13.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/14.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/15.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/16.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/17.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/18.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/19.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/20.webp", w: 1600, h: 1000 },
      { src: "work/branding/xyricon/21.webp", w: 1600, h: 1000 },
    ],
    color: "#c6f24e",
  },
  {
    title: "Aurevia",
    category: "Branding",
    year: "2026",
    medium: "screen", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Branding", "Props"],
    stats: { views: 13, appreciations: 2 }, // Behance, 14 Nov 2026
    summary: "Luxury paper packaging where the box becomes a tray after the gift is opened.",
    description: "Aurevia is a luxury paper packaging concept built around a simple question. What happens to the box after the gift is opened? Its signature Pennon box closes with two overlapping ivory flaps. Fold them back and the vermilion lining becomes a shallow tray for a ring on a bedside table or a key by the door. The logo echoes that gesture through two opposing origami forms, one outlined and one solid. Pressed into paper without ink, the mark reveals itself in light and shadow. The same diagonal fold shapes the carrier handle and, at a larger scale, the paper installation in the shop window.",
    behance: "https://www.behance.net/gallery/257929553/Logo-Design-Aurevia",
    cover: "work/branding/aurevia/cover.webp",
    images: [
      { src: "work/branding/aurevia/01.webp", w: 1600, h: 1000 },
      { src: "work/branding/aurevia/02.webp", w: 1400, h: 470 },
      { src: "work/branding/aurevia/03.webp", w: 1600, h: 1000 },
      { src: "work/branding/aurevia/04.webp", w: 1600, h: 1000 },
      { src: "work/branding/aurevia/05.webp", w: 1600, h: 1000 },
      { src: "work/branding/aurevia/06.webp", w: 1600, h: 1000 },
      { src: "work/branding/aurevia/07.webp", w: 1600, h: 1000 },
      { src: "work/branding/aurevia/08.webp", w: 1600, h: 1000 },
      { src: "work/branding/aurevia/09.webp", w: 1600, h: 1000 },
      { src: "work/branding/aurevia/10.webp", w: 1600, h: 1000 },
      { src: "work/branding/aurevia/11.webp", w: 1600, h: 1000 },
      { src: "work/branding/aurevia/12.webp", w: 1600, h: 1000 },
      { src: "work/branding/aurevia/13.webp", w: 1600, h: 1000 },
      { src: "work/branding/aurevia/14.webp", w: 1600, h: 1000 },
      { src: "work/branding/aurevia/15.webp", w: 1600, h: 1000 },
      { src: "work/branding/aurevia/16.webp", w: 1600, h: 1000 },
      { src: "work/branding/aurevia/17.webp", w: 1600, h: 1000 },
      { src: "work/branding/aurevia/18.webp", w: 1600, h: 1000 },
    ],
    color: "#e8553e",
  },
  {
    title: "Flash Cryogenics",
    category: "Branding",
    year: "2024",
    medium: "screen", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Branding", "3D"],
    stats: { views: 33, appreciations: 2 }, // Behance, 14 Nov 2026
    summary: "Something flashy, something cool: an identity for a cryogenics startup.",
    // DRAFT — written from the images; check it
    description: "Brand identity for Flash Cryogenics, a startup founded by PhD students of IIT Bombay that builds ultra-low-temperature cooling technology — from the logomark and visual language to brand applications.",
    behance: "https://www.behance.net/gallery/257094239/Branding-Flash-Cryogenics",
    cover: "work/branding/flash-cryogenics/01.webp",
    images: [
      { src: "work/branding/flash-cryogenics/02.webp", w: 1600, h: 423 },
      { src: "work/branding/flash-cryogenics/03.webp", w: 1600, h: 900 },
      { src: "work/branding/flash-cryogenics/04.webp", w: 1600, h: 137 },
      { src: "work/branding/flash-cryogenics/05.webp", w: 1600, h: 900 },
      { src: "work/branding/flash-cryogenics/06.webp", w: 1600, h: 900 },
      { src: "work/branding/flash-cryogenics/07.webp", w: 1600, h: 900 },
      { src: "work/branding/flash-cryogenics/08.webp", w: 1600, h: 900 },
      { src: "work/branding/flash-cryogenics/09.webp", w: 1600, h: 900 },
      { src: "work/branding/flash-cryogenics/10.webp", w: 1600, h: 900 },
      { src: "work/branding/flash-cryogenics/11.webp", w: 1600, h: 900 },
      { src: "work/branding/flash-cryogenics/12.webp", w: 1600, h: 900 },
      { src: "work/branding/flash-cryogenics/13.webp", w: 1600, h: 900 },
      { src: "work/branding/flash-cryogenics/14.webp", w: 1600, h: 900 },
      { src: "work/branding/flash-cryogenics/15.webp", w: 1400, h: 788 },
      { src: "work/branding/flash-cryogenics/16.webp", w: 1400, h: 788 },
      { src: "work/branding/flash-cryogenics/17.webp", w: 1400, h: 788 },
      { src: "work/branding/flash-cryogenics/18.webp", w: 1600, h: 900 },
    ],
    color: "#bfd0dd",
  },
  {
    title: "#WhatIsSexy?",
    category: "Graphics & Publication Design",
    year: "2026",
    medium: "hands", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Styling", "Photography", "Editorial"],
    team: true,
    stats: { views: 29, appreciations: 3 }, // Behance, 14 Nov 2026
    summary: "A fashion styling feature on consent, respect and confidence, laid out as a Femina special.",
    description: "Developed as an academic fashion styling exercise exploring the intersection of fashion, visual storytelling, and responsible brand communication. Inspired by Durex's bold communication identity, #WhatIsSexy? challenges conventional perceptions of attraction by highlighting consent, respect, confidence, personal boundaries, and emotional safety. An independent academic concept developed for educational purposes, not an official Durex campaign. Concept & creative direction: Aashana Ramavat, Avishkar Kale, Prajakta Mahindrakar, Paraj Parikh, Sanskruti Zankar.",
    behance: "https://www.behance.net/gallery/257578227/Fashion-Styling-whatissexy",
    flipbook: {
      label: "Flip through the issue",
      ratio: 1190 / 1684,
      pages: [
        "work/graphic-design/whatissexy/04.webp",
        "work/graphic-design/whatissexy/05.webp",
        "work/graphic-design/whatissexy/06.webp",
        "work/graphic-design/whatissexy/07.webp",
        "work/graphic-design/whatissexy/08.webp",
        "work/graphic-design/whatissexy/09.webp",
        "work/graphic-design/whatissexy/10.webp",
        "work/graphic-design/whatissexy/11.webp",
        "work/graphic-design/whatissexy/12.webp",
        "work/graphic-design/whatissexy/13.webp",
        "work/graphic-design/whatissexy/14.webp",
        "work/graphic-design/whatissexy/15.webp",
        "work/graphic-design/whatissexy/16.webp",
        "work/graphic-design/whatissexy/17.webp",
        "work/graphic-design/whatissexy/18.webp",
        "work/graphic-design/whatissexy/19.webp",
        "work/graphic-design/whatissexy/20.webp",
        "work/graphic-design/whatissexy/21.webp",
        "work/graphic-design/whatissexy/22.webp",
        "work/graphic-design/whatissexy/23.webp",
        "work/graphic-design/whatissexy/24.webp",
        "work/graphic-design/whatissexy/25.webp",
        "work/graphic-design/whatissexy/26.webp",
        "work/graphic-design/whatissexy/27.webp",
        "work/graphic-design/whatissexy/28.webp",
        "work/graphic-design/whatissexy/29.webp",
        "work/graphic-design/whatissexy/30.webp",
        "work/graphic-design/whatissexy/31.webp",
        "work/graphic-design/whatissexy/32.webp",
        "work/graphic-design/whatissexy/33.webp",
        "work/graphic-design/whatissexy/34.webp",
        "work/graphic-design/whatissexy/35.webp",
      ],
    },
    cover: "work/graphic-design/whatissexy/01.webp",
    images: [
      { src: "work/graphic-design/whatissexy/02.webp", w: 1536, h: 1024 },
      { src: "work/graphic-design/whatissexy/03.webp", w: 1536, h: 1024 },
    ],
    color: "#c6d6e8",
  },
  {
    title: "NIFT Prospectus — Admissions 2026",
    category: "Graphics & Publication Design",
    year: "2025",
    badge: "Selected · All NIFT campuses",
    medium: "screen", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Editorial", "Illustration"],
    team: true,
    summary: "The official NIFT Admissions 2026 prospectus — 180 pages, and an illustration style chosen from entries across every NIFT campus.",
    description:
      "The admissions prospectus of the National Institute of Fashion Technology for 2026: 180 pages covering the institute, its curriculum, every department and programme, campus life and the admission guidelines. " +
      "Our illustration style — two-colour, print-textured figures in coral, cobalt, green and marigold that open each department — was selected from the entries of all NIFT campuses and recognised nationally, " +
      "and NIFT went on to follow it for the graphics of its social media and other digital platforms. " +
      "Designed by Aashana Sachin Ramavat, Avishkar Shankar Kale, Gubbala Keerti Manojna, Jyotsana Khalkho and Sivanandan K.S.",
    cover: "work/graphic-design/nift-prospectus/mockups/01.webp",
    images: [],
    sections: [
      {
        nav: "Mockups",
        title: "The book",
        images: [
          { src: "work/graphic-design/nift-prospectus/mockups/01.webp", w: 2000, h: 1300 },
          { src: "work/graphic-design/nift-prospectus/mockups/02.webp", w: 2000, h: 1300 },
          { src: "work/graphic-design/nift-prospectus/mockups/03.webp", w: 2000, h: 1300 },
          { src: "work/graphic-design/nift-prospectus/mockups/04.webp", w: 2000, h: 1300 },
        ],
      },
      {
        nav: "Illustration style",
        title: "The illustration style",
        layout: "scroll-grid",
        intro: "Selected from entries across all NIFT campuses, and since followed for NIFT's social media and digital presence: two-colour, print-textured figures that open each department and chapter.",
        images: [
          { src: "work/graphic-design/nift-prospectus/book/003.webp", w: 900, h: 1098 },
          { src: "work/graphic-design/nift-prospectus/book/016.webp", w: 900, h: 1098 },
          { src: "work/graphic-design/nift-prospectus/book/019.webp", w: 900, h: 1098 },
          { src: "work/graphic-design/nift-prospectus/book/020.webp", w: 900, h: 1098 },
          { src: "work/graphic-design/nift-prospectus/book/027.webp", w: 900, h: 1098 },
          { src: "work/graphic-design/nift-prospectus/book/037.webp", w: 900, h: 1098 },
          { src: "work/graphic-design/nift-prospectus/book/043.webp", w: 900, h: 1098 },
          { src: "work/graphic-design/nift-prospectus/book/049.webp", w: 900, h: 1098 },
          { src: "work/graphic-design/nift-prospectus/book/055.webp", w: 900, h: 1098 },
          { src: "work/graphic-design/nift-prospectus/book/061.webp", w: 900, h: 1098 },
          { src: "work/graphic-design/nift-prospectus/book/067.webp", w: 900, h: 1098 },
          { src: "work/graphic-design/nift-prospectus/book/073.webp", w: 900, h: 1098 },
          { src: "work/graphic-design/nift-prospectus/book/081.webp", w: 900, h: 1098 },
          { src: "work/graphic-design/nift-prospectus/book/087.webp", w: 900, h: 1098 },
          { src: "work/graphic-design/nift-prospectus/book/093.webp", w: 900, h: 1098 },
          { src: "work/graphic-design/nift-prospectus/book/099.webp", w: 900, h: 1098 },
        ],
      },
    ],
    flipbook: {
      label: "Flip through the prospectus",
      ratio: 900 / 1098,
      pages: [
        "work/graphic-design/nift-prospectus/book/001.webp",
        "work/graphic-design/nift-prospectus/book/002.webp",
        "work/graphic-design/nift-prospectus/book/003.webp",
        "work/graphic-design/nift-prospectus/book/004.webp",
        "work/graphic-design/nift-prospectus/book/005.webp",
        "work/graphic-design/nift-prospectus/book/006.webp",
        "work/graphic-design/nift-prospectus/book/007.webp",
        "work/graphic-design/nift-prospectus/book/008.webp",
        "work/graphic-design/nift-prospectus/book/009.webp",
        "work/graphic-design/nift-prospectus/book/010.webp",
        "work/graphic-design/nift-prospectus/book/011.webp",
        "work/graphic-design/nift-prospectus/book/012.webp",
        "work/graphic-design/nift-prospectus/book/013.webp",
        "work/graphic-design/nift-prospectus/book/014.webp",
        "work/graphic-design/nift-prospectus/book/015.webp",
        "work/graphic-design/nift-prospectus/book/016.webp",
        "work/graphic-design/nift-prospectus/book/017.webp",
        "work/graphic-design/nift-prospectus/book/018.webp",
        "work/graphic-design/nift-prospectus/book/019.webp",
        "work/graphic-design/nift-prospectus/book/020.webp",
        "work/graphic-design/nift-prospectus/book/021.webp",
        "work/graphic-design/nift-prospectus/book/022.webp",
        "work/graphic-design/nift-prospectus/book/023.webp",
        "work/graphic-design/nift-prospectus/book/024.webp",
        "work/graphic-design/nift-prospectus/book/025.webp",
        "work/graphic-design/nift-prospectus/book/026.webp",
        "work/graphic-design/nift-prospectus/book/027.webp",
        "work/graphic-design/nift-prospectus/book/028.webp",
        "work/graphic-design/nift-prospectus/book/029.webp",
        "work/graphic-design/nift-prospectus/book/030.webp",
        "work/graphic-design/nift-prospectus/book/031.webp",
        "work/graphic-design/nift-prospectus/book/032.webp",
        "work/graphic-design/nift-prospectus/book/033.webp",
        "work/graphic-design/nift-prospectus/book/034.webp",
        "work/graphic-design/nift-prospectus/book/035.webp",
        "work/graphic-design/nift-prospectus/book/036.webp",
        "work/graphic-design/nift-prospectus/book/037.webp",
        "work/graphic-design/nift-prospectus/book/038.webp",
        "work/graphic-design/nift-prospectus/book/039.webp",
        "work/graphic-design/nift-prospectus/book/040.webp",
        "work/graphic-design/nift-prospectus/book/041.webp",
        "work/graphic-design/nift-prospectus/book/042.webp",
        "work/graphic-design/nift-prospectus/book/043.webp",
        "work/graphic-design/nift-prospectus/book/044.webp",
        "work/graphic-design/nift-prospectus/book/045.webp",
        "work/graphic-design/nift-prospectus/book/046.webp",
        "work/graphic-design/nift-prospectus/book/047.webp",
        "work/graphic-design/nift-prospectus/book/048.webp",
        "work/graphic-design/nift-prospectus/book/049.webp",
        "work/graphic-design/nift-prospectus/book/050.webp",
        "work/graphic-design/nift-prospectus/book/051.webp",
        "work/graphic-design/nift-prospectus/book/052.webp",
        "work/graphic-design/nift-prospectus/book/053.webp",
        "work/graphic-design/nift-prospectus/book/054.webp",
        "work/graphic-design/nift-prospectus/book/055.webp",
        "work/graphic-design/nift-prospectus/book/056.webp",
        "work/graphic-design/nift-prospectus/book/057.webp",
        "work/graphic-design/nift-prospectus/book/058.webp",
        "work/graphic-design/nift-prospectus/book/059.webp",
        "work/graphic-design/nift-prospectus/book/060.webp",
        "work/graphic-design/nift-prospectus/book/061.webp",
        "work/graphic-design/nift-prospectus/book/062.webp",
        "work/graphic-design/nift-prospectus/book/063.webp",
        "work/graphic-design/nift-prospectus/book/064.webp",
        "work/graphic-design/nift-prospectus/book/065.webp",
        "work/graphic-design/nift-prospectus/book/066.webp",
        "work/graphic-design/nift-prospectus/book/067.webp",
        "work/graphic-design/nift-prospectus/book/068.webp",
        "work/graphic-design/nift-prospectus/book/069.webp",
        "work/graphic-design/nift-prospectus/book/070.webp",
        "work/graphic-design/nift-prospectus/book/071.webp",
        "work/graphic-design/nift-prospectus/book/072.webp",
        "work/graphic-design/nift-prospectus/book/073.webp",
        "work/graphic-design/nift-prospectus/book/074.webp",
        "work/graphic-design/nift-prospectus/book/075.webp",
        "work/graphic-design/nift-prospectus/book/076.webp",
        "work/graphic-design/nift-prospectus/book/077.webp",
        "work/graphic-design/nift-prospectus/book/078.webp",
        "work/graphic-design/nift-prospectus/book/079.webp",
        "work/graphic-design/nift-prospectus/book/080.webp",
        "work/graphic-design/nift-prospectus/book/081.webp",
        "work/graphic-design/nift-prospectus/book/082.webp",
        "work/graphic-design/nift-prospectus/book/083.webp",
        "work/graphic-design/nift-prospectus/book/084.webp",
        "work/graphic-design/nift-prospectus/book/085.webp",
        "work/graphic-design/nift-prospectus/book/086.webp",
        "work/graphic-design/nift-prospectus/book/087.webp",
        "work/graphic-design/nift-prospectus/book/088.webp",
        "work/graphic-design/nift-prospectus/book/089.webp",
        "work/graphic-design/nift-prospectus/book/090.webp",
        "work/graphic-design/nift-prospectus/book/091.webp",
        "work/graphic-design/nift-prospectus/book/092.webp",
        "work/graphic-design/nift-prospectus/book/093.webp",
        "work/graphic-design/nift-prospectus/book/094.webp",
        "work/graphic-design/nift-prospectus/book/095.webp",
        "work/graphic-design/nift-prospectus/book/096.webp",
        "work/graphic-design/nift-prospectus/book/097.webp",
        "work/graphic-design/nift-prospectus/book/098.webp",
        "work/graphic-design/nift-prospectus/book/099.webp",
        "work/graphic-design/nift-prospectus/book/100.webp",
        "work/graphic-design/nift-prospectus/book/101.webp",
        "work/graphic-design/nift-prospectus/book/102.webp",
        "work/graphic-design/nift-prospectus/book/103.webp",
        "work/graphic-design/nift-prospectus/book/104.webp",
        "work/graphic-design/nift-prospectus/book/105.webp",
        "work/graphic-design/nift-prospectus/book/106.webp",
        "work/graphic-design/nift-prospectus/book/107.webp",
        "work/graphic-design/nift-prospectus/book/108.webp",
        "work/graphic-design/nift-prospectus/book/109.webp",
        "work/graphic-design/nift-prospectus/book/110.webp",
        "work/graphic-design/nift-prospectus/book/111.webp",
        "work/graphic-design/nift-prospectus/book/112.webp",
        "work/graphic-design/nift-prospectus/book/113.webp",
        "work/graphic-design/nift-prospectus/book/114.webp",
        "work/graphic-design/nift-prospectus/book/115.webp",
        "work/graphic-design/nift-prospectus/book/116.webp",
        "work/graphic-design/nift-prospectus/book/117.webp",
        "work/graphic-design/nift-prospectus/book/118.webp",
        "work/graphic-design/nift-prospectus/book/119.webp",
        "work/graphic-design/nift-prospectus/book/120.webp",
        "work/graphic-design/nift-prospectus/book/121.webp",
        "work/graphic-design/nift-prospectus/book/122.webp",
        "work/graphic-design/nift-prospectus/book/123.webp",
        "work/graphic-design/nift-prospectus/book/124.webp",
        "work/graphic-design/nift-prospectus/book/125.webp",
        "work/graphic-design/nift-prospectus/book/126.webp",
        "work/graphic-design/nift-prospectus/book/127.webp",
        "work/graphic-design/nift-prospectus/book/128.webp",
        "work/graphic-design/nift-prospectus/book/129.webp",
        "work/graphic-design/nift-prospectus/book/130.webp",
        "work/graphic-design/nift-prospectus/book/131.webp",
        "work/graphic-design/nift-prospectus/book/132.webp",
        "work/graphic-design/nift-prospectus/book/133.webp",
        "work/graphic-design/nift-prospectus/book/134.webp",
        "work/graphic-design/nift-prospectus/book/135.webp",
        "work/graphic-design/nift-prospectus/book/136.webp",
        "work/graphic-design/nift-prospectus/book/137.webp",
        "work/graphic-design/nift-prospectus/book/138.webp",
        "work/graphic-design/nift-prospectus/book/139.webp",
        "work/graphic-design/nift-prospectus/book/140.webp",
        "work/graphic-design/nift-prospectus/book/141.webp",
        "work/graphic-design/nift-prospectus/book/142.webp",
        "work/graphic-design/nift-prospectus/book/143.webp",
        "work/graphic-design/nift-prospectus/book/144.webp",
        "work/graphic-design/nift-prospectus/book/145.webp",
        "work/graphic-design/nift-prospectus/book/146.webp",
        "work/graphic-design/nift-prospectus/book/147.webp",
        "work/graphic-design/nift-prospectus/book/148.webp",
        "work/graphic-design/nift-prospectus/book/149.webp",
        "work/graphic-design/nift-prospectus/book/150.webp",
        "work/graphic-design/nift-prospectus/book/151.webp",
        "work/graphic-design/nift-prospectus/book/152.webp",
        "work/graphic-design/nift-prospectus/book/153.webp",
        "work/graphic-design/nift-prospectus/book/154.webp",
        "work/graphic-design/nift-prospectus/book/155.webp",
        "work/graphic-design/nift-prospectus/book/156.webp",
        "work/graphic-design/nift-prospectus/book/157.webp",
        "work/graphic-design/nift-prospectus/book/158.webp",
        "work/graphic-design/nift-prospectus/book/159.webp",
        "work/graphic-design/nift-prospectus/book/160.webp",
        "work/graphic-design/nift-prospectus/book/161.webp",
        "work/graphic-design/nift-prospectus/book/162.webp",
        "work/graphic-design/nift-prospectus/book/163.webp",
        "work/graphic-design/nift-prospectus/book/164.webp",
        "work/graphic-design/nift-prospectus/book/165.webp",
        "work/graphic-design/nift-prospectus/book/166.webp",
        "work/graphic-design/nift-prospectus/book/167.webp",
        "work/graphic-design/nift-prospectus/book/168.webp",
        "work/graphic-design/nift-prospectus/book/169.webp",
        "work/graphic-design/nift-prospectus/book/170.webp",
        "work/graphic-design/nift-prospectus/book/171.webp",
        "work/graphic-design/nift-prospectus/book/172.webp",
        "work/graphic-design/nift-prospectus/book/173.webp",
        "work/graphic-design/nift-prospectus/book/174.webp",
        "work/graphic-design/nift-prospectus/book/175.webp",
        "work/graphic-design/nift-prospectus/book/176.webp",
        "work/graphic-design/nift-prospectus/book/177.webp",
        "work/graphic-design/nift-prospectus/book/178.webp",
        "work/graphic-design/nift-prospectus/book/179.webp",
        "work/graphic-design/nift-prospectus/book/180.webp",
      ],
    },
    color: "#e8603c",
  },
  {
    title: "Cascade of Shades — Exhibition Catalogue",
    category: "Graphics & Publication Design",
    year: "2025",
    medium: "screen", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Editorial", "Typography"],
    // written from the catalogue itself; check it
    summary: "An exhibition catalogue for painter Ragini Sinkar's solo show at Jehangir Art Gallery, Mumbai.",
    description:
      "Cascade of Shades is a solo exhibition of abstract acrylic paintings by Ragini Sinkar, shown at Jehangir Art Gallery, Kala Ghoda, Mumbai, from 21 to 27 April 2025. " +
      "I designed its eight-page catalogue: a cover framed in the show's pink-to-gold gradient, the inauguration invite, the artist's note on how a painting keeps growing in the viewer's mind, " +
      "a sequence of works (Fusion, Emerald, Sapphire, Chroma, Green Mirage, Fusion 3, Dusky Violet) given room to breathe on white, and an 'About the Artist' spread. " +
      "Soft serif headings and generous margins let the paintings carry the colour.",
    cover: "work/graphic-design/cascade-of-shades/book/01.webp",
    images: [],
    flipbook: {
      label: "Flip through the catalogue",
      ratio: 1200 / 1543,
      pages: [
        "work/graphic-design/cascade-of-shades/book/01.webp",
        "work/graphic-design/cascade-of-shades/book/02.webp",
        "work/graphic-design/cascade-of-shades/book/03.webp",
        "work/graphic-design/cascade-of-shades/book/04.webp",
        "work/graphic-design/cascade-of-shades/book/05.webp",
        "work/graphic-design/cascade-of-shades/book/06.webp",
        "work/graphic-design/cascade-of-shades/book/07.webp",
        "work/graphic-design/cascade-of-shades/book/08.webp",
      ],
    },
    color: "#b05f8f",
  },
  {
    title: "Verve Magazine Design",
    category: "Graphics & Publication Design",
    year: "2024",
    medium: "screen", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Editorial", "Typography"],
    team: true,
    stats: { views: 93, appreciations: 6 }, // Behance, 14 Nov 2026
    summary: "Editorial design for Verve magazine: cover, layouts and spreads.",
    // DRAFT — written from the images; check it
    description: "Editorial design for Verve magazine — cover, layouts and spreads. A team project with Aarya Tambe, Keerti Manojna, Gargi Gujar and Komal Vishwakarma. Images used for educational purposes only.",
    behance: "https://www.behance.net/gallery/241015223/Verve-Magazine-Design",
    cover: "work/graphic-design/verve/01.webp",
    images: [
      { src: "work/graphic-design/verve/02.webp", w: 1600, h: 841 },
      { src: "work/graphic-design/verve/03.webp", w: 1600, h: 2286 },
      { src: "work/graphic-design/verve/04.webp", w: 1600, h: 1200 },
      { src: "work/graphic-design/verve/05.webp", w: 1600, h: 1200 },
      { src: "work/graphic-design/verve/06.webp", w: 1600, h: 1200 },
      { src: "work/graphic-design/verve/07.webp", w: 1600, h: 1200 },
      { src: "work/graphic-design/verve/08.webp", w: 1600, h: 1200 },
      { src: "work/graphic-design/verve/09.webp", w: 1600, h: 1200 },
    ],
    color: "#e0cfc4",
  },
  {
    title: "Cassiopea: Devanagari Script Typeface",
    category: "Graphics & Publication Design",
    year: "2024",
    medium: "screen", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Typography"],
    stats: { views: 67, appreciations: 4 }, // Behance, 14 Nov 2026
    summary: "A Devanagari typeface inspired by the upside-down jellyfish.",
    description: "Cassiopea is a Devanagari typeface derived from the form of the upside-down jellyfish. Organic textures, flowing strokes, and subtle irregularities translate marine movement into letterforms. Cassiopea explores how type can feel alive, balancing readability with fluid, bio-inspired expression.",
    behance: "https://www.behance.net/gallery/248290199/Cassiopea-Typeface-design-Script-Devanagari",
    cover: "work/graphic-design/cassiopea/01.webp",
    images: [
      { src: "work/graphic-design/cassiopea/02.webp", w: 1600, h: 900 },
      { src: "work/graphic-design/cassiopea/03.webp", w: 1600, h: 900 },
      { src: "work/graphic-design/cassiopea/04.webp", w: 1600, h: 900 },
      { src: "work/graphic-design/cassiopea/05.webp", w: 1600, h: 900 },
      { src: "work/graphic-design/cassiopea/06.webp", w: 1600, h: 900 },
      { src: "work/graphic-design/cassiopea/07.webp", w: 1600, h: 900 },
      { src: "work/graphic-design/cassiopea/08.webp", w: 1600, h: 900 },
      { src: "work/graphic-design/cassiopea/09.webp", w: 1600, h: 900 },
      { src: "work/graphic-design/cassiopea/10.webp", w: 1600, h: 900 },
      { src: "work/graphic-design/cassiopea/11.webp", w: 1600, h: 900 },
      { src: "work/graphic-design/cassiopea/12.webp", w: 1600, h: 900 },
      { src: "work/graphic-design/cassiopea/13.webp", w: 1600, h: 900 },
    ],
    color: "#d6d0c4",
  },
  {
    title: "NOVUS",
    category: "UX Design",
    year: "2025",
    medium: "screen", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["UX", "Branding"],
    team: true,
    stats: { views: 83, appreciations: 5 }, // Behance, 14 Nov 2026
    summary: "Perfume reimagined as a journey of self-discovery.",
    description: "Novus reimagines perfume as a journey of self-discovery. Instead of choosing a fragrance, users create one that reflects who they are. The project tackles a key challenge: translating scent into a digital experience. Through an archetype-based quiz and cross-sensory design (visuals, motion, and sound), Novus allows users to 'feel' a fragrance before it exists. Extending beyond screens, the physical store becomes a customization lab where users interact, experiment, and co-create their signature scent. Minimal, calm, and intentional, Novus turns perfume from a product into a personal expression. Team: Aashana Ramavati, Keerti Manojna, Avishkar Kale, Jyotsana K, Sivnandan KS.",
    behance: "https://www.behance.net/gallery/248288401/NOVUS-User-Experience-Design",
    showcase: [
      { src: "work/ux-design/novus/screens-01.webp", w: 2000, h: 1500 },
      { src: "work/ux-design/novus/screens-02.webp", w: 2000, h: 1500 },
      { src: "work/ux-design/novus/screens-03.webp", w: 2000, h: 1500 },
    ],
    embed: {
      label: "Try the app",
      src: "https://embed.figma.com/proto/DLK6ifQbQIgEtz6QR4kugb/NOVUS-APP?node-id=1726-3001&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1726%3A3251&embed-host=share",
      link: "https://www.figma.com/proto/DLK6ifQbQIgEtz6QR4kugb/NOVUS-APP?node-id=1726-3001&p=f&viewport=575%2C288%2C0.18&t=vuKGEl9M5nkTyKkk-0&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1726%3A3251&show-proto-sidebar=1",
      // the finished path through the prototype, as real screens: only the glowing spot responds
      walkthrough: [
        { src: "work/ux-design/novus/walk/00.webp", clip: "work/ux-design/novus/walk/tr-00.mp4", say: "Tap Discover your essence to start.", stage: "Start", spot: [112, 683, 190, 42] },
        { src: "work/ux-design/novus/walk/01.webp", clip: "work/ux-design/novus/walk/tr-01.mp4", say: "Question 1 of 10: pick a comforting scent.", stage: "Find your archetype", spot: [48, 308, 318, 104] },
        { src: "work/ux-design/novus/walk/02.webp", clip: "work/ux-design/novus/walk/tr-02.mp4", say: "Question 2 of 10: pick a freshness.", stage: "Find your archetype", spot: [48, 308, 318, 104] },
        { src: "work/ux-design/novus/walk/03.webp", clip: "work/ux-design/novus/walk/tr-03.mp4", say: "Question 3 of 10: pick a playful touch.", stage: "Find your archetype", spot: [48, 308, 318, 104] },
        { src: "work/ux-design/novus/walk/04.webp", clip: "work/ux-design/novus/walk/tr-04.mp4", say: "Question 4 of 10: pick how you shine in a team.", stage: "Find your archetype", spot: [48, 308, 318, 104] },
        { src: "work/ux-design/novus/walk/05.webp", say: "Question 5 of 10: pick your ideal weekend.", stage: "Find your archetype", spot: [48, 308, 318, 104] },
        { src: "work/ux-design/novus/walk/06.webp", say: "Question 6 of 10: pick your energy.", stage: "Find your archetype", spot: [48, 308, 318, 104] },
        { src: "work/ux-design/novus/walk/07.webp", clip: "work/ux-design/novus/walk/tr-07.mp4", say: "Question 7 of 10: pick what recharges you.", stage: "Find your archetype", spot: [48, 308, 318, 104] },
        { src: "work/ux-design/novus/walk/08.webp", clip: "work/ux-design/novus/walk/tr-08.mp4", say: "Question 8 of 10: pick what drives your choices.", stage: "Find your archetype", spot: [48, 308, 318, 104] },
        { src: "work/ux-design/novus/walk/09.webp", clip: "work/ux-design/novus/walk/tr-09.mp4", say: "Question 9 of 10: pick the place that feels like you.", stage: "Find your archetype", spot: [48, 308, 318, 104] },
        { src: "work/ux-design/novus/walk/10.webp", clip: "work/ux-design/novus/walk/tr-10.mp4", say: "Last question: pick the mood for your scent.", stage: "Find your archetype", spot: [48, 308, 318, 104] },
        { src: "work/ux-design/novus/walk/11.webp", clip: "work/ux-design/novus/walk/tr-11.mp4", say: "Your archetype is ready. Tap the card to reveal it.", stage: "Meet your archetype", spot: [55, 166, 302, 419] },
        { src: "work/ux-design/novus/walk/12.webp", say: "You're a HERO. Now tap Customize your essence.", stage: "Meet your archetype", spot: [103, 716, 208, 42] },
        { src: "work/ux-design/novus/walk/13.webp", say: "Choose your top note: tap Eucalyptus.", stage: "Build your perfume", spot: [165, 553, 84, 84], round: true, bottle: true, fill: "#bfe5d2" },
        { src: "work/ux-design/novus/walk/14.webp", clip: "work/ux-design/novus/walk/tr-14.mp4", say: "The bottle starts to fill. Tap Next.", stage: "Build your perfume", spot: [107, 773, 200, 44], bottle: true },
        { src: "work/ux-design/novus/walk/15.webp", say: "Now the heart note: tap Eucalyptus.", stage: "Build your perfume", spot: [165, 553, 84, 84], round: true, bottle: true, fill: "#d9cdf0" },
        { src: "work/ux-design/novus/walk/16.webp", clip: "work/ux-design/novus/walk/tr-16.mp4", say: "Tap Next.", stage: "Build your perfume", spot: [107, 773, 200, 44], bottle: true },
        { src: "work/ux-design/novus/walk/17.webp", say: "Last, the base note: tap Cedarwood.", stage: "Build your perfume", spot: [165, 553, 84, 84], round: true, bottle: true, fill: "#d9896a" },
        { src: "work/ux-design/novus/walk/18.webp", clip: "work/ux-design/novus/walk/tr-18.mp4", say: "Your blend is complete. Tap Next.", stage: "Build your perfume", spot: [107, 773, 200, 44], bottle: true },
        { src: "work/ux-design/novus/walk/19.webp", say: "Here's your perfume. Tap Buy Now.", stage: "Checkout", spot: [232, 740, 104, 42] },
        { src: "work/ux-design/novus/walk/20.webp", say: "Your cart. Tap Checkout.", stage: "Checkout", spot: [245, 762, 110, 42] },
        { src: "work/ux-design/novus/walk/21.webp", say: "Delivery details are filled in for you. Tap Save Address.", stage: "Checkout", spot: [150, 762, 114, 42] },
        { src: "work/ux-design/novus/walk/22.webp", say: "Tap Pay Now.", stage: "Checkout", spot: [160, 762, 94, 42] },
        { src: "work/ux-design/novus/walk/23.webp", say: "Order confirmed! That's the whole journey, from a quiz to a perfume made for you.", stage: "Done" },
      ],
    },
    backdrop: "work/ux-design/novus/screens-02.webp",
    cover: "work/ux-design/novus/screens-02.webp",
    images: [],
    sections: [
      {
        nav: "Brand",
        title: "About the brand",
        intro: "Overview, the brand and its identity, who it's for, and the problem and solution: translating scent into a digital experience.",
        images: [
          { src: "work/ux-design/novus/02.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/03.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/04.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/05.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/06.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/07.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/08.webp", w: 1600, h: 900 },
        ],
      },
      {
        nav: "Visual",
        title: "Visual design",
        intro: "Typography, colour story and imagery.",
        images: [
          { src: "work/ux-design/novus/09.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/10.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/11.webp", w: 1600, h: 900 },
        ],
      },
      {
        nav: "Interface",
        title: "Website & app",
        intro: "Website overview, user journey, the archetype quiz, ingredient picking and UI components.",
        images: [
          { src: "work/ux-design/novus/12.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/13.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/14.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/15.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/16.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/17.webp", w: 1600, h: 900 },
        ],
      },
      {
        nav: "Store",
        title: "Store concept",
        intro: "The physical store as a customization lab: its journey, sketches, 3D model and a human for scale.",
        images: [
          { src: "work/ux-design/novus/18.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/19.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/20.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/21.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/22.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/23.webp", w: 1600, h: 900 },
          { src: "work/ux-design/novus/24.webp", w: 1600, h: 900 },
        ],
      },
    ],
    color: "#c8cfe0",
  },

  {
    title: "Titan × Anita Dongre",
    category: "Product Design",
    year: "2026",
    medium: "screen", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["Branding", "Props"],
    team: true,
    stats: { views: 4, appreciations: 1 }, // Behance, 14 Nov 2026
    summary: "Colour psychology for a smartwatch collab: Pichwai-inspired pastel faces, straps and packaging.",
    description: "A conceptual watch collaboration blending traditional Pichwai art with contemporary design. Rooted in colour psychology, the collection uses soothing pastels, intricate floral motifs and cultural symbolism to evoke elegance, serenity and nostalgia. From watch faces to packaging, every detail celebrates Indian heritage through modern craftsmanship and timeless storytelling. A concept project. Team: Avishkar Kale & Shreya Arya.",
    behance: "https://www.behance.net/gallery/258032813/Colour-Psychology-Titan-x-Anita-Dongre",
    cover: "work/product-design/titan-anita-dongre/cover.webp",
    images: [
      { src: "work/product-design/titan-anita-dongre/01.webp", w: 1600, h: 1131 },
      { src: "work/product-design/titan-anita-dongre/02.webp", w: 1536, h: 1024 },
      { src: "work/product-design/titan-anita-dongre/03.webp", w: 1600, h: 1131 },
      { src: "work/product-design/titan-anita-dongre/04.webp", w: 607, h: 695 },
      { src: "work/product-design/titan-anita-dongre/05.webp", w: 1600, h: 1131 },
      { src: "work/product-design/titan-anita-dongre/06.webp", w: 1600, h: 1131 },
      { src: "work/product-design/titan-anita-dongre/07.webp", w: 1600, h: 1131 },
      { src: "work/product-design/titan-anita-dongre/08.webp", w: 1400, h: 989 },
      { src: "work/product-design/titan-anita-dongre/09.webp", w: 1400, h: 989 },
      { src: "work/product-design/titan-anita-dongre/10.webp", w: 1536, h: 1024 },
    ],
    color: "#e7c9c4",
  },  {
    title: "ECO-Amphi: Emergency Medical Transport",
    category: "Product Design",
    year: "2024",
    medium: "screen", // "hands" (made / shot) or "screen" (digital) — for the About page
    skills: ["3D"],
    team: true,
    stats: { views: 4, appreciations: 1 }, // Behance, 14 Nov 2026
    summary: "Emergency Care Orbit: an amphibious transport concept for emergency medical services.",
    // DRAFT — written from the images; check it
    description: "ECO (Emergency Care Orbit) is an amphibious transport concept for emergency medical services — from research into the problem and context to a 3D-modelled solution built in Blender.",
    behance: "https://www.behance.net/gallery/248630719/ECO-Amphi-Transport-for-Emergency-Medical-Services",
    cover: "work/product-design/eco-amphi/01.webp",
    images: [
      { src: "work/product-design/eco-amphi/02.webp", w: 1600, h: 900 },
      { src: "work/product-design/eco-amphi/03.webp", w: 1600, h: 906 },
      { src: "work/product-design/eco-amphi/04.webp", w: 1600, h: 583 },
      { src: "work/product-design/eco-amphi/05.webp", w: 1600, h: 900 },
      { src: "work/product-design/eco-amphi/06.webp", w: 1600, h: 900 },
      { src: "work/product-design/eco-amphi/07.webp", w: 1600, h: 900 },
      { src: "work/product-design/eco-amphi/08.webp", w: 1600, h: 900 },
      { src: "work/product-design/eco-amphi/09.webp", w: 1600, h: 900 },
      { src: "work/product-design/eco-amphi/10.webp", w: 1600, h: 900 },
      { src: "work/product-design/eco-amphi/11.webp", w: 1600, h: 949 },
      { src: "work/product-design/eco-amphi/12.webp", w: 1600, h: 525 },
    ],
    color: "#c9d9cc",
  },

]

// ─────────────────────────────────────────────────────────────
//  FEATURED — the projects that rotate in the big hero at the top of Work,
//  each with a wide, cinematic backdrop image. Change the order or swap them freely.
// ─────────────────────────────────────────────────────────────
// pos: the part of a photo the banner keeps on phones; tall: a portrait photo, shown whole on wide screens
export const featured: { title: string; backdrop: string; line?: string; pos?: string; tall?: boolean }[] = [
  { title: "Fashion Editorial Shoot", backdrop: "work/photography-videography/fashion-editorial/01.webp" },
  { title: "Shorona: Character Shoot", backdrop: "work/photography-videography/shorona/shoot/12.webp", pos: "50% 38%" },
  { title: "i-DOLL: K-pop Idol Shoot", backdrop: "work/photography-videography/i-doll/shoot/05.webp" },
  { title: "Studio Photography: Keibu Keioiba", backdrop: "work/photography-videography/keibu-keioiba/shoot/01.webp" },
  { title: "#WhatIsSexy? — Campaign Shoot", backdrop: "work/photography-videography/durex-styling/59.webp" },
  { title: "Sthetix in Stone", backdrop: "work/photography-videography/sthetix-in-stone/cover.webp" },
  { title: "Sipwise — Visual Design Internship", backdrop: "about/sipwise/booth-3d.webp", line: "Eight weeks as a visual design intern — from an exhibition booth to packaging, web and print." },
  { title: "NIFT Prospectus — Admissions 2026", backdrop: "work/graphic-design/nift-prospectus/mockups/04.webp" },
]


// ─────────────────────────────────────────────────────────────
//  PHOTO GALLERY — photographs shown on the home page between the featured
//  projects and the rest. Each photo names the project it belongs to.
// ─────────────────────────────────────────────────────────────
export const gallery: { src: string; w: number; h: number; project: string }[] = [
  { src: "work/photography-videography/i-doll/shoot/18.webp", w: 1400, h: 2100, project: "i-DOLL: K-pop Idol Shoot" },
  { src: "work/photography-videography/shorona/shoot/02.webp", w: 1400, h: 2099, project: "Shorona: Character Shoot" },
  { src: "work/photography-videography/i-doll/shoot/09.webp", w: 1400, h: 2100, project: "i-DOLL: K-pop Idol Shoot" },
  { src: "work/photography-videography/fashion-editorial/05.webp", w: 1400, h: 2100, project: "Fashion Editorial Shoot" },
  { src: "work/photography-videography/i-doll/shoot/10.webp", w: 2100, h: 1400, project: "i-DOLL: K-pop Idol Shoot" },
  { src: "work/photography-videography/keibu-keioiba/shoot/04.webp", w: 1400, h: 2100, project: "Studio Photography: Keibu Keioiba" },
  { src: "work/photography-videography/durex-styling/shoot/01.webp", w: 1190, h: 1684, project: "#WhatIsSexy? — Campaign Shoot" },
  { src: "work/photography-videography/shorona/shoot/06.webp", w: 1400, h: 2099, project: "Shorona: Character Shoot" },
  { src: "work/photography-videography/fashion-editorial/13.webp", w: 1600, h: 1067, project: "Fashion Editorial Shoot" },
  { src: "work/photography-videography/i-doll/shoot/03.webp", w: 1400, h: 2100, project: "i-DOLL: K-pop Idol Shoot" },
  { src: "work/photography-videography/keibu-keioiba/shoot/01.webp", w: 1400, h: 932, project: "Studio Photography: Keibu Keioiba" },
  { src: "work/photography-videography/sthetix-in-stone/02.webp", w: 1400, h: 934, project: "Sthetix in Stone" },
  { src: "work/photography-videography/shorona/shoot/12.webp", w: 1400, h: 1867, project: "Shorona: Character Shoot" },
  { src: "work/photography-videography/fashion-editorial/07.webp", w: 1400, h: 2100, project: "Fashion Editorial Shoot" },
  { src: "work/photography-videography/i-doll/shoot/13.webp", w: 1400, h: 2100, project: "i-DOLL: K-pop Idol Shoot" },
  { src: "work/photography-videography/durex-styling/shoot/05.webp", w: 1190, h: 1684, project: "#WhatIsSexy? — Campaign Shoot" },
  { src: "work/photography-videography/faredoons/shoot/03.webp", w: 1594, h: 1061, project: "Faredoon's Food Photography" },
  { src: "work/photography-videography/keibu-keioiba/shoot/05.webp", w: 1400, h: 934, project: "Studio Photography: Keibu Keioiba" },
  { src: "work/photography-videography/fashion-editorial/02.webp", w: 1400, h: 2100, project: "Fashion Editorial Shoot" },
  { src: "work/photography-videography/i-doll/shoot/15.webp", w: 1400, h: 2100, project: "i-DOLL: K-pop Idol Shoot" },
  { src: "work/photography-videography/shorona/shoot/16.webp", w: 1400, h: 2488, project: "Shorona: Character Shoot" },
  { src: "work/photography-videography/sthetix-in-stone/07.webp", w: 1600, h: 1068, project: "Sthetix in Stone" },
]

// ─────────────────────────────────────────────────────────────
//  FEATURED PROJECTS — the ring of cards right below the banner.
//  Each project gets two cards (one picture each), so the ring stays full.
//  image / image2: tall pictures for its cards;  pos: which part to show (x% y%).
// ─────────────────────────────────────────────────────────────
// title2: the second card can show a different project (otherwise it's the same one, another picture)
export const featuredProjects: { title: string; image: string; pos?: string; image2: string; pos2?: string; title2?: string }[] = [
  { title: "Talkies Era Reimagined", image: "work/photography-videography/talkies-era/01.webp", image2: "work/photography-videography/talkies-era/06.webp" },
  { title: "Editorial Shoot II", image: "work/photography-videography/editorial-2/12.webp", image2: "work/photography-videography/editorial-2/04.webp" },
  { title: "Spotify × Converse", image: "work/motion-graphics/spotify-converse/poster.webp", pos: "62% 50%", image2: "work/motion-graphics/spotify-converse/shoe.webp", pos2: "28% 50%" },
  { title: "Fashion Editorial Shoot", image: "work/photography-videography/fashion-editorial/05.webp", image2: "work/photography-videography/fashion-editorial/08.webp" },
  { title: "Shorona: Character Shoot", image: "work/photography-videography/shorona/shoot/02.webp", image2: "work/photography-videography/shorona/shoot/13.webp" },
  { title: "i-DOLL: K-pop Idol Shoot", image: "work/photography-videography/i-doll/shoot/09.webp", image2: "work/photography-videography/i-doll/shoot/13.webp" },
  { title: "#WhatIsSexy? — Campaign Shoot", image: "work/photography-videography/durex-styling/shoot/01.webp", image2: "work/photography-videography/durex-styling/shoot/09.webp" },
  { title: "Studio Photography: Keibu Keioiba", image: "work/photography-videography/keibu-keioiba/shoot/09.webp", title2: "Studio Photography: Buldak Ramen", image2: "work/photography-videography/buldak-ramen/01.webp", pos2: "50% 70%" },
  { title: "Faredoon's Food Photography", image: "work/photography-videography/faredoons/shoot/03.webp", image2: "work/photography-videography/faredoons/shoot/06.webp" },
  { title: "Sipwise — Visual Design Internship", image: "about/sipwise/booth-3d.webp", pos: "48% 50%", title2: "Crunchyroll × Comic Con", image2: "work/visual-merchandising/crunchyroll/model/01.webp", pos2: "56% 50%" },
  { title: "NIFT Prospectus — Admissions 2026", image: "work/graphic-design/nift-prospectus/mockups/01.webp", pos: "50% 50%", image2: "work/graphic-design/nift-prospectus/book/043.webp", pos2: "70% 50%" },
]

// ─────────────────────────────────────────────────────────────
//  INTERNSHIP JOURNEY — the timeline on the About page (from the internship report).
// ─────────────────────────────────────────────────────────────
const SW = "about/sipwise/"
export const internship = {
  company: "Sipwise Technologies",
  role: "Visual / Communication Design Intern",
  period: "1 June – 24 July 2026",
  milestones: [
    { kicker: "1 June 2026 · Day one", cap: true, title: "Joining Sipwise", image: SW + "start.webp",
      text: "Sipwise, born in IIT Bombay's innovation ecosystem, makes smart bottles to change the way people (don't) drink water. I joined the design team as a Visual / Communication Design Intern, mentored by Suraj Kinare, Head of Product." },
    { kicker: "Set design", title: "Exhibition booth — GIFT India 2026", project: "Sipwise Exhibition Booth — GIFT India 2026", image: SW + "booth-3d.webp",
      text: "A compact 8 sq. m booth for a high-traffic trade show: site research, circulation and spatial planning, fascia explorations, a 3D model in Blender, costing, and the creatives announcing the stall." },
    { kicker: "Set design · on site", title: "From 3D to reality", project: "Sipwise Exhibition Booth — GIFT India 2026", image: SW + "booth-real.webp",
      text: "The booth was built. Comparing the render with the finished stall showed what carried through — the fascia, illuminated branding, product display and colour." },
    { kicker: "Website UI", title: "World Hydration Day — official website", project: "World Hydration Day — Website", image: SW + "website.webp",
      text: "A responsive hub for the campaign: site map and user journey from awareness to action, five competition pages, and the desktop and mobile designs." },
    { kicker: "Social media", title: "\"Hydration Hero\" launch carousel", project: "World Hydration Day — \"Hydration Hero\" Carousel", image: SW + "carousel.webp",
      text: "The Instagram page's opening post — a story-led carousel that hooks with a character's origin story rather than an announcement." },
    { kicker: "Social media", title: "Age-wise competition series", project: "World Hydration Day — Competition Series", image: SW + "competition.webp",
      text: "Announcement posts for five age-specific competitions: one graphic system, a distinct look for each." },
    { kicker: "Packaging", title: "Sipwise NEO × Axis Max Life — Diwali gifting", project: "Sipwise NEO × Axis Max Life — Diwali Gifting", image: SW + "diwali.webp",
      text: "Premium festive packaging for corporate gifting: a deep maroon and gold palette, restrained patterns and a clear information hierarchy." },
    { kicker: "Branding", title: "Founder & CEO visiting card", project: "Sipwise — Founder & CEO Visiting Card", image: SW + "card.webp",
      text: "A clean, tech-forward card that balances the founder's identity with the Sipwise brand." },
    { kicker: "Print", title: "Sipwise Lite+ launch brochure", project: "Sipwise Lite+ — Launch Brochure", image: SW + "brochure.webp",
      text: "A print-ready brochure introducing the bottle's features and app-connected hydration, product-led and easy to scan." },
    { kicker: "Print", title: "The full product catalogue", project: "Sipwise — Product Catalogue", image: SW + "catalogue.webp",
      text: "The whole range in one modular system — product, features, specifications and variants, page after page." },
    { kicker: "24 July 2026 · Wrap-up", cap: true, title: "Designing for different formats", image: SW + "learnings.webp",
      text: "Eight weeks across digital, print, packaging and spatial work taught me to treat design as problem-solving — and to adapt one message to every format, audience and constraint." },
  ],
}
