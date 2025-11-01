import { create } from "zustand";
import { persist } from "zustand/middleware";
import Cookies from "js-cookie";

const cookieStorage = {
  getItem: (name) => {
    const value = Cookies.get(name);
    return value ? JSON.parse(value) : null;
  },
  setItem: (name, value) => {
    Cookies.set(name, JSON.stringify(value)); 
  },
  removeItem: (name) => {
    Cookies.remove(name);
  },
};

const useStore = create(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,

      setTokens: (data) =>
        set({
          accessToken: data?.access_token,
          refreshToken: data?.refresh_token,
        }),

      clearTokens: () => set({ accessToken: null, refreshToken: null }),
    }),
    {
      name: "credential", 
      storage: cookieStorage, 
    }
  )
);

export default useStore;
