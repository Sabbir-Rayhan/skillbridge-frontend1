"use client";

import { useEffect, useState, use } from "react";
import { getTutorById } from "@/actions/tutor.action";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Star, MapPin, Clock, Loader2, Globe } from "lucide-react";
import { BookingModal } from "@/components/tutors/BookingModal";
import { ReviewModal } from "@/components/tutors/ReviewModal";
import { toast } from "sonner";
import { format } from "date-fns";

// NOTE: Ensure your folder structure for ReviewModal matches the import above

export default function TutorDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  
  const [tutor, setTutor] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTutor = async () => {
      try {
        const res = await getTutorById(resolvedParams.id);
        if (res.success) {
          setTutor(res.data);
        } else {
          toast.error("Tutor not found");
        }
      } catch (error) {
        console.error(error);
        toast.error("Error loading profile");
      } finally {
        setLoading(false);
      }
    };
    loadTutor();
  }, [resolvedParams.id]);

  if (loading) return (
    <div className="flex h-[60vh] items-center justify-center">
      <Loader2 className="animate-spin h-8 w-8 text-primary" />
    </div>
  );

  if (!tutor) return <div className="text-center mt-20 text-xl font-semibold text-gray-500">Tutor not found</div>;

  // Calculate Average Rating
  const reviews = tutor.reviews || [];
  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc: number, curr: any) => acc + curr.rating, 0) / reviews.length).toFixed(1) 
    : "New";

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Profile & Reviews */}
        <div className="md:col-span-2 space-y-8">
          
          {/* Header Info */}
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <Avatar className="w-24 h-24 border-4 border-white shadow-lg shrink-0">
                <AvatarImage src={tutor.user.image} className="object-cover" />
                <AvatarFallback className="text-2xl">{tutor.user.name[0]}</AvatarFallback>
            </Avatar>
            <div className="space-y-2">
                <h1 className="text-3xl font-bold">{tutor.user.name}</h1>
                <div className="flex items-center gap-2 text-muted-foreground flex-wrap">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold text-foreground">{averageRating}</span>
                    <span className="text-sm">({reviews.length} reviews)</span>
                  </div>
                  <span>•</span>
                  <span>{tutor.experience} Years Experience</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                    {tutor.categories?.map((cat: any) => (
                        <Badge key={cat.id} variant="secondary" className="px-3 py-1">{cat.name}</Badge>
                    ))}
                </div>
            </div>
          </div>

          <Separator />

          {/* About Section */}
          <section>
            <h2 className="text-xl font-semibold mb-3">About Me</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                {tutor.bio}
            </p>
          </section>

          {/* Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <div className="bg-blue-50 p-4 rounded-lg flex gap-3 items-start text-blue-800">
                 <Clock className="w-5 h-5 mt-0.5 shrink-0" />
                 <div>
                    <h3 className="font-semibold">Availability</h3>
                    <p className="text-sm mt-1">{tutor.availability || "Flexible schedule"}</p>
                 </div>
             </div>
             <div className="bg-green-50 p-4 rounded-lg flex gap-3 items-start text-green-800">
                 <Globe className="w-5 h-5 mt-0.5 shrink-0" />
                 <div>
                    <h3 className="font-semibold">Languages</h3>
                    <p className="text-sm mt-1">English (Native), Spanish (Basic)</p>
                 </div>
             </div>
          </div>

          {/* REVIEWS SECTION */}
          <section className="pt-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                Student Reviews
                <Badge variant="outline" className="rounded-full ml-2">{reviews.length}</Badge>
              </h2>
              {/* Ensure ReviewModal is imported or commented out if not ready */}
              <ReviewModal tutorId={tutor.id} /> 
            </div>

            {reviews.length === 0 ? (
              <Card className="bg-gray-50 border-dashed">
                <CardContent className="py-10 text-center text-gray-500 italic">
                  No reviews yet. Be the first to share your experience!
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {reviews.map((review: any) => (
                  <div key={review.id} className="border-b pb-6 last:border-0">
                    <div className="flex items-center gap-3 mb-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={review.student.image} />
                        <AvatarFallback>{review.student.name?.[0] || "S"}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold">{review.student.name}</div>
                        <div className="text-xs text-gray-500">
                          {format(new Date(review.createdAt), "MMM dd, yyyy")}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-0.5 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}`} 
                          />
                        ))}
                    </div>

                    <p className="text-gray-700 leading-snug">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* RIGHT COLUMN: Sticky Booking Card */}
        <div className="md:col-span-1">
            <Card className="sticky top-24 shadow-xl border-primary/10 overflow-hidden">
                <div className="bg-primary h-2 w-full" />
                <CardContent className="p-6 space-y-6">
                    <div className="text-center">
                        <span className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Hourly Rate</span>
                        <div className="text-4xl font-bold text-primary mt-1">${tutor.hourlyRate}</div>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-3 text-sm text-gray-600">
                        <div className="flex items-center gap-3">
                            <div className="bg-gray-100 p-2 rounded-full"><Clock className="w-4 h-4 text-primary" /></div>
                            <span>50 minute session</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="bg-gray-100 p-2 rounded-full"><MapPin className="w-4 h-4 text-primary" /></div>
                            <span>Online via Virtual Classroom</span>
                        </div>
                    </div>

                    <BookingModal 
                        tutorId={tutor.id} 
                        hourlyRate={tutor.hourlyRate} 
                        tutorName={tutor.user.name} 
                    />
                    
                    <div className="pt-2">
                      <p className="text-[10px] text-center text-gray-400 leading-tight">
                        Secure payments & 100% Satisfaction Guarantee. <br/>Cancel up to 24h before.
                      </p>
                    </div>
                </CardContent>
            </Card>
        </div>

      </div>
    </div>
  );
}