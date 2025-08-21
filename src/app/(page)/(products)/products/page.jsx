"use client";
import React from "react";
import ProductCard from "./productCard";
// import ProductCard from "./ProductCard";

export default function ProductPage() {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 59.99,
      image: "https://via.placeholder.com/300x200.png?text=Headphones",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 89.99,
      image: "https://via.placeholder.com/300x200.png?text=Smart+Watch",
    },
    {
      id: 3,
      name: "Gaming Mouse",
      price: 29.99,
      image: "https://via.placeholder.com/300x200.png?text=Gaming+Mouse",
    },
    {
      id: 4,
      name: "Bluetooth Speaker",
      price: 49.99,
      image: "https://via.placeholder.com/300x200.png?text=Speaker",
    },
  ];

  return (
    <div className="bg-gradient-to-r from-pink-500 to-violet-600 min-h-screen flex items-center justify-center px-6 py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl w-full">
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
