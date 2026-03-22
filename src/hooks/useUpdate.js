import { useMutation, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";
import request from "../api/request";

const useUpdate = (url, refetchKey, options = {}) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) =>
      request({
        url: `${url}/${id}`,
        method: "PUT",
        data,
      }),

    onSuccess: (data, variables, context) => {
      message.success(options.successMessage || "Updated successfully");

      if (refetchKey) {
        queryClient.invalidateQueries({
          queryKey: Array.isArray(refetchKey) ? refetchKey : [refetchKey],
        });
      }

      options?.onSuccess?.(data, variables, context);
    },

    onError: (error) => {
      const msg =
        error?.response?.data?.message || error?.message || "Update failed";

      message.error(msg);

      options?.onError?.(error);
    },

    ...options,
  });
};

export default useUpdate;
