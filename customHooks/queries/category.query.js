import { useQuery } from "@tanstack/react-query";
import { categoryListFn } from "../../api/functions/categories.list";

export const useCategoryListQuery = () => {
  return useQuery({
    queryKey: ["CATEGORY_LIST"],
    queryFn: categoryListFn,
  });
};