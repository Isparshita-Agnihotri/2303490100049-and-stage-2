import axios from "axios";

const api = axios.create({
  baseURL:
    "http://4.224.186.213/evaluation-service",
});

export const getNotifications = async (
  page = 1,
  limit = 10,
  type = ""
) => {
  const response = await api.get(
    "/notifications",
    {
      params: {
        page,
        limit,
        notification_type:
          type || undefined,
      },
    }
  );

  return response.data.notifications;
};