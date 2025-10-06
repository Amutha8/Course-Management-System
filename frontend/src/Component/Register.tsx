import axios from "axios";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaAddressBook,
  FaAddressCard,
  FaHackerNews,
  FaLock,
  FaMailBulk,
  FaNewspaper,
  FaUniversity,
  FaUser,
} from "react-icons/fa";
const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  email: yup
    .string()
    .email("pls enter valid email")
    .required("Email is required"),
  password: yup
    .string()
    .required()
    .min(4, "Mininum 4 characters is required")
    .max(15, "Enter 15 chrs only"),
  dept: yup.string().required("Department is required"),
  age: yup.string().required("Age is required"),
  rollno: yup.string().required("Rollno is required"),
  phno: yup.number().required("PhoneNumber is required"),
  address: yup.string().required("Address is required"),
});
type FormData = {
  name: string;
  dept: string;
  email: string;
  password: string;
  age: string;
  rollno: string;
  address: string;
  phno: number;
};

const Registration = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      await axios.post("http://localhost:3002/auth/signUp", data);
      alert("Registration successful!");
      navigate("/Login");
    } catch (error) {
      alert("Error registering user");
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
                "url('https://as1.ftcdn.net/v2/jpg/04/62/53/34/1000_F_462533410_e5vMFOmxBGFkB7wDWQDEWyYXDNvvNwqn.jpg')",
            }}
          ></div>
        </motion.div>

        <div className="w-full md:w-1/2 flex items-center justify-center px-4 py-8 md:p-12">
          <div className="w-full  py-12 px-6 rounded-lg shadow-lg bg-gray-100">
            <h2 className="text-3xl font-semibold  mb-8 text-center ">
              Create Account to Start
            </h2>
            <form onSubmit={handleSubmit(onSubmit)} className="grid lg:grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1">
              <div className="relative w-full mb-6">
                <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Enter your name"
                  {...register("name")}
                  className="p-3 pl-10 rounded-md w-full border shadow"
                />
                <p className="text-red-700">{errors.name?.message}</p>
              </div>
              <div className="relative w-full mb-6">
                <FaMailBulk className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Enter your email"
                  className="p-3 pl-10 rounded-md w-full border shadow"
                  {...register("email")}
                />
                <p className="text-red-700">{errors.email?.message}</p>
              </div>
              <div className="relative w-full mb-6">
                <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="password"
                  placeholder="Enter your password"
                  {...register("password")}
                  className="p-3 pl-10 rounded-md w-full border shadow"
                />
                <p className="text-red-700">{errors.password?.message}</p>
              </div>
              <div className="relative w-full mb-6">
                <FaUniversity className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Enter your Department"
                  {...register("dept")}
                  className="p-3 pl-10 rounded-md w-full border shadow"
                />
                <p className="text-red-700">{errors.dept?.message}</p>
              </div>
              <div className="relative w-full mb-6">
                <FaNewspaper className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Enter your rollno"
                  {...register("rollno")}
                  className="p-3 pl-10 rounded-md w-full border shadow"
                />
                <p className="text-red-700">{errors.rollno?.message}</p>
              </div>
              <div className="relative w-full mb-4">
                <FaHackerNews className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Enter your age"
                  {...register("age")}
                  className="p-3 pl-10 rounded-md w-full border shadow"
                />
                <p className="text-red-700">{errors.age?.message}</p>
              </div>
              <div className="relative w-full mb-6">
                <FaAddressBook className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Enter your address"
                  {...register("address")}
                  className="p-3 pl-10 rounded-md w-full border shadow"
                />
                <p className="text-red-700">{errors.address?.message}</p>
              </div>
              <div className="relative w-full mb-6">
                <FaAddressCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  type="text"
                  placeholder="Enter your phonenumber"
                  {...register("phno")}
                  className="p-3 pl-10 rounded-md w-full border shadow"
                />
                <p className="text-red-700">{errors.phno?.message}</p>
              </div>
              <div></div>
              <div className="flex justify-center gap-4">
                <button
                  className="bg-red-700 text-white py-2 w-full rounded mb-4"
                  onClick={() => navigate(-1)}
                >
                  Cancel
                </button>

                <button className="mb-4  text-white w-full py-2 rounded bg-gradient-to-r from-[#2e9ba8] to-[#6dd5ed] hover:from-[#6dd5ed] hover:to-[#2e9ba8] transition-all duration-300 shadow-md hover:shadow-lg">
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Registration;
