import dbConnect from "@/app/lib/dbConnect";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    // 1️⃣ Get request body
    const user = await request.json();

    if (!user || !user.email) {
      return NextResponse.json(
        { error: "User data with email is required" },
        { status: 400 }
      );
    }

    // 3️⃣ Insert user
    const result = await dbConnect("users").insertOne(user);

    return NextResponse.json(
      { message: "User added successfully", userId: result.insertedId },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/users error:", err);
    return NextResponse.json({ error: "Failed to add user" }, { status: 500 });
  }
}
