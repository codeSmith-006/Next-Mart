"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Camera, Save } from "lucide-react";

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

export default function AddProductPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    // Convert CSV string to arrays
    const formattedProduct = {
      ...data,
      availableColors: data.availableColors
        ? data.availableColors.split(",").map((c) => c.trim())
        : [],
      availableSizes: data.availableSizes
        ? data.availableSizes.split(",").map((s) => s.trim())
        : [],
      image: data.image?.[0] || null,
    };

    console.log("Product submitted:", formattedProduct);
    alert("Product added successfully!");
    reset();
  };


  return (
    <motion.div
      variants={contentVariants}
      initial="hidden"
      animate="visible"
      className="max-w-2xl mx-auto"
    >
      {/* Page Title */}
      <motion.div variants={itemVariants} className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Add New Product
        </h1>
        <p className="text-gray-600">Create and manage your product catalog</p>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        variants={itemVariants}
        className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-6"
      >
        {/* Product Image Upload */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Product Image
          </label>
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-purple-400 transition-colors cursor-pointer"
          >
            <div className="flex flex-col items-center">
              <Camera size={48} className="text-gray-400 mb-4" />
              <p className="text-gray-600 font-medium">
                Click to upload product image
              </p>
              <p className="text-gray-400 text-sm mt-2">PNG, JPG up to 10MB</p>
            </div>
            <input
              type="file"
              accept="image/*"
              {...register("image")}
              className="hidden"
            />
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Product Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Product Name
            </label>
            <input
              type="text"
              {...register("name", { required: "Name is required" })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none"
              placeholder="Enter product name"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Price
            </label>
            <input
              type="number"
              step="0.01"
              {...register("price", { required: "Price is required" })}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none"
              placeholder="0.00"
            />
            {errors.price && (
              <p className="text-red-500 text-sm mt-1">
                {errors.price.message}
              </p>
            )}
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Category
          </label>
          <input
            type="text"
            {...register("category", { required: "Category is required" })}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none"
            placeholder="Footwear"
          />
          {errors.category && (
            <p className="text-red-500 text-sm mt-1">
              {errors.category.message}
            </p>
          )}
        </div>

        {/* Available Colors */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Available Colors (comma separated)
          </label>
          <input
            type="text"
            {...register("availableColors")}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none"
            placeholder="Gold, Red, Beige"
          />
        </div>

        {/* Available Sizes */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Available Sizes (comma separated)
          </label>
          <input
            type="text"
            {...register("availableSizes")}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none"
            placeholder="6, 7, 8, 9"
          />
        </div>

        {/* Material */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Material
          </label>
          <input
            type="text"
            {...register("material")}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none"
            placeholder="Leather & Embroidery"
          />
        </div>

        {/* Discount */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Discount
          </label>
          <input
            type="text"
            {...register("discount")}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none"
            placeholder="10% Off"
          />
        </div>

        {/* Rating */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Rating
          </label>
          <input
            type="number"
            step="0.1"
            min="0"
            max="5"
            {...register("rating")}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none"
            placeholder="4.6"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Description
          </label>
          <textarea
            rows={4}
            {...register("description", {
              required: "Description is required",
            })}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none resize-none"
            placeholder="Describe your product..."
          />
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
        >
          <Save size={20} />
          Add Product
        </motion.button>
      </motion.form>
    </motion.div>
  );
}
