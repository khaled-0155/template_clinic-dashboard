import { useMutation } from "@tanstack/react-query";
import { message } from "antd";

const useCustomMutation = (mutationFn, options = {}) => {
  return useMutation({
    mutationFn,

    onSuccess: (data, variables, context) => {
      if (options.successMessage) {
        message.success(options.successMessage);
      }

      options?.onSuccess?.(data, variables, context);
    },

    onError: (error) => {
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        options.errorMessage ||
        "Something went wrong";

      message.error(msg);

      options?.onError?.(error);
    },

    ...options,
  });
};

export default useCustomMutation;
