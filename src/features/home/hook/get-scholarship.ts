import { useQuery } from "@tanstack/react-query";

export function useGetScholarship() {
  return useQuery({
    queryKey: ["scholarships"],
    queryFn: () => {
      return "Open Scholarship" as const;
    },
  });
}
