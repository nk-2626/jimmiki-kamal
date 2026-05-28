import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
import ws from "ws";

dotenv.config();

const url = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
// You must set this key in your .env file to run the seed script
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_PUBLISHABLE_KEY;

if (!url || !serviceKey) {
  console.error("Missing Supabase credentials. Add SUPABASE_SERVICE_ROLE_KEY to your .env file.");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false },
  realtime: { transport: ws as any }
});

const collections = [
  {
    name: "Peacock Royal Jimmiki",
    category: "Bridal Heritage",
    price_label: "₹45,000 onwards",
    description: "Inspired by the magnificent architecture of South Indian temples, this bridal jimmiki collection features intricate gold carving, vibrant rubies, and emerald drops. A timeless heirloom designed for the modern bride who honors her roots.",
    cover_image: "/images/peacock_jimmiki.png",
    images: ["/images/peacock_jimmiki.png"],
    is_premium: true,
    trending: true,
    is_active: true
  },
  {
    name: "Maharani Kemp Collection",
    category: "Maharani Kemp",
    price_label: "₹85,000 onwards",
    description: "An exclusive VIP collection featuring uncut diamonds set in pure 22k gold. These oversized jimmikis capture the light beautifully, perfect for high-profile evening events and grand receptions.",
    cover_image: "/images/kemp_stone_jimmiki.png",
    images: ["/images/kemp_stone_jimmiki.png"],
    is_premium: true,
    trending: false,
    is_active: true
  },
  {
    name: "Temple Classic Bells",
    category: "Temple Classic",
    price_label: "₹55,000 onwards",
    description: "The essence of traditional divinity. Intricate ancient carvings shaped into a large golden bell, adorned with small rubies. A masterpiece of South Indian temple artistry.",
    cover_image: "/images/temple_classic_jimmiki.png",
    images: ["/images/temple_classic_jimmiki.png"],
    is_premium: true,
    trending: true,
    is_active: true
  },
  {
    name: "Antique Gold Bells",
    category: "Antique Gold",
    price_label: "₹35,000 onwards",
    description: "Handcrafted using age-old techniques, this collection boasts a deep antique matte finish. Each piece tells a story of craftsmanship, featuring motifs of peacocks and lotuses.",
    cover_image: "/images/antique_gold_jimmiki.png",
    images: ["/images/antique_gold_jimmiki.png"],
    is_premium: true,
    trending: false,
    is_active: true
  },
  {
    name: "Premium Navarathna Jimmiki",
    category: "Premium Navarathna",
    price_label: "₹42,000 onwards",
    description: "A contemporary twist on the classic jimmiki. Featuring nine precious stones set perfectly in antique gold, designed for both traditional elegance and modern fusion wear.",
    cover_image: "/images/antique_gold_jimmiki.png",
    images: ["/images/antique_gold_jimmiki.png"],
    is_premium: true,
    trending: true,
    is_active: true
  },
  {
    name: "Royal Diamond Jhumka",
    category: "Elite Wedding",
    price_label: "₹1,25,000 onwards",
    description: "The pinnacle of luxury for the elite bride. Heavy 22k gold studded with dazzling uncut diamonds and cascading basra pearls. Truly a showstopper for your special day.",
    cover_image: "/images/elite_wedding_jimmiki.png",
    images: ["/images/elite_wedding_jimmiki.png"],
    is_premium: true,
    trending: true,
    is_active: true
  }
];

const gallery = [
  { image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop", caption: "Bridal Heritage Jimmiki Fittings", sort_order: 1 },
  { image: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800&auto=format&fit=crop", caption: "Traditional Lakshmi Jhumka Details", sort_order: 2 },
  { image: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?q=80&w=800&auto=format&fit=crop", caption: "Kemp Stone Jimmiki Artistry", sort_order: 3 },
  { image: "https://images.unsplash.com/photo-1573408301145-b98c4654440f?q=80&w=800&auto=format&fit=crop", caption: "Aura Signature Collection", sort_order: 4 }
];

async function seed() {
  console.log("Seeding Aura Collections database...");
  
  // Seed Collections
  for (const c of collections) {
    const { error } = await supabase.from("collections").upsert({
      name: c.name,
      category: c.category,
      price_label: c.price_label,
      description: c.description,
      cover_image: c.cover_image,
      images: c.images,
      is_premium: c.is_premium,
      trending: c.trending,
      is_active: c.is_active
    }, { onConflict: 'name' });
    
    if (error) console.error("Error inserting collection:", c.name, error.message);
    else console.log(`✓ Seeded collection: ${c.name}`);
  }

  // Seed Gallery
  for (const g of gallery) {
    const { error } = await supabase.from("gallery").upsert({
      image: g.image,
      caption: g.caption,
      sort_order: g.sort_order
    }, { onConflict: 'image' });
    
    if (error) console.error("Error inserting gallery item:", g.caption, error.message);
    else console.log(`✓ Seeded gallery item: ${g.caption}`);
  }
  
  console.log("Seeding complete! Refresh your browser to see the new premium content.");
}

seed();
