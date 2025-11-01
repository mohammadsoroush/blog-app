import { useEffect } from "react";
// import { getCookie, setCookie } from "../utils/helpers/cookies";
import useStore from "../store";
import "react-toastify/dist/ReactToastify.css";

import { RouterProvider } from "react-router-dom";
import router from "../constant/router.jsx";
import { ToastContainer } from "react-toastify";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false },
  },
});

const Authorize = ({ children }) => {
  const { setTokens } = useStore();

  useEffect(() => {
    const readCookies = async () => {
      // await setCookie("credential", {
      //   access_token: "fsdfsdfsdggg",
      //   refresh_token: "2121212",
      // });
      // const result = await getCookie("credential");
      // setTokens(result);
      // console.log("Tokens from cookie:", result);
    };

    readCookies();
  }, [setTokens]);

  return <>{children}</>;
};

export const Provider = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Authorize>
        <RouterProvider router={router} />
        <ToastContainer />
      </Authorize>
    </QueryClientProvider>
  );
};
