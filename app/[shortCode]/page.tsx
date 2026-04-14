import { connectDB } from "@/lib/db";
import Url from "@/models/Url";
import { redirect } from "next/navigation";

export default async function Page({
  params,
}: {
  params: Promise<{ shortCode: string }>;
}) {
  await connectDB();

  // ✅ unwrap params
  const { shortCode } = await params;

  console.log("Searching:", shortCode);

  const url = await Url.findOne({ shortCode });

  console.log("Result:", url);

  if (!url) {
    return <div>Link not found</div>;
  }

  if (url.expiryDate && new Date() > url.expiryDate) {
    return <div>Link Expired</div>;
  }

  url.clicks += 1;
  await url.save();

  redirect(url.originalUrl);
}