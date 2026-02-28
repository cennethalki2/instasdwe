import { NextResponse } from "next/server";

const RAPID_HOST = process.env.RAPIDAPI_HOST;
const RAPID_KEY = process.env.RAPIDAPI_KEY;
const RAPID_ENDPOINT = process.env.RAPIDAPI_ENDPOINT;

export async function POST(request: Request) {
  const { url } = (await request.json()) as { url?: string };

  if (!url || !url.includes("instagram.com")) {
    return NextResponse.json({ success: false, message: "Please provide a valid Instagram URL." }, { status: 400 });
  }

  if (!RAPID_HOST || !RAPID_KEY || !RAPID_ENDPOINT) {
    return NextResponse.json({
      success: true,
      source: "mock",
      title: "Demo response (RapidAPI env vars missing)",
      thumbnail: "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?auto=format&fit=crop&w=600&q=80",
      media: [
        { type: "mp4", quality: "1080p", url },
        { type: "jpg", quality: "original", url }
      ]
    });
  }

  try {
    const upstream = await fetch(RAPID_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-rapidapi-host": RAPID_HOST,
        "x-rapidapi-key": RAPID_KEY
      },
      body: JSON.stringify({ url }),
      cache: "no-store"
    });

    if (!upstream.ok) {
      const text = await upstream.text();
      return NextResponse.json({ success: false, message: `RapidAPI request failed: ${text}` }, { status: 502 });
    }

    const data = await upstream.json();
    return NextResponse.json({ success: true, ...data });
  } catch {
    return NextResponse.json({ success: false, message: "Unexpected RapidAPI communication error." }, { status: 500 });
  }
}
