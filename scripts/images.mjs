// Resizes the original Wapa di Ume photographs to the sizes the layout uses.
import sharp from "sharp";
const src = process.argv[2];
const map = {
  field: ["Ume-Rice-Paddy-Trekking-1.jpg", 1600],
  aerial: ["Slider-Full-Villa-View.jpg", 1024],
  "stay-lanai": ["Accommodations-Lanai-1.jpg", 1200], "stay-lanai-b": ["Accommodation-Lanai-r.jpg", 440],
  "stay-diume": ["Accommodation-Diume-Suite-2.jpg", 1200], "stay-diume-b": ["Accommodation-Diume-Suite-r.jpg", 440],
  "stay-one": ["Accommodations-One-Bedroom-Pool-1.jpg", 1200], "stay-one-b": ["Accommodation-One-Bedroom-Pool-Villa-r.jpg", 440],
  "stay-terrace": ["Accommodations-Wapa-Terrace-Villa-Pool-1.jpg", 1200], "stay-terrace-b": ["Accommodation-Wapa-Terrace-Pool-l.jpg", 440],
  "stay-royal": ["Accommodation-Wapa-Royal-Family-Pool-2.jpg", 1200], "stay-royal-b": ["Accommodation-Wapa-Royal-Family-Pool-r.jpg", 440],
  "stay-family": ["Accommodation-Wapa-Family-Pool-4.jpg", 1200], "stay-family-b": ["Accommodation-Wapa-Family-Pool-r.jpg", 440],
  "stay-wapa": ["Accommodations-Wapa-Villa-Pool-1.jpg", 1200], "stay-wapa-b": ["Accommodation-Wapa-Villa-Pool-r.jpg", 440],
  "dine-wayan": ["Home-Mr-Wayan-Restaurant-1.jpg", 1024], "dine-lounge": ["Dining-Wapa-Restaurant-2.jpg", 1100], "dine-plates": ["Home-Mr-1.jpg", 1000],
  "well-spa": ["Ume-Spa-2.jpg", 1200], "well-bath": ["Ume-Spa-1.jpg", 1200], "well-yoga": ["Yoga-Class-2.jpg", 1200], "well-pool": ["Ume-Swimming-Pool-4.jpg", 1200], "well-gym": ["Ume-Gym.jpg", 1200], "well-taichi": ["Tai-Chi-Ume-Spa.jpg", 1024],
  "exp-trek": ["Home-Activities-1.jpg", 800], "exp-tea": ["Ume-Afternoon-Tea-2.jpg", 1000], "exp-cook": ["Private-Cooking-1.jpg", 1000], "exp-float": ["Slider-Floating-Breakfast.jpg", 514], "exp-bbq": ["BBQ-Culture-Dinner-Bali.jpg", 1000], "exp-leaves": ["Coconut-Leaves-Creation-2.jpg", 1000], "exp-candle": ["Candle-Light-Dinner-2.jpg", 1000],
  "wed-aisle": ["Ume-Wedding-Package-1.jpg", 1300], "wed-dusk": ["Candle-Light-Dinner-1.jpg", 900],
  "offer-long": ["Ume-Swimming-Pool-3.jpg", 800], "offer-getaway": ["Getaway-Deal-Ubud.jpeg", 800], "offer-honeymoon": ["Offers-Honeymoon-Hideaway-Package.jpg", 800], "offer-adventure": ["Slider-Adventure.jpg", 508], "offer-culture": ["Offers-Balinese-Culture.jpg", 800],
  "news-eco": ["Eco-Enzym-3.jpeg", 1200], "news-earth": ["earth-day-wapa1.jpg", 500], "news-taichi": ["Tai-Chi-Ume-Spa.jpg", 500], "news-charity": ["charity-dinner-wapadiumeubud.jpg", 700],
};
const out = {};
for (const [k, [f, w]] of Object.entries(map)) {
  const i = await sharp(`${src}/${f}`).resize({ width: w, withoutEnlargement: true }).webp({ quality: 76 }).toFile(`public/img/${k}.webp`);
  out[k] = [i.width, i.height];
}
await sharp(`${src}/map.png`).extract({ left: 0, top: 0, width: 2048, height: 1745 }).resize({ width: 1200 }).webp({ quality: 84 }).toFile("public/img/map.webp");
await sharp(`${src}/Wapa-di-Ume-Logo.png`).toFile("public/brand/logo.png");
await sharp(`${src}/Wapa-di-Ume-Logo-2.png`).toFile("app/icon.png");
await sharp(`${src}/Ume-Rice-Paddy-Trekking-1.jpg`).resize(1200, 630).jpeg({ quality: 80 }).toFile("public/og.jpg");
const fs = await import("node:fs");
fs.writeFileSync("lib/sizes.json", JSON.stringify(out));
