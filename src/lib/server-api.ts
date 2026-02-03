"use server"; // This ensures this code runs on the Next.js server

import { cookies } from "next/headers";

// The Base URL of your Express Backend
const API_URL = process.env.NEXT_PUBLIC_API_URL; 

export async function fetchFromAPI(endpoint: string, options: RequestInit = {}) {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("better-auth.session_token"); // BetterAuth cookie

  // Default headers
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...((options.headers as Record<string, string>) || {}),
  };

  // If we have a session cookie, pass it to the Express Backend
  if (sessionCookie) {
    headers["Cookie"] = `better-auth.session_token=${sessionCookie.value}`;
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
    cache: "no-store", // Ensure we always get fresh data (critical for dynamic apps)
  });

  if (!res.ok) {
    // We can handle errors gracefully here
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || "Something went wrong");
  }

  return res.json();
}