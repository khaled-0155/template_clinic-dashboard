import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 10000,
});

const request = async ({ url, method = "GET", data, params }) => {
  const response = await api({
    url,
    method,
    data,
    params,
  });

  return response.data;
};

export default request;
