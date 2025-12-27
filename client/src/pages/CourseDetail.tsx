import { useParams, useLocation } from "wouter";
import { useCourse, useEnroll } from "@/hooks/use-courses";
import { useAuth } from "@/hooks/use-auth";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Loader2, 
  CheckCircle2, 
  PlayCircle, 
  FileText, 
  Clock, 
  BarChart, 
  ShieldCheck,
  Lock
} from "lucide-react";
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from "react";

export default function CourseDetail() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { data: course, isLoading, error } = useCourse(Number(id));
  const { user } = useAuth();
  const enrollMutation = useEnroll();
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);

  const handleEnrollClick = () => {
    if (!user) {
      setLocation("/login");
      return;
    }

    if (course?.price && course.price > 0) {
      setShowPaymentDialog(true);
    } else {
      enrollMutation.mutate(Number(id));
    }
  };

  const handlePaymentConfirm = () => {
    enrollMutation.mutate(Number(id));
    setShowPaymentDialog(false);
  };

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="flex h-screen w-full flex-col items-center justify-center text-center">
        <h1 className="text-2xl font-bold">Course not found</h1>
        <Button className="mt-4" onClick={() => setLocation("/")}>Go Home</Button>
      </div>
    );
  }

  const isFree = course.price === 0;
  const features = [
    "Full lifetime access",
    "Access on mobile and TV",
    "Certificate of completion",
    "24/7 Support access"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container-width py-12">
        <div className="grid gap-12 lg:grid-cols-3">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="secondary" className="px-3 py-1">{course.category}</Badge>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="mr-1 h-3 w-3" /> Last updated recently
                </div>
              </div>
              
              <h1 className="text-3xl font-bold font-display tracking-tight sm:text-4xl md:text-5xl">
                {course.title}
              </h1>
              
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                {course.description}
              </p>
            </div>

            <div className="rounded-xl border bg-card p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-4">What you'll learn</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                    <span className="text-sm">Comprehensive mastery of key concepts and problem solving techniques</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold">Course Content</h3>
              <div className="rounded-lg border divide-y">
                {[1, 2, 3].map((section) => (
                  <div key={section} className="p-4 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold flex items-center gap-2">
                        <span className="bg-primary/10 text-primary w-6 h-6 rounded flex items-center justify-center text-xs">
                          {section}
                        </span>
                        Section {section}: Introduction
                      </h4>
                      <span className="text-xs text-muted-foreground">3 lectures • 45m</span>
                    </div>
                    <div className="space-y-2 pl-8">
                      <div className="flex items-center justify-between text-sm py-1">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <PlayCircle className="h-4 w-4" />
                          <span>Video Lecture 1</span>
                        </div>
                        <Lock className="h-3 w-3 text-muted-foreground/50" />
                      </div>
                      <div className="flex items-center justify-between text-sm py-1">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <FileText className="h-4 w-4" />
                          <span>Study Material</span>
                        </div>
                        <Lock className="h-3 w-3 text-muted-foreground/50" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border bg-card shadow-lg overflow-hidden">
              <div className="aspect-video w-full relative group">
                <img 
                  src={course.imageUrl} 
                  alt={course.title} 
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  <PlayCircle className="h-16 w-16 text-white" />
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-primary">
                      {isFree ? "Free" : `₹${course.price / 100}`}
                    </span>
                    {!isFree && (
                      <span className="text-sm text-muted-foreground line-through">
                        ₹{(course.price / 100) * 1.5}
                      </span>
                    )}
                  </div>
                  {isFree && <span className="text-sm text-green-600 font-medium">100% Off for limited time!</span>}
                </div>

                <Button 
                  size="lg" 
                  className="w-full text-base font-semibold shadow-lg shadow-primary/20"
                  onClick={handleEnrollClick}
                  disabled={enrollMutation.isPending}
                >
                  {enrollMutation.isPending 
                    ? "Enrolling..." 
                    : isFree ? "Enroll Now (Free)" : "Buy Now"
                  }
                </Button>

                <div className="text-xs text-center text-muted-foreground">
                  30-Day Money-Back Guarantee
                </div>

                <Separator />

                <div className="space-y-3">
                  <h4 className="font-semibold text-sm">This course includes:</h4>
                  {features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      <AlertDialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Complete Purchase</AlertDialogTitle>
            <AlertDialogDescription>
              This is a mock payment flow. In a real application, you would be redirected to a payment gateway like Stripe or Razorpay.
              
              <div className="mt-4 p-4 bg-slate-50 rounded-lg border">
                <div className="flex justify-between items-center font-medium">
                  <span>{course.title}</span>
                  <span>₹{course.price / 100}</span>
                </div>
                <div className="mt-2 text-xs text-muted-foreground">
                  Category: {course.category}
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handlePaymentConfirm} className="bg-green-600 hover:bg-green-700">
              Confirm Payment
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
