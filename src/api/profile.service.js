import {
  ChangePasswordAPI,
  ProfileAPI,
  ProfileActivityAPI,
} from "../api/endpoints";
import request from "../api/request";

import { mockProfile } from "../utils/mock/profile";
import { mockProfileActivity } from "../utils/mock/profileActivity";

const USE_MOCK = true;

export const getProfile = async () => {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 400));
    return mockProfile;
  }

  return request({
    url: ProfileAPI,
    method: "GET",
  });
};

export const getProfileActivity = async () => {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 400));
    return mockProfileActivity;
  }

  return request({
    url: ProfileActivityAPI,
    method: "GET",
  });
};

export const changePassword = async (data) => {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 500));
    return { success: true };
  }

  return request({
    url: ChangePasswordAPI,
    method: "POST",
    data,
  });
};
