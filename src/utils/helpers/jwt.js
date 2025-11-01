import { SignJWT, jwtVerify } from "jose";

const key = new TextEncoder().encode("this is a secret key");

export const encryptJWT = (payload) => {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1d")
    .sign(key);
};

export const decryptJWT = async (token) => {
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch (error) {
    console.error(error);
    return null;
  }
};
