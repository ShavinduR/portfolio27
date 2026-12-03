/*
 * Creative galleries — one entry per gallery page (logo.html, branding.html, …).
 * Each page is a thin shell; assets/js/gallery-page.js renders it from here.
 *
 * Block types
 *   features  alternating image/text rows          { items: [{ src, alt, title, kicker, text }] }
 *   cases     brand case studies                   { items: [{ name, kicker, text, hero, images }] }
 *   client    client campaign (text + post grid)   { name, kicker, logo?, text, deliverables?: [], services: [],
 *                                                    pages?: [{ label, icon, url }], items }
 *   grid      image grid                           { title?, variant: 'square'|'contain'|'product', items }
 *   masonry   natural-ratio photo wall             { items: [{ src, alt, title?, tag? }] }
 *   cta       closing call to action               { title, text, label, href }
 * Mark self-initiated work (not a paying client) with `concept: true` on a `features`
 * or `cases` item: it shows a "Concept project" badge.
 * Any image can set `fit: 'contain'` to show it whole on a white tile (logos);
 * add `tight: true` for wide artwork such as cards that should fill more of the tile.
 * Every image opens in the lightbox. An image that does not exist yet (not in
 * data/images.js) shows an elegant "coming soon" tile until you add the file
 * and run `npm run images`.
 */
window.SITE = window.SITE || {};

/* Order of the tabs shown on every Creative page. */
window.SITE.creativeNav = [
  { id: 'logo', label: 'Logo Design', href: 'logo.html' },
  { id: 'branding', label: 'Branding', href: 'branding.html' },
  { id: 'social', label: 'Social Media', href: 'social.html' },
  { id: 'merch', label: 'Merch', href: 'merch.html' },
  { id: 'wildlife', label: 'Wildlife', href: 'wildlife.html' },
  { id: 'portrait', label: 'Lifestyle & Portraits', href: 'portrait.html' },
];

