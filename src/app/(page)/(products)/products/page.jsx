"use client";
import React from "react";
import ProductCard from "./productCard";
// import ProductCard from "./ProductCard";

export default function ProductPage() {
  const products = [
    {
      id: 1,
      name: "Silk Saree",
      price: 129.99,
      category: "Saree",
      availableColors: ["Red", "Gold", "Maroon"],
      availableSizes: ["Free Size"],
      material: "Silk",
      discount: "10% Off",
      rating: 4.8,
      description:
        "Elegant silk saree with golden zari work, perfect for weddings and festive occasions.",
      image: "https://i.ibb.co.com/Y4kSQh11/Designer-Lehenga.jpg",
    },
    {
      id: 2,
      name: "Anarkali Suit",
      price: 99.99,
      category: "Salwar Suit",
      availableColors: ["Pink", "Peach", "Cream"],
      availableSizes: ["S", "M", "L", "XL"],
      material: "Georgette",
      discount: "15% Off",
      rating: 4.5,
      description:
        "Flowy Anarkali suit with beautiful embroidery and a comfortable fit for parties and festive events.",
      image: "https://i.ibb.co.com/5xjXLmB4/Anarkali-Suit.jpg",
    },
    {
      id: 3,
      name: "Designer Lehenga",
      price: 199.99,
      category: "Lehenga",
      availableColors: ["Blue", "Royal Blue", "Silver"],
      availableSizes: ["S", "M", "L"],
      material: "Silk & Net",
      discount: "20% Off",
      rating: 4.9,
      description:
        "Stunning designer lehenga with heavy embroidery and net dupatta for weddings and special occasions.",
      image: "https://i.ibb.co.com/Y4kSQh11/Designer-Lehenga.jpg",
    },
    {
      id: 4,
      name: "Casual Kurti",
      price: 39.99,
      category: "Kurti",
      availableColors: ["Yellow", "Green", "White"],
      availableSizes: ["S", "M", "L", "XL"],
      material: "Cotton",
      discount: "5% Off",
      rating: 4.3,
      description:
        "Comfortable and trendy cotton kurti perfect for daily wear and casual outings.",
      image: "https://i.ibb.co.com/qF2y2tHQ/Casual-Kurti.jpg",
    },
    {
      id: 5,
      name: "Chiffon Dupatta",
      price: 19.99,
      category: "Dupatta",
      availableColors: ["Pink", "Orange", "Peach"],
      availableSizes: ["2m x 0.8m"],
      material: "Chiffon",
      discount: "No Discount",
      rating: 4.2,
      description:
        "Lightweight chiffon dupatta with delicate embroidery to complement your ethnic wear.",
      image: "https://i.ibb.co.com/MkZwnLQw/Chiffon-Dupatta.jpg",
    },
    {
      id: 6,
      name: "Ethnic Jutti",
      price: 29.99,
      category: "Footwear",
      availableColors: ["Gold", "Red", "Beige"],
      availableSizes: ["6", "7", "8", "9"],
      material: "Leather & Embroidery",
      discount: "10% Off",
      rating: 4.6,
      description:
        "Handcrafted ethnic jutti with traditional embroidery, perfect for festive occasions and weddings.",
      image: "https://i.ibb.co.com/0Rm8Yx7p/Ethnic-Jutti.jpg",
    },
  ];

  return (
    <div className="bg-gradient-to-r from-pink-500 to-violet-600 min-h-screen flex flex-col items-center justify-start px-6 pt-24 relative pb-12">
      {/* Dark top overlay for Navbar clarity */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/60 to-transparent z-10"></div>

      {/* Page Heading */}
      <h1 className="text-4xl font-bold text-white mb-8 z-20 relative">
        Our Products
      </h1>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl w-full z-20 relative">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            name={p.name}
            price={p.price}
            image={p.image}
          />
        ))}
      </div>
    </div>
  );
}
