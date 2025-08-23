"use client";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Camera, Save } from "lucide-react";
import { LoadingOutlined } from "@ant-design/icons";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

export default function AddProductForm() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [authLoading, setAuthLoading] = useState(true); // ✅ auth loading state

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login"); // redirect if not logged in
    } else if (status === "authenticated") {
      setAuthLoading(false); // done loading
    }
  }, [status, router]);

  // show spinner until auth is resolved
  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingOutlined className="text-pink-500 text-4xl animate-spin" />
      </div>
    );
  }

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isValid },
  } = useForm({ mode: "onChange" });

  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);

  const imageValue = watch("image");
  register("image", { required: "Product image is required" });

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
      setValue("image", imgUrl, { shouldValidate: true });
      toast.success("Image uploaded!");
    } catch {
      toast.error("Failed to upload image.");
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    if (!imageValue) {
      toast.error("Please upload a product image!");
      return;
    }

    try {
      const result = await axios.post("/api/products", data);
      toast.success("Product added successfully!");
      reset();
      setPreview(null);
      console.log("Server response:", result.data);
    } catch (err) {
      toast.error("Failed to add product.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-5xl mx-auto p-6 sm:p-8 bg-white rounded-2xl shadow-md border border-gray-100"
    >
      <h1 className="text-3xl font-bold mb-6 text-gray-900">Add New Product</h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Left: Image Upload */}
        <div className="md:w-1/3 flex-none">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Product Image
          </label>
          <div
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer hover:border-purple-400 transition-colors ${
              errors.image ? "border-red-500" : "border-gray-300"
            }`}
            onClick={() =>
              document.getElementById("product-image-input").click()
            }
          >
            <div className="flex flex-col items-center">
              {loading ? (
                <LoadingOutlined className="text-gray-400 text-3xl animate-spin mb-4" />
              ) : preview ? (
                <img
                  src={preview}
                  alt="product"
                  className="w-40 h-40 object-cover rounded-md mx-auto mb-4"
                />
              ) : (
                <>
                  <Camera size={48} className="text-gray-400 mb-4" />
                  <p className="text-gray-600 font-medium">
                    Click to upload product image
                  </p>
                  <p className="text-gray-400 text-sm mt-2">
                    PNG, JPG up to 10MB
                  </p>
                </>
              )}
            </div>
            <input
              type="file"
              id="product-image-input"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
          {errors.image && (
            <p className="text-red-500 text-sm mt-2">{errors.image.message}</p>
          )}
        </div>

        {/* Right: Product Inputs */}
        <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { name: "name", placeholder: "Product name" },
            {
              name: "price",
              placeholder: "Price",
              type: "number",
              step: "0.01",
            },
            { name: "category", placeholder: "Category" },
            { name: "material", placeholder: "Material" },
            {
              name: "availableColors",
              placeholder: "Available colors (comma separated)",
            },
            {
              name: "availableSizes",
              placeholder: "Available sizes (comma separated)",
            },
            { name: "discount", placeholder: "Discount" },
            {
              name: "rating",
              placeholder: "Rating (0-5)",
              type: "number",
              step: "0.1",
              min: 0,
              max: 5,
            },
          ].map((field) => (
            <div key={field.name}>
              <input
                type={field.type || "text"}
                step={field.step}
                min={field.min}
                max={field.max}
                placeholder={field.placeholder}
                {...register(field.name, {
                  required: `${field.placeholder} is required`,
                })}
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors[field.name] ? "border-red-500" : "border-gray-200"
                }`}
              />
              {errors[field.name] && (
                <p className="text-red-500 text-sm mt-1">
                  {errors[field.name]?.message}
                </p>
              )}
            </div>
          ))}

          <div className="col-span-2">
            <textarea
              rows={4}
              {...register("description", {
                required: "Description is required",
              })}
              placeholder="Describe your product..."
              className={`w-full px-4 py-3 rounded-xl border ${
                errors.description ? "border-red-500" : "border-gray-200"
              } mt-2`}
            />
            {errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={!isValid || !imageValue}
        className="w-full py-4 mt-6 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:from-purple-600 hover:to-pink-700 transition-colors disabled:opacity-50"
      >
        <Save size={20} /> Add Product
      </button>
    </form>
  );
}
