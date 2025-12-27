import { Navbar } from "@/components/Navbar";
import { useMyCourses } from "@/hooks/use-courses";
import { useAuth } from "@/hooks/use-auth";
import { CourseCard } from "@/components/CourseCard";
import { Loader2, BookOpen, GraduationCap, Clock } from "lucide-react";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const { user, isLoading: authLoading } = useAuth();
  const { data: myCourses, isLoading: coursesLoading } = useMyCourses();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!authLoading && !user) {
      setLocation("/login");
    }
  }, [user, authLoading, setLocation]);

  if (authLoading || coursesLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      
      <main className="container-width py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-bold font-display text-slate-900">My Dashboard</h1>
          <p className="mt-2 text-muted-foreground">
            Welcome back, {user.username}. Continue your learning journey.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">{myCourses?.length || 0}</div>
              <div className="text-sm text-muted-foreground">Enrolled Courses</div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">0</div>
              <div className="text-sm text-muted-foreground">Certificates Earned</div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center gap-4">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <div className="text-2xl font-bold">0h</div>
              <div className="text-sm text-muted-foreground">Hours Learned</div>
            </div>
          </div>
        </div>

        <h2 className="text-xl font-bold mb-6">My Courses</h2>

        {!myCourses || myCourses.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border shadow-sm">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
              <BookOpen className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-slate-900">No courses yet</h3>
            <p className="mt-2 text-muted-foreground max-w-sm mx-auto mb-6">
              You haven't enrolled in any courses yet. Browse our catalog to find your first course.
            </p>
            <Button onClick={() => setLocation("/")}>
              Browse Courses
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {myCourses.map((course) => (
              <CourseCard key={course.id} course={course} isEnrolled={true} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
