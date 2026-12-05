import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Bashly Studios",
  tagline: "Custom organic balloon garlands, holiday installations and themed party setups in Mississauga and the GTA.",
  category: "Balloon and event styling",
  schemaType: "LocalBusiness",
  area: "Mississauga, ON",
  siteUrl: "https://bashly-studios-ca.vercel.app",

  theme: {
    preset: "floral-elegant",
    colors: { accent: "#c4606c" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Balloon styling in Mississauga",
    headline: "Balloon garlands and event styling",
    subhead: "Bashly Studios designs, delivers and installs custom organic balloon garlands for celebrations and events across Mississauga and the GTA, including holiday installations and themed party setups. Request a quote by Instagram message or email hello@bashlystudios.com.",
    primaryCta: { label: "Request a quote by DM", href: "https://ig.me/m/bashlystudios" },
    images: [
      { src: "/images/post-5.jpg", alt: "A moon themed balloon garland and backdrop for a second birthday by Bashly Studios", width: 1440, height: 1920 },
      { src: "/images/post-8.jpg", alt: "A crescent moon balloon garland with space themed details by Bashly Studios", width: 1440, height: 1440 },
      { src: "/images/post-4.jpg", alt: "A holiday balloon display in deep red and white by Bashly Studios", width: 1440, height: 1800 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Custom organic balloon garlands, designed, delivered and installed",
    "Holiday balloon installations",
    "Themed party setups",
    "Mississauga and the GTA",
  ],

  about: {
    title: "Welcome to Bashly Studios",
    body: [
      "Bashly Studios is a balloon and event styling studio in Mississauga, designing spaces for celebrations. Recent work includes a gold, green, black and white garland, holiday displays in red and white, a moon themed birthday setup and self standing designs for a fast setup.",
      "Bookings are by Instagram message, and quote requests can also be emailed to hello@bashlystudios.com. The studio is now booking across Mississauga and the GTA.",
    ],
    image: { src: "/images/post-5.jpg", alt: "A moon themed balloon garland and backdrop for a second birthday by Bashly Studios", width: 1440, height: 1920 },
  },

  menu: {
    label: "Services",
    title: "Balloon and event styling",
    variant: "list",
    showPrices: false,
    priceNote: "Request a quote by message or email. Prices were not listed on recent posts.",
    groups: [
      {
        title: "Styling",
        items: [
          { name: "Custom organic balloon garlands", description: "Designed, delivered and installed for your celebration or event." },
          { name: "Holiday installations", description: "Holiday displays shown in recent posts include red and white, and gold and green setups." },
          { name: "Themed party setups", description: "A moon theme birthday and a Class of 2026 graduation setup have been shown." },
          { name: "Self standing designs", description: "Designs made for a fast setup." },
          { name: "Event styling", description: "Across Mississauga and the GTA." },
        ],
      },
    ],
    footnote: "Request a quote by Instagram message or email hello@bashlystudios.com.",
  },

  gallery: {
    title: "Recent installs",
    items: [
      { src: "/images/post-5.jpg", width: 1440, height: 1920, alt: "A moon themed balloon garland and backdrop for a second birthday by Bashly Studios", caption: "A moon theme birthday", href: "https://www.instagram.com/p/DfphFDUDX3y/" },
      { src: "/images/post-8.jpg", width: 1440, height: 1440, alt: "A crescent moon balloon garland with space themed details by Bashly Studios", caption: "A moon and space themed garland", href: "https://www.instagram.com/p/DaIXZPaEW0z/" },
      { src: "/images/post-4.jpg", width: 1440, height: 1800, alt: "A holiday balloon display in deep red and white by Bashly Studios", caption: "A holiday display in red and white", href: "https://www.instagram.com/p/DfsleCGBLzA/" },
      { src: "/images/post-7.jpg", width: 1440, height: 1440, alt: "A self standing pink and purple balloon garland on a lawn by Bashly Studios", caption: "A self standing balloon design", href: "https://www.instagram.com/p/DaQLqtTxb8c/" },
      { src: "/images/post-1.jpg", width: 480, height: 853, alt: "A tree shaped balloon garland in green, gold, black and white by Bashly Studios", caption: "A gold, green, black and white garland", href: "https://www.instagram.com/reel/DgaQ4p7xPry/" },
      { src: "/images/post-6.jpg", width: 1440, height: 1400, alt: "A red, white and black balloon installation with soccer balls by Bashly Studios", caption: "A soccer themed installation", href: "https://www.instagram.com/p/DaVQfmUEcg_/" },
      { src: "/images/post-9.jpg", width: 480, height: 852, alt: "Black 2026 balloon numbers on stands for a graduation by Bashly Studios", caption: "Class of 2026 balloons", href: "https://www.instagram.com/reel/DaBB1J6xLBt/" },
      { src: "/images/post-3.jpg", width: 480, height: 853, alt: "Holiday balloons with a candy cane foil balloon by Bashly Studios", caption: "A holiday balloon detail", href: "https://www.instagram.com/reel/Df4tpInME_n/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "bashlystudios",
    embeds: ["https://www.instagram.com/p/DfphFDUDX3y/", "https://www.instagram.com/p/DaIXZPaEW0z/", "https://www.instagram.com/p/DfsleCGBLzA/"],
  },

  order: {
    label: "How to book",
    title: "Request a quote",
    intro: "Send an Instagram message or email hello@bashlystudios.com to request a quote. Bashly Studios is now booking across Mississauga and the GTA.",
    headerCtaLabel: "DM for a quote",
    dmMessage: "Hi Bashly Studios! I would like a quote.\nEvent date:\nEvent type and location:\nTheme and colours:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/bashlystudios" },
      { label: "Email Bashly Studios", href: "mailto:hello@bashlystudios.com" },
    ],
    note: "Mississauga and the GTA.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Bookings are by Instagram message. You can also email hello@bashlystudios.com to request a quote." },
    { q: "What do you do?", a: "Custom organic balloon garlands, holiday installations and themed party setups, designed, delivered and installed." },
    { q: "Where do you work?", a: "Mississauga and the GTA." },
  ],

  contact: {
    title: "Contact",
    area: "Mississauga, ON",
    email: "hello@bashlystudios.com",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/bashlystudios/" },
    ],
  },

  seo: {
    title: "Bashly Studios | Balloon styling in Mississauga",
    description: "Custom organic balloon garlands, holiday installations and themed party setups in Mississauga and the GTA. Request a quote by Instagram message or email.",
    keywords: ["Bashly Studios", "Mississauga balloon garland", "balloon decor GTA", "holiday balloon installation"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
