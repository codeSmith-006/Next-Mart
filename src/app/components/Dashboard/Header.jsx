"use client";
import { Menu } from "lucide-react";

export default function Header({ setSidebarOpen }) {
  return (
    <header className="flex items-center justify-between bg-white shadow px-6 py-4">
      <button
        onClick={() => setSidebarOpen(true)}
        className="lg:hidden p-2 rounded-md hover:bg-gray-100"
      >
        <Menu size={22} />
      </button>
      <h1 className="text-xl font-semibold">Dashboard</h1>
      <div className="flex items-center space-x-4">
        {/* Example placeholder for future profile/avatar */}
        <span className="w-8 h-8 bg-gray-300 rounded-full" />
      </div>
    </header>
  );
}
