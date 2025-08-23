"use client";
import { useParams } from "next/navigation";
import React from "react";

export default async function ProductDetails() {
  const param = useParams();
  console.log(param.id);
  return <div>ProductDetails</div>;
}
