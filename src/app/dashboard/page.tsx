"use client";

import { useEffect, useState } from "react";
import { getMyBookings } from "@/actions/booking.actions";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { Loader2, Calendar, Clock, Video, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function StudentDashboard() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const res = await getMyBookings();
        if (res.success) setBookings(res.data);
      } catch (error) {
        console.error("Failed to load bookings");
      } finally {
        setLoading(false);
      }
    };
    loadBookings();
  }, []);

  if (loading) return <div className="flex justify-center mt-20"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Learning Dashboard</h1>
        <Link href="/tutors">
          <Button>Find New Tutor</Button>
        </Link>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-16 border-2 border-dashed rounded-xl bg-gray-50">
          <h2 className="text-xl font-semibold mb-2">No sessions booked yet</h2>
          <p className="text-gray-500 mb-6">Start your learning journey today.</p>
          <Link href="/tutors">
             <Button variant="outline">Browse Tutors</Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Calendar className="w-5 h-5" /> Your Scheduled Sessions
          </h2>
          
          {bookings.map((booking) => (
            <Card key={booking.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
                
                {/* Date Box */}
                <div className="bg-blue-50 text-blue-700 p-4 rounded-lg text-center min-w-[100px]">
                  <div className="text-sm font-bold uppercase">{format(new Date(booking.startTime), "MMM")}</div>
                  <div className="text-3xl font-bold">{format(new Date(booking.startTime), "dd")}</div>
                  <div className="text-xs">{format(new Date(booking.startTime), "EEE")}</div>
                </div>

                {/* Tutor Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                     <Avatar>
                        <AvatarImage src={booking.tutor.user.image} />
                        <AvatarFallback>{booking.tutor.user.name[0]}</AvatarFallback>
                     </Avatar>
                     <div>
                        <h3 className="font-bold text-lg">{booking.tutor.user.name}</h3>
                        <p className="text-sm text-gray-500">Tutor Session</p>
                     </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
                     <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {format(new Date(booking.startTime), "hh:mm a")} - {format(new Date(booking.endTime), "hh:mm a")}
                     </div>
                  </div>
                </div>

                {/* Status & Action */}
                <div className="flex flex-col items-end gap-3 min-w-[140px]">
                   {booking.status === "pending" && (
                     <Badge variant="outline" className="border-yellow-500 text-yellow-600 bg-yellow-50 px-3 py-1">
                        Pending Approval
                     </Badge>
                   )}
                   {booking.status === "confirmed" && (
                     <>
                        <Badge className="bg-green-600 px-3 py-1">Confirmed</Badge>
                        <Button size="sm" variant="outline" className="w-full">
                            <Video className="w-4 h-4 mr-2" /> Join Call
                        </Button>
                     </>
                   )}
                   {booking.status === "cancelled" && (
                     <Badge variant="destructive" className="px-3 py-1">Cancelled</Badge>
                   )}
                </div>

              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}