"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dropdown, Avatar, Button, Spin } from "antd";
import {
  MenuOutlined,
  CloseOutlined,
  DownOutlined,
  UserOutlined,
  LogoutOutlined,
  PlusOutlined,
  ShoppingOutlined,
  HomeOutlined,
  AppstoreOutlined,
  InfoCircleOutlined,
  ContactsOutlined,
} from "@ant-design/icons";
import { FcGoogle } from "react-icons/fc";
import { signIn, useSession, signOut } from "next-auth/react"; // Import NextAuth methods
import { usePathname } from "next/navigation";
import Link from "next/link";
// import stat from "daisyui/components/stat";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  console.log("Current Pathname:", pathname.includes("dashboard")); // Debugging line to check current pathname
  // Get the current pathname
  const { data: session, status } = useSession(); // Get session data from NextAuth
  // console.log("Session Data:", session); // Debugging line to check session data

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Check if user is logged in
  console.log("Is Logged In:", isLoggedIn); // Debugging line to check login status
  // Example user data (replace with session.user from NextAuth)
  const user = {
    name: `${session?.user?.name || "John Doe"}`,
    image: `${session?.user?.image || "https://i.pravatar.cc/40"}`, // dummy avatar
  };

  useEffect(() => {
    if (status === "authenticated") {
      setIsLoggedIn(true);
    }
  }, [status]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // if (status === "loading") return <p>Loading...</p>;

  const handleLogout = async () => {
    await signOut();
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Profile dropdown menu items
  const profileMenuItems = [
    {
      key: "profile",
      label: "Profile",
      icon: <UserOutlined />,
      onClick: () => console.log("Profile clicked"),
    },
    {
      key: "logout",
      label: "Logout",
      icon: <LogoutOutlined />,
      onClick: handleLogout,
      danger: true,
    },
  ];

  if (!pathname.includes("login") && !pathname.includes("dashboard")) {
    return (
      <>
        <motion.nav
          className={`absolute top-0 left-0 w-full z-30 backdrop-blur-md transition-colors duration-300 ${
            scrolled ? "bg-transparent shadow-sm sticky" : " "
          }`}
          initial={{ y: -80 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <motion.div
                className="flex-shrink-0"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <a href="/" className="flex items-center space-x-2">
                  <ShoppingOutlined className="text-2xl text-white" />
                  <span className="text-xl font-bold text-white">NextMart</span>
                </a>
              </motion.div>

              {/* Desktop Navigation */}
              <div className="hidden md:block">
                <div className="flex items-center space-x-8">
                  <motion.a
                    href="/"
                    className="flex items-center space-x-1 text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <HomeOutlined />
                    <span>Home</span>
                  </motion.a>
                  <motion.a
                    href="/products"
                    className="flex items-center space-x-1 text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <AppstoreOutlined />
                    <span>Products</span>
                  </motion.a>
                  <motion.a
                    href="/about"
                    className="flex items-center space-x-1 text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <InfoCircleOutlined />
                    <span>About</span>
                  </motion.a>
                  <motion.a
                    href="/contact"
                    className="flex items-center space-x-1 text-white hover:text-gray-200 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ContactsOutlined />
                    <span>Contact</span>
                  </motion.a>
                </div>
              </div>

              {/* Desktop Auth Section */}
              <div className="hidden md:flex items-center space-x-4">
                {status === "loading" ? (
                  <div className="flex items-center space-x-2">
                    <Spin size="small" />
                    <span className="text-gray-200">
                      Checking authentication...
                    </span>
                  </div>
                ) : !isLoggedIn ? (
                  <Link href="/login">
                    <button
                      className="
                flex items-center justify-center space-x-3 
                bg-white text-gray-800 font-medium 
                px-5 py-3 rounded-lg shadow-md 
                hover:shadow-lg hover:scale-105 transition 
                duration-200 ease-in-out
                focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500
              "
                    >
                      <FcGoogle size={24} />
                    </button>
                  </Link>
                ) : (
                  <div className="flex items-center space-x-4">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Button
                        href="/dashboard/add-product"
                        className="flex items-center space-x-1 bg-white/10 hover:bg-white/20 text-white border-white/30 rounded-lg"
                        icon={<PlusOutlined />}
                      >
                        Dashboard
                      </Button>
                    </motion.div>

                    <Dropdown
                      menu={{ items: profileMenuItems }}
                      trigger={["click"]}
                      placement="bottomRight"
                      arrow
                    >
                      <motion.div
                        className="flex items-center space-x-2 cursor-pointer hover:bg-white/10 px-3 py-2 rounded-lg transition-colors duration-200"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Avatar src={user.image} size="small" />
                        <span className="hidden lg:block text-sm font-medium text-white">
                          {user.name}
                        </span>
                        <DownOutlined className="text-xs text-white/70" />
                      </motion.div>
                    </Dropdown>
                  </div>
                )}
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <motion.button
                  onClick={toggleMobileMenu}
                  className="text-white hover:text-gray-200 focus:outline-none p-2 rounded-lg transition-colors duration-200"
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  {isMobileMenuOpen ? (
                    <CloseOutlined className="text-xl" />
                  ) : (
                    <MenuOutlined className="text-xl" />
                  )}
                </motion.button>
              </div>
            </div>
          </div>
        </motion.nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              className="md:hidden bg-black/90 border-t border-white/20 shadow-lg"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 pt-2 pb-3 space-y-1">
                <motion.a
                  href="/"
                  className="flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium text-white hover:text-gray-200 hover:bg-white/10 transition-colors duration-200"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <HomeOutlined />
                  <span>Home</span>
                </motion.a>
                <motion.a
                  href="/products"
                  className="flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium text-white hover:text-gray-200 hover:bg-white/10 transition-colors duration-200"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <AppstoreOutlined />
                  <span>Products</span>
                </motion.a>
                <motion.a
                  href="/about"
                  className="flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium text-white hover:text-gray-200 hover:bg-white/10 transition-colors duration-200"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <InfoCircleOutlined />
                  <span>About</span>
                </motion.a>
                <motion.a
                  href="/contact"
                  className="flex items-center space-x-2 px-3 py-2 rounded-md text-base font-medium text-white hover:text-gray-200 hover:bg-white/10 transition-colors duration-200"
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  <ContactsOutlined />
                  <span>Contact</span>
                </motion.a>
              </div>

              {/* Mobile Auth Section */}
              <motion.div
                className="pt-4 pb-3 border-t border-white/20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.3 }}
              >
                {!isLoggedIn ? (
                  <Link href="/login">
                    <button
                      className="
                flex items-center justify-center space-x-3 
                bg-white text-gray-800 font-medium 
                px-5 py-3 rounded-lg shadow-md 
                hover:shadow-lg hover:scale-105 transition 
                duration-200 ease-in-out
                focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500
              "
                    >
                      <FcGoogle size={24} />
                      <span>Sign in with Google</span>
                    </button>
                  </Link>
                ) : (
                  <div className="px-4">
                    <motion.div
                      className="flex items-center space-x-3 mb-3 p-2 rounded-lg bg-white/10"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1, duration: 0.3 }}
                    >
                      <Avatar src={user.image} size="large" />
                      <div>
                        <p className="text-base font-medium text-white">
                          {user.name}
                        </p>
                        <p className="text-sm text-gray-300">View profile</p>
                      </div>
                    </motion.div>
                    <div className="space-y-2">
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Button
                          href="/dashboard/add-product"
                          block
                          className="flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 text-white border-white/30 rounded-lg"
                          icon={<PlusOutlined />}
                        >
                          Dashboard
                        </Button>
                      </motion.div>
                      <motion.a
                        href="/profile"
                        className="flex items-center space-x-2 w-full px-4 py-3 rounded-lg text-base font-medium text-white hover:bg-white/10 transition-colors duration-200"
                        whileHover={{ x: 4 }}
                        transition={{ duration: 0.2 }}
                      >
                        <UserOutlined />
                        <span>Profile</span>
                      </motion.a>
                      <motion.button
                        onClick={handleLogout}
                        className="flex items-center space-x-2 w-full px-4 py-3 rounded-lg text-base font-medium text-red-400 hover:bg-red-600/20 transition-colors duration-200"
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                      >
                        <LogoutOutlined />
                        <span>Logout</span>
                      </motion.button>
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    );
  } else {
    <></>;
  }
}
