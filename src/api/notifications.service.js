import { NotificationsAPI } from "../api/endpoints";
import { mockNotifications } from "../utils/mock/notifications";

const USE_MOCK = true;

export const getNotifications = async () => {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 400));
    return mockNotifications;
  }

  return request({
    url: NotificationsAPI,
    method: "GET",
  });
};
