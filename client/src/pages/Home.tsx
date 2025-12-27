import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { CourseCard } from "@/components/CourseCard";
import { useCourses } from "@/hooks/use-courses";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Search, BookOpen, Atom, Stethoscope } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const { data: courses, isLoading, error } = useCourses(
    selectedCategory === "all" ? undefined : selectedCategory
  );

  const categories = [
    { id: "all", label: "All Courses", icon: BookOpen },
    { id: "JEE Mains", label: "JEE Mains", icon: Atom },
    { id: "NEET", label: "NEET", icon: Stethoscope },
    { id: "Chemistry", label: "Chemistry", icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background py-20 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/40 via-background to-background"></div>
        <div className="container-width relative">
          <div className="mx-auto max-w-3xl text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl font-display"
            >
              Master Your <span className="text-primary">Future</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 text-lg leading-8 text-muted-foreground"
            >
              Premium coaching for JEE Mains, NEET, and Chemistry. 
              Learn from the best educators with structured courses designed for your success.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 flex items-center justify-center gap-x-4"
            >
              <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all hover:-translate-y-0.5">
                Start Learning
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                View Syllabus
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Course Catalog */}
      <section className="py-16">
        <div className="container-width">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Featured Courses</h2>
              <p className="mt-2 text-muted-foreground">Select a category to filter courses</p>
            </div>
            
            <Tabs 
              defaultValue="all" 
              className="w-full md:w-auto"
              onValueChange={setSelectedCategory}
            >
              <TabsList className="grid w-full grid-cols-4 md:w-[400px]">
                {categories.map((cat) => (
                  <TabsTrigger key={cat.id} value={cat.id} className="text-xs sm:text-sm">
                    <span className="hidden sm:inline">{cat.label}</span>
                    <span className="sm:hidden">{cat.label.split(' ')[0]}</span>
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          <div className="mt-12">
            {isLoading ? (
              <div className="flex h-64 w-full items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : error ? (
              <div className="flex h-64 w-full flex-col items-center justify-center text-center">
                <p className="text-lg font-medium text-destructive">Something went wrong</p>
                <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                  Try again
                </Button>
              </div>
            ) : courses?.length === 0 ? (
              <div className="flex h-64 w-full flex-col items-center justify-center text-center">
                <p className="text-lg font-medium text-muted-foreground">No courses found in this category</p>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              >
                {courses?.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-12">
        <div className="container-width">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center space-x-2">
              <div className="rounded-lg bg-primary p-2 text-primary-foreground">
                <BookOpen className="h-5 w-5" />
              </div>
              <span className="font-display text-xl font-bold text-foreground">
                MVG Academy
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} MVG Academy. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
