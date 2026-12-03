/*
 * Experience, education and expertise (from CV).
 * Items render top-to-bottom in the order listed. `current: true` adds a live indicator.
 * Optional: `logo` { src, alt } shows a badge; `links` [{ label, icon, url }] adds buttons.
 */
window.SITE = window.SITE || {};

window.SITE.experience = [
  {
    role: 'Freelance Social Media Manager & Content Creator',
    org: 'Freelance',
    orgDetail: 'Madu Fashion · Tranquil Rest · Space Billiards',
    period: '2021 — Present',
    current: true,
    points: [
      'Manage Facebook and Instagram for retail, hospitality and leisure brands through Meta Business Suite: content calendars, scheduling and the community inbox.',
      'Plan and optimise Meta Ads Manager campaigns with messaging objectives that send local buyers straight into Messenger and WhatsApp enquiry funnels.',
      'Write Sinhala and English copy, and shoot, edit and design the posts, reels and ad creatives myself.',
      'Run giveaway and promotion campaigns to grow followers and bring customers through the door.',
    ],
    tags: ['Meta Ads Manager', 'Meta Business Suite', 'Messenger & WhatsApp Funnels', 'Content Calendars', 'Sinhala Copywriting', 'Reels', 'Photography', 'Graphic Design'],
    links: [
      { label: 'Madu Fashion case study', icon: 'fa-solid fa-arrow-right', url: 'case-studies/madu-fashion.html', internal: true },
    ],
  },
  {
    role: 'ICT & Digital Media Intern',
    org: 'Peak Moments',
    orgDetail: 'PM · PMR · ILM',
    period: 'Dec 2025 — Aug 2026',
    points: [
      'Managed Facebook and Instagram for three photography brands (Peak Moments, Peak Moments by Rumesh and I Like Media) on a shared content calendar.',
      'Photographed and filmed boutique weddings and corporate events, then edited them into reels, carousels and posts.',
      'Designed and built all three official brand websites, so social traffic lands on a page made for booking enquiries.',
    ],
    tags: [
      'Sony Alpha A7 III', 'Canon EOS R6', 'DJI Air 3S', 'DJI Ronin',
      'DaVinci Resolve', 'Lightroom Classic', 'Premiere Pro', 'Photoshop',
    ],
    links: [
      { label: 'Read the case study', icon: 'fa-solid fa-arrow-right', url: 'case-studies/peak-moments-group.html', internal: true },
    ],
  },
  {
    role: 'Trainee Banker',
    org: 'People’s Bank',
    orgDetail: 'Pallebedda',
    period: '2020 — 2021',
    points: [
      'Supported daily banking operations and improved workflow efficiency using digital tools.',
    ],
    tags: ['Operations', 'Customer Service'],
  },
];

window.SITE.education = [
  {
    degree: 'Bachelor of Information and Communication Technology (Hons)',
    short: 'BICT (Hons)',
    school: 'University of Sri Jayewardenepura',
    period: '2022 — Present',
  },
];

window.SITE.expertise = [
  {
    title: 'Social Media & Meta Ads',
    icon: 'fa-solid fa-bullhorn',
    summary: 'Facebook and Instagram management, plus Meta Ads campaigns that turn reach into WhatsApp and Messenger enquiries.',
    items: ['Social Media Management', 'Meta Ads Manager', 'Meta Business Suite', 'Content Calendars', 'Messenger & WhatsApp Funnels', 'Giveaway Campaigns', 'Google Ads (foundational)'],
  },
  {
    title: 'Content Production',
    icon: 'fa-solid fa-camera-retro',
    summary: 'I shoot, film and edit the content myself, from the first frame to the final colour grade.',
    items: ['Photography', 'Videography', 'Reels & Short-form', 'Editing', 'Colour Grading'],
  },
  {
    title: 'Design & Brand Identity',
    icon: 'fa-solid fa-pen-nib',
    summary: 'Logos, brand systems and social creatives that make every post look like the same brand.',
    items: ['Brand Identity', 'Logo Design', 'Social Media Design', 'Print & Merch'],
  },
  {
    title: 'Web, as a bonus',
    icon: 'fa-solid fa-code',
    summary: 'When the campaign needs somewhere to land, I build it: websites, booking flows and simple business tools.',
    items: ['Website Design', 'Booking Websites', 'SEO', 'React'],
  },
];
