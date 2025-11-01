// components/forms/SignUpForm.jsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { SignUp } from "../../utils/api/auth/SignUp";
import { useEffect, useState } from "react";
import { isUserAuthenticated } from "../../utils/helpers/authValidation";

const signUpSchema = z.object({
  name: z.string().min(2, "نام باید حداقل 2 کاراکتر باشد"),
  email: z.string().email("ایمیل معتبر وارد کنید"),
  password: z.string().min(6, "رمز عبور باید حداقل 6 کاراکتر باشد"),
  gender: z.enum(["male", "female"], {
    required_error: "جنسیت را انتخاب کنید",
  }),
});

export const SignUpForm = () => {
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
    resolver: zodResolver(signUpSchema),
    mode: "all",
  });

  const onSubmit = async (data) => {
    console.log("data", data);
    const { name, email, password, gender } = data;

    const avatar =
      gender === "male"
        ? "https://avatar.iran.liara.run/public/boy"
        : "https://avatar.iran.liara.run/public/girl";

    const payload = {
      name,
      email,
      password,
      avatar,
    };

    try {
      const response = await SignUp(payload);

      console.log("ثبت‌نام موفق:", response.data);
      toast.success("ثبت‌نام با موفقیت انجام شد!");
      navigate("/login"); // یا هر صفحه‌ای که بخواهی
    } catch (err) {
      console.error("خطا در ثبت‌نام:", err.response?.data || err.message);
      toast.error(err.response?.data?.message || "خطا در ثبت‌نام");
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
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            نام کامل
          </label>
          <input
            id="name"
            type="text"
            placeholder="مثال: علی رضایی"
            {...register("name")}
            className={`w-full px-4 py-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 transition ${
              errors.name
                ? "border-red-500 focus:ring-red-500"
                : "border-slate-300 focus:ring-blue-500"
            }`}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-slate-700 mb-1"
          >
            ایمیل
          </label>
          <input
            id="email"
            type="email"
            placeholder="مثال: ali@mail.com"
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

        {/* Password */}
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
              errors.password
                ? "border-red-500 focus:ring-red-500"
                : "border-slate-300 focus:ring-blue-500"
            }`}
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Gender */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            جنسیت
          </label>
          <div className="flex gap-6">
            <label className="flex items-center space-x-2 space-x-reverse">
              <input
                type="radio"
                value="male"
                {...register("gender")}
                className="w-4 h-4 text-blue-600"
              />
              <span>مرد</span>
            </label>
            <label className="flex items-center space-x-2 space-x-reverse">
              <input
                type="radio"
                value="female"
                {...register("gender")}
                className="w-4 h-4 text-pink-600"
              />
              <span>زن</span>
            </label>
          </div>
          {errors.gender && (
            <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 px-4 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          ثبت‌نام
        </button>
      </form>
      <Link to="/login">اکانت قبلی دارید؟</Link>
    </>
  );
};
