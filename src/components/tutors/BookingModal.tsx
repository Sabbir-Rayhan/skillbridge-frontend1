"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar"; 
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { createBooking } from "@/actions/booking.actions"; // Import the server action

export function BookingModal({ tutorId, hourlyRate, tutorName }: { tutorId: string, hourlyRate: number, tutorName: string }) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string>("");
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleBooking = async () => {
    if (!date || !time) {
      toast.error("Please select both a date and time");
      return;
    }

    setLoading(true);
    try {
      // 1. Combine Date and Time into a single Date object
      const startDateTime = new Date(date);
      const [hours, minutes] = time.split(":").map(Number);
      startDateTime.setHours(hours, minutes, 0, 0);

      // 2. Calculate End Time (1 hour later)
      const endDateTime = new Date(startDateTime);
      endDateTime.setHours(hours + 1);

      // 3. Call Server Action
      const result = await createBooking({ 
        tutorId, 
        startTime: startDateTime.toISOString(), 
        endTime: endDateTime.toISOString() 
      });
      
      if (result.success) {
        toast.success("Booking request sent successfully!");
        setIsOpen(false);
        router.push("/dashboard"); // Redirect to dashboard to see the booking
      } else {
        toast.error(result.message || "Failed to book session");
      }
    } catch (error) {
      console.error(error);
      toast.error("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="w-full text-lg font-semibold shadow-md hover:shadow-lg transition-all">
          Book Session (${hourlyRate}/hr)
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Book a session with {tutorName}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-5 py-4">
          
          {/* Date Picker */}
          <div className="flex flex-col gap-2">
            <Label>Select Date</Label>
            <div className="border rounded-md p-2 flex justify-center bg-slate-50">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(date) => date < new Date(new Date().setHours(0,0,0,0))} // Disable past dates
                    className="rounded-md border bg-white shadow-sm"
                    initialFocus
                />
            </div>
          </div>

          {/* Time Picker */}
          <div className="flex flex-col gap-2">
            <Label>Select Time</Label>
            <Select onValueChange={setTime}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Pick a time slot" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="09:00">09:00 AM</SelectItem>
                <SelectItem value="10:00">10:00 AM</SelectItem>
                <SelectItem value="11:00">11:00 AM</SelectItem>
                <SelectItem value="13:00">01:00 PM</SelectItem>
                <SelectItem value="14:00">02:00 PM</SelectItem>
                <SelectItem value="15:00">03:00 PM</SelectItem>
                <SelectItem value="16:00">04:00 PM</SelectItem>
                <SelectItem value="17:00">05:00 PM</SelectItem>
              </SelectContent>
            </Select>
          </div>

        </div>
        <Button onClick={handleBooking} disabled={loading || !date || !time} className="w-full">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Confirming...
            </>
          ) : (
            "Confirm Booking"
          )}
        </Button>
      </DialogContent>
    </Dialog>
  );
}