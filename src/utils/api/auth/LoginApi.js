import apiclient from "../../../constant/axios.interceptor";

export const LogIn = async (data) => {
  return await apiclient.post("/auth/login", data);
};
