import { useState, useEffect, useContext } from "react";
import { AuthenticationContext } from "./Authcontext";
import axios from "axios";
import { FaLanguage, FaBolt, FaClock, FaMailBulk } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { GiDiploma, GiPartyPopper, GiGraduateCap } from "react-icons/gi";

import { Navigationn } from "./Navigationn";

interface Course {
  _id: string;
  image: string;
  title: string;
  author: string;
  description: string;
  price: number;
}
interface Progress {
  _id: string;
  userid: string;
  courseid: string;
  progressValue: number;
}
export const Dashboard = () => {
  const navigate = useNavigate();
  const authContext = useContext(AuthenticationContext);
  if (!authContext) return <p>Please log in.</p>;

  const { user } = authContext;
  const name = JSON.parse(localStorage.getItem("user") || "{}").name;
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrolledCourses, setEnrolledCourses] = useState<Course[]>([]);
  const [myProgress, setMyProgress] = useState<Progress[]>([]);
  const userId = JSON.parse(localStorage.getItem("user") || "{}")._id;

  useEffect(() => {
    if (userId) {
      axios
        .get(`http://localhost:3002/progress-track/user-progress/${userId}`)
        .then((res) => {
          setMyProgress(Array.isArray(res.data) ? res.data : [res.data]);
        })
        .catch((err) => console.log(err));
    }
  }, [userId]);

  useEffect(() => {
    axios
      .get("http://localhost:3002/course")
      .then((res) => setCourses(res.data))
      .catch((err) => console.log(err));
  }, []);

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

  return (
    <>
      <Navigationn />
      <div className="bg-[#ecf0f2]">
        <div className="flex max-w-7xl mx-auto">
          <div className="flex border m-6 bg-white  shadow-md rounded-xl lg:w-1/2  md:w-full sm:w-full">
            <div className="my-auto mx-5  text-gray-800">
              <div className="flex gap-2">
                <p className="text-gray-900 font-bold text-xl">Hiii {name}</p>
                <p className="text-yellow-400 text-2xl mb-2">
                  <GiPartyPopper />
                </p>
              </div>

              <p className="text-gray-600">
                Discover courses, track progress and achieve your learning goods
                seamlessly
              </p>
            </div>
            <div className="px-4">
              <img
                src="https://img.freepik.com/free-psd/3d-nft-icon-developer-male-illustration_629802-6.jpg?ga=GA1.1.905505182.1741925232"
                alt=""
                className="w-60 my-auto h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 w-1/2 m-6">
            <div className="bg-white rounded-2xl shadow-md p-8 border">
              <p className="text-8xl">
                <GiDiploma className="m-auto p-2  text-gray-700" />
              </p>
              <p className="text-center">Earned certificates</p>
              <p className="text-center">0</p>
            </div>

            <div className="bg-white rounded-2xl shadow-md border p-8">
              <GiGraduateCap className="m-auto p-2 text-8xl text-gray-700" />
              <p className="text-center">Enrolled Courses</p>
              <p className="text-center">{enrolledCourses.length} Enrolled</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-6 rounded-3xl">
          <h3 className="text-xl font-semibold text-gray-800 text-center mb-8">
            Your Enrolled Courses — Just Waiting for You to Finish!
          </h3>

          {user ? (
            enrolledCourses.length > 0 ? (
              <div className="grid grid-cols-4 gap-10">
                {enrolledCourses.map((course, index) => {
                  const progressEntry = myProgress.find(
                    (progress) => progress.courseid === course._id
                  );
                  const progress = progressEntry
                    ? progressEntry.progressValue
                    : 0;

                  return (
                    <div
                      key={index}
                      className="bg-white border border-gray-200 shadow-lg rounded-2xl overflow-hidden  w-72 transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:border-gray-300"
                    >
                      <div className="relative overflow-hidden h-36">
                        <img
                          src={course.image}
                          alt={course.title}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                        />
                        <p className="absolute top-3 right-3 bg-yellow-500 text-xs px-3 py-1 text-white font-semibold rounded-full shadow-md">
                          Price: ${course.price}
                        </p>
                      </div>
                      <div className="px-5 py-4 flex flex-col flex-grow justify-between">
                        <div>
                          <h4
                            className="font-semibold text-lg mb-2 text-gray-800 truncate"
                            title={course.title}
                          >
                            {course.title}
                          </h4>
                          <div className="flex justify-between items-center">
                            <p className="text-red-700 font-semibold text-sm truncate">
                              {course.author}
                            </p>
                            <div className="flex gap-1 items-center text-gray-600 hover:text-gray-800 transition-colors cursor-pointer">
                              <a
                                href="https://mail.google.com/"
                                className="text-sm underline"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Share
                              </a>
                              <FaMailBulk className="text-red-400 text-xl" />
                            </div>
                          </div>
                          <div className="flex justify-between mt-3 text-gray-700 text-sm">
                            <div className="flex gap-1 items-center">
                              <FaLanguage className="text-[#2e9ba8]" />
                              <p>English</p>
                            </div>
                            <div className="flex gap-1 items-center">
                              <FaStar className="text-[#2e9ba8]" />
                              <p>Reviews</p>
                            </div>
                          </div>
                          <div className="flex justify-between my-3 text-gray-700 text-sm">
                            <div className="flex gap-1 items-center">
                              <FaClock className="text-[#2e9ba8]" />
                              <p>2 hours</p>
                            </div>
                            <div className="flex gap-1 items-center">
                              <FaBolt className="text-[#2e9ba8]" />
                              <p>2 credit</p>
                            </div>
                          </div>
                          <div className="w-full bg-gray-300 rounded-lg h-4 overflow-hidden">
                            <div
                              className={`bg-green-500 h-4 text-white text-xs font-semibold flex items-center justify-center transition-all duration-700 ${
                                progress === 100
                                  ? "shadow-lg animate-pulse"
                                  : ""
                              }`}
                              style={{ width: `${progress}%` }}
                            >
                              {progress}%
                            </div>
                          </div>
                        </div>

                        {progress === 100 ? (
                          <p className="text-green-600 text-center mt-4 font-semibold">
                            🎉 Congrats! You successfully completed this course.
                          </p>
                        ) : (
                          <button
                            onClick={() =>
                              navigate(`/Getcontent/${course._id}`)
                            }
                            className="mt-4 bg-gradient-to-r from-[#2e9ba8] to-[#6dd5ed] hover:from-[#6dd5ed] hover:to-[#2e9ba8] text-white rounded-md py-2 shadow-md hover:shadow-lg transition duration-300"
                          >
                            Continue Learning
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-center text-red-500 font-semibold">
                No courses found for this user.
              </p>
            )
          ) : (
            <p className="text-center text-gray-700 font-medium">
              Please log in.
            </p>
          )}
        </div>
      </div>
    </>
  );
};
