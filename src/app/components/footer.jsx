"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  GithubOutlined,
  LinkedinOutlined,
  MailOutlined,
} from "@ant-design/icons";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  if (!pathname.includes("login") && !pathname.includes("dashboard")) {
    return (
      <footer className="bg-[#191919] text-[#D4D4D4] px-6 py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-white">NextMart</h2>
            <p className="mt-3 text-sm text-gray-400">
              Your one-stop platform for exploring and managing products. Built
              with Next.js, Ant Design & Tailwind.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white">
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/add-product"
                  className="hover:text-white"
                >
                  Dashboard
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/help" className="hover:text-white">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Contact & Social */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="font-semibold text-white mb-4">Get in Touch</h3>
            <p className="text-sm mb-3">Have questions? Reach us anytime.</p>
            <p className="flex items-center gap-2 text-sm">
              <MailOutlined /> support@nextmart.com
            </p>
            <div className="flex space-x-4 mt-4 text-[#838383] text-xl">
              <a href="https://github.com" target="_blank">
                <GithubOutlined className="hover:text-white" />
              </a>
              <a href="https://linkedin.com" target="_blank">
                <LinkedinOutlined className="hover:text-white" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} NextMart. All rights reserved.
        </div>
      </footer>
    );
  } else {
    return <></>;
  }
}
