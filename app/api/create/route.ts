import { connectDB } from "@/lib/db";
import Url from "@/models/Url";
import { NextResponse } from "next/server";

function generateShortCode(): string {
  return Math.random().toString(36).substring(2, 8);
}

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();
    const { originalUrl, expiryDate } = body;

    const shortCode = generateShortCode();

    const newUrl = await Url.create({
      originalUrl,
      shortCode,
      expiryDate: expiryDate ? new Date(expiryDate) : undefined,
    });

    return NextResponse.json({
      shortUrl: `${process.env.BASE_URL}/${shortCode}`,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}