import dbConnect from "@/app/lib/dbConnect";
import { ObjectId } from "mongodb";
// import dbConnect from "@/lib/dbConnect"; // adjust path if needed

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    // console.log("Fetching product with ID:", id);

    // validate id
    if (!ObjectId.isValid(id)) {
      return Response.json({ error: "Invalid product ID" }, { status: 400 });
    }

    const product = await dbConnect("products").findOne({
      _id: new ObjectId(id),
    });

    if (!product) {
      return Response.json({ error: "Product not found" }, { status: 404 });
    }

    return Response.json(product);
  } catch (error) {
    console.error("GET /api/products/[id] error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
