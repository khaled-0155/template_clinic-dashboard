import { useQuery } from "@tanstack/react-query";
import { message } from "antd";
import request from "../api/request";
import { APP_CONFIG } from "../appConfig";
import { mockRegistry } from "../utils/mock/mockRegistry";

const useGet = (queryKey, url, options) => {
  return useQuery({
    queryKey,

    queryFn: async () => {
      if (APP_CONFIG.USE_MOCK_API) {
        const mockData = mockRegistry[url];

        if (mockData) {
          await new Promise((r) => setTimeout(r, 400));
          return mockData;
        }
      }

      return request({
        url,
        method: "GET",
      });
    },

    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,

    staleTime: Infinity,
    gcTime: Infinity,

    onError: (error) => {
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to fetch data";

      message.error(msg);
    },

    ...options,
  });
};

export default useGet;
