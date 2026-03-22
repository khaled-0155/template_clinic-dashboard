import { useMutation } from "@tanstack/react-query";
import { message } from "antd";
import request from "../api/request";

const useCreate = (url, options = {}) => {
  return useMutation({
    mutationFn: (data) =>
      request({
        url,
        method: "POST",
        data,
      }),

    onSuccess: () => {
      message.success("Created successfully");
    },

    onError: () => {
      message.error("Something went wrong");
    },

    ...options,
  });
};

export default useCreate;

/**
const createPatient = useCreate("/patients")
createPatient.mutate(data)
 */
