import { LoginForm } from "../../component/forms/Login";

const Login = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-slate-800 mb-">
          ورود به سیستم
        </h1>
        <p className="text-center text-slate-500 text-sm mb-8">
          لطفا اطلاعات حساب کاربری خود را وارد کنید
        </p>
        <LoginForm />
      </div>
    </div>
  );
};

export default Login;
