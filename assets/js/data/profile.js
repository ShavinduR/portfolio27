/*
 * Profile data — single source of truth for identity, contact and navigation.
 * Plain global (not an ES module) so pages also work when opened via file://.
 */
window.SITE = window.SITE || {};

window.SITE.profile = {
  legalName: 'W.S.R. Rathnayaka',
  name: 'Shavindu Rashmika',
  shortName: 'shavindu',
  url: 'https://shavinduportfolio27.vercel.app/', // live site — used for share tags, canonical URLs and sitemap.xml
  location: 'Sri Lanka',
  headline: 'Social Media Manager · Meta Ads · Visual Creator',
  tagline: 'I plan the strategy, shoot the content and build the page it lands on.',
  summary:
    'I manage Facebook and Instagram, and run Meta Ads that turn local audiences into WhatsApp and Messenger enquiries. I shoot, edit and design the content myself.',
  cv: 'MYCV.pdf',
  // Search engines (scripts/seo.mjs builds every page's metadata from this)
  seo: {
    givenName: 'Shavindu Rashmika',
    familyName: 'Rathnayaka',
    alternateNames: ['W.S.R. Rathnayaka', 'Shavindu Rashmika Rathnayaka', 'Weerasooriyage Shavindu Rashmika Rathnayaka'],
    knowsAbout: [
      'Social Media Management', 'Meta Ads', 'Meta Business Suite', 'Social Media Strategy',
      'Content Creation', 'Photography', 'Videography', 'Brand Identity', 'Graphic Design', 'Web Development',
    ],
    // Paste the content="…" value from Google Search Console / Bing Webmaster
    // Tools (HTML tag method), then run `npm run build`.
    googleSiteVerification: '',
    bingSiteVerification: '',
  },
  portrait: 'assets/img/home/shavindu-portrait.webp',
  contact: {
    email: 'shavindu.rashmika928@gmail.com',
    phones: ['+94 71 109 8429'],
    whatsapp: 'https://wa.me/94711098429',
  },
  socials: [
    { label: 'LinkedIn', icon: 'fab fa-linkedin-in', url: 'https://www.linkedin.com/in/shavindu-rashmika-rathnayake' },
    { label: 'Instagram', icon: 'fab fa-instagram', url: 'https://www.instagram.com/_shavi.boy_/' },
    { label: 'GitHub', icon: 'fab fa-github', url: 'https://github.com/ShavinduR' },
  ],
  // Skills by area, strongest first. (Data only: the visible skill cards live in
  // experience.js → expertise, and the hero chips in index.html.)
  stack: {
    social: ['Social Media Management', 'Content Calendars', 'Community & Inbox Management', 'Sinhala & English Copywriting'],
    metaAds: ['Meta Ads Manager', 'Meta Business Suite', 'Messenger & WhatsApp Lead Funnels', 'Audience Targeting', 'Giveaway Campaigns'],
    content: ['Photography', 'Reels & Short-form Video', 'Editing & Colour Grading', 'Graphic Design', 'Brand Identity'],
    creativeTools: ['Photoshop', 'Lightroom Classic', 'Premiere Pro', 'DaVinci Resolve', 'CapCut', 'Canva'],
    // Honest level: working knowledge, not a specialty.
    foundational: ['Google Ads (foundational)', 'SEO basics'],
    web: ['UI/UX Design', 'React', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO'],
    mobile: ['React Native', 'Expo'],
    cloud: ['Vercel', 'Render', 'Cloudflare R2'],
  },
};

/*
 * Client logo strip ("Worked with") under the hero. Shown as one-colour marks
 * that blend into the page; `href` links to the related project or case study.
 * `tall: true` gives square/tall logos more height so all marks look balanced.
 * `knockout: true` = a transparent logo (lettering cut out of a shape), tinted instead of inverted.
 * `boost: true` = a fine-lined logo that reads faint next to the others; drawn larger and brighter.
 */
window.SITE.clients = [
  { name: 'Peak Moments', logo: 'assets/img/clients/peak-moments-logo-knockout.webp', href: 'case-studies/peak-moments-group.html', knockout: true },
  { name: 'Peak Moments by Rumesh', logo: 'assets/img/clients/peak-moments-by-rumesh-logo-strip.webp', href: 'case-studies/peak-moments-group.html', tall: true, boost: true },
  { name: 'I Like Media', logo: 'assets/img/clients/i-like-media-logo-strip.webp', href: 'case-studies/peak-moments-group.html' },
  { name: 'Tranquil Rest Kosnathota', logo: 'assets/img/clients/tranquil-rest-logo-strip.webp', href: 'case-studies/tranquil-rest.html', tall: true, boost: true },
  { name: 'Space Billiards', logo: 'assets/img/clients/space-billiards-logo-strip.webp', href: 'case-studies/space-billiards.html' },
];

/*
 * Primary navigation. `id` is the section anchor on index.html.
 * Add an entry here once its section exists — layout.js builds the
 * desktop nav, mobile menu, and footer links from this list.
 */
window.SITE.nav = [
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'design', label: 'Creative' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];
