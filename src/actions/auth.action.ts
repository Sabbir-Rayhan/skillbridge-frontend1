"use server";

import { fetchFromAPI } from "@/lib/server-api";


export async function getUserProfile() {
  return await fetchFromAPI("/auth/me");
}

