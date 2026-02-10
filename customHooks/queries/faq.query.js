import { useQuery } from "@tanstack/react-query";
import { faqListFn } from "../../api/functions/faq.list";

export const useFaqQuery = () => {
  return useQuery({
    queryKey: ["FAQ_LIST"],
    queryFn: faqListFn,
  });
};