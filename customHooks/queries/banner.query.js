import { useQuery } from "@tanstack/react-query";
import { bannerListFn } from "../../api/functions/banner.list";

export const useBannerQuery = () => {
  return useQuery({
    queryKey: ["BANNER_LIST"],
    queryFn: bannerListFn,
  });
};