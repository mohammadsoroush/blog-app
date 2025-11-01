import apiclient from "../../../constant/axios.interceptor";

export const SignUp = async (data) => {
  return await apiclient.post("/users/", data);
};
