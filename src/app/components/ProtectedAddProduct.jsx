"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import AddProductFormComponent from "./AddProductFormComponent"; // your existing form

export default function ProtectedAddProduct() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login"); // redirect if not logged in
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Checking authentication...</p>
      </div>
    );
  }

  if (status === "authenticated") {
    return <AddProductFormComponent />;
  }

  return null;
}
