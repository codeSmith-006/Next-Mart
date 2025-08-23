import dbConnect from "@/app/lib/dbConnect";
import { NextResponse } from "next/server";

// get users data from database
export async function GET() {
  try {
    const users = await dbConnect("users").find({}).toArray();
    return NextResponse.json({ users }, { status: 200 });
  } catch (err) {
    console.error("GET /api/users error:", err);
    return NextResponse.json(
      { error: "Failed to fetch users" },
      { status: 500 }
    );
  }
}

// post users data to database

export async function POST(request) {
  try {
    console.log("POST called");

    const body = await request.json();

    // Check required fields (at least email should exist)
    if (!body.email) {
      return NextResponse.json(
        { error: "Email is required to create user" },
        { status: 400 }
      );
    }

    // 1️⃣ Connect DB & get collection
    const usersCollection = await dbConnect("users");

    // 2️⃣ Insert new user
    const result = await usersCollection.insertOne(body);

    return NextResponse.json(
      { message: "User created successfully", userId: result.insertedId },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/user error:", err);
    return NextResponse.json(
      { error: "Failed to create user" },
      { status: 500 }
    );
  }
}
