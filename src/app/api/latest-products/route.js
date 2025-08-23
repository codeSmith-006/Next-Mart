import dbConnect from "@/app/lib/dbConnect";

export async function GET() {
  const data = await dbConnect("products")
    .find({})
    .sort({ createdAt: -1 }) // sort newest first
    .limit(6) // only 6 latest
    .toArray();

  return Response.json({ data });
}

export async function POST(request) {
  const body = await request.json();
  const { name, price, category, image } = body;

  if (!name || !price || !category || !image) {
    return Response.json({ error: "All fields are required" }, { status: 400 });
  }

  // add createdAt automatically if not present
  const newProduct = {
    ...body,
    createdAt: new Date(),
  };

  const data = await dbConnect("products").insertOne(newProduct);

  return Response.json({ data });
}
