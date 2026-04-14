"use client";

import { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function Home() {
  const [url, setUrl] = useState("");
  const [expiry, setExpiry] = useState<Date | null>(null);
  const [shortUrl, setShortUrl] = useState("");
  const [links, setLinks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // 🔁 Fetch all links
  const fetchLinks = async () => {
    try {
      const res = await fetch("/api/get", { cache: "no-store" });
      const data = await res.json();
      setLinks(data);
    } catch (err) {
      console.error("Error fetching links", err);
    }
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  // ➕ Create link
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          originalUrl: url,
          expiryDate: expiry ? expiry.toISOString() : null
        }),
      });

      const data = await res.json();
      setShortUrl(data.shortUrl);

      fetchLinks();
      setUrl("");
      setExpiry(null);
    } catch (err) {
      console.error("Error creating link", err);
    }

    setLoading(false);
  };

  // 🗑️ Delete link
  const deleteLink = async (id: string) => {
    try {
      await fetch("/api/delete", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      fetchLinks();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const getFullUrl = (code: string) => {
    if (typeof window !== "undefined") {
      return `${window.location.origin}/${code}`;
    }
    return `/${code}`;
  };

  return (
  <div className="min-h-screen bg-[#0b0b0c] text-white px-6 py-10">
    <div className="max-w-3xl mx-auto">

      {/* HEADER */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-semibold tracking-tight">
        Linklytics
        </h1>
        <p className="text-gray-500 mt-2 text-sm">
        Track, manage and optimize your links
        </p>
      </div>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="flex gap-3 items-center bg-[#111113] border border-gray-800 rounded-xl p-3"
      >
        <input
          type="text"
          placeholder="Paste your long URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 bg-transparent outline-none text-sm px-2"
          required
        />

        <DatePicker
          selected={expiry}
          onChange={(date: Date | null) => setExpiry(date)}
          showTimeSelect
          dateFormat="Pp"
          placeholderText="Set expiry (optional)"
          className="bg-transparent text-sm text-gray-400 outline-none"
        />

        <button
          disabled={loading}
          className="bg-white text-black text-sm px-4 py-2 rounded-lg hover:bg-gray-200 transition"
        >
          {loading ? "..." : "Create"}
        </button>
      </form>

      {/* GENERATED LINK */}
      {shortUrl && (
        <div className="mt-6 text-sm text-gray-400">
          <span>Created: </span>
          <a
            href={shortUrl}
            target="_blank"
            className="text-white underline"
          >
            {shortUrl}
          </a>
        </div>
      )}

      {/* LINKS */}
      <div className="mt-10 space-y-3">
        {links.map((link: any) => {
          const isExpired =
            link.expiryDate && new Date() > new Date(link.expiryDate);

          return (
            <div
              key={link._id}
              className="flex justify-between items-center px-4 py-3 border border-gray-800 rounded-lg hover:bg-[#111113] transition"
            >
              {/* LEFT */}
              <div className="flex flex-col">
                <span className="text-xs text-gray-500 break-all">
                  {link.originalUrl}
                </span>

                <a
                  href={getFullUrl(link.shortCode)}
                  target="_blank"
                  className="text-sm text-white"
                >
                  {getFullUrl(link.shortCode)}
                </a>
              </div>

              {/* RIGHT */}
              <div className="flex items-center gap-4 text-xs text-gray-400">
                <span>{link.clicks} clicks</span>

                {link.expiryDate && (
                  <span
                    className={
                      isExpired ? "text-red-400" : "text-green-400"
                    }
                  >
                    {isExpired ? "expired" : "active"}
                  </span>
                )}

                <button
                  onClick={() =>
                    navigator.clipboard.writeText(
                      getFullUrl(link.shortCode)
                    )
                  }
                  className="hover:text-white"
                >
                  copy
                </button>

                <button
                  onClick={() => deleteLink(link._id)}
                  className="text-red-400 hover:text-red-300"
                >
                  delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
)}