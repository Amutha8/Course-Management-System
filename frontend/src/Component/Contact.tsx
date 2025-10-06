import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { FaFacebookF, FaWhatsapp, FaLinkedinIn } from "react-icons/fa";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

export const Contact = () => {
  const schema = yup.object().shape({
    firstname: yup.string().required("FirstName is required"),
    lastname: yup.string().required("LastName is required"),
    email: yup
      .string()
      .email("pls enter valid email")
      .required("Email is required"),
    message: yup.string().required("Message is required"),
  });
  type FormData = {
    firstname: string;
    lastname: string;
    email: string;
    message: string;
  };
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      await axios.post("http://localhost:3002/contact/CreateQuery", data);
      showSuccessToast();
      reset();
    } catch (error) {
      showErrorToast();
    }
  };
  const showSuccessToast = () => {
    toast.success("Feedback Successfully", {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "colored",
    });
  };

  const showErrorToast = () => {
    toast.error("Something went wrong", {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "colored",
    });
  };
  return (
    <>
      <div className="bg-white ">
        <div className="max-w-7xl py-8 mx-auto justify-around px-6 grid grid-cols-1 lg:grid-cols-2 items-center">
          {/* Contact Information */}
          <div className="">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">
              Contact Us
            </h2>
            <p className="text-gray-600 mb-6">
              Got a question or feedback? We’re here to help! Reach out via
              email, phone, or the form — we’ll respond within 24 hours.
            </p>

            <div className="space-y-2 mb-6">
              <p className="text-gray-700 font-medium">📧 info@coursera.com</p>
              <p className="text-gray-700 font-medium">📞 9876543142</p>
              <p className="text-gray-600 mb-4">
                Our support team is available{" "}
                <strong>Mon–Fri, 9:00 AM – 6:00 PM</strong>.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex gap-x-4">
              <div className="bg-white shadow-md rounded-full p-4 border flex justify-center items-center h-16 w-16 hover:scale-110 hover:shadow-lg transition">
                <p className="text-4xl text-blue-600">
                  <FaFacebookF />
                </p>
              </div>
              <div className="bg-white shadow-md rounded-full p-4 border flex justify-center items-center h-16 w-16 hover:scale-110 hover:shadow-lg transition">
                <p className="text-green-500 text-4xl">
                  <FaWhatsapp />
                </p>
              </div>
              <div className="bg-white shadow-md rounded-full p-4 border flex justify-center items-center h-16 w-16 hover:scale-110 hover:shadow-lg transition">
                <p className="text-blue-600 text-4xl">
                  <FaLinkedinIn />
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="py-3">
            <form
              className="rounded-lg p-5 flex flex-col gap-4 shadow-md border "
              onSubmit={handleSubmit(onSubmit)}
            >
              <input
                type="text"
                placeholder="First Name"
                {...register("firstname")}
                className="border p-3 shadow-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <p className="text-red-500 text-sm">
                {errors.firstname?.message}
              </p>

              <input
                type="text"
                placeholder="Your Email"
                {...register("email")}
                className="border p-3 shadow-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <p className="text-red-500 text-sm">{errors.email?.message}</p>

              <textarea
                placeholder="Enter your query here..."
                {...register("message")}
                className="border p-3 shadow-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              ></textarea>
              <p className="text-red-500 text-sm">{errors.message?.message}</p>

              <button className="w-full rounded-full bg-gradient-to-r from-[#2e9ba8] to-[#38cfd9] hover:from-[#38cfd9] hover:to-[#2e9ba8] text-white font-semibold p-2 shadow-md transition-all duration-300 hover:scale-105">
                Submit
              </button>
            </form>
          </div>
        </div>

        <ToastContainer />
      </div>
    </>
  );
};
