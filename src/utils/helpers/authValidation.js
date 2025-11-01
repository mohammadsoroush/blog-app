import Cookies from "js-cookie";
import { removeCookie } from "./cookies";

export const isUserAuthenticated = () => {
  try {
    const authStorage = Cookies.get("credential");

    if (!authStorage) return false;

    const parsedStorage = JSON.parse(authStorage);
    const accessToken = parsedStorage?.state?.accessToken;
    console.log("acccressss token:", accessToken);
    if (!accessToken) {
      Cookies.remove("credential");
      return false;
    }

    return true;
  } catch (error) {
    console.error("Error validating authentication:", error);
    Cookies.remove("credential");
    return false;
  }
};

export const clearAllAuthData = async () => {
  try {
    await removeCookie("credential");

    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
  } catch (error) {
    console.error("Error clearing auth data:", error);
  }
};
