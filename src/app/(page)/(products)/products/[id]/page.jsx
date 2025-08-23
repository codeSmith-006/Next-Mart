"use client";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { Spin, Tag, Rate } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

export default function ProductDetails() {
  const { id } = useParams();
  // console.log("Product ID from params:", id);
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const res = await fetch(`/api/products/${id}`);
      // console.log("Fetch response:", res.json());
      if (!res.ok) throw new Error("Failed to fetch product");
      return res.json();
    },
  });

  // console.log("Product data:", data);

  const antIcon = (
    <LoadingOutlined style={{ fontSize: 36, color: "#ec4899" }} spin />
  );

  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spin indicator={antIcon} />
      </div>
    );

  if (isError) return <p>Error: {error.message}</p>;

  // const product = data?.data;
  // console.log("Product details:", product);

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-500 to-violet-600 pt-64 md:pt-32 flex items-center justify-center px-6 py-12">
      <div className="max-w-4xl w-full bg-white shadow-lg rounded-2xl overflow-hidden">
        {/* Image */}
        <img
          src={data.image}
          alt={data.name}
          className="w-full h-96 object-cover"
        />

        {/* Details */}
        <div className="p-6 space-y-5">
          <h1 className="text-3xl font-bold text-gray-900">{data.name}</h1>

          {/* Rating */}
          <div className="flex items-center space-x-2">
            <Rate allowHalf disabled defaultValue={data.rating} />
            <span className="text-gray-600 text-sm">({data.rating})</span>
          </div>

          {/* Price & Discount */}
          <div className="flex items-center space-x-3">
            <p className="text-2xl font-semibold text-pink-600">
              ${data.price}
            </p>
            {data.discount && <Tag color="pink-inverse">{data.discount}</Tag>}
          </div>

          {/* Description */}
          <p className="text-gray-700 leading-relaxed">{data.description}</p>

          {/* Extra Fields */}
          <div className="grid grid-cols-2 gap-4 text-gray-700">
            <p>
              <span className="font-semibold">Category:</span> {data.category}
            </p>
            <p>
              <span className="font-semibold">Material:</span> {data.material}
            </p>

            <div>
              <span className="font-semibold">Available Colors:</span>
              <div className="flex gap-2 mt-1">
                {data.availableColors?.map((color, idx) => (
                  <Tag key={idx} color="blue">
                    {color}
                  </Tag>
                ))}
              </div>
            </div>

            <div>
              <span className="font-semibold">Available Sizes:</span>
              <div className="flex gap-2 mt-1">
                {data.availableSizes?.map((size, idx) => (
                  <Tag key={idx} color="green">
                    {size}
                  </Tag>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
