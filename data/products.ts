export interface Product {
  id: string;
  name: string;
  line: string;
  price: number;
  description: string;
  category: "apparel" | "spiritual" | "book" | "digital";
  customizable: boolean;
  stripePriceId: string;
  image?: string;
}

export const products: Product[] = [
  // Apparel — Chosen
  {
    id: "chosen-tshirt",
    name: "Chosen T-Shirt",
    line: "Chosen",
    price: 35,
    description: "Custom-designed, prayer-covered Chosen tee. Specify your size and any personalization.",
    category: "apparel",
    customizable: true,
    stripePriceId: "price_chosen_tshirt",
  },
  {
    id: "chosen-sweatshirt",
    name: "Chosen Sweatshirt",
    line: "Chosen",
    price: 55,
    description: "Premium sweatshirt, anointed and customized to your order.",
    category: "apparel",
    customizable: true,
    stripePriceId: "price_chosen_sweatshirt",
  },
  {
    id: "chosen-jogging-suit",
    name: "Chosen Jogging Suit",
    line: "Chosen",
    price: 85,
    description: "Full jogging suit set, custom-made and prayed over.",
    category: "apparel",
    customizable: true,
    stripePriceId: "price_chosen_jogging",
  },
  // Chosen Woman line
  {
    id: "chosen-woman-tshirt",
    name: "Chosen Woman T-Shirt",
    line: "Chosen Woman",
    price: 35,
    description: "Celebrating the chosen woman of God. Custom sizing available.",
    category: "apparel",
    customizable: true,
    stripePriceId: "price_chosen_woman_tshirt",
  },
  // Chosen Disciples line
  {
    id: "chosen-disciples-tshirt",
    name: "Chosen Disciples T-Shirt",
    line: "Chosen Disciples",
    price: 35,
    description: "For the disciples walking in purpose. Custom sizing available.",
    category: "apparel",
    customizable: true,
    stripePriceId: "price_chosen_disciples_tshirt",
  },
  // Spiritual items
  {
    id: "prayer-shawl",
    name: "Prayer Shawl",
    line: "Chosen",
    price: 65,
    description: "Handcrafted, anointed prayer shawl. Each one is prayed over and customized to your spiritual need.",
    category: "spiritual",
    customizable: true,
    stripePriceId: "price_prayer_shawl",
  },
  {
    id: "lap-star",
    name: "Lap Star",
    line: "Chosen",
    price: 45,
    description: "Anointed lap covering, prayed over and made with intention.",
    category: "spiritual",
    customizable: true,
    stripePriceId: "price_lap_star",
  },
  {
    id: "prayer-towel",
    name: "Prayer Towel",
    line: "Chosen",
    price: 30,
    description: "Custom prayer towel with prophetic design. Perfect for pastors and ministry leaders.",
    category: "spiritual",
    customizable: true,
    stripePriceId: "price_prayer_towel",
  },
  {
    id: "anointed-oil",
    name: "Anointed Oil",
    line: "Chosen",
    price: 20,
    description: "Specially prepared anointed oil for prayer and ministry use.",
    category: "spiritual",
    customizable: false,
    stripePriceId: "price_anointed_oil",
  },
  {
    id: "prayer-cards",
    name: "Prayer Cards",
    line: "Chosen",
    price: 15,
    description: "Set of custom prayer cards, designed and prayed over for your specific need.",
    category: "spiritual",
    customizable: true,
    stripePriceId: "price_prayer_cards",
  },
  // Books
  {
    id: "book-vol1",
    name: "Definitely Chosen — Volume 1",
    line: "Books",
    price: 20,
    description: "Minister LaTonya Taylor's debut book on identity, purpose, and walking in your calling.",
    category: "book",
    customizable: false,
    stripePriceId: "price_book_vol1",
  },
  // Digital
  {
    id: "prayer-cd-health",
    name: "Prayer CD — Health & Healing",
    line: "Prayer CD Series",
    price: 10,
    description: "Downloadable prayer audio covering health and healing. Play it, listen, and receive.",
    category: "digital",
    customizable: false,
    stripePriceId: "price_prayer_cd_health",
  },
  {
    id: "prayer-cd-finances",
    name: "Prayer CD — Finances & Provision",
    line: "Prayer CD Series",
    price: 10,
    description: "Downloadable prayer audio covering finances and God's provision over your life.",
    category: "digital",
    customizable: false,
    stripePriceId: "price_prayer_cd_finances",
  },
  {
    id: "prayer-cd-identity",
    name: "Prayer CD — Identity & Purpose",
    line: "Prayer CD Series",
    price: 10,
    description: "Downloadable prayer audio to activate your God-given identity and purpose.",
    category: "digital",
    customizable: false,
    stripePriceId: "price_prayer_cd_identity",
  },
];

export const productLines = ["All", "Chosen", "Chosen Woman", "Chosen Disciples", "Books", "Prayer CD Series"];