window.SITE.galleries = {
  logo: {
    title: 'Logo Design',
    eyebrow: 'Identity',
    intro: 'Logos I’ve designed for a guest house, a billiards venue and online shops, plus concept identities such as APEX.',
    blocks: [
      {
        type: 'features',
        items: [
          {
            src: 'assets/img/branding/tranquil-rest/tranquil-rest-logo.webp',
            alt: 'Tranquil Rest Kosnathota–Godakawela logo: green triangle with a four-point star above flowing river lines',
            title: 'Tranquil Rest Kosnathota',
            kicker: 'Riverside Guest House Identity',
            text: 'Logo for a riverside guest house in Kosnathota–Godakawela: a dark-green triangle around a four-point star, above three flowing lines for the river, with a serif wordmark. The symbol also works on its own.',
          },
          {
            src: 'assets/img/brands/bizmax/bizmax-logo.webp',
            alt: 'BizMax Solutions logo: a tilted, rounded black hash symbol with an orange square at its centre, above a rounded BizMax Solutions wordmark',
            title: 'BizMax Solutions',
            kicker: 'Digital Agency · Brand Identity',
            text: 'Logo for BizMax Solutions, a digital growth agency: a bold, tilted, rounded hash symbol around an orange square, with a friendly rounded wordmark in black. The orange accent is the brand’s signature colour.',
          },
          {
            src: 'assets/img/branding/space-billiards/space-billiards-logo.webp',
            alt: 'Space Billiards logo: silhouette of a player lining up a cue shot above the word SPACE',
            title: 'Space Billiards',
            kicker: 'Billiards Venue Identity',
            text: 'Logo for a billiards venue: a player lining up a cue shot, on top of a heavy SPACE wordmark, in one dark colour.',
          },
          {
            src: 'assets/img/logo/d2d.webp',
            alt: 'Day To Day Deals logo',
            title: 'Day To Day Deals',
            kicker: 'Online Retail Brand Identity',
            text: 'Day To Day Deals sells small electronics and home accessories through its Facebook store. It needed an approachable identity that stands out in a social media feed, so I kept the design simple and easy to trust.',
          },
          {
            src: 'assets/img/logo/apex.webp',
            alt: 'APEX Computers logo',
            title: 'APEX Computers',
            kicker: 'Tech & Hardware Branding',
            concept: true,
            text: 'A concept identity for a store selling high-performance computers and accessories. I wanted it to look modern, fast and reliable, so I designed a sharp, geometric logo around the idea of an apex: the top of the range.',
          },
        ],
      },
      {
        type: 'grid',
        title: 'More concepts',
        variant: 'contain',
        items: [
          {
            src: 'assets/img/branding/tranquil-rest/tranquil-rest-logo-mark.webp',
            alt: 'Tranquil Rest logo mark: green triangle and star above river lines',
            title: 'Tranquil Rest (mark)',
          },
          { src: 'assets/img/logo/apex.webp', alt: 'APEX Computers logo', title: 'APEX Computers' },
          { src: 'assets/img/logo/d2d.webp', alt: 'Day To Day Deals logo', title: 'Day To Day Deals' },
          { src: 'assets/img/logo/coffee.webp', alt: 'Coffee brand logo', title: 'Coffee brand' },
          { src: 'assets/img/logo/herba.webp', alt: 'Herba logo', title: 'Herba' },
          { src: 'assets/img/logo/e-hub.webp', alt: 'E Hub logo', title: 'E Hub' },
          { src: 'assets/img/logo/mount-hill.webp', alt: 'Mount Hill logo', title: 'Mount Hill' },
          {
            src: 'assets/img/logo/d2dh.webp',
            alt: 'Day To Day Deals (alternate) logo',
            title: 'Day To Day Deals (alternate)',
          },
          { src: 'assets/img/logo/s1.webp', alt: 'Logo concept logo', title: 'Logo concept' },
          {
            src: 'assets/img/logo/d2d-mark.webp',
            alt: 'Day To Day Deals (mark) logo',
            title: 'Day To Day Deals (mark)',
          },
        ],
      },
    ],
  },
  branding: {
    title: 'Brand Identity',
    eyebrow: 'Visual identity',
    intro: 'Full brand identities, from the logo to everywhere the brand shows up. Client work comes first, followed by concept projects.',
    blocks: [
      {
        type: 'cases',
        items: [
          {
            name: 'Tranquil Rest',
            kicker: 'Riverside Guest House · Kosnathota',
            text: 'A full brand identity for a riverside guest house in Kosnathota. A custom dark-green logo with a flowing river motif leads it, carried onto green-and-yellow visiting cards that show both Call and WhatsApp, so booking is easy.',
            hero: {
              src: 'assets/img/branding/tranquil-rest/tranquil-rest-logo.webp',
              alt: 'Tranquil Rest Kosnathota–Godakawela logo: green triangle with a four-point star above flowing river lines',
              title: 'Tranquil Rest — brand identity',
              fit: 'contain',
            },
            images: [
              {
                src: 'assets/img/branding/tranquil-rest/tranquil-rest-logo-mark.webp',
                alt: 'Tranquil Rest logo mark: green triangle and star above river lines',
                title: 'Logo mark',
                fit: 'contain',
              },
              {
                src: 'assets/img/branding/tranquil-rest/tranquil-rest-visiting-card-front.webp',
                alt: 'Tranquil Rest visiting card, front: cream logo mark beside the guest house name, a phone and WhatsApp number and an email address on dark green',
                title: 'Visiting card — front',
                fit: 'contain',
                tight: true,
              },
              {
                src: 'assets/img/branding/tranquil-rest/tranquil-rest-visiting-card-back.webp',
                alt: 'Tranquil Rest visiting card, back: “Comfortable AC / Non-AC Rooms” with social icons and the reservations number on dark green',
                title: 'Visiting card — back',
                fit: 'contain',
                tight: true,
              },
              {
                src: 'assets/img/branding/tranquil-rest/tranquil-rest-brand-mockup.webp',
                alt: 'Tranquil Rest brand applied to guest-house stationery',
                title: 'Brand in use',
              },
            ],
          },
          {
            name: 'Space Billiards',
            kicker: 'Billiards Venue · Brand & Social',
            text: 'Brand identity and social media visuals for a billiards venue. I carried the player-silhouette logo through the promos, brand visuals, 9-ball highlight reels and giveaways I produced for the venue.',
            hero: {
              src: 'assets/img/branding/space-billiards/space-billiards-logo.webp',
              alt: 'Space Billiards logo: silhouette of a player lining up a cue shot above the word SPACE',
              title: 'Space Billiards — brand identity',
              fit: 'contain',
            },
            images: [
              {
                src: 'assets/img/branding/space-billiards/space-billiards-promo-1.webp',
                alt: 'Space Billiards promotional social media creative',
                title: 'Promotional creative',
              },
              {
                src: 'assets/img/branding/space-billiards/space-billiards-promo-2.webp',
                alt: 'Space Billiards brand visual for social media',
                title: 'Brand visual',
              },
              {
                src: 'assets/img/branding/space-billiards/space-billiards-reel-cover-1.webp',
                alt: 'Cover frame from a Space Billiards 9-ball match highlights reel',
                title: '9-ball match highlights',
              },
              {
                src: 'assets/img/branding/space-billiards/space-billiards-giveaway-1.webp',
                alt: 'Space Billiards interactive social media giveaway post',
                title: 'Social media giveaway',
              },
            ],
          },
          {
            name: 'APEX',
            kicker: 'Computer Store',
            concept: true,
            text: 'A concept identity for a modern computer store, built around speed, technology and reliability: a sharp geometric logo and a dark colour palette aimed at tech enthusiasts and professionals.',
            hero: { src: 'assets/img/brand/apex/3.webp', alt: 'APEX brand identity — key visual' },
            images: [
              { src: 'assets/img/brand/apex/2.webp', alt: 'APEX brand identity — application 1' },
              { src: 'assets/img/brand/apex/7.webp', alt: 'APEX brand identity — application 2' },
              { src: 'assets/img/brand/apex/6.webp', alt: 'APEX brand identity — application 3' },
              { src: 'assets/img/brand/apex/5.webp', alt: 'APEX brand identity — application 4' },
            ],
          },
          {
            name: 'Herba',
            concept: true,
            kicker: 'Wellness Beverage Branding',
            text: "A concept identity for Herba, a herbal drink rooted in traditional wellness. I used fresh greens and organic shapes to put its restorative ingredients first and make it feel fresh and healthy.",
            hero: { src: 'assets/img/brand/herba/1.webp', alt: 'Herba brand identity — key visual' },
            images: [
              { src: 'assets/img/brand/herba/5.webp', alt: 'Herba brand identity — application 1' },
              { src: 'assets/img/brand/herba/8.webp', alt: 'Herba brand identity — application 2' },
              { src: 'assets/img/brand/herba/3.webp', alt: 'Herba brand identity — application 3' },
              { src: 'assets/img/brand/herba/2.webp', alt: 'Herba brand identity — application 4' },
            ],
          },
          {
            name: 'Nature Glow',
            concept: true,
            kicker: 'Organic Skincare Identity',
            text: "A concept identity for Nature Glow, a herbal skincare line. I used a soft, natural palette and elegant type to show the products’ organic origin and gentle healing properties, with health-conscious buyers in mind.",
            hero: {
              src: 'assets/img/brand/nature-glow/3.webp',
              alt: 'Nature Glow brand identity — key visual',
            },
            images: [
              {
                src: 'assets/img/brand/nature-glow/1.webp',
                alt: 'Nature Glow brand identity — application 1',
              },
              {
                src: 'assets/img/brand/nature-glow/2.webp',
                alt: 'Nature Glow brand identity — application 2',
              },
              {
                src: 'assets/img/brand/nature-glow/4.webp',
                alt: 'Nature Glow brand identity — application 3',
              },
            ],
          },
          {
            name: 'Salon Roo',
            concept: true,
            kicker: 'Unisex Salon & Grooming',
            text: "A concept identity for Salon Roo, a modern unisex salon. The branding is sleek and gender-neutral so it feels inclusive and professional, with sharp type and a refined colour scheme to match its high-quality grooming.",
            hero: { src: 'assets/img/brand/salon-roo/4.webp', alt: 'Salon Roo brand identity — key visual' },
            images: [
              { src: 'assets/img/brand/salon-roo/1.webp', alt: 'Salon Roo brand identity — application 1' },
              { src: 'assets/img/brand/salon-roo/2.webp', alt: 'Salon Roo brand identity — application 2' },
              { src: 'assets/img/brand/salon-roo/3.webp', alt: 'Salon Roo brand identity — application 3' },
              { src: 'assets/img/brand/salon-roo/5.webp', alt: 'Salon Roo brand identity — application 4' },
            ],
          },
          {
            name: 'SS Cafe',
            concept: true,
            kicker: 'Modern Coffee House Branding',
            text: 'A concept identity for SS Cafe, a modern coffee house. Rich browns and clean lines mix rustic charm with a contemporary look, for a warm place to sit and talk.',
            hero: { src: 'assets/img/brand/ssccafe/8.webp', alt: 'SS Cafe brand identity — key visual' },
            images: [
              { src: 'assets/img/brand/ssccafe/1.webp', alt: 'SS Cafe brand identity — application 1' },
              { src: 'assets/img/brand/ssccafe/2.webp', alt: 'SS Cafe brand identity — application 2' },
              { src: 'assets/img/brand/ssccafe/3.webp', alt: 'SS Cafe brand identity — application 3' },
              { src: 'assets/img/brand/ssccafe/5.webp', alt: 'SS Cafe brand identity — application 4' },
            ],
          },
        ],
      },
    ],
  },
  social: {
    title: 'Social Media Design',
    eyebrow: 'Content creation',
    intro: 'Product and promo posts I designed for retail and lifestyle brands, made to sell.',
    blocks: [
      {
        type: 'grid',
        title: 'Retail promos',
        variant: 'square',
        items: [
          {
            src: 'assets/img/social/dart-board.webp',
            alt: 'dart board — product social media post',
            title: 'dart board',
          },
          {
            src: 'assets/img/social/sit-in-comfort-sinhala.webp',
            alt: 'Motivational social media post with Sinhala text encouraging relaxation and comfort despite long hours, featuring warm and inviting aesthetic tones',
          },
          {
            src: 'assets/img/social/100-pcs-paper-cup-cake.webp',
            alt: '100 Pcs Paper Cup Cake — product social media post',
            title: '100 Pcs Paper Cup Cake',
          },
          {
            src: 'assets/img/social/kts-1655-radio.webp',
            alt: 'KTS-1655 radio — product social media post',
            title: 'KTS-1655 radio',
          },
          {
            src: 'assets/img/social/pen-laser-pointer.webp',
            alt: 'Pen Laser Pointer — product social media post',
            title: 'Pen Laser Pointer',
          },
          {
            src: 'assets/img/social/portable-folding-stool.webp',
            alt: 'Portable Folding Stool — product social media post',
            title: 'Portable Folding Stool',
          },
          {
            src: 'assets/img/social/paint-roller.webp',
            alt: 'Paint Roller — product social media post',
            title: 'Paint Roller',
          },
          {
            src: 'assets/img/social/video-making-kit.webp',
            alt: 'Video Making Kit — product social media post',
            title: 'Video Making Kit',
          },
          {
            src: 'assets/img/social/wifi-smart-camera.webp',
            alt: 'WiFi Smart Camera — product social media post',
            title: 'WiFi Smart Camera',
          },
          { src: 'assets/img/social/post-1.webp', alt: 'E-Hub product post for an 8-inch Bluetooth hoverboard with LED wheels, price tag and cash-on-delivery badge' },
          { src: 'assets/img/social/post-3.webp', alt: 'E-Hub product post for a 3-in-1 baby swing with price, warranty and delivery details' },
          { src: 'assets/img/social/post-4.webp', alt: 'E-Hub product post for pink and blue castle play tents for children, with size and price' },
          { src: 'assets/img/social/post-5.webp', alt: 'E-Hub product post for a 3-in-1 indoor playground with slide and swing' },
          { src: 'assets/img/social/post-7.webp', alt: 'E-Hub product post for an adjustable baby feeding chair, shown in three colours' },
          { src: 'assets/img/social/post-8.webp', alt: 'E-Hub product post for a red and a blue infant car seat carrier' },
          { src: 'assets/img/social/post-9.webp', alt: 'E-Hub product post for a folding high chair with feature list and price' },
          { src: 'assets/img/social/post-15.webp', alt: 'E-Play Hub post for a blue two-motor rechargeable kids’ jeep with price and WhatsApp contact' },
          { src: 'assets/img/social/post-17.webp', alt: 'E-Play Hub post for a white rechargeable kids’ jeep with price and delivery details' },
        ],
      },
    ],
  },
  merch: {
    title: 'Merchandise & Apparel',
    eyebrow: 'Product design',
    intro: 'Graphic T-shirt designs, each shown on a mockup.',
    blocks: [
      {
        type: 'grid',
        title: 'Apparel collection',
        variant: 'product',
        items: [
          {
            src: 'assets/img/merch/1.webp',
            alt: 'T-shirt design, front and back — calligraphy print on the front, swirling galaxy on the back',
            title: 'Ink & Cosmos',
          },
          {
            src: 'assets/img/merch/2.webp',
            alt: 'T-shirt design, front and back — synthwave dinosaur and sunset',
            title: 'Retrowave Rex',
          },
          {
            src: 'assets/img/merch/3.webp',
            alt: 'T-shirt design, front and back — French bulldog against a sunset',
            title: 'Golden Hour',
          },
          {
            src: 'assets/img/merch/4.webp',
            alt: 'T-shirt design, front and back — cat in sunglasses, red illustrated cat on the back',
            title: 'Neon Cat',
          },
          {
            src: 'assets/img/merch/5.webp',
            alt: 'T-shirt design, front and back — moon rising over crashing waves',
            title: 'Moonlit Wave',
          },
          {
            src: 'assets/img/merch/6.webp',
            alt: 'T-shirt design, front and back — vivid anime-inspired character art',
            title: 'Anime Spirit',
          },
          {
            src: 'assets/img/merch/7.webp',
            alt: 'T-shirt design, front and back — red oni mask on a white tee',
            title: 'Oni',
          },
          {
            src: 'assets/img/merch/8.webp',
            alt: 'T-shirt design, front and back — mountain and Japanese wave art on a white tee',
            title: 'Fuji & Wave',
          },
          {
            src: 'assets/img/merch/9.webp',
            alt: 'T-shirt design, front and back — red sun on the front, red ink burst on the back',
            title: 'Red Sun',
          },
          {
            src: 'assets/img/merch/10.webp',
            alt: 'T-shirt design, front and back — Anubis line art with a golden back print',
            title: 'Anubis',
          },
          {
            src: 'assets/img/merch/11.webp',
            alt: 'T-shirt design, front and back — flowing monochrome line art',
            title: 'Smoke Lines',
          },
          {
            src: 'assets/img/merch/12.webp',
            alt: 'T-shirt design, front and back — detailed feathered headdress illustration',
            title: 'Feather Crown',
          },
          {
            src: 'assets/img/merch/13.webp',
            alt: 'T-shirt design, front and back — astronaut drifting through space',
            title: 'Astronaut',
          },
          {
            src: 'assets/img/merch/14.webp',
            alt: 'T-shirt design, front and back — streetwear gorilla illustration',
            title: 'Street Gorilla',
          },
          {
            src: 'assets/img/merch/15.webp',
            alt: 'T-shirt design, front and back — crescent moon and astronaut on the moon',
            title: 'Lunar',
          },
          {
            src: 'assets/img/merch/16.webp',
            alt: 'T-shirt design, front and back — classical marble statue with gold accents',
            title: 'Marble',
          },
          {
            src: 'assets/img/merch/17.webp',
            alt: 'T-shirt design, front and back — golden samurai oni mask',
            title: 'Golden Oni',
          },
          {
            src: 'assets/img/merch/18.webp',
            alt: 'T-shirt design, front and back — typographic chest print with a red bonsai back print',
            title: 'Whatever',
          },
          {
            src: 'assets/img/merch/19.webp',
            alt: 'T-shirt design, front and back — samurai and red bonsai sunset',
            title: 'Bonsai Sunset',
          },
          {
            src: 'assets/img/merch/20.webp',
            alt: 'T-shirt design, front and back — banner print on the front, anime-inspired back print',
            title: 'Wanted',
          },
        ],
      },
    ],
  },
  wildlife: {
    title: 'Wildlife Moments',
    eyebrow: 'Through the lens',
    intro: 'Sri Lankan wildlife, from Udawalawe’s herds to the garden at dawn.',
    blocks: [
      {
        type: 'masonry',
        items: [
          {
            src: 'assets/img/wildlife/cow-friend.webp',
            alt: 'A cattle egret standing beside a grazing cow on a green lakeside meadow',
            title: 'Cow & Friend',
          },
          {
            src: 'assets/img/wildlife/deer.webp',
            alt: 'Herd of spotted deer among dry thorny scrub',
            title: 'Wild Deer',
          },
          {
            src: 'assets/img/wildlife/elephant-udawalawa.webp',
            alt: 'Wild elephant walking through green scrub in Udawalawe National Park',
            title: 'Udawalawe Tusker',
          },
          {
            src: 'assets/img/wildlife/hubaha-1.webp',
            alt: 'Tall red-earth termite mound beside a forest path',
            title: 'Termite Mound 1',
          },
          {
            src: 'assets/img/wildlife/hubaha-2.webp',
            alt: 'Small termite mound at the foot of a tree on a dry forest floor',
            title: 'Termite Mound 2',
          },
          {
            src: 'assets/img/wildlife/hummigbird.webp',
            alt: 'A small bird with an iridescent magenta head hovering mid-air with wings spread',
            title: 'Little Sunbird',
          },
          {
            src: 'assets/img/wildlife/king-coconut.webp',
            alt: 'Cluster of orange king coconuts among palm fronds',
            title: 'King Coconut',
          },
          {
            src: 'assets/img/wildlife/koka.webp',
            alt: 'White egret wading through blue water with yellow feet',
            title: 'White Crane',
          },
          {
            src: 'assets/img/wildlife/lizard.webp',
            alt: 'Green garden lizard clinging to a tree trunk',
            title: 'Garden Lizard',
          },
          {
            src: 'assets/img/wildlife/monitor-1.webp',
            alt: 'Water monitor lizard climbing out of a muddy stream',
            title: 'Monitor Lizard 1',
          },
          {
            src: 'assets/img/wildlife/monitor-2.webp',
            alt: 'Close-up of a land monitor lizard flicking its forked tongue on red soil',
            title: 'Monitor Lizard 2',
          },
          {
            src: 'assets/img/wildlife/peacock-1.webp',
            alt: 'Portrait of an Indian peacock’s blue head and crest against a dark green background',
            title: 'Peacock Portrait',
          },
          {
            src: 'assets/img/wildlife/peacock-2.webp',
            alt: 'Peacock with a long trailing tail standing on a wall above golden paddy fields',
            title: 'Dancing Colors',
          },
          {
            src: 'assets/img/wildlife/ranwala.webp',
            alt: 'Sunset over a calm lake with silhouetted trees at Ranwala',
            title: 'Ranwala Scenery',
          },
          {
            src: 'assets/img/wildlife/squirrel-1.webp',
            alt: 'Palm squirrel eating on a stone wall',
            title: 'Squirrel Pose 1',
          },
          {
            src: 'assets/img/wildlife/squirrel-2.webp',
            alt: 'Striped palm squirrel eating, against a soft pale background',
            title: 'Squirrel Pose 2',
          },
          {
            src: 'assets/img/wildlife/squirrel-3.webp',
            alt: 'Palm squirrel sitting up on a stone ledge with a blurred green background',
            title: 'Squirrel Pose 3',
          },
          {
            src: 'assets/img/wildlife/udawalawa-elephants.webp',
            alt: 'A herd of elephants on a red dirt track through Udawalawe’s grasslands',
            title: 'Udawalawe Herd',
          },
        ],
      },
    ],
  },
  portrait: {
    title: 'Lifestyle & Portraits',
    eyebrow: 'Photography',
    intro:
      'People and places across Sri Lanka, from the tea country to the hills of Ella.',
    blocks: [
      {
        type: 'masonry',
        items: [
          {
            src: 'assets/img/portrait/balangoda.webp',
            alt: 'Viewpoint hut among trees under a deep blue sky in Balangoda',
            title: 'Balangoda',
          },
          { src: 'assets/img/portrait/ella.webp', alt: 'The Nine Arch Bridge in Ella curving through green tea country', title: 'Ella' },
          {
            src: 'assets/img/portrait/hanthana.webp',
            alt: 'A lone tree in front of the Hanthana mountain range under a clear blue sky',
            title: 'Hanthana',
          },
          {
            src: 'assets/img/portrait/hortanplace.webp',
            alt: 'Wild cactus overlooking a reservoir and misty valley at Horton Plains',
            title: 'Hortanplace',
          },
          {
            src: 'assets/img/portrait/kalawana-1.webp',
            alt: 'Tea pluckers picking leaves in a green tea estate in Kalawana',
            title: 'Kalawana 1',
          },
          {
            src: 'assets/img/portrait/kalawana-2.webp',
            alt: 'Tea plucker in a colourful headscarf working among tea bushes in Kalawana',
            title: 'Kalawana 2',
          },
          {
            src: 'assets/img/portrait/king-coconut.webp',
            alt: 'Looking up at a cluster of king coconuts against the sky',
            title: 'King coconut',
          },
          {
            src: 'assets/img/portrait/wewelwaththa.webp',
            alt: 'Wildflowers and a tea hedge on a hillside trail in Wewelwaththa',
            title: 'Wewelwaththa',
          },
        ],
      },
      {
        type: 'cta',
        title: 'Want to book a session?',
        text: 'Weddings, portraits and events. Message me on WhatsApp to check availability.',
        label: 'Book on WhatsApp',
        href: 'https://wa.me/94711098429',
      },
    ],
  },
};
