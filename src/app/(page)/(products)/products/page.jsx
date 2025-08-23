"use client";
import React, { useEffect } from "react";
import ProductCard from "./productCard";
import { useQuery } from "@tanstack/react-query";
// import ProductCard from "./ProductCard";
import { motion } from "framer-motion";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

export default function ProductPage() {
  // useQuery takes a key and a fetch function
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await fetch("/api/products");
      if (!res.ok) throw new Error("Failed to fetch products");
      return res.json();
    },
  });

  // console.log("Products data:", data?.data);
  // console.log("product", data?.data[0]._id);

  const antIcon = (
    <LoadingOutlined style={{ fontSize: 36, color: "#ffffff" }} spin />
  );

  if (isError) return <p>Error: {error.message}</p>;

  return (
    <div className="bg-gradient-to-r from-pink-500 to-violet-600 min-h-screen flex flex-col items-center justify-start px-6 pt-24 relative pb-12">
      {/* Dark top overlay for Navbar clarity */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/60 to-transparent z-10"></div>

      {/* Page Heading */}
      <h1 className="text-4xl font-bold text-white mb-8 z-20 relative">
        Our Products
      </h1>

      {/* Product Grid */}
      {!isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl w-full z-20 relative">
          {data?.data.map((p) => (
            <ProductCard
              key={p.id}
              name={p.name}
              price={p.price}
              image={p.image}
              rating={p.rating}
              id={p._id}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20">
          <Spin indicator={antIcon} />
          <span className="mt-3 text-white text-lg">Loading products...</span>
        </div>
      )}
    </div>
  );
}
