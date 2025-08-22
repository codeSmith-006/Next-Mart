"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Star,
  Zap,
  Gift,
  TrendingUp,
  Sparkles,
} from "lucide-react";

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

const slides = [
  {
    title: "Festive Sarees",
    subtitle: "Up to 50% Off",
    description: "Graceful drapes with timeless elegance",
    gradient: "from-amber-600 via-orange-500 to-red-600",
  },
  {
    title: "Elegant Salwar Suits",
    subtitle: "New Collection",
    description: "Perfect blends of comfort and tradition",
    gradient: "from-rose-600 via-pink-500 to-yellow-500",
  },
  {
    title: "Bridal Lehengas",
    subtitle: "Grand Occasions",
    description: "Make every wedding look unforgettable",
    gradient: "from-red-700 via-amber-600 to-rose-600",
  },
  {
    title: "Trendy Kurtis",
    subtitle: "Everyday Wear",
    description: "Chic, colorful & perfect for daily style",
    gradient: "from-green-600 via-emerald-500 to-lime-500",
  },
];


  const features = [
    { icon: Zap, text: "Free Shipping" },
    { icon: Gift, text: "Daily Deals" },
    { icon: Star, text: "5-Star Rated" },
    { icon: TrendingUp, text: "Best Sellers" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const floatingAnimation = {
    y: [0, -20, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  const sparkleVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: {
      opacity: [0, 1, 0],
      scale: [0, 1, 0],
      transition: { duration: 2, repeat: Infinity, repeatDelay: 1 },
    },
  };

  return (
    <div className="relative w-full h-screen pt-64 md:pt-32 pb-12 overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Dark top overlay for Navbar clarity */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/60 to-transparent z-10"></div>
      {/* Animated Background */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-r ${slides[currentSlide].gradient} opacity-80`}
        key={currentSlide}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1 }}
      />

      {/* Floating Sparkles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-white/30"
          style={{
            top: `${20 + i * 15}%`,
            left: `${10 + i * 12}%`,
          }}
          variants={sparkleVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: i * 0.5 }}
        >
          <Sparkles size={24} />
        </motion.div>
      ))}

      {/* Main Content Container */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              className="text-white space-y-8"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.8 }}
                >
                  <motion.h1
                    className="text-6xl lg:text-8xl font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent leading-tight"
                    animate={{ scale: isHovered ? 1.05 : 1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {slides[currentSlide].title}
                  </motion.h1>

                  <motion.h2
                    className="text-3xl lg:text-5xl font-semibold text-yellow-300 mb-4"
                    animate={floatingAnimation}
                  >
                    {slides[currentSlide].subtitle}
                  </motion.h2>

                  <motion.p
                    className="text-xl lg:text-2xl text-purple-100 mb-8 leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    {slides[currentSlide].description}
                  </motion.p>
                </motion.div>
              </AnimatePresence>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  className="group relative px-8 py-4 bg-gradient-to-r from-pink-500 to-violet-600 rounded-full text-white font-semibold text-lg overflow-hidden shadow-2xl"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onHoverStart={() => setIsHovered(true)}
                  onHoverEnd={() => setIsHovered(false)}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-violet-600 to-pink-500 opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative z-10 flex items-center gap-2">
                    <ShoppingCart size={20} />
                    Shop Now
                  </span>
                </motion.button>

                <motion.button
                  className="px-8 py-4 border-2 border-white/30 rounded-full text-white font-semibold text-lg backdrop-blur-sm hover:bg-white/10"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Explore Collection
                </motion.button>
              </div>

              {/* Features */}
              <motion.div
                className="flex flex-wrap gap-6 pt-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full"
                    whileHover={{
                      scale: 1.1,
                      backgroundColor: "rgba(255,255,255,0.2)",
                    }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <feature.icon size={16} className="text-yellow-300" />
                    <span className="text-sm font-medium">{feature.text}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Side - Product Showcase */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              {/* Floating Product Cards */}
              <div className="relative">
                <motion.div
                  className="absolute top-0 right-0 w-64 h-80 bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-lg rounded-3xl border border-white/20 p-6 shadow-2xl"
                  animate={{
                    y: [0, -20, 0],
                    rotateY: [0, 5, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <div className="w-full h-40 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl mb-4 flex items-center justify-center">
                    <Sparkles size={40} className="text-white" />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-2">
                    Premium Item
                  </h3>
                  <p className="text-purple-200 text-sm mb-4">
                    Limited Edition
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-yellow-300">
                      $299
                    </span>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className="text-yellow-300 fill-current"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <motion.button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white" : "bg-white/30"
            }`}
            onClick={() => setCurrentSlide(index)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;
