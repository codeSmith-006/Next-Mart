"use client";

import React from "react";
import { motion } from "framer-motion";
import { DollarSign, Package, TrendingUp, Users } from "lucide-react";

const contentVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const StatCard = ({ stat }) => (
  <motion.div
    variants={itemVariants}
    whileHover={{ scale: 1.02, y: -5 }}
    className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100"
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
        <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
        <div className="flex items-center mt-2">
          <span className="text-green-500 text-sm font-medium">
            {stat.change}
          </span>
          <span className="text-gray-500 text-sm ml-2">vs last month</span>
        </div>
      </div>
      <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}>
        <stat.icon size={24} className="text-white" />
      </div>
    </div>
  </motion.div>
);

export default function DashboardPage() {
  const stats = [
    {
      label: "Total Revenue",
      value: "$12,345",
      change: "+12%",
      icon: DollarSign,
      color: "from-green-500 to-emerald-600",
    },
    {
      label: "Products Sold",
      value: "1,234",
      change: "+8%",
      icon: Package,
      color: "from-blue-500 to-cyan-600",
    },
    {
      label: "Active Users",
      value: "5,678",
      change: "+15%",
      icon: Users,
      color: "from-purple-500 to-indigo-600",
    },
    {
      label: "Growth Rate",
      value: "23.5%",
      change: "+5%",
      icon: TrendingUp,
      color: "from-orange-500 to-red-600",
    },
  ];

  return (
    <motion.div variants={contentVariants} initial="hidden" animate="visible">
      <motion.div variants={itemVariants} className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Dashboard Overview
        </h1>
        <p className="text-gray-600">
          Welcome back! Here's what's happening with your business today.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <StatCard key={index} stat={stat} />
        ))}
      </div>

      <motion.div
        variants={itemVariants}
        className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
      >
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Recent Activity
        </h2>
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Package size={20} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">
                    New order received
                  </p>
                  <p className="text-sm text-gray-600">2 minutes ago</p>
                </div>
              </div>
              <span className="text-green-500 font-semibold">+$299</span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
