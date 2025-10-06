import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";
import {
  FaAddressBook,
  FaAddressCard,
  FaHackerNews,
  FaMailBulk,
  FaNewspaper,
  FaUniversity,
  FaUser,
} from "react-icons/fa";
import { motion } from "framer-motion";

type FormData = {
  name: string;
  dept: string;
  email: string;
  age: string;
  rollno: string;
  address: string;
  phno: string;
};

const Profile = () => {
  const navigate = useNavigate();
  const userId = JSON.parse(localStorage.getItem("user") || "{}")._id;
  const [profileData, setProfileData] = useState<FormData>({
    name: "",
    dept: "",
    email: "",
    age: "",
    rollno: "",
    address: "",
    phno: "",
  });

  useEffect(() => {
    if (userId) {
      axios
        .get(`http://localhost:3002/auth/getProfile/${userId}`)
        .then((res) => {
          setProfileData(res.data);
          console.log("Fetched profile:", res.data);
        })
        .catch((err) => console.log(err));
    }
  }, [userId]);

  const handleChange = (field: keyof FormData, value: string) => {
    setProfileData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    await axios
      .put(`http://localhost:3002/auth/${userId}`, profileData)
      .then(() => toast.success("Profile Updated Successfully"))
      .catch(() => toast.error("Error in Updating Profile"));
  };

  return (
    <div className="w-screen min-h-screen flex flex-col md:flex-row">
      <ToastContainer position="top-center" autoClose={2000} />

      {/* Left Image Section */}
      <motion.div
        className="w-full md:w-1/2"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div
          className="h-64 md:h-full bg-cover bg-center flex flex-col justify-center text-white p-6"
          style={{
            backgroundImage:
              "url('https://as1.ftcdn.net/v2/jpg/04/10/22/00/1000_F_410220065_1ysNKpHHdDiBykDtu0zWboZ0MmxL36mv.jpg')",
          }}
        ></div>
      </motion.div>

      {/* Form Section */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-4 py-8 md:p-12">
        <div className="w-full py-12 px-6 rounded-lg shadow-lg bg-gray-50">
          <h2 className="text-3xl font-semibold mb-8 text-center">
            Edit Your Profile
          </h2>

          <form className="grid lg:grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1">
            <div className="relative w-full mb-6">
              <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Enter your name"
                value={profileData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="p-3 pl-10 rounded-md w-full border shadow"
              />
            </div>
            <div className="relative w-full mb-6">
              <FaMailBulk className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Enter your email"
                value={profileData.email}
                disabled
                className="p-3 pl-10 rounded-md w-full border shadow"
              />
            </div>

            <div className="relative w-full mb-6">
              <FaUniversity className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Enter your Department"
                value={profileData.dept}
                onChange={(e) => handleChange("dept", e.target.value)}
                className="p-3 pl-10 rounded-md w-full border shadow"
              />
            </div>

            <div className="relative w-full mb-6">
              <FaNewspaper className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Enter your rollno"
                value={profileData.rollno}
                onChange={(e) => handleChange("rollno", e.target.value)}
                className="p-3 pl-10 rounded-md w-full border shadow"
              />
            </div>

            <div className="relative w-full mb-4">
              <FaHackerNews className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Enter your age"
                value={profileData.age}
                onChange={(e) => handleChange("age", e.target.value)}
                className="p-3 pl-10 rounded-md w-full border shadow"
              />
            </div>

            <div className="relative w-full mb-6">
              <FaAddressBook className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Enter your address"
                value={profileData.address}
                onChange={(e) => handleChange("address", e.target.value)}
                className="p-3 pl-10 rounded-md w-full border shadow"
              />
            </div>

            <div className="relative w-full mb-6">
              <FaAddressCard className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Enter your phone number"
                value={profileData.phno}
                onChange={(e) => handleChange("phno", e.target.value)}
                className="p-3 pl-10 rounded-md w-full border shadow"
              />
            </div>

            <div></div>
            <button
              className="bg-red-700 text-white px-4 py-2 rounded"
              onClick={(e) => {
                e.preventDefault();
                navigate(-1);
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-gradient-to-r from-[#2e9ba8] to-[#6dd5ed] hover:from-[#6dd5ed] hover:to-[#2e9ba8] transition-all duration-300 shadow-md hover:shadow-lg text-white"
              onClick={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
            >
              Update
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
