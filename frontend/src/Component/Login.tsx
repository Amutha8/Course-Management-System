import { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { AuthenticationContext } from "./Authcontext";
import { ToastContainer, toast } from "react-toastify";
import { FaLock, FaMailBulk } from "react-icons/fa";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { motion } from "framer-motion";

const schema = yup.object().shape({
  email: yup
    .string()
    .email("Please enter a valid email")
    .required("Email is required"),
  password: yup.string().required("Password is required"),
});

type FormData = {
  email: string;
  password: string;
};

export const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const authContext = useContext(AuthenticationContext);
  const navigate = useNavigate();

  if (!authContext) return <p>Please log in.</p>;
  const { login } = authContext;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const showSuccessToast = () => {
    toast.success("Login Successfully", {
      position: "top-center",
      autoClose: 3000,
      theme: "colored",
    });
  };

  const showErrorToast = () => {
    toast.error("Invalid username or password", {
      position: "top-center",
      autoClose: 3000,
    });
  };

  const onSubmit = async (data: FormData) => {
    try {
      const response = await axios.post(
        "http://localhost:3002/auth/login",
        data,
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (!response.data) {
        throw new Error(response.data.message || "Invalid credentials");
      }
      login(response.data.user, response.data.token);
      console.log(response.data);

      showSuccessToast();
      if (response.data.user.role == "admin") navigate("/Admindashboard");
      else navigate("/Home");
    } catch (error: any) {
      console.error("Login Error:", error.message);
      alert("Login failed. Please try again.");
      showErrorToast();
    }
  };

  return (
    <>
      <div className="w-screen min-h-screen flex flex-col md:flex-row">
        <motion.div
          className="w-full md:w-1/2"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="h-64 md:h-full bg-cover bg-center flex flex-col justify-center text-white p-6 "
            style={{
              backgroundImage:
                "url('https://as1.ftcdn.net/v2/jpg/05/01/90/38/1000_F_501903811_pA3IGrb7DgwZeFfb3WY5GxtjgVinOMpm.jpg')",
            }}
          >
         </div>
        </motion.div>

        <div className="w-full md:w-1/2 flex items-center justify-center px-4 py-8 md:p-12">
          <div className="w-full ">
            <h2 className="text-2xl text-[#2e9ba8] font-bold mb-3 text-center">
              Welcome back!!
            </h2>
            <h4 className="text-xl text-[#2e9ba8] font-semibold mb-5 text-center">
              Let's login to your account
            </h4>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="relative w-full mb-6">
                <FaMailBulk className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="email"
                  placeholder="Enter Email"
                  {...register("email")}
                  className="p-4 pl-10 rounded-md w-full border shadow"
                />
                <p className="text-red-700">{errors.email?.message}</p>
              </div>
              <div className="relative w-full mb-4">
                <div className="relative w-full">
                  <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                  <input
                    type={showPassword ? "text" : "password"}
                    {...register("password")}
                    placeholder="Enter Password"
                    className="p-4 pl-10 rounded-md w-full border shadow"
                  />
                  <span
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-700"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? (
                      <FaEye size={20} />
                    ) : (
                      <FaEyeSlash size={20} />
                    )}
                  </span>
                </div>
                <p className="text-red-700">{errors.password?.message}</p>
              </div>

              <div className="flex items-center mb-4">
                <input type="checkbox" className="mr-2" />
                <span className="text-sm">Remember me</span>
              </div>

              <button className="mb-4 bg-blue-500 text-white w-full py-2 rounded bg-gradient-to-r from-[#2e9ba8] to-[#6dd5ed] hover:from-[#6dd5ed] hover:to-[#2e9ba8] transition-all duration-300 shadow-md hover:shadow-lg">
                Login
              </button>
            </form>
            <button
              className="border border-[#2e9ba8] text-[#2e9ba8] w-full py-2 rounded hover:bg-blue-100 transition-all"
              onClick={() => navigate("/Register")}
            >
              Create Account
            </button>
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};
