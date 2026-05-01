const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/product.model");

dotenv.config();

const products = [
  {
    name: "iPhone 15 Pro",
    description: "Experience the next level of mobile technology with the iPhone 15 Pro. Titanium design, A17 Pro chip, and pro-grade camera system.",
    stock: 50,
    price: 134900,
    discount: 5,
    isNewproduct: true,
    sku: "APPLE-IP15P-BLK",
    images: ["https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=1000&auto=format&fit=crop"],
    brand: "Apple",
    category: "Electronics"
  },
  {
    name: "MacBook Air M2",
    description: "Strikingly thin and fast, the MacBook Air with M2 chip delivers incredible performance in a silent, fanless design.",
    stock: 25,
    price: 114900,
    discount: 10,
    isNewproduct: true,
    sku: "APPLE-MBA-M2-SLV",
    images: ["https://images.unsplash.com/photo-1611186871348-b1ec696e5237?q=80&w=1000&auto=format&fit=crop"],
    brand: "Apple",
    category: "Electronics"
  },
  {
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise cancellation and exceptional sound quality with the new integrated Processor V1.",
    stock: 40,
    price: 29990,
    discount: 15,
    isNewproduct: false,
    sku: "SONY-WH1000XM5-BLK",
    images: ["https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=1000&auto=format&fit=crop"],
    brand: "Sony",
    category: "Electronics"
  },
  {
    name: "Men's Classic Leather Jacket",
    description: "Premium handcrafted leather jacket with a timeless design. Perfect for any occasion and built to last a lifetime.",
    stock: 15,
    price: 8999,
    discount: 20,
    isNewproduct: true,
    sku: "FASH-LJ-BLK-M",
    images: ["https://images.unsplash.com/photo-1551028711-03087adbb80f?q=80&w=1000&auto=format&fit=crop"],
    brand: "Urban Wear",
    category: "Fashion"
  },
  {
    name: "Summer Floral Maxi Dress",
    description: "Elegant and comfortable floral maxi dress, perfect for summer outings and beach vacations. Made with breathable fabric.",
    stock: 30,
    price: 2499,
    discount: 10,
    isNewproduct: true,
    sku: "FASH-FD-PNK-S",
    images: ["https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1000&auto=format&fit=crop"],
    brand: "Zara",
    category: "Fashion"
  },
  {
    name: "Minimalist Chronograph Watch",
    description: "A sophisticated timepiece featuring a minimalist dial and premium leather strap. Water-resistant and highly durable.",
    stock: 20,
    price: 5499,
    discount: 12,
    isNewproduct: false,
    sku: "FASH-WATCH-SLV",
    images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop"],
    brand: "Fossil",
    category: "Fashion"
  },
  {
    name: "Atomic Habits",
    description: "An easy and proven way to build good habits and break bad ones. A transformative guide by James Clear.",
    stock: 100,
    price: 499,
    discount: 0,
    isNewproduct: false,
    sku: "BOOK-AH-JC",
    images: ["https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=1000&auto=format&fit=crop"],
    brand: "Penguin",
    category: "Books"
  },
  {
    name: "The Alchemist",
    description: "A global phenomenon about following your dreams. Paulo Coelho's masterpiece about an Andalusian shepherd boy.",
    stock: 80,
    price: 399,
    discount: 5,
    isNewproduct: false,
    sku: "BOOK-ALCH-PC",
    images: ["https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop"],
    brand: "HarperCollins",
    category: "Books"
  },
  {
    name: "Hydrating Facial Serum",
    description: "Premium facial serum enriched with hyaluronic acid and vitamin C for radiant, glowing skin. Suitable for all skin types.",
    stock: 45,
    price: 1299,
    discount: 15,
    isNewproduct: true,
    sku: "BEAUTY-SERUM-30ML",
    images: ["https://images.unsplash.com/photo-1570172619244-4218f5d228b4?q=80&w=1000&auto=format&fit=crop"],
    brand: "Glow",
    category: "Beauty"
  },
  {
    name: "Modern Ceramic Vase",
    description: "Handcrafted ceramic vase with a unique textured finish. An elegant centerpiece for any modern home interior.",
    stock: 12,
    price: 1899,
    discount: 0,
    isNewproduct: true,
    sku: "HOME-VASE-WHT",
    images: ["https://images.unsplash.com/photo-1581783898377-1c85bf937427?q=80&w=1000&auto=format&fit=crop"],
    brand: "Artisan",
    category: "Home"
  },
  {
    name: "Yoga Mat Pro",
    description: "Eco-friendly, non-slip yoga mat with extra cushioning for maximum comfort during your practice. Includes carrying strap.",
    stock: 35,
    price: 2199,
    discount: 8,
    isNewproduct: true,
    sku: "SPORT-YOGA-MAT-BLU",
    images: ["https://images.unsplash.com/photo-1599447421416-3414500d18a5?q=80&w=1000&auto=format&fit=crop"],
    brand: "FitLife",
    category: "Sports"
  },
  {
    name: "Designer Crimson Sneakers",
    description: "Bold and stylish sneakers designed for performance and street fashion. Featuring ultra-responsive cushioning.",
    stock: 18,
    price: 7499,
    discount: 10,
    isNewproduct: true,
    sku: "FASH-SNK-RED",
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop"],
    brand: "Nike",
    category: "Fashion"
  }
];

async function seedDB() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to MongoDB...");
    
    // Clear existing products (optional, but good for consistent seeding)
    // await Product.deleteMany({});
    // console.log("Cleared existing products.");

    for (const p of products) {
        // Use findOneAndUpdate with upsert to avoid duplicates if SKU exists
        await Product.findOneAndUpdate({ sku: p.sku }, p, { upsert: true, new: true });
    }

    console.log("Database seeded successfully with 12 high-quality products!");
    process.exit();
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seedDB();
