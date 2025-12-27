import { Link } from "wouter";
import { type Course } from "@shared/routes";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Star } from "lucide-react";

interface CourseCardProps {
  course: Course;
  isEnrolled?: boolean;
}

export function CourseCard({ course, isEnrolled = false }: CourseCardProps) {
  // Format price
  const formatPrice = (price: number) => {
    if (price === 0) return "Free";
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price / 100); // Assuming price is in paise
  };

  const getCategoryColor = (category: string) => {
    switch(category.toLowerCase()) {
      case 'jee mains': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'neet': return 'bg-green-100 text-green-700 border-green-200';
      case 'chemistry': return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <Card className="group relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 border-border/50">
      <div className="aspect-video w-full overflow-hidden bg-muted">
        <img 
          src={course.imageUrl} 
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4">
          <Badge className={`font-semibold ${getCategoryColor(course.category)} border hover:bg-white/90`}>
            {course.category}
          </Badge>
        </div>
      </div>

      <CardHeader className="p-5 pb-0">
        <h3 className="line-clamp-2 text-lg font-bold font-display leading-tight group-hover:text-primary transition-colors">
          {course.title}
        </h3>
      </CardHeader>

      <CardContent className="p-5 py-4 flex-grow">
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {course.description}
        </p>
        
        <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground font-medium">
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            <span>24h Content</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
            <span>4.8 (120)</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0 flex items-center justify-between border-t bg-slate-50/50 p-4">
        <div className="font-bold text-lg text-primary">
          {formatPrice(course.price)}
        </div>
        
        <Link href={`/course/${course.id}`}>
          <Button size="sm" className={isEnrolled ? "bg-green-600 hover:bg-green-700" : ""}>
            {isEnrolled ? "Continue Learning" : "View Details"}
            {!isEnrolled && <ArrowRight className="ml-2 h-4 w-4" />}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
