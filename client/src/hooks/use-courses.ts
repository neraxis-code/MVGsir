import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type Course, type Enrollment } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useCourses(category?: string) {
  return useQuery({
    queryKey: [api.courses.list.path, category],
    queryFn: async () => {
      const url = category 
        ? `${api.courses.list.path}?category=${encodeURIComponent(category)}`
        : api.courses.list.path;
      
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch courses");
      return await res.json() as Course[];
    },
  });
}

export function useCourse(id: number) {
  return useQuery({
    queryKey: [api.courses.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.courses.get.path, { id });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch course");
      return await res.json() as Course;
    },
    enabled: !!id,
  });
}

export function useMyCourses() {
  return useQuery({
    queryKey: [api.courses.myCourses.path],
    queryFn: async () => {
      const res = await fetch(api.courses.myCourses.path);
      if (res.status === 401) return []; // Handle unauthorized gracefully
      if (!res.ok) throw new Error("Failed to fetch my courses");
      return await res.json() as (Course & { enrolledAt: string })[];
    },
  });
}

export function useEnroll() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (courseId: number) => {
      const url = buildUrl(api.courses.enroll.path, { id: courseId });
      const res = await fetch(url, { method: "POST" });
      
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to enroll");
      }
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.courses.myCourses.path] });
      toast({
        title: "Success!",
        description: "You have successfully enrolled in the course.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Enrollment Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
