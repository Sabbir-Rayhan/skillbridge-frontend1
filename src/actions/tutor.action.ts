"use server";

import { fetchFromAPI } from "@/lib/server-api";

export async function updateTutorProfile(data: any) {
  return await fetchFromAPI("/tutors/profile", {
    method: "POST", 
    body: JSON.stringify(data),
  });
}


export async function getTutorById(id: string) {
  
  return await fetchFromAPI(`/tutors/${id}`, {
    method: "GET",
    cache: "no-store",
  });
}

export async function getTutors(searchTerm: string = "", category: string = "") {
  
  const params = new URLSearchParams();
  if (searchTerm) params.append("searchTerm", searchTerm);
  if (category && category !== "All") params.append("category", category);

  return await fetchFromAPI(`/tutors?${params.toString()}`, {
    method: "GET",
    cache: "no-store",
  });
}

