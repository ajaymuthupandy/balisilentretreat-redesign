const img = (name: string) => `/images/${name}`;

// Optimised WebP files built from the originals in assets-src/ by scripts/optimize-images.py
export const IMAGES = {
  heroDesktop: [img("hero-lodge-view.webp"), img("hero-rice-mountains.webp"), img("hero-three-sisters.webp")],
  heroMobile: [img("hero-three-sisters.webp"), img("hero-rice-mountains-mobile.webp"), img("hero-lodge-view.webp")],
  flower: img("garden-flowers.webp"),
  octagon: img("yoga-octagon.webp"),
  stay: img("bungalows.webp"),
  coworkLodge: img("lodge-cowork.webp"),
  cowork: img("cowork-pavilion.webp"),
  cryingBench: img("crying-bench.webp"),
  buffet: img("buffet.webp"),
  food: img("food-bowl.webp"),
  juices: img("juices.webp"),
  salad: img("salad.webp"),
  hotSprings: img("hot-springs.webp"),
  mountains: img("mountain-range.webp"),
  beyondChaos: img("beyond-the-chaos.webp"),
  beyondChaosMobile: img("beyond-the-chaos-mobile.webp"),
};

export const NAV = [
  { id: "retreat", label: "Retreat" },
  { id: "programs", label: "Programs" },
  { id: "stay", label: "Stay" },
  { id: "food", label: "Food" },
  { id: "cowork", label: "Co-Work" },
  { id: "reviews", label: "Reviews" },
  { id: "expect", label: "Expect" },
  { id: "location", label: "Location" },
] as const;

export const CONTACT = {
  email: "bsrbookings@balisilentretreat.com",
  phoneDisplay: "+62 823 3398 2528",
  whatsapp: "https://wa.me/6282333982528",
  address: "Penatahan, Tabanan 82152, Bali, Indonesia",
  social: {
    facebook: "https://www.facebook.com/BaliSilentRetreat/",
    instagram: "https://www.instagram.com/balisilentretreat/",
    youtube: "https://www.youtube.com/@balisilentretreat9529",
  },
};

// Every guest quote appears once on the page. Wording is as published on
// balisilentretreat.com/guest-comments/.
export const HERO_QUOTES = [
  { text: "I fully & completely exhaled & relaxed.", name: "Jane, Australia" },
  { text: "This place was THE BEST medicine. I needed to be ‘unavailable’. I was able to let-go.", name: "Pierre, France" },
  { text: "Like heaven on earth. All I could hear was nature. All I could see was green and I lost concept of time.", name: "Tafadzwa, UK" },
];

export const STATS = [
  { value: "6", text: "Hectares of nature within the UNESCO Jatiluwih rice fields" },
  { value: "20+", text: "Inspirational programs, classes and events every day, week and month" },
  { value: "3", text: "Organic vegetarian buffets a day, picked fresh from our gardens" },
  { value: "90%", text: "Vegan, Slow Food certified and prepared by the garden-to-table team" },
];

export const DAY = [
  { when: "Dawn", what: "Movement & Meditation", t: 0.1 },
  { when: "Mid-morning", what: "HotSprings", t: 0.3 },
  { when: "Afternoon", what: "Movement & Meditation", t: 0.5 },
  { when: "Sunset", what: "Bamboo Gamelan", t: 0.7 },
  { when: "Night", what: "Fire Pit", t: 0.9 },
];

export const PROGRAM_TILES = [
  {
    title: "Explore yourself",
    items: ["Labyrinth", "Crystal circle", "Water meditation", "Medicine garden", "Jungle path", "Crying bench", "Library", "Star gazing"],
  },
  {
    title: "Weekly",
    items: ["Sound Bath", "Balinese Offerings", "Meditation Basics", "Living Pharmacy", "Garden Tour", "Food Demo"],
  },
  {
    title: "Monthly",
    items: ["Full Moon Ceremony", "New Moon Ceremony", "Fire Ceremonies"],
  },
];

export const ROOMS = [
  { name: "Wooden Bungalows", desc: "Private bungalows facing the rice fields." },
  { name: "Single Rooms", desc: "Snug and simple, made for solo journeys." },
  { name: "Deluxe Single Rooms", desc: "More space, same deep quiet." },
];

export const STAY_FEATURES = ["100% cotton linens & kimonos", "Solar energy", "No air-con needed, cool nights", "Food & Programs DayPass"];

export const FOOD_CHIPS = ["Organic", "90% vegan", "Slow Food certified", "All-day grazing table", "Garden to table"];

// place: where on the page the quote is shown, so none is repeated
export const REVIEWS = [
  { text: "Sleep like babies, eat like Gods, relax in total unity with nature and universe. Six stars!", name: "Jessica", from: "Germany", place: "intro" },
  { text: "Bali Silent Retreat is the most special place I have visited during this lifetime on earth.", name: "Marilyn", from: "Australia", place: "intro" },
  { text: "Everything breathes love and comfort. My heart opened—I’ve never known such peace and acceptance in a simple smile.", name: "Ilse", from: "Netherlands", place: "intro" },
  { text: "My 3rd time here. Again, time stops and all my stress disappears. So safe! So comforting!", name: "Vivianne", from: "Australia", place: "featured" },
  { text: "The most beautiful journey of reconnection I could have ever asked for.", name: "Lena", from: "Germany", place: "grid" },
  { text: "I came looking for rest… and left with clarity, stillness and inner grounding.", name: "Eve", from: "Canada", place: "grid" },
  { text: "The gardens are a beautiful meditation unto themselves… heaven here on earth.", name: "Maartje", from: "Holland", place: "grid" },
  { text: "This place is epic!", name: "Lucy", from: "Australia", place: "grid" },
  { text: "Since the second night my mind wonders how I could live here. These 6 days totally changed my life.", name: "Rouven", from: "Germany", place: "grid" },
  { text: "Changed my life and mental clarity!", name: "Guest", from: "Common comment", place: "grid" },
  { text: "Best food ever!", name: "Guest", from: "Common comment", place: "food" },
] as const;

export const RULES = [
  { icon: "talk", label: "No social talking" },
  { icon: "phone", label: "No devices*" },
  { icon: "coffee", label: "No caffeine" },
  { icon: "wine", label: "No alcohol" },
  { icon: "beef", label: "No meat" },
  { icon: "milk", label: "No dairy" },
] as const;

export const FAQ = [
  { q: "Where can I use my phone?", a: "At the office, the Co-Work-Space or the Hot-Springs. Free Wi-Fi and a charging station are at the Co-Work-Space." },
  { q: "Is there air-conditioning?", a: "None needed, as nights are cool. Warm blankets, cotton linens and kimonos are provided." },
  { q: "What is the DayPass?", a: "The Food & Programs package. It is added to your booking automatically." },
  { q: "My preferred room is full?", a: "The bookings team will help by combining or juggling rooms across your nights." },
  { q: "How do I get there?", a: "Our Transport Coordinator emails you within 24 hours of booking." },
];

export const ROUTE = ["Tabanan General Hospital", "Espa HotSprings", "Bali Silent Retreat"];

export const YOUTUBE_360 = "Ml_UNrMTUhU";
