"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Camera, Save } from "lucide-react";

export default function AddProductForm() {
  const [productForm, setProductForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    image: null,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Product submitted:", productForm);
    alert("Product added successfully!");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto bg-white rounded-2xl p-8 shadow-sm border border-gray-100 space-y-6"
    >
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Add New Product</h1>
      <p className="text-gray-600">Create and manage your product catalog</p>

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
            <p className="text-gray-600 font-medium">Click to upload</p>
            <p className="text-gray-400 text-sm mt-2">PNG, JPG up to 10MB</p>
          </div>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) =>
              setProductForm({ ...productForm, image: e.target.files[0] })
            }
          />
        </motion.div>
      </div>

      {/* Inputs */}
      <input
        type="text"
        value={productForm.name}
        onChange={(e) =>
          setProductForm({ ...productForm, name: e.target.value })
        }
        placeholder="Enter product name"
        className="w-full px-4 py-3 rounded-xl border border-gray-200"
        required
      />

      <input
        type="number"
        value={productForm.price}
        onChange={(e) =>
          setProductForm({ ...productForm, price: e.target.value })
        }
        placeholder="0.00"
        className="w-full px-4 py-3 rounded-xl border border-gray-200"
        required
      />

      <select
        value={productForm.category}
        onChange={(e) =>
          setProductForm({ ...productForm, category: e.target.value })
        }
        className="w-full px-4 py-3 rounded-xl border border-gray-200"
        required
      >
        <option value="">Select a category</option>
        <option value="electronics">Electronics</option>
        <option value="clothing">Clothing</option>
        <option value="home">Home & Garden</option>
      </select>

      <textarea
        rows={4}
        value={productForm.description}
        onChange={(e) =>
          setProductForm({ ...productForm, description: e.target.value })
        }
        placeholder="Describe your product..."
        className="w-full px-4 py-3 rounded-xl border border-gray-200"
        required
      />

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold rounded-xl"
      >
        <Save size={20} />
        Add Product
      </motion.button>
    </form>
  );
}
