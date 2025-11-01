// 📁 constant/axios.interceptor.js
import axios from "axios";
import { getCookie, setCookie } from "../utils/helpers/cookies";
import { newRefreshTokenApi } from "../utils/api/auth/NewRefreshToken";
import Cookies from "js-cookie";

const getRefreshToken = async () => {
  const cookie = await getCookie("credential");
  return cookie?.state?.refreshToken;
};

const apiclient = axios.create({
  baseURL: "https://api.escuelajs.co/api/v1",
});

apiclient.interceptors.request.use(
  async (config) => {
    if (config.requiresAuth) {
      const cookie = Cookies.get("credential");
      const parsed = cookie ? JSON.parse(cookie) : null; 
      const token = parsed?.state?.accessToken;
      console.log("access tokenددد:", token);

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiclient.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;
    console.log("error:", error);

    if (originalRequest.url.includes("/auth/refresh-token")) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      console.log("unAuthorize");
      originalRequest._retry = true;

      try {
        const refreshToken = await getRefreshToken();

        const response = await newRefreshTokenApi({
          refreshToken: refreshToken,
        });

        const newAccessToken = response?.data?.access_token;
        const newRefreshToken = response?.data?.refresh_token;

        const lastCookie = await getCookie("credential");
        const newCookie = {
          ...lastCookie,
          access_token: newAccessToken,
          refresh_token: newRefreshToken,
        };

        await setCookie("credential", newCookie);

        // apiclient.defaults.headers.Authorization = `Bearer ${newAccessToken}`;
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        return apiclient(originalRequest);
      } catch (err) {
        console.error("Refresh token failed:", err);

        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);

export default apiclient;
