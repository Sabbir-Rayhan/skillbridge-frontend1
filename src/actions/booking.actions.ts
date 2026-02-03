"use server";


import { fetchFromAPI } from "@/lib/server-api"; 

export async function createBooking(data: { tutorId: string; startTime: string; endTime: string }) {
  return await fetchFromAPI("/bookings", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function getTutorBookings() {
  return await fetchFromAPI("/bookings/tutor", {
    method: "GET",
    cache: "no-store",
  });
}

export async function updateBookingStatus(bookingId: string, status: "confirmed" | "cancelled") {
  return await fetchFromAPI(`/bookings/${bookingId}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}


export async function getMyBookings() {
  return await fetchFromAPI("/bookings/my-bookings", { 
    method: "GET",
    cache: "no-store",
  });
}


