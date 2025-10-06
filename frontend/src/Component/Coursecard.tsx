import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthenticationContext } from "./Authcontext";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Navigation } from "./Navigation";
import { Navigationn } from "./Navigationn";
import {
  FaBolt,
  FaClock,
  FaLanguage,
  FaMailBulk,
  FaStar,
} from "react-icons/fa";
import InnerBanner from "./courseBanner";

const Coursecard = () => {
  interface Course {
    _id: string;
    image: string;
    title: string;
    author: string;
    description: string;
    price: number;
  }

  interface Enrollment {
    userId: string;
    email: string;
    courseid: string[];
  }

  const navigate = useNavigate();
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const userId = JSON.parse(localStorage.getItem("user") || "{}")._id;

  const authContext = useContext(AuthenticationContext);
  if (!authContext) return <p>Please log in.</p>;
  const { user } = authContext;

  const [desc, setDesc] = useState<String>("");
  const [title, setTitle] = useState<String>("");
  const [searchText, setSearchText] = useState("");
  const [courseid, setcourseid] = useState<string>("");
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [showdesc, setShowdesc] = useState(false);

  const progressValue = 0;

  useEffect(() => {
    axios
      .get("http://localhost:3002/course")
      .then((res) => setCourses(res.data))
      .catch((err) => console.error("Error fetching courses:", err));

    axios
      .get("http://localhost:3002/enroll/getEnrollUser")
      .then((res) => setEnrollments(res.data))
      .catch((err) => console.error("Error fetching enrollments:", err));
  }, []);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3002/course/search?q=${searchText}`
        );
        setCourses(res.data);
      } catch (err) {
        console.error("Error searching courses:", err);
      }
    };
    fetchCourses();
  }, [searchText]);

  const displayedCourses = courses;

  useEffect(() => {
    if (!userId) return;

    axios
      .get(`http://localhost:3002/enroll/getUser/${userId}`)
      .then((res) => {
        const enrolledCourseIds = res.data.courseid;
        const filteredCourses = courses.filter((course) =>
          enrolledCourseIds.includes(course._id)
        );
        setEnrolledCourses(filteredCourses);
      })
      .catch((err) => console.error("Error fetching enrolled courses:", err));
  }, [userId, courses]);

  const handleclick = (_id: string) => {
    setcourseid(_id);
  };

  const handleEnroll = async () => {
    if (!userId) {
      toast.warn("You must log in to enroll");
      navigate("/Login");
      return;
    }
    try {
      const email = user;
      const existingEnrollment = enrollments.find(
        (enroll) => enroll.userId === userId
      );

      if (existingEnrollment) {
        await axios.put(`http://localhost:3002/enroll/${userId}`, {
          courseid: [...existingEnrollment.courseid, courseid],
        });
      } else {
        await axios.post("http://localhost:3002/enroll/userEnroll", {
          userId,
          email,
          courseid: [courseid],
        });
      }

      let includeProgress = { userId, courseid, progressValue };
      await axios.post(
        "http://localhost:3002/progress-track/PostProgress",
        includeProgress
      );
      setShowdesc(false);
      toast.success("Course enrolled successfully!");
    } catch (error) {
      console.error("Enrollment error:", error);
      toast.error("Error in enrollment");
    }
  };

  return (
    <>
      {!user ? <Navigation /> : <Navigationn />}
      <div className="bg-[#ecf0f2]">
        <InnerBanner
          course_name={"Explore Our Courses"}
          description={
            "Unlock your full potential with expertly crafted courses designed to elevate your skills and accelerate your career. Gain practical knowledge and hands-on experience to confidently achieve your professional goals."
          }
        />
        <div className="max-w-7xl min-h-[320px] mx-auto px-4 sm:px-6 lg: py-12 flex flex-col lg:flex-row items-start lg:items-center gap-y-10 lg:gap-x-16">
          <div className="flex-shrink-0 w-full lg:w-1/2">
            <p className="text-base font-semibold text-gray-700 uppercase tracking-wide mb-2">
              Course Program
            </p>
            <h2 className="font-bold text-4xl md:text-5xl text-gray-900">
              All Available Courses
            </h2>
          </div>
          <div className="hidden lg:block w-0.5 h-24 bg-orange-400"></div>
          <div className="block lg:hidden w-full h-0.5 bg-orange-400 my-4"></div>

          <div className="w-full lg:w-1/2">
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Find the courses that you want to learn
            </p>
            <div className="mt-6 flex w-full">
              <div className="flex justify-between w-2/3 shadow-md p-2 rounded-3xl bg-white">
                <input
                  type="text"
                  className="outline-none px-2 text-black "
                  placeholder="Search..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
                <img
                  src="./images/search.png"
                  alt="Search"
                  className="w-6 h-6"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto flex mt-5 justify-center py-6 bg-[#ecf0f2]">
          <div className="w-full px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {displayedCourses.length === 0 ? (
                <p className="text-center text-xl text-gray-500 mt-10 col-span-full">
                  No Results Found.
                </p>
              ) : (
                displayedCourses.map((course, index) => (
                  <div
                    key={index}
                    className="bg-white shadow-lg rounded-2xl overflow-hidden flex flex-col border border-gray-100 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:border-gray-200"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={course.image}
                        className="w-full h-36 object-cover transition-transform duration-500 hover:scale-110"
                        alt={course.title}
                      />
                      <p className="absolute top-3 right-3 bg-yellow-500 text-xs px-3 py-1 text-white font-semibold rounded-full shadow-md">
                        Price : ${course.price}
                      </p>
                    </div>

                    <div className="px-5 py-4 flex flex-col flex-grow">
                      <h4 className="font-semibold text-md mb-2 text-gray-800">
                        {course.title}
                      </h4>
                      <div className="flex justify-between items-center">
                        <p className="text-red-700 font-semibold text-sm">
                          {course.author}
                        </p>
                        <div className="flex gap-1 items-center text-gray-600 hover:text-gray-800 transition-colors cursor-pointer">
                          <a
                            href="https://mail.google.com/"
                            className="text-sm underline"
                          >
                            Share
                          </a>
                          <FaMailBulk className="text-red-400 text-xl" />
                        </div>
                      </div>
                      <div className="flex justify-between mt-3 text-gray-700">
                        <div className="flex gap-1 items-center">
                          <FaLanguage className="text-[#2e9ba8] text-xl" />
                          <p className="text-sm">English</p>
                        </div>
                        <div className="flex gap-1 items-center">
                          <FaStar className="text-[#2e9ba8] text-lg" />
                          <p className="text-sm">Reviews</p>
                        </div>
                      </div>
                      <div className="flex justify-between my-3 text-gray-700">
                        <div className="flex gap-1 items-center">
                          <FaClock className="text-[#2e9ba8] text-lg" />
                          <p className="text-sm">2 hours</p>
                        </div>
                        <div className="flex gap-1 items-center">
                          <FaBolt className="text-[#2e9ba8] text-lg" />
                          <p className="text-sm">2 credit</p>
                        </div>
                      </div>

                      {enrolledCourses.some(
                        (enrolled) => enrolled._id === course._id
                      ) ? (
                        <button className="w-full rounded-lg font-semibold text-[#2e9ba8] p-2 mt-auto cursor-not-allowed border border-2 border-[#2e9ba8]">
                          Already Enrolled
                        </button>
                      ) : (
                        <button
                          className="w-full rounded-lg font-bold text-white p-2 mt-auto bg-gradient-to-r from-[#2e9ba8] to-[#6dd5ed] hover:from-[#6dd5ed] hover:to-[#2e9ba8] transition-all duration-300 shadow-md hover:shadow-lg"
                          onClick={() => {
                            if (user) {
                              handleclick(course._id);
                              setShowdesc(true);
                              setTitle(course.title);
                              setDesc(course.description);
                            } else {
                              setShowModal(true);
                            }
                          }}
                        >
                          Enroll
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {showModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
              <div className="w-80 rounded-2xl bg-white text-gray-700 font-bold text-center p-6">
                <p className="mb-2">You have to login before enrolling.</p>
                <p>Please login to continue</p>
                <p className="mt-2">Happy Learning!!</p>
                <div className="flex gap-x-3 justify-center mt-4">
                  <button
                    className="px-3 py-2 bg-red-700 text-white font-semibold rounded-md hover:bg-red-500"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="px-3 py-2 bg-gradient-to-r from-[#2e9ba8] to-[#6dd5ed] hover:from-[#6dd5ed] hover:to-[#2e9ba8] transition-all duration-300 shadow-md hover:shadow-lg text-white font-semibold rounded-md "
                    onClick={() => navigate("/Login")}
                  >
                    Login
                  </button>
                </div>
              </div>
            </div>
          )}

          {showdesc && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
              <div className="w-[50%] rounded-2xl bg-white mx-4 p-6">
                <h3 className="text-center mb-3 font-semibold">{title}</h3>
                <p className="px-6 py-1 text-center">{desc}</p>
                <div className="flex gap-x-3 justify-center mt-4">
                  <button
                    className="px-3 py-2 bg-red-700 text-white font-semibold rounded-md hover:bg-red-500"
                    onClick={() => setShowdesc(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="px-3 py-2 bg-gradient-to-r from-[#2e9ba8] to-[#6dd5ed] hover:from-[#6dd5ed] hover:to-[#2e9ba8] transition-all duration-300 shadow-md hover:shadow-lg text-white font-semibold rounded-md "
                    onClick={() => handleEnroll()}
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <ToastContainer />
    </>
  );
};

export default Coursecard;
