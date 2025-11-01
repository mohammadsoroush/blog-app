import apiclient from "../../../constant/axios.interceptor";

export const getUserInfo = async () => {
  return await apiclient.get("/auth/profile", {
    requiresAuth: true,
  });
};
