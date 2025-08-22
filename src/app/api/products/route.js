import dbConnect from "@/app/lib/dbConnect";

export async function GET() {
  const data = await dbConnect("products").find({}).toArray();

  return Response.json({ data });
}

export async function POST(request) {
  const body = await request.json();
  const { name, price, category, image } = body;

  if (!name || !price || !category || !image) {
    return Response.json(
      { error: "All fields are required" },
      { status: 400 }
    );
  }

  const data = await dbConnect("products").insertOne(body);

  return Response.json({ data });
}   
