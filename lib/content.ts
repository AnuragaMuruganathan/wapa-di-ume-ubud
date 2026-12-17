const site = "https://wapadiumeubud.com";

export const links = {
  directions: "https://maps.app.goo.gl/6yNMvPA7Z7NgxaWo6",
  offers: `${site}/exclusive-offers/`,
  gallery: `${site}/gallery/`,
  articles: `${site}/articles/`,
  dining: `${site}/dining/`,
  booking: "https://wapadiumeubud.backhotelite.com/en/bookcore/availability",
  wayan: "https://mrwayan.com/ubud/",
  spa: "https://umespaubud.com/",
  sidemen: "https://www.wapadiumesidemen.com/",
  weddings: `${site}/experiences/wedding/`,
};

export const nav = [
  ["stay", "Stay"], ["dining", "Dining"], ["wellness", "Wellness"], ["experiences", "Experiences"],
  ["weddings", "Weddings"], ["offers", "Offers"], ["stories", "Stories"], ["contact", "Contact"],
] as const;

export const rooms = [
  { id: "lanai", name: "Lanai Room", size: "42 sqm", bed: "King or twin", href: `${site}/accommodation/lanai-room/`, text: "Rooms overlooking the rice fields, with more nestled into the banks of the river valley like an extension of its contours." },
  { id: "diume", name: "Di Ume Suite", size: "60 sqm", bed: "King or twin", href: `${site}/accommodation/di-ume-suite/`, text: "A day bed, a private bathroom with bathtub and a spacious balcony with a dining table, looking straight over the rice." },
  { id: "one", name: "One Bedroom Pool Villa", size: "144 sqm", bed: "King", href: `${site}/accommodation/one-bedroom-pool-villa/`, text: "A single-storey private villa with its own pool, sunken bath and balcony, on the rice fields or a natural garden." },
  { id: "terrace", name: "Terrace Villa with Pool", size: "144 sqm", bed: "King and single", href: `${site}/accommodation/terrace-villa-with-pool/`, text: "An open-air terrace over the paddies, and two bedrooms separated by a large wooden door." },
  { id: "royal", name: "Royal Family Pool Villa", size: "144 sqm", bed: "King and single", href: `${site}/accommodation/royal-family-pool-villa/`, text: "Two storeys for four people, with a private pool and balcony, a sunken bath and a semi-open rain shower." },
  { id: "family", name: "Family Pool Villa", size: "144 sqm", bed: "King and single", href: `${site}/accommodation/family-pool-villa/`, text: "Two storeys for four people, with a king-size master bedroom upstairs, a private pool and a balcony." },
  { id: "wapa", name: "Wapa Villa with Pool", size: "120 sqm", bed: "King", href: `${site}/accommodation/wapa-villa-with-pool/`, text: "Three bedrooms for a family of six. The master bedroom sits upstairs, beside a private infinity pool above the rice field." },
];

export const wellness = [
  { img: "well-spa", name: "Ume Spa", meta: "Open-door pavilions", text: "Treatment pavilions open to the garden, with trained therapists and pure essential oils in exotic Indonesian scents.", href: links.spa, alt: "Two therapists giving massages in a spa room open to the garden" },
  { img: "well-yoga", name: "Yoga Studio", meta: "Beginner to advanced", text: "Natural light, swaying palms and the sound of the flowing river. Classes run at several levels, mostly for beginners.", href: `${site}/facilities/yoga-studio/`, alt: "Three people practising yoga in the stone pavilion" },
  { img: "well-pool", name: "Infinity Pools", meta: "Open 7 am to 7 pm", text: "Two-tier infinity pools set against the rainforest, each with its own angle on the valley.", href: `${site}/facilities/swimming-pools/`, alt: "Infinity pool surrounded by palms in late sun" },
  { img: "well-taichi", name: "Tai Chi", meta: "Mindful movement", text: "A serene practice to balance body, mind and spirit, followed by time to relax in the spa.", href: `${site}/transform-your-wellness-journey-in-ubud-with-tai-chi/`, alt: "Tai chi practice beside a garden wall" },
  { img: "well-gym", name: "Fitness Center", meta: "Open 7 am to 9 pm", text: "A fully equipped gym on the upper level across the river, with views out to the trees.", href: `${site}/facilities/gym-and-fitness-center/`, alt: "Open-sided gym with weights and cardio machines" },
];

