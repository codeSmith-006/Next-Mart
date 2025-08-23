"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Sparkles,
  Globe,
  Users,
  Zap,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import { signIn, useSession } from "next-auth/react";
// Simulating FcGoogle icon since we can't import react-icons
const FcGoogle = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48">
    <path
      fill="#FFC107"
      d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
    />
    <path
      fill="#FF3D00"
      d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
    />
    <path
      fill="#4CAF50"
      d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
    />
    <path
      fill="#1976D2"
      d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"
    />
  </svg>
);

const GoogleLoginPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { data: session } = useSession();

  const handleGoogleSignIn = async () => {
    // console.log("Redirecting to Google for authentication...");
    await signIn("google", { callbackUrl: "/products" });
    // console.log("Session data:", session);
    setIsLoading(true);
    // Simulate loading
    setTimeout(() => {
      setIsLoading(false);
      console.log("Google Sign In clicked");
    }, 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const features = [
    { icon: Shield, text: "Secure Authentication", delay: 0.3 },
    { icon: Zap, text: "Lightning Fast Access", delay: 0.5 },
    { icon: Users, text: "Join Million Users", delay: 0.7 },
    { icon: Globe, text: "Global Access", delay: 0.9 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating Circles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-purple-400/20 to-pink-400/20 backdrop-blur-sm"
            style={{
              width: `${100 + i * 50}px`,
              height: `${100 + i * 50}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}

        {/* Mouse Follower */}
        <motion.div
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 pointer-events-none"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
          }}
          transition={{ type: "spring", stiffness: 50, damping: 15 }}
        />
      </div>

      {/* Main Content */}
      <motion.div
        className="relative z-10 min-h-screen flex items-center justify-center p-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Branding & Features */}
          <motion.div variants={itemVariants} className="text-white space-y-8">
            <div className="space-y-4">
              <Link href="/">
                <motion.div
                  className="flex items-center gap-2 cursor-pointer mb-8"
                  whileHover={{ scale: 1.05, x: -4 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <ArrowLeft className="w-5 h-5 text-purple-300" />
                  <h1 className="text-lg font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                    Back to Home
                  </h1>
                </motion.div>
              </Link>

              <motion.h2
                className="text-5xl lg:text-6xl font-bold leading-tight"
                variants={itemVariants}
              >
                Welcome Back to
                <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                  Amazing Experience
                </span>
              </motion.h2>

              <motion.p
                className="text-xl text-purple-200 leading-relaxed"
                variants={itemVariants}
              >
                Join millions of users who trust our platform for secure,
                seamless access to premium features and services.
              </motion.p>
            </div>

            {/* Features */}
            <motion.div className="hidden md:grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20"
                  variants={itemVariants}
                  whileHover={{
                    scale: 1.05,
                    backgroundColor: "rgba(255,255,255,0.15)",
                    transition: { duration: 0.2 },
                  }}
                >
                  <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg">
                    <feature.icon size={20} className="text-white" />
                  </div>
                  <span className="font-medium text-sm">{feature.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side - Login Form */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center"
          >
            <motion.div
              className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 p-8 shadow-2xl"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              {/* Floating Google Logo */}
              <motion.div
                className="flex justify-center mb-8"
                variants={floatingVariants}
                animate="animate"
              >
                <div className="p-6 bg-white rounded-full shadow-lg">
                  <FcGoogle size={48} />
                </div>
              </motion.div>

              <div className="text-center space-y-6">
                <motion.h3
                  className="text-2xl font-bold text-white mb-2"
                  variants={itemVariants}
                >
                  Sign in to continue
                </motion.h3>

                <motion.p
                  className="text-purple-200 mb-8"
                  variants={itemVariants}
                >
                  Access your account with Google's secure authentication
                </motion.p>

                {/* Google Sign In Button */}
                <motion.button
                  onClick={handleGoogleSignIn}
                  disabled={isLoading}
                  className="
                    flex items-center justify-center space-x-3 w-full
                    bg-white text-gray-800 font-medium 
                    px-5 py-4 rounded-lg shadow-md 
                    hover:shadow-lg hover:scale-105 transition 
                    duration-200 ease-in-out
                    focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500
                    disabled:opacity-70 disabled:cursor-not-allowed
                  "
                  whileHover={{ scale: isLoading ? 1 : 1.02 }}
                  whileTap={{ scale: isLoading ? 1 : 0.98 }}
                  variants={itemVariants}
                >
                  <AnimatePresence mode="wait">
                    {isLoading ? (
                      <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center space-x-3"
                      >
                        <motion.div
                          className="w-6 h-6 border-2 border-gray-600 border-t-transparent rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                        <span>Signing in...</span>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="signin"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center space-x-3"
                      >
                        <FcGoogle size={24} />
                        <span>Sign in with Google</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>

                {/* Additional Info */}
                <motion.div
                  className="pt-6 border-t border-white/20"
                  variants={itemVariants}
                >
                  <div className="flex items-center justify-center gap-2 text-purple-200 text-sm">
                    <CheckCircle size={16} className="text-green-400" />
                    <span>Secure • Fast • Reliable</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Footer */}
      <motion.div
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <p className="text-purple-300 text-sm">
          Protected by Google reCAPTCHA • Privacy Policy • Terms of Service
        </p>
      </motion.div>
    </div>
  );
};

export default GoogleLoginPage;
