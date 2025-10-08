import React from "react";
import { useForm } from "react-hook-form";
// import { useNavigate } from "react-router-dom";
import { useLoginMutation } from "../../redux/features/auth/auth.api";
import { toast } from "react-toastify";



const Login  = () => {
  const { register, handleSubmit } = useForm();
  const [login, { isLoading, isError, error }] = useLoginMutation();
//   const navigate = useNavigate();

const onSubmit = async (data) => {
  console.log("Login form data:", data);
  try {
    const result = await login(data).unwrap();
    console.log("Login success:", result);
    localStorage.setItem("token", result?.token);
    toast.success("login successfully")
    // navigate("/dashboard");
  } catch (err) {
    console.error("Login failed:", err);
  }
};


  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              {...register("email", { required: true })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              {...register("password", { required: true })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
              placeholder="Enter your password"
            />
          </div>

          {isError && (
            <p className="text-red-500 text-sm text-center">
              {(error )?.data?.message || "Invalid credentials"}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center text-sm mt-4 text-gray-600">
          Don’t have an account?{" "}
          <a href="/register" className="text-blue-600 hover:underline">
            Register
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
