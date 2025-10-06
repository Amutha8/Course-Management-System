import { useEffect, useState } from "react";
import axios from "axios";

const EnrollUser = () => {
  interface EnrolledUser {
    _id: string;
    userId: string;
    email: string;
    courseid: string[];
  }

  interface Course {
    _id: string;
    title: string;
  }

  const [users, setUsers] = useState<EnrolledUser[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<string>("all");

  useEffect(() => {
    fetchEnrollments();
    fetchCourses();
  }, []);

  const fetchEnrollments = async () => {
    try {
      const response = await axios.get("http://localhost:3002/enroll/getenrollUser");
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching enrolled users:", error);
    }
  };

  const fetchCourses = async () => {
    try {
      const response = await axios.get("http://localhost:3002/course");
      setCourses(response.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  const getCourseTitle = (id: string) => {
    const course = courses.find((c) => c._id === id);
    return course ? course.title : "Unknown Course";
  };

  const filteredUsers =
    selectedCourse === "all"
      ? users
      : users.filter((user) => user.courseid.includes(selectedCourse));

  return (
    <div className="mx-auto py-4 px-2">
      <h2 className="text-2xl font-bold mb-4 text-center text-gray-700">Enrolled Users</h2>

      <div className="mb-4 text-center">
        <select
          className="p-2 border bg-white rounded-full"
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(e.target.value)}
        >
          <option value="all">All Courses</option>
          {courses.map((course) => (
            <option key={course._id} value={course._id}>
              {course.title}
            </option>
          ))}
        </select>
      </div>

      <table className="mx-auto bg-white border border-gray-300 lg:w-1/2 md:w-full sm:w-full">
        <thead>
          <tr className="bg-gray-700 text-white">
            <th className="py-2 px-2 border border-gray-700">Email</th>
            <th className="py-2 px-2 border border-gray-700">Enrolled Courses</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <tr key={user._id} className="text-center">
                <td className="py-2 px-2 border border-gray-300">{user.email}</td>
                <td className="py-2 px-2 border border-gray-300">
                  {selectedCourse === "all"
                    ? user.courseid.map((id) => (
                        <div key={id}>{getCourseTitle(id)}</div>
                      ))
                    : getCourseTitle(selectedCourse)}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={2} className="text-center py-4">
                No Enrolled Users Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EnrollUser;
