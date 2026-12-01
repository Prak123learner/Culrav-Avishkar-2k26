const sponsorLogos = import.meta.glob("./logos/*.webp", {
  eager: true,
  import: "default",
});

const resolveLogo = (logo) => {
  if (!logo) return null;
  if (logo.startsWith("/") || logo.startsWith("http://") || logo.startsWith("https://")) {
    return logo;
  }
  return sponsorLogos[`./logos/${logo}`] || logo;
};

const sponsor = (name, logo = null, website = "", logoBg = "light") => ({
  name,
  logo: resolveLogo(logo),
  website,
  logoBg,
});

export const sponsorsData = [
  {
    id: "title-sponsor",
    name: "Title Sponsor",
    featured: true,
    sponsors: [sponsor("Coca-Cola", "coca-cola.webp", "", "light")],
  },
  {
    id: "banking-partner",
    name: "Banking Partner",
    sponsors: [sponsor("SBI", "sbi.webp", "", "light")],
  },
  {
    id: "innovation-partner",
    name: "Innovation Partner",
    sponsors: [sponsor("IIHMF", "iihmf.webp", "", "light")],
  },
  {
    id: "fragrance-partner",
    name: "Fragrance Partner",
    sponsors: [sponsor("Denver", "denver.webp", "", "dark")],
  },
  {
    id: "community-partner",
    name: "Community Partner",
    sponsors: [sponsor("Bump", "bump.webp", "", "light")],
  },
  {
    id: "travel-partner",
    name: "Travel Partner",
    sponsors: [sponsor("AbhiBus", "abhibus.webp", "", "light")],
  },
  {
    id: "music-streaming-partner",
    name: "Music Streaming Partner",
    sponsors: [sponsor("JioSaavn", "jiosaavn.webp", "", "light")],
  },
  {
    id: "food-partner",
    name: "Food Partner",
    sponsors: [sponsor("Laal's Kitchen", "laals-kitchen.webp", "", "light")],
  },
  {
    id: "technology-partner",
    name: "Technology Partner",
    sponsors: [sponsor("StarkSeek", "starkseek.webp", "", "light")],
  },
  {
    id: "snacking-partner",
    name: "Snacking Partner",
    sponsors: [sponsor("The Burger Company", "the-burger-company.webp", "", "light")],
  },
  {
    id: "sponsor",
    name: "Sponsor",
    sponsors: [sponsor("Gokul", "gokul.webp", "", "light")],
  },
];
