"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { useForm } from "react-hook-form";
import { getSession, useSession } from "next-auth/react";
import axios from "axios";
import toast from "react-hot-toast";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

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

export default function ProfilePage() {
  // const { data: session } = useSession()
  const { data: session, status } = useSession();

  console.log("Session data:", session?.user?.name, status);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: session?.user?.name || "Guest User",
      email: session?.user?.email || "",
      phone: "",
      bio: "",
      image: "",
    },
  });

  useEffect(() => {
    if (session) {
      setValue("name", session.user?.name || "Guest User");
      setValue("email", session.user?.email || "");
      setPreview(session.user?.image || null);
    }
  }, [session, setValue]);

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const antIcon = (
    <LoadingOutlined style={{ fontSize: 36, color: "#000000" }} spin />
  );
  // ⬇️ Later you’ll fetch user profile data here
  useEffect(() => {
    async function fetchProfile() {
      try {
        // const res = await axios.get("/api/profile");
        // setValue("name", res.data.name);
        // setValue("email", res.data.email);
        // setValue("phone", res.data.phone);
        // setValue("bio", res.data.bio);
        // setValue("image", res.data.image);
        // setPreview(res.data.image || session?.user?.image || null);

        // For now, fallback
        setPreview(session?.user?.image || null);
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      }
    }
    fetchProfile();
  }, [session, setValue]);

  // ⬇️ Upload Image to Cloudinary
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      toast.error("Only JPG/PNG files are allowed!");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "carecamp_unsigned");

    try {
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/dlr8t4tyc/image/upload",
        formData
      );
      const imgUrl = res.data.secure_url;
      setPreview(imgUrl);
      setValue("image", imgUrl, { shouldValidate: true, shouldDirty: true });
      toast.success("Profile photo updated!");
    } catch (err) {
      toast.error("Failed to upload image.");
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    console.log("Profile updated:", data);
    const result = await axios.post("/api/user", data);
    toast.success("Profile updated successfully!");
    // send to backend
    // await axios.post("/api/profile", data);
  };

  return (
    <motion.div
      variants={contentVariants}
      initial="hidden"
      animate="visible"
      className="max-w-4xl mx-auto"
    >
      <motion.div variants={itemVariants} className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Profile Settings
        </h1>
        <p className="text-gray-600">
          Manage your account information and preferences
        </p>
      </motion.div>

      {status === "authenticated" ? (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid lg:grid-cols-3 gap-8"
        >
          {/* Profile Picture */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center relative">
              <div className="relative inline-block mb-6">
                {preview ? (
                  <img
                    src={preview}
                    alt="profile"
                    className="w-32 h-32 rounded-full object-cover mx-auto"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white text-4xl font-bold mx-auto">
                    {watch("name")?.charAt(0)}
                  </div>
                )}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() =>
                    document.getElementById("profile-image-input").click()
                  }
                  className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-lg border border-gray-200 hover:border-purple-500 transition-colors"
                >
                  <Camera size={16} className="text-gray-600" />
                </motion.button>
                <input
                  type="file"
                  id="profile-image-input"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {watch("name")}
              </h3>
              <p className="text-gray-600">{watch("email")}</p>
            </div>
          </motion.div>

          {/* Profile Form */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-6">
              {/* Name + Email */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Full Name
                  </label>
                  <input
                    type="text"
                    {...register("name", { required: "Name is required" })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Email
                  </label>
                  <input
                    type="email"
                    {...register("email")}
                    readOnly
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-500"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Phone Number
                </label>
                <input
                  type="tel"
                  {...register("phone")}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none"
                />
              </div>

              {/* Bio */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Bio
                </label>
                <textarea
                  {...register("bio")}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none resize-none"
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Update Profile
              </motion.button>
            </div>
          </motion.div>
        </form>
      ) : (
        <div className="flex flex-col items-center justify-center py-20">
          <Spin indicator={antIcon} />
          <span className="mt-3 text-white text-lg">Loading products...</span>
        </div>
      )}
    </motion.div>
  );
}
