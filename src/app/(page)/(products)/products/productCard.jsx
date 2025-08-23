"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Heart, Eye, Star, X } from "lucide-react";
import Link from "next/link";

export default function ProductCard({
  name,
  price,
  image,
  rating = 4.5,
  discount = null,
  id,
}) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  // console.log("Product card ID:", id);

  const handleViewDetails = () => {
    // console.log("clicked");
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
    hover: {
      y: -8,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 1.1 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className="group relative bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
    >
      {/* Discount Badge */}
      <AnimatePresence>
        {discount && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: -12 }}
            className="absolute top-4 left-4 z-20 bg-gradient-to-r from-red-500 to-pink-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg"
          >
            -{discount}%
          </motion.div>
        )}
      </AnimatePresence>

      {/* Wishlist Button */}
      <motion.button
        onClick={() => setIsWishlisted(!isWishlisted)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="absolute top-4 right-4 z-20 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all duration-300"
      >
        <Heart
          size={18}
          className={`transition-colors duration-300 ${
            isWishlisted ? "text-red-500 fill-current" : "text-gray-600"
          }`}
        />
      </motion.button>

      {/* Card */}
      {/* Card */}
      <div className="relative h-80 w-full overflow-hidden group rounded-xl shadow-lg">
        {/* Image */}
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out relative z-0"
        />

        {/* Hover Overlay (higher z-index) */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="bg-white/90 backdrop-blur-sm text-gray-800 px-6 py-2 rounded-full font-semibold shadow-lg hover:bg-white transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            <Eye size={16} />
            Quick View
          </motion.button>
        </div>
      </div>

      {/* DaisyUI Modal */}
      {isOpen && (
        <div className="modal modal-open fixed inset-0 z-50 flex items-center justify-center">
          <div className="modal-box relative bg-white rounded-2xl max-w-3xl w-11/12 p-0 overflow-hidden">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 btn btn-sm btn-circle btn-ghost z-50"
            >
              <X size={20} />
            </button>

            {/* Motion Animated Image */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={image}
                alt={name}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
            </motion.div>
          </div>
        </div>
      )}

      {/* Enhanced Product Information */}
      <div className="p-6 space-y-4">
        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={`${
                  i < Math.floor(rating)
                    ? "text-yellow-400 fill-current"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-500 ml-2">({rating})</span>
        </div>

        {/* Product Name */}
        <motion.h3
          whileHover={{ color: "#ec4899" }}
          className="font-bold text-xl text-gray-800 leading-tight line-clamp-2 cursor-pointer transition-colors duration-300"
        >
          {name}
        </motion.h3>

        {/* Price Section */}
        <div className="flex items-center gap-3">
          <span className="text-2xl font-bold text-gray-900">
            ${discount ? (price * (1 - discount / 100)).toFixed(2) : price}
          </span>
          {discount && (
            <span className="text-lg text-gray-500 line-through">${price}</span>
          )}
        </div>

        {/* Enhanced Action Buttons */}
        <div className="flex items-center gap-3 pt-2">
          {/* View Details Button - Now takes more space */}
          <button
            // whileHover={{ scale: 1.02, y: -1 }}
            // whileTap={{ scale: 0.98 }}
            className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-pink-500 to-violet-600 text-white font-semibold shadow-lg hover:shadow-xl hover:from-pink-600 hover:to-violet-700 transition-all duration-300 relative overflow-hidden group"
          >
            <motion.div
              className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 ease-out"
              style={{ transform: "skewX(-15deg)" }}
            />
            <Link
              href={`/products/${id}`} // ✅ navigate to details page
              className="relative z-10 flex items-center justify-center gap-2"
            >
              View Details
            </Link>
          </button>

          {/* Enhanced Add to Cart Button */}
          <motion.button
            whileHover={{
              scale: 1.05,
              backgroundColor: "#fce7f3",
              borderColor: "#ec4899",
            }}
            whileTap={{ scale: 0.95 }}
            className="p-3 rounded-xl bg-gray-50 text-gray-700 hover:text-pink-500 border-2 border-gray-100 transition-all duration-300 flex items-center justify-center relative group"
          >
            <motion.div
              whileHover={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <ShoppingCart size={22} />
            </motion.div>

            {/* Tooltip */}
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              whileHover={{ opacity: 1, y: -8, scale: 1 }}
              className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1 rounded-lg whitespace-nowrap pointer-events-none"
            >
              Add to Cart
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-800"></div>
            </motion.div>
          </motion.button>
        </div>
      </div>

      {/* Subtle Border Glow Effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl border-2 border-transparent bg-gradient-to-r from-pink-500/0 via-violet-500/0 to-pink-500/0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
        whileHover={{
          background:
            "linear-gradient(to right, rgba(236, 72, 153, 0.2), rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2))",
        }}
      />
    </motion.div>
  );
}

// Usage Example Component
export function ProductShowcase() {
  const sampleProduct = {
    name: "Premium Wireless Headphones with Noise Cancellation",
    price: "299.99",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    rating: 4.5,
    discount: 15,
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen flex items-center justify-center">
      <div className="max-w-sm">
        <ProductCard {...sampleProduct} />
      </div>
    </div>
  );
}
