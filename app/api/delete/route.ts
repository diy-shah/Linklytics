import { connectDB } from "@/lib/db";
import Url from "@/models/Url";
import { NextResponse } from "next/server";

export async function DELETE(req: Request) {
  try {
    await connectDB();

    const { id } = await req.json();

    await Url.findByIdAndDelete(id);

    return NextResponse.json({ message: "Deleted" });
  } catch (error) {
    return NextResponse.json({ error: "Error deleting" }, { status: 500 });
  }
}