export const experiences = [
  { img: "exp-trek", name: "Rice Paddy Trekking", text: "Walk the fields with a guide and learn how rice is planted, watered, blessed and harvested.", href: `${site}/activities/rice-paddy-trekking/`, alt: "Golden rice and tall palms at the edge of the paddies" },
  { img: "exp-cook", name: "Private Cooking Lesson", text: "Learn and cook the secret recipes of Balinese cuisine.", href: `${site}/dining/balinese-private-cooking/`, alt: "Guests cooking with a Balinese chef" },
  { img: "exp-float", name: "Floating Breakfast", text: "Served on a woven tray in your villa pool, or above the rainforest at the main pools.", href: `${site}/dining/floating-breakfast/`, alt: "Breakfast on a woven tray floating in a pool" },
  { img: "exp-tea", name: "Afternoon Tea", text: "Complimentary every day: Balinese coffee or tea with local savoury cakes.", href: `${site}/activities/afternoon-tea/`, alt: "Coffee and cakes on a ledge over the rice field" },
  { img: "exp-leaves", name: "Coconut Leaf Creation", text: "Plait a Balinese palm-leaf creation on Thursdays and Sundays, and take yours home.", href: `${site}/activities/balinese-coconut-leaves-creation/`, alt: "Two women weaving coconut-leaf offerings" },
  { img: "exp-bbq", name: "BBQ Culture Dinner", text: "Candlelit tables in an amphitheatre designed in the style of a Balinese palace.", href: `${site}/dining/bbq-culture-dinner/`, alt: "Balinese dancers performing on a lit stage" },
];

export const offers = [
  { img: "offer-long", name: "Stay Longer Pay Less", text: "More nights among the paddies, at a better rate.", href: `${site}/stay-longer-pay-less/`, alt: "Sun loungers beside the pool" },
  { img: "offer-honeymoon", name: "Honeymoon Hideaway", text: "Thoughtfully crafted for intimate, unforgettable time together.", href: `${site}/honeymoon-hideaway-package/`, alt: "Couple at a candlelit dinner" },
  { img: "offer-adventure", name: "Wapa Adventure", text: "Days filled with exciting, unforgettable explorations.", href: `${site}/wapa-adventure-package/`, alt: "Two people walking a palm-lined road" },
  { img: "offer-culture", name: "Balinese Culture", text: "Timeless traditions and authentic local practices.", href: `${site}/balinese-culture-experience/`, alt: "Women in white preparing offerings" },
  { img: "offer-getaway", name: "Getaway Deal", text: "A blend of modern comfort and Balinese charm.", href: `${site}/getaway-deal/`, alt: "Canopied bed in a bright suite" },
];

export const stories = [
  { img: "news-eco", date: "2026-03-16", title: "1 Ton of Eco Enzyme for Ulun Danu Beratan", text: "For its 31st anniversary, the resort distributed 1,000 litres of eco enzyme into the waters surrounding Ulun Danu Beratan.", href: `${site}/1-ton-of-eco-enzyme-for-the-water-environment-at-ulun-danu-beratan/`, alt: "The resort team holding a 31st anniversary banner" },
  { img: "news-earth", date: "2026-05-05", title: "Roots of Life, Celebrating Earth Day", text: "", href: `${site}/earth-day-wapa-di-ume-ubud/`, alt: "Staff clearing a roadside water channel" },
  { img: "news-taichi", date: "2025-09-12", title: "Transform Your Wellness Journey with Tai Chi", text: "", href: `${site}/transform-your-wellness-journey-in-ubud-with-tai-chi/`, alt: "Tai chi in the garden" },
  { img: "news-charity", date: "2025-06-20", title: "A Heartfelt Charity Dinner for Bhakti Senang Hati", text: "", href: `${site}/wapa-di-ume-ubud-initiates-heartfelt-charity-dinner/`, alt: "Performers and guests at the charity dinner" },
];
