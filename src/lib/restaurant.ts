import masalaDosa from "@/assets/masala-dosa.jpg";
import heroVideo from "@/assets/paneer_steam_loop.mp4.asset.json";
export const heroVideoUrl = heroVideo.url;
import tandooriChapAsset from "@/assets/tandoori_chap.png.asset.json";
const tandooriChap = tandooriChapAsset.url;
import whiteSaucePasta from "@/assets/white-sauce-pasta.jpg";
import paneerButterMasala from "@/assets/paneer-butter-masala.jpg";
import shahiPaneerAsset from "@/assets/shahi_paneer.jpg.asset.json";
const shahiPaneer = shahiPaneerAsset.url;
import mixVeg from "@/assets/mix-veg.jpg";
import paneerTikka from "@/assets/paneer_tikka.jpg.asset.json";
import kadhaiPaneer from "@/assets/KADHAI_PANEER.jpg.asset.json";
import logo from "@/assets/logo.png.asset.json";
import menu1 from "@/assets/menu_1.png.asset.json";
import menu2 from "@/assets/menu_2.png.asset.json";
import menu3 from "@/assets/menu_3.png.asset.json";
import menu4 from "@/assets/menu_4.png.asset.json";
import combo from "@/assets/combo_offer.png.asset.json";

export const logoUrl = logo.url;

export const restaurant = {
  name: "Good Food Restaurant",
  category: "North Indian Restaurant",
  address: "11, W-2, Juhi Kalan, Damodar Nagar, Kanpur, Uttar Pradesh 208027, India",
  phoneDisplay: "077558 66055",
  phoneHref: "tel:+917755866055",
  rating: "4.8",
  reviews: "7,784",
  price: "₹200–₹1,000 per person",
  hours: "11:00 AM – 12:00 AM",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=Good+Food+Restaurant,+11+W-2+Juhi+Kalan,+Damodar+Nagar,+Kanpur+208027",
  mapEmbed:
    "https://www.google.com/maps?q=Good+Food+Restaurant,+Juhi+Kalan,+Damodar+Nagar,+Kanpur+208027&output=embed",
};

export type Dish = { name: string; tag: string; note: string; img: string };

export const dishes: Dish[] = [
  { name: "Masala Dosa", tag: "Crisp & golden", note: "A thin, crisp dosa folded around a spiced potato filling, served with chutney and sambar.", img: masalaDosa },
  { name: "Paneer Tikka", tag: "From the tandoor", note: "Cubes of paneer marinated in spiced yoghurt and charred in the tandoor.", img: paneerTikka.url },
  { name: "Tandoori Chap", tag: "Smoky & spiced", note: "Soya chap glazed in a tandoori marinade and roasted until smoky at the edges.", img: tandooriChap },
  { name: "White Sauce Pasta", tag: "Creamy comfort", note: "Penne tossed in a smooth, creamy white sauce with vegetables and herbs.", img: whiteSaucePasta },
  { name: "Paneer Butter Masala", tag: "Rich & buttery", note: "Soft paneer simmered in a velvety tomato and butter gravy.", img: paneerButterMasala },
  { name: "Shahi Panner", tag: "Royal & mellow", note: "Paneer in a mild, creamy gravy finished with nuts and aromatic spices.", img: shahiPaneer },
  { name: "Kadhai Paneer", tag: "Bold & rustic", note: "Paneer, capsicum and onion cooked with freshly ground kadhai masala.", img: kadhaiPaneer.url },
  { name: "Mix Veg", tag: "Garden fresh", note: "Seasonal vegetables cooked together in a homestyle North Indian masala.", img: mixVeg },
];

export const gallery = [
  { src: menu1.url, alt: "Good Food Restaurant menu — Chap Gravy, Tandoori and Chinese Junction" },
  { src: menu2.url, alt: "Good Food Restaurant menu page 2" },
  { src: menu3.url, alt: "Good Food Restaurant menu page 3" },
  { src: menu4.url, alt: "Good Food Restaurant menu page 4" },
  { src: combo.url, alt: "Good Food Restaurant combo offers poster" },
];

export const dishPhotos = [
  { src: paneerTikka.url, alt: "Paneer Tikka" },
  { src: kadhaiPaneer.url, alt: "Kadhai Paneer served in a brass kadhai" },
  { src: shahiPaneer, alt: "Shahi Paneer" },
  { src: tandooriChap, alt: "Tandoori Chap" },
];

export const services = [
  "Dine-in", "Takeaway", "Delivery", "No-contact delivery",
  "Drive-through", "Outdoor seating", "Private dining", "Table service",
];

export const facilities = [
  "Free parking", "Free Wi-Fi", "Wheelchair-accessible entrance", "Wheelchair-accessible seating",
  "Wheelchair-accessible parking", "Restrooms", "Kids-friendly facilities",
];

export const testimonials = [
  "Food was fantastic and very nice experience in Good Food Restaurant. I'm so happy for service.",
  "Food was amazing and very nice staff behaviour and very good service and ambiance. I love food quality.",
  "Food was amazing and very nice staff behavior and beautiful place for every functions and celebration. Food was delicious.",
  "I loved everything about this place, from the traditional cozy ambiance to the taste of authentic Indian food.",
  "Excellent service and a very nice place for everyone. Food was good.",
  "Best food quality, and I'm happy with the food and very nice staff.",
  "So happy for food quality and ambience is too much nice.",
  "Amazing food. Food was very nice, the ambiance is very good, and the staff behaviour is nice.",
];

export const faqs = [
  { q: "What are your opening hours?", a: "We're open 11:00 AM – 12:00 AM. Hours may differ on festival days such as Diwali." },
  { q: "Where are you located?", a: "11, W-2, Juhi Kalan, Damodar Nagar, Kanpur, Uttar Pradesh 208027." },
  { q: "What kind of food do you serve?", a: "North Indian and vegetarian dishes, along with favourites like dosa, pasta and Chinese-style starters." },
  { q: "Do you offer delivery and takeaway?", a: "Yes — dine-in, takeaway, delivery, no-contact delivery and drive-through are all available." },
  { q: "Can we host a celebration or small party?", a: "Yes. We offer private dining and are well suited to family celebrations and small parties. Call us to plan your visit." },
  { q: "Is parking available?", a: "Yes, free parking is available, including wheelchair-accessible parking." },
  { q: "What does a meal cost?", a: "Most guests spend around ₹200–₹1,000 per person." },
];
