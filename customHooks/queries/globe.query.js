import { useQuery } from "@tanstack/react-query";
import { globeListFn } from "../../api/functions/globe.list";

export const useGlobeQuery = () => {
  return useQuery({
    queryKey: ["GLOBE_LIST"],
    queryFn: globeListFn,
  });
};