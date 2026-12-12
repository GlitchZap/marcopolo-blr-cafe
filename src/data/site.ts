// Single source of truth for business facts. Every value carries its verification state;
// see docs/01-verification.md for sources. Edit here, never in components.

export const business = {
  name: 'Marcopolo Cafe Koramangala',
  shortName: 'Marcopolo',
  // Verified: Google Maps listing (place_id below), retrieved 13 Dec 2026.
  address: {
    street: '43, 4th B Cross Rd, KHB Colony, 5th Block, Koramangala Industrial Layout',
    landmark: 'Beside Tipsy Bull',
    locality: 'Koramangala',
    city: 'Bengaluru',
    region: 'Karnataka',
    postalCode: '560095',
    country: 'IN',
  },
  geo: { lat: 12.9340274, lng: 77.6155583 },
  phone: { display: '+91 99722 33808', e164: '+919972233808' },
  placeId: 'ChIJOxavssMVrjsRXrhREKFlC0I',
} as const;

export const links = {
  maps: `https://www.google.com/maps/place/?q=place_id:${business.placeId}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(business.name)}&destination_place_id=${business.placeId}`,
  mapEmbed: `https://maps.google.com/maps?q=${encodeURIComponent('Marcopolo Cafe Koramangala, 4th B Cross Rd, Koramangala, Bengaluru')}&z=17&output=embed`,
  tel: `tel:${business.phone.e164}`,
};

// Instagram @marcopoloblr matches name, karaoke and Koramangala, but nothing on it ties it to the
// Maps listing. Rendered only once the owner confirms (set verified: true).
export const social = {
  instagram: { url: 'https://www.instagram.com/marcopoloblr/', handle: '@marcopoloblr', verified: false },
};

// Hours conflict across five sources. Showing the Google Maps listing (most recently maintained)
// with an "as listed" note until the owner confirms. Set verified: true to drop the note.
export const hours = {
  verified: false,
  source: 'Google Maps',
  checked: '13 Dec 2026',
  days: [
    { day: 'Monday', time: '11 AM – 11 PM' },
    { day: 'Tuesday', time: 'Closed' },
    { day: 'Wednesday', time: '11 AM – 11 PM' },
    { day: 'Thursday', time: '11 AM – 11 PM' },
    { day: 'Friday', time: '11 AM – 11 PM' },
    { day: 'Saturday', time: '11 AM – 11 PM' },
    { day: 'Sunday', time: '11 AM – 11 PM' },
  ],
};

// Karaoke itself is verified (Instagram bio, 228 Google reviews tagged "karaoke").
// Start time is third-party only (PlateLicker "from 8 PM"); keep provisional until owner confirms.
export const karaoke = {
  timeVerified: false,
  when: 'Evenings',
  provisionalStart: '8 PM',
};

// Verified on the Google Maps listing itself. Attribute, date, and link it; never call it anything else.
export const rating = {
  show: true,
  value: '4.6',
  count: '2,094',
  source: 'Google',
  checked: '13 Dec 2026',
  karaokeMentions: '228',
};

// WhatsApp templates. The number's WhatsApp registration is unconfirmed (see docs).
export const wa = {
  number: '919972233808',
  karaokeQuestion: 'Hi Marcopolo Cafe! Is karaoke on tonight, and what time does it start?',
  menuRequest: 'Hi Marcopolo Cafe! Could you share your current menu, please?',
};

export const waLink = (text: string) => `https://wa.me/${wa.number}?text=${encodeURIComponent(text)}`;

// Photo slots. Each renders as an art-directed placeholder until `src` is set to an authorised
// photo in /public/photos. Ratios double as the shot brief (docs/04-client-assets.md).
export type Shot = { subject: string; alt: string; ratio: '4/5' | '3/2' | '1/1'; src?: string };

export const shots = {
  hero: { subject: 'The room on a karaoke night, shot from the back', alt: 'The café lit up red at night', ratio: '4/5', src: '/photos/hero.jpg' },
  interior: { subject: 'The dining room in daylight', alt: 'The warm-lit dining room at Marcopolo Cafe', ratio: '3/2', src: '/photos/interior.jpg' },
  food: { subject: 'A table of dishes, shot from above', alt: 'A pizza at Marcopolo Cafe, shot from above', ratio: '1/1', src: '/photos/food.jpg' },
  singer: { subject: 'One guest at the mic, close up', alt: 'A guest singing at a Marcopolo music night', ratio: '4/5', src: '/photos/singer.jpg' },
  crowd: { subject: 'Tables watching a singer', alt: 'Guests watching musicians perform at Marcopolo', ratio: '3/2', src: '/photos/crowd.jpg' },
  exterior: { subject: 'The entrance on 4th B Cross Rd', alt: 'The open sign at the door of Marcopolo Cafe', ratio: '4/5', src: '/photos/exterior.jpg' },
  dining: { subject: 'A group sharing dinner', alt: 'A burger and fries at Marcopolo Cafe', ratio: '3/2', src: '/photos/dining.jpg' },
  detail: { subject: 'A coffee or drink, close up', alt: 'A mojito at Marcopolo Cafe', ratio: '1/1', src: '/photos/detail.jpg' },
  walls: { subject: 'The walls and ceiling, in detail', alt: 'Tables and framed pictures inside Marcopolo Cafe', ratio: '3/2', src: '/photos/walls.jpg' },
} satisfies Record<string, Shot>;

// Gallery order and captions. Add more entries as the owner supplies photos.
export const gallery = [
  { shot: shots.exterior, caption: 'Exterior' },
  { shot: shots.dining, caption: 'Burgers' },
  { shot: shots.walls, caption: 'Interior' },
  { shot: shots.detail, caption: 'Mocktails' },
  { shot: { subject: 'Noodles', alt: 'Noodles topped with a fried egg', ratio: '3/2', src: '/photos/noodles.jpg' }, caption: 'Asian' },
  { shot: { subject: 'Coffee', alt: 'Coffee being poured at Marcopolo Cafe', ratio: '4/5', src: '/photos/coffee.jpg' }, caption: 'Coffee' },
  { shot: { subject: 'Pasta', alt: 'Creamy pasta with garlic bread', ratio: '3/2', src: '/photos/pasta.jpg' }, caption: 'Pasta' },
  { shot: { subject: 'Sizzler', alt: 'A grilled sizzler platter', ratio: '3/2', src: '/photos/sizzler.jpg' }, caption: 'Sizzlers' },
  { shot: { subject: 'Steak', alt: 'A chicken steak with sides', ratio: '3/2', src: '/photos/steak.jpg' }, caption: 'Mains' },
  { shot: { subject: 'Acoustic Jam Night poster', alt: 'Poster for an Acoustic Jam Night at Marcopolo Cafe', ratio: '1/1', src: '/photos/jam-night.jpg' }, caption: 'Events' },
];

// Legal pages show a draft notice until the owner (and ideally a lawyer) has reviewed them.
// Demo mode: shows the sample-design banner and asks search engines not to index the site.
// Set to false once the owner has approved the site and it goes live on their domain.
export const demo = true;

export const legal = { reviewed: false, updated: '13 December 2026' };

export const nav = [
  { href: '/#experience', label: 'Experience' },
  { href: '/#karaoke', label: 'Karaoke' },
  { href: '/#menu', label: 'Menu' },
  { href: '/#gallery', label: 'Gallery' },
  { href: '/#location', label: 'Location' },
];
