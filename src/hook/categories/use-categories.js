import { getCategories } from "@/api/categories/categories-api";
import { useQuery } from "@tanstack/react-query";

function useCategories() {
  return useQuery({
    queryKey: ["categories"],

    queryFn: getCategories,
  });
}
export default useCategories;
