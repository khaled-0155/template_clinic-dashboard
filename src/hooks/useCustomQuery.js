import { useQuery } from "@tanstack/react-query";

const useCustomQuery = (queryKey, queryFn, options = {}) => {
  return useQuery({
    queryKey,
    queryFn,
    refetchOnWindowFocus: false,
    ...options,
  });
};

export default useCustomQuery;
