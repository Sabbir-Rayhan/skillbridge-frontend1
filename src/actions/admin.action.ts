"use server";

import { fetchFromAPI } from "@/lib/server-api";


export async function getAllUsers() {
  return await fetchFromAPI("/admin/users", {
    method: "GET",
    cache: "no-store",
  });
}


export async function toggleUserStatus(userId: string, status: "active" | "blocked") {
  return await fetchFromAPI(`/admin/users/${userId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}


export async function getAdminStats() {
  return await fetchFromAPI("/admin/stats", {
    method: "GET",
    cache: "no-store",
  });
}