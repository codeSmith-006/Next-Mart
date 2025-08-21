"use client";
import React from "react";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react"; // cart icon

export default function ProductCard({ name, price, image }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-white rounded-3xl shadow-lg overflow-hidden cursor-pointer group relative"
    >
      {/* Product Image */}
      <div className="overflow-hidden rounded-t-3xl">
        <motion.img
          src={image}
          alt={name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Product Info */}
      <div className="p-5 flex flex-col gap-3">
        <h3 className="font-bold text-lg text-gray-800 hover:text-pink-500 transition">
          {name}
        </h3>
        <p className="text-gray-500 font-medium">${price}</p>

        {/* Buttons Row */}
        <div className="flex items-center justify-between gap-3">
          {/* View Details Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 py-2 rounded-lg bg-gradient-to-r from-pink-500 to-violet-600 text-white font-semibold shadow-md hover:shadow-xl transition-all duration-300"
          >
            View Details
          </motion.button>

          {/* Add to Cart Icon */}
          <motion.button
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 rounded-lg bg-gray-100 text-gray-700 hover:bg-pink-100 hover:text-pink-500 transition flex items-center justify-center"
          >
            <ShoppingCart size={20} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
