import request from "../api/request";
import { APP_CONFIG } from "../appConfig";
import useCustomMutation from "./useCustomMutation";
import useCustomQuery from "./useCustomQuery";

const DUMMY_MODE = APP_CONFIG.USE_MOCK_API;

/* =========================
   LOGIN
========================= */

export const useLogin = () => {
  return useCustomMutation(
    async (data) => {
      if (DUMMY_MODE) {
        // simulate API delay
        await new Promise((res) => setTimeout(res, 800));

        return {
          token: "dummy-token",
          user: {
            id: 1,
            name: "John Doe",
            email: data.email,
            role: "Admin",
          },
        };
      }

      // 🔥 real API (later)
      return request({
        url: "/auth/login",
        method: "POST",
        data,
      });
    },
    {
      successMessage: "Login successful",
      onSuccess: (data) => {
        localStorage.setItem("accessToken", data.token);

        // 🔥 store user for dummy mode
        if (data.user) {
          localStorage.setItem("user", JSON.stringify(data.user));
        }
      },
    },
  );
};

/* =========================
   GET PROFILE
========================= */
export const useProfile = (options = {}) => {
  return useCustomQuery(
    ["profile"],
    async () => {
      if (DUMMY_MODE) {
        await new Promise((res) => setTimeout(res, 300));

        const user = localStorage.getItem("user");

        if (!user) throw new Error("No user");

        return JSON.parse(user);
      }

      return request({
        url: "/auth/me",
      });
    },
    {
      retry: false,
      ...options,
    },
  );
};

/* =========================
   REQUEST RESET
========================= */
export const useRequestReset = () => {
  return useCustomMutation((data) =>
    request({
      url: "/auth/request-reset",
      method: "POST",
      data,
    }),
  );
};

/* =========================
   RESET PASSWORD
========================= */
export const useResetPassword = () => {
  return useCustomMutation((data) =>
    request({
      url: "/auth/reset-password",
      method: "POST",
      data,
    }),
  );
};

/* =========================
   ACCEPT INVITE
========================= */
export const useAcceptInvite = () => {
  return useCustomMutation((data) =>
    request({
      url: "/auth/accept-invite",
      method: "POST",
      data,
    }),
  );
};

/* =========================
   LOGOUT (no mutation needed)
========================= */
export const logout = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("user");
  window.location.href = "/auth/login";
};
