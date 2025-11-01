// component/forms/Login.jsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { LogIn } from "../../utils/api/auth/LoginApi";
import { toast } from "react-toastify";
import useStore from "../../store";
import { setCookie } from "../../utils/helpers/cookies";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { isUserAuthenticated } from "../../utils/helpers/authValidation";

const loginSchema = z.object({
  email: z.string().email("ایمیل معتبر وارد کنید"),
  password: z.string().min(1, "رمز عبور باید حداقل 6 کاراکتر باشد"),
});

export const LoginForm = () => {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = () => {
      try {
        setIsCheckingAuth(true);
        
        // Check if user is properly authenticated from Zustand store
        const isValidAuth = isUserAuthenticated();
        
        if (isValidAuth) {
          console.log("User is already logged in, redirecting to dashboard");
          navigate("/dashboard");
          return;
        }
      } catch (error) {
        console.error("Error checking authentication:", error);
      } finally {
        setIsCheckingAuth(false);
      }
    };

    checkAuth();
  }, [navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "all",
  });

  const onSubmit = async (data) => {
    const { setTokens } = useStore.getState();

    try {
      const response = await LogIn(data);
      console.log("ورود موفق:", response?.data);

      // ابتدا کوکی ذخیره می‌کنیم
      await setCookie("credential", {
        access_token: response.data.access_token,
        refresh_token: response.data.refresh_token,
      });

      const { getCookie } = await import("../../utils/helpers/cookies");
      const credential = await getCookie("credential");
      
      if (credential) {
        setTokens({
          access_token: credential.access_token,
          refresh_token: credential.refresh_token,
        });
      }

      console.log("Zustand state:", useStore.getState());
      toast.success("ورود موفق");
      navigate("/dashboard");
    } catch (err) {
      console.error("خطا در ورود:", err.response?.data?.message || err.message);
    }
  };
  // Show loading state while checking authentication
  if (isCheckingAuth) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-slate-600">در حال بررسی وضعیت ورود...</div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          نام کاربری
        </label>
        <input
          id="email"
          type="email"
          placeholder="مثال: john@mail.com"
          {...register("email")}
          className={`w-full px-4 py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 transition ${
            errors.email
              ? "border-red-500 focus:ring-red-500"
              : "border-slate-300 focus:ring-blue-500"
          }`}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          رمز عبور
        </label>
        <input
          id="password"
          type="password"
          placeholder="••••••••"
          {...register("password")}
          className={`w-full px-4 py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 transition ${
            errors.username
              ? "border-red-500 focus:ring-red-500"
              : "border-slate-300 focus:ring-blue-500"
          }`}
        />
        {errors.password && (
          <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        ورود
      </button>

      <div className="text-center mt-4">
        <a
          href="#"
          className="text-sm text-blue-600 hover:text-blue-800 transition"
        >
          رمز عبور خود را فراموش کرده‌اید؟
        </a>
      </div>
    </form>
  );
};
