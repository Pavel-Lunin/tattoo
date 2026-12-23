export const origin = new URL(process.env.SITE_URL || "http://localhost:3000").origin;
export const telegram = "https://t.me/BLAGA_TATTOO";

export const contacts = [
  { name: "Telegram", href: telegram },
  { name: "WhatsApp", href: process.env.WHATSAPP_URL },
  { name: "MAX", href: process.env.MAX_URL },
];

const address = encodeURIComponent("Благовещенск, Амурская область, улица Горького, 72");
export const maps = [
  { name: "Яндекс Карты", href: process.env.YANDEX_MAPS_URL || `https://yandex.ru/maps/?text=${address}` },
  { name: "2ГИС", href: process.env.DGIS_URL || `https://2gis.ru/blagoveshensk/search/${address}` },
];

export const studio = {
  "@context": "https://schema.org",
  "@type": "TattooParlor",
  name: "BLAGA TATTOO",
  url: origin,
  image: origin + "/photos/session.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ул. Горького, 72, 2-й этаж, кабинет 29",
    addressLocality: "Благовещенск",
    addressRegion: "Амурская область",
    addressCountry: "RU",
  },
  sameAs: [telegram],
};
