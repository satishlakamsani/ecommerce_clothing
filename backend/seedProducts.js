// backend/seedProducts.js
const mongoose = require("mongoose");
const Product = require("./models/Product");
require("dotenv").config();

const seedProducts = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Connected to MongoDB");

    // Check if products already exist
    const existingProducts = await Product.countDocuments();
    if (existingProducts > 0) {
      console.log(`${existingProducts} products already exist in the database.`);
      console.log("Skipping seeding to avoid duplicates.");
      await mongoose.connection.close();
      return;
    }

    // Array of 24 products
    const products = [
      // Men's T-shirts
      {
        name: "Classic White T-Shirt",
        description: "100% cotton comfortable white t-shirt perfect for everyday wear",
        price: 299,
        imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
        category: "Men",
        sizes: ["S", "M", "L", "XL", "XXL"],
        stock: 50,
      },
      {
        name: "Black Crew Neck T-Shirt",
        description: "Premium quality black t-shirt with crew neck, perfect for casual outings",
        price: 349,
        imageUrl: "https://images.unsplash.com/photo-1597070689683-5dc1a79c3acf?w=400",
        category: "Men",
        sizes: ["M", "L", "XL"],
        stock: 45,
      },
      {
        name: "Navy Blue Printed T-Shirt",
        description: "Trendy navy blue t-shirt with modern print design",
        price: 399,
        imageUrl: "https://images.unsplash.com/photo-1618983657022-fa63e10fece2?w=400",
        category: "Men",
        sizes: ["S", "M", "L", "XL"],
        stock: 40,
      },
      {
        name: "Grey Melange T-Shirt",
        description: "Comfortable grey melange t-shirt ideal for all seasons",
        price: 319,
        imageUrl: "https://images.unsplash.com/photo-1621572163596-d1ea17e4f5db?w=400",
        category: "Men",
        sizes: ["S", "M", "L", "XL", "XXL"],
        stock: 55,
      },
      {
        name: "Maroon Casual T-Shirt",
        description: "Deep maroon color t-shirt for a sophisticated look",
        price: 329,
        imageUrl: "https://images.unsplash.com/photo-1618983657022-fa63e10fece2?w=400",
        category: "Men",
        sizes: ["M", "L", "XL"],
        stock: 35,
      },

      // Men's Hoodies
      {
        name: "Black Hoodie",
        description: "Comfortable black hoodie perfect for winters and casual style",
        price: 899,
        imageUrl: "https://images.unsplash.com/photo-1556821552-5f2fc1c89b68?w=400",
        category: "Men",
        sizes: ["M", "L", "XL", "XXL"],
        stock: 30,
      },
      {
        name: "Grey Pullover Hoodie",
        description: "Soft grey hoodie with kangaroo pocket, perfect for layering",
        price: 949,
        imageUrl: "https://images.unsplash.com/photo-1556821552-5f2fc1c89b68?w=400",
        category: "Men",
        sizes: ["S", "M", "L", "XL"],
        stock: 25,
      },
      {
        name: "Navy Zip-Up Hoodie",
        description: "Navy blue zip-up hoodie with drawstring, ideal for outdoor activities",
        price: 1099,
        imageUrl: "https://images.unsplash.com/photo-1556821552-5f2fc1c89b68?w=400",
        category: "Men",
        sizes: ["M", "L", "XL"],
        stock: 20,
      },

      // Men's Jeans
      {
        name: "Blue Slim Fit Jeans",
        description: "Classic blue slim fit jeans with perfect comfort and style",
        price: 1299,
        imageUrl: "https://images.unsplash.com/photo-1582418702059-253655b3efb2?w=400",
        category: "Men",
        sizes: ["M", "L", "XL"],
        stock: 40,
      },
      {
        name: "Black Skinny Jeans",
        description: "Trendy black skinny jeans perfect for modern casual look",
        price: 1199,
        imageUrl: "https://images.unsplash.com/photo-1582418702059-253655b3efb2?w=400",
        category: "Men",
        sizes: ["S", "M", "L"],
        stock: 35,
      },
      {
        name: "Dark Blue Distressed Jeans",
        description: "Stylish distressed jeans with ripped details for an edgy look",
        price: 1399,
        imageUrl: "https://images.unsplash.com/photo-1582418702059-253655b3efb2?w=400",
        category: "Men",
        sizes: ["M", "L", "XL"],
        stock: 30,
      },

      // Men's Jackets
      {
        name: "Black Leather Jacket",
        description: "Premium black leather jacket, timeless and versatile",
        price: 3499,
        imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400",
        category: "Men",
        sizes: ["M", "L", "XL"],
        stock: 15,
      },
      {
        name: "Blue Denim Jacket",
        description: "Classic blue denim jacket, perfect for layering",
        price: 1799,
        imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=400",
        category: "Men",
        sizes: ["S", "M", "L", "XL"],
        stock: 25,
      },

      // Women's T-shirts
      {
        name: "White Women's T-Shirt",
        description: "Comfortable white t-shirt for women with perfect fit",
        price: 299,
        imageUrl: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=400",
        category: "Women",
        sizes: ["XS", "S", "M", "L", "XL"],
        stock: 60,
      },
      {
        name: "Pink Casual T-Shirt",
        description: "Soft pink t-shirt for women, ideal for casual outings",
        price: 349,
        imageUrl: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=400",
        category: "Women",
        sizes: ["S", "M", "L"],
        stock: 50,
      },
      {
        name: "Black Women's Hoodie",
        description: "Trendy black hoodie for women with comfortable fit",
        price: 899,
        imageUrl: "https://images.unsplash.com/photo-1556821552-5f2fc1c89b68?w=400",
        category: "Women",
        sizes: ["XS", "S", "M", "L"],
        stock: 35,
      },

      // Women's Dresses
      {
        name: "Black Casual Dress",
        description: "Elegant black dress perfect for casual and semi-formal occasions",
        price: 1299,
        imageUrl: "https://images.unsplash.com/photo-1595777714583-30b92e0e0b55?w=400",
        category: "Women",
        sizes: ["XS", "S", "M", "L"],
        stock: 25,
      },
      {
        name: "Blue Summer Dress",
        description: "Light blue summer dress with breathable fabric, perfect for hot weather",
        price: 999,
        imageUrl: "https://images.unsplash.com/photo-1595777714583-30b92e0e0b55?w=400",
        category: "Women",
        sizes: ["S", "M", "L", "XL"],
        stock: 30,
      },
      {
        name: "Red Party Dress",
        description: "Stunning red dress for parties and special occasions",
        price: 1599,
        imageUrl: "https://images.unsplash.com/photo-1595777714583-30b92e0e0b55?w=400",
        category: "Women",
        sizes: ["XS", "S", "M", "L"],
        stock: 20,
      },

      // Kids Items
      {
        name: "Kids Red T-Shirt",
        description: "Comfortable red t-shirt for kids, soft and durable",
        price: 199,
        imageUrl: "https://images.unsplash.com/photo-1519238263413-b37e4d3635d5?w=400",
        category: "Kids",
        sizes: ["S", "M", "L"],
        stock: 70,
      },
      {
        name: "Kids Blue Hoodie",
        description: "Cozy blue hoodie for kids with fun design",
        price: 599,
        imageUrl: "https://images.unsplash.com/photo-1519238263413-b37e4d3635d5?w=400",
        category: "Kids",
        sizes: ["S", "M", "L"],
        stock: 40,
      },
      {
        name: "Kids Yellow T-Shirt",
        description: "Bright yellow t-shirt for kids with vibrant color",
        price: 199,
        imageUrl: "https://images.unsplash.com/photo-1519238263413-b37e4d3635d5?w=400",
        category: "Kids",
        sizes: ["S", "M", "L"],
        stock: 60,
      },
      {
        name: "Kids Denim Jacket",
        description: "Stylish denim jacket for kids, perfect for casual wear",
        price: 799,
        imageUrl: "https://images.unsplash.com/photo-1519238263413-b37e4d3635d5?w=400",
        category: "Kids",
        sizes: ["S", "M", "L"],
        stock: 25,
      },
    ];

    // Insert products into database
    await Product.insertMany(products);

    console.log(`✅ Successfully seeded ${products.length} products to the database!`);

    // Close connection
    await mongoose.connection.close();
    console.log("Database connection closed");
  } catch (error) {
    console.error("Error seeding products:", error.message);
    process.exit(1);
  }
};

// Run the seed function
seedProducts();
