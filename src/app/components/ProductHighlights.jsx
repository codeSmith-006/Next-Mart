"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
// import ProductCard from "./ProductCard";
import { LoadingOutlined } from "@ant-design/icons";
import ProductCard from "../(page)/(products)/products/productCard";

export default function ProductHighlights() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/latest-products");
        if (!res.ok) throw new Error("Failed to fetch products");
        const result = await res.json();
        setProducts(result.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="relative bg-gradient-to-r from-pink-500 to-violet-600 py-16 px-6 md:px-12">
      {/* Heading */}
      <div className="text-center mb-12">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white"
        >
          🌟 Product Highlights
        </motion.h2>
        <p className="mt-3 text-gray-400 max-w-2xl mx-auto">
          Discover our latest and most popular picks curated just for you.
        </p>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="flex justify-center">
          <LoadingOutlined className="text-3xl text-pink-500 animate-spin" />
        </div>
      ) : error ? (
        <p className="text-red-400 text-center">{error}</p>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {products.length > 0 ? (
            products.map((product) => (
              <ProductCard
                key={product._id}
                name={product.name}
                price={product.price}
                image={product.image}
                rating={product.rating}
                id={product._id}
              />
            ))
          ) : (
            <p className="text-gray-400 text-center col-span-full">
              No products available yet.
            </p>
          )}
        </motion.div>
      )}
    </section>
  );
}
