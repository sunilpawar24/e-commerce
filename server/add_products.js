const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/product.model");

dotenv.config();

const newProducts = [
  {
    name: "Sony PlayStation 5 Slim",
    description: "Experience lightning-fast loading with an ultra-high speed SSD, deeper immersion with support for haptic feedback, adaptive triggers, and 3D Audio.",
    stock: 15,
    price: 44990,
    discount: 5,
    isNewproduct: true,
    sku: "SONY-PS5-SLIM-WHT",
    images: ["https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=1000&auto=format&fit=crop"],
    brand: "Sony",
    category: "Electronics"
  },
  {
    name: "Handwoven Macrame Wall Hanging",
    description: "Add a touch of bohemian elegance to your home with this beautiful handcrafted macrame wall hanging. Made with 100% natural cotton cord.",
    stock: 20,
    price: 1299,
    discount: 10,
    isNewproduct: true,
    sku: "HOME-MACRAME-WHT",
    images: ["https://images.unsplash.com/photo-1522758971460-1d21effe0eba?q=80&w=1000&auto=format&fit=crop"],
    brand: "Artisan",
    category: "Home"
  },
  {
    name: "The Psychology of Money",
    description: "Doing well with money isn't necessarily about what you know. It's about how you behave. Timeless lessons on wealth, greed, and happiness.",
    stock: 50,
    price: 399,
    discount: 0,
    isNewproduct: true,
    sku: "BOOK-POM-MH",
    images: ["https://images.unsplash.com/photo-1592492159418-39f319320569?q=80&w=1000&auto=format&fit=crop"],
    brand: "Harriman House",
    category: "Books"
  },
  {
    name: "Premium Cotton Oversized Hoodie",
    description: "Ultra-soft and stylish oversized hoodie made from 400GSM premium cotton fleece. Perfect for a cozy yet fashionable streetwear look.",
    stock: 25,
    price: 3499,
    discount: 15,
    isNewproduct: true,
    sku: "FASH-HOODIE-SLV-L",
    images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1000&auto=format&fit=crop"],
    brand: "Urban Wear",
    category: "Fashion"
  }
];

async function addProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected to MongoDB...");
    
    for (const p of newProducts) {
        await Product.findOneAndUpdate({ sku: p.sku }, p, { upsert: true, new: true });
        console.log(`Added/Updated product: ${p.name}`);
    }

    console.log("Successfully added 4 new products across requested categories!");
    process.exit();
  } catch (error) {
    console.error("Error adding products:", error);
    process.exit(1);
  }
}

addProducts();
