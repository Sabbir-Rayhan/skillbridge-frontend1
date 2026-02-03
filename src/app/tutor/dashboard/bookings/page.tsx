"use client";
// ... similar imports as Tutor page but use getMyBookings
import { getMyBookings } from "@/actions/booking.actions";

export default function StudentBookings() {
   // ... Use getMyBookings() to fetch
   // Display list. Status is READ-ONLY for students.
   // Show <Badge>{booking.status}</Badge>
   return (
       // ... Render list
       <div>My Learning Schedule</div>
   )
}