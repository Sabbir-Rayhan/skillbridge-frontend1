"use client";

import { useEffect, useState } from "react";
//import { getTutorBookings, updateBookingStatus } from "@/actions/booking.action";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";
import { Check, X, Calendar, Clock } from "lucide-react";
import { format } from "date-fns";
import { getTutorBookings,updateBookingStatus } from "@/actions/booking.actions";

export default function TeachingSchedulePage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSchedule = async () => {
    try {
      const res = await getTutorBookings();
      if (res.success) setBookings(res.data);
    } catch (error) {
      toast.error("Failed to load schedule");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedule();
  }, []);

  const handleStatus = async (id: string, status: "confirmed" | "cancelled") => {
    try {
        await updateBookingStatus(id, status);
        toast.success(status === "confirmed" ? "Class Confirmed!" : "Request Rejected");
        fetchSchedule(); // Refresh list
    } catch (e) {
        toast.error("Action failed");
    }
  };

  if (loading) return <div className="p-8 text-center">Loading schedule...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <Calendar className="w-6 h-6 text-primary" />
        Teaching Schedule
      </h1>
      
      {bookings.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border">
            <p className="text-gray-500">No class requests yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <Card key={booking.id} className="overflow-hidden">
              <CardContent className="p-0 flex flex-col md:flex-row">
                
                {/* Left: Time Banner */}
                <div className={`w-full md:w-32 flex flex-col items-center justify-center p-4 text-white
                    ${booking.status === 'confirmed' ? 'bg-green-600' : 
                      booking.status === 'cancelled' ? 'bg-red-500' : 'bg-blue-600'}`}>
                    <span className="text-sm font-medium opacity-90">{format(new Date(booking.startTime), "MMM")}</span>
                    <span className="text-3xl font-bold">{format(new Date(booking.startTime), "dd")}</span>
                    <span className="text-sm opacity-90">{format(new Date(booking.startTime), "hh:mm a")}</span>
                </div>

                {/* Right: Details */}
                <div className="flex-1 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                            <AvatarImage src={booking.student.image} />
                            <AvatarFallback>S</AvatarFallback>
                        </Avatar>
                        <div>
                            <h3 className="font-bold text-lg">{booking.student.name}</h3>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <Clock className="w-4 h-4" />
                                <span>1 Hour Session</span>
                            </div>
                            <p className="text-xs text-gray-400 mt-1">Student Email: {booking.student.email}</p>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                        {booking.status === "pending" && (
                            <>
                                <Button size="sm" variant="outline" className="border-red-200 text-red-600 hover:bg-red-50"
                                    onClick={() => handleStatus(booking.id, "cancelled")}>
                                    <X className="w-4 h-4 mr-1" /> Reject
                                </Button>
                                <Button size="sm" className="bg-green-600 hover:bg-green-700"
                                    onClick={() => handleStatus(booking.id, "confirmed")}>
                                    <Check className="w-4 h-4 mr-1" /> Accept
                                </Button>
                            </>
                        )}
                        {booking.status === "confirmed" && (
                            <Badge className="bg-green-100 text-green-800 text-sm px-3 py-1">
                                Confirmed
                            </Badge>
                        )}
                        {booking.status === "cancelled" && (
                            <Badge variant="destructive" className="text-sm px-3 py-1">
                                Cancelled
                            </Badge>
                        )}
                    </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}