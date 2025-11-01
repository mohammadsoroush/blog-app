import { decryptJWT, encryptJWT } from "./jwt";
import Cookies from "js-cookie";

export const setCookie = async (key, data) => {
  Cookies.set(key, await encryptJWT(data));
};

export const getCookie = async (key) => {
  const cookie = Cookies.get(key);
  if (!cookie) return null;
  const decrypted = await decryptJWT(cookie);
  return decrypted;
};

export const removeCookie = async (key) => {
  Cookies.remove(key);
};
