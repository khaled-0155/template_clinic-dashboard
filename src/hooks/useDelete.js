import { useMutation, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";
import request from "../api/request";

const useDelete = (url, refetchKey, options = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) =>
      request({
        url: `${url}/${id}`,
        method: "DELETE",
      }),

    onSuccess: (data, variables, context) => {
      message.success(options.successMessage || "Deleted successfully");

      if (refetchKey) {
        queryClient.invalidateQueries({
          queryKey: Array.isArray(refetchKey) ? refetchKey : [refetchKey],
        });
      }

      options?.onSuccess?.(data, variables, context);
    },

    onError: (error) => {
      const msg =
        error?.response?.data?.message || error?.message || "Delete failed";

      message.error(msg);

      options?.onError?.(error);
    },

    ...options,
  });
};

export default useDelete;
