import { useQuery } from "@tanstack/react-query";
import { advantageListFn } from "../../api/functions/advantage.list";

export const useAdvantageQuery = () => {
  return useQuery({
    queryKey: ["ADVANTAGE_LIST"],
    queryFn: advantageListFn,
  });
};