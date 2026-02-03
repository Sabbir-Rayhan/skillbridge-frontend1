import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

interface TutorProps {
  id: string;
  bio: string;
  hourlyRate: number;
  experience: number;

  categories: {
    id: string;
    name: string;
  }[];
  user: {
    name: string;
    image?: string;
  };
  reviews?: { rating: number }[]; 
}

export function TutorCard({ tutor }: { tutor: TutorProps }) {
 
  const skills = tutor.categories || [];
  
 
  const rating = tutor.reviews && tutor.reviews.length > 0
    ? (tutor.reviews.reduce((acc, curr) => acc + curr.rating, 0) / tutor.reviews.length).toFixed(1)
    : "New";

  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow">
      <CardHeader className="flex flex-row items-center gap-4 pb-2">
        <Avatar className="h-14 w-14">
          <AvatarImage src={tutor.user.image} alt={tutor.user.name} />
          <AvatarFallback>{tutor.user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-bold text-lg">{tutor.user.name}</h3>
          <p className="text-sm text-muted-foreground">{tutor.experience} years experience</p>
        </div>
        <div className="ml-auto flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{rating}</span> 
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 space-y-3">
        <div className="flex flex-wrap gap-1">
          {/* FIXED: Map over 'skills' (which is now categories) and use .name */}
          {skills.map((cat) => (
            <Badge key={cat.id || cat.name} variant="secondary" className="text-xs">
              {cat.name}
            </Badge>
          ))}
        </div>
        <p className="text-sm text-gray-600 line-clamp-3">
          {tutor.bio || "No bio available."}
        </p>
      </CardContent>

      <CardFooter className="flex items-center justify-between border-t pt-4">
        <div>
          <span className="text-lg font-bold text-primary">${tutor.hourlyRate}</span>
          <span className="text-sm text-gray-500">/hr</span>
        </div>
        <Link href={`/tutors/${tutor.id}`}>
          <Button size="sm">View Profile</Button>
        </Link>
      </CardFooter>
    </Card>
  );
}