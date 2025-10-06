import { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FaBookOpen,
  FaChalkboardTeacher,
  FaGraduationCap,
  FaMailBulk,
  FaPlay,
  FaStar,
} from "react-icons/fa";
import { FaLanguage, FaBolt, FaClock } from "react-icons/fa";
import { Contact } from "./Contact";
import { Banner } from "./Banner";
import { motion } from "framer-motion";

export const Home = () => {
  interface Course {
    _id: string;
    image: string;
    title: string;
    author: string;
    description: string;
    price: number;
  }

  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get("http://localhost:3002/course");
        setCourses(response.data);
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    fetchCourses();
  }, []);
  const showAll = false;
  const displayedCourses = showAll ? courses : courses.slice(0, 4);

  return (
    <>
      <Banner />
      <div className="bg-[#ecf0f2] bg-opacity-85 overflow-x-hidden">
        <div className="max-w-7xl mx-auto flex flex-col justify-center md:flex-row items-center md:items-start gap-10 py-16 ">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 flex flex-col items-center gap-6"
          >
            <img
              src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Online Learning 1"
              className="w-78 h-48 object-cover rounded-xl shadow-md"
            />
            <img
              src="https://images.pexels.com/photos/3183145/pexels-photo-3183145.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Online Learning 2"
              className="w-78 h-48 object-cover rounded-xl  shadow-md"
            />
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <h2 className="text-3xl font-bold mb-8 text-gray-800">
              Benefits From Our Online Learning
            </h2>

            {[
              {
                icon: (
                  <FaGraduationCap className="text-purple-600 text-2xl mt-1" />
                ),
                title: "Online Degrees",
                desc: "Learn from Anywhere. Flexible, Accredited Online Programs Advance Your Career With Respected Online Degrees.",
              },
              {
                icon: <FaBookOpen className="text-pink-500 text-2xl mt-1" />,
                title: "Short Courses",
                desc: "Boost Your Skills Quickly. Practical Learning in Weeks. Learn Fast, Grow Faster Short Courses.",
              },
              {
                icon: (
                  <FaChalkboardTeacher className="text-purple-500 text-2xl mt-1" />
                ),
                title: "Training From Experts",
                desc: "Master Skills with Expert Guidance from the Best in the Field. Learn From Industry Leaders. Hands-On Expertise.",
              },
              {
                icon: <FaPlay className="text-pink-500 text-2xl mt-1" />,
                title: "1.2k Video Courses",
                desc: "Visual Learning Made Easy. Interactive Video Courses for You. Learn Anytime, Anywhere. Engaging Lessons.",
              },
            ].map((item, index) => (
              <div className="flex gap-4 items-start mb-5" key={index}>
                {item.icon}
                <div>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <h3 className="mt-4 underline flex justify-center text-gray-600 font-semibold text-4xl">
          Popular Courses
        </h3>

        <div className="mt-8 px-5 max-w-7xl mx-auto py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {displayedCourses.map((course, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-2xl flex flex-col transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:bg-gray-100"
              >
                <img
                  src={course.image}
                  className="w-full h-32 rounded-t-2xl object-cover"
                  alt={course.title}
                />

                <div className="p-4 flex flex-col flex-grow">
                  <h4 className="font-semibold text-lg">{course.title}</h4>

                  <div className="flex justify-between mt-1">
                    <p className="text-red-700">{course.author}</p>
                  </div>

                  <div className="flex justify-between mt-2">
                    <div className="flex gap-1 items-center">
                      <a href="https://mail.google.com/">
                        <p>Share</p>
                      </a>
                      <FaMailBulk className="text-red-400 text-2xl p-1" />
                    </div>
                    <p className="bg-yellow-500 text-sm px-2 py-1 text-white font-semibold rounded-md">
                      Price: ${course.price}
                    </p>
                  </div>

                  <div className="flex justify-between mt-3">
                    <div className="flex gap-1 items-center">
                      <FaLanguage className="text-green-400 text-2xl p-1" />
                      <p>English</p>
                    </div>
                    <div className="flex gap-1 items-center">
                      <FaStar className="text-green-400 text-2xl p-1" />
                      <p>Reviews</p>
                    </div>
                  </div>

                  <div className="flex justify-between my-3">
                    <div className="flex gap-1 items-center">
                      <FaClock className="text-green-400 text-2xl p-1" />
                      <p>2 hours</p>
                    </div>
                    <div className="flex gap-1 items-center">
                      <FaBolt className="text-green-400 text-2xl p-1" />
                      <p>2 credit</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ToastContainer />
      <Contact />
    </>
  );
};
