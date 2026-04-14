import { connectDB } from "@/lib/db";
import Url from "@/models/Url";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();

    const urls = await Url.find().sort({ createdAt: -1 });

    return NextResponse.json(urls);
  } catch (error) {
    return NextResponse.json({ error: "Error" }, { status: 500 });
  }
}