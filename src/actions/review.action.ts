"use server";
import { fetchFromAPI } from "@/lib/server-api";

export async function createReview(data: { tutorId: string; rating: number; comment: string }) {
  return await fetchFromAPI("/reviews", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function getTutorReviews(tutorId: string) {
  return await fetchFromAPI(`/reviews/${tutorId}`, {
    method: "GET",
    cache: "no-store",
  });
}