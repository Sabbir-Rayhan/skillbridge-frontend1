"use client";

import { useEffect, useState, Suspense } from "react";
import { getTutors } from "@/actions/tutor.action";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Search, MapPin, Star, Filter } from "lucide-react";
import { useSearchParams, useRouter } from "next/navigation";

// Component that uses searchParams must be wrapped in Suspense
function TutorListContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialSearch = searchParams.get("searchTerm") || "";
  const initialCategory = searchParams.get("category") || "All";

  const [tutors, setTutors] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const [loading, setLoading] = useState(true);

  // Fetch tutors whenever filters change
  const fetchTutors = async () => {
    setLoading(true);
    try {
      const res = await getTutors(searchTerm, category);
      if (res.success) {
        setTutors(res.data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Debounce search or fetch on button click
  useEffect(() => {
    fetchTutors();
    // Update URL without refreshing (optional, for shareable links)
    const params = new URLSearchParams();
    if(searchTerm) params.set("searchTerm", searchTerm);
    if(category && category !== "All") params.set("category", category);
    router.replace(`/tutors?${params.toString()}`, { scroll: false });
  }, [category]); // Re-fetch instantly on category change

  return (
    <div className="container mx-auto px-4 py-8">
      {/* HEADER & FILTERS */}
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold">Find Your Tutor</h1>
          <p className="text-gray-500">Connect with experts in any subject</p>
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
            <Input 
              placeholder="Search by name or bio..." 
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && fetchTutors()}
            />
          </div>

          {/* Category Select */}
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Categories</SelectItem>
              <SelectItem value="Mathematics">Mathematics</SelectItem>
              <SelectItem value="Languages">Languages</SelectItem>
              <SelectItem value="Science">Science</SelectItem>
              <SelectItem value="Programming">Programming</SelectItem>
              <SelectItem value="Music">Music</SelectItem>
            </SelectContent>
          </Select>

          <Button onClick={fetchTutors}>Search</Button>
        </div>
      </div>

      {/* GRID LIST */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {[1,2,3].map(i => <div key={i} className="h-64 bg-gray-100 animate-pulse rounded-xl"></div>)}
        </div>
      ) : tutors.length === 0 ? (
        <div className="text-center py-20">
            <h3 className="text-xl font-semibold">No tutors found</h3>
            <p className="text-gray-500">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tutors.map((tutor) => (
            <Card key={tutor.id} className="hover:shadow-lg transition-shadow border-primary/10">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={tutor.user.image} />
                  <AvatarFallback>{tutor.user.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-bold text-lg leading-none">{tutor.user.name}</h3>
                  <div className="flex gap-1 mt-1">
                     {tutor.categories?.map((cat: any) => (
                         <Badge key={cat.id} variant="secondary" className="text-xs px-1 py-0 h-5">{cat.name}</Badge>
                     ))}
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <p className="text-sm text-gray-600 line-clamp-3 mb-4 min-h-[60px]">
                  {tutor.bio}
                </p>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-medium text-black">
                            {tutor.reviews?.length > 0 ? "4.8" : "New"} 
                        </span>
                        <span className="text-xs">({tutor.reviews?.length || 0})</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>Online</span>
                    </div>
                </div>
              </CardContent>

              <CardFooter className="flex justify-between items-center border-t pt-4 bg-gray-50/50">
                <div>
                    <span className="text-lg font-bold text-primary">${tutor.hourlyRate}</span>
                    <span className="text-xs text-gray-500">/hr</span>
                </div>
                <Link href={`/tutors/${tutor.id}`}>
                    <Button size="sm">View Profile</Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default function TutorsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <TutorListContent />
    </Suspense>
  );
}