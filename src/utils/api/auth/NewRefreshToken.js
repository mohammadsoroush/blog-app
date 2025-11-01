import apiclient from "../../../constant/axios.interceptor";

export const newRefreshTokenApi = async (data) => {
  try {
    return await apiclient.post("/auth/refresh-token", data);
  } catch (err) {
    console.log(err);
    // await removeCookie("credential");
    // if (typeof window !== "undefined") window.location.href = "/login";
  }
};
