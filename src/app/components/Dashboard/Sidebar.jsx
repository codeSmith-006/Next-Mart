"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Plus, User } from "lucide-react";

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  return (
    <motion.aside
      initial={{ x: -250 }}
      animate={{ x: sidebarOpen ? 0 : -250 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg lg:static lg:translate-x-0"
    >
      <div className="h-full flex flex-col p-6">
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
        <nav className="flex flex-col gap-4">
          <Link
            href="/dashboard/add-product"
            className="flex items-center gap-2 text-gray-700 hover:text-blue-600"
            onClick={() => setSidebarOpen(false)}
          >
            <Plus size={18} /> Add Product
          </Link>
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-2 text-gray-700 hover:text-blue-600"
            onClick={() => setSidebarOpen(false)}
          >
            <User size={18} /> Profile
          </Link>
        </nav>
      </div>
    </motion.aside>
  );
}
