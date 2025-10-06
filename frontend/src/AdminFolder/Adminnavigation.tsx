import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { GiDiploma, GiGraduateCap } from "react-icons/gi";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface User {
  id: string;
  name: string;
  dept: string;
}
interface Course {
  _id: string;
  image: string;
  title: string;
  author: string;
  description: string;
  price: string;
}
export const Adminnavigation = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [departments, setDepartments] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState<boolean>(true);
  const fetchDepartments = useCallback(async () => {
    try {
      const response = await axios.get<User[]>(
        "http://localhost:3002/auth/getUser"
      );
      const users = response.data;

      const departmentCounts: Record<string, number> = users
        .filter(
          (user) =>
            user.dept &&
            user.dept.trim() !== "" &&
            user.name?.toLowerCase() !== "admin"
        )
        .reduce((acc, user) => {
          acc[user.dept] = (acc[user.dept] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);

      setDepartments(departmentCounts);
    } catch (error) {
      console.error("Error fetching department data:", error);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    axios
      .get("http://localhost:3002/course")
      .then((res) => setCourses(res.data))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    fetchDepartments();
  }, [fetchDepartments]);

  const chartData = {
    labels: Object.keys(departments),
    datasets: [
      {
        label: "Users per Department",
        data: Object.values(departments),
        backgroundColor: "rgb(55, 65, 81)",
        borderColor: "rgba(47, 49, 53, 0.65)",
        borderWidth: 0.5,
      },
    ],
  };

  return (
    <>
      <div className="p-6  min-h-screen">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 max-w-4xl mx-auto">
          <div className="bg-white shadow-md rounded-lg p-6 flex flex-col items-center hover:shadow-lg transition">
            <GiDiploma className="text-6xl text-gray-700 mb-4" />
            <p className="text-lg font-semibold text-gray-700">
              Total Certificates
            </p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-6 flex flex-col items-center hover:shadow-lg transition">
            <GiGraduateCap className="text-6xl text-gray-700 mb-4" />
            <p className="text-lg font-semibold text-gray-700">
              {courses.length} Courses
            </p>
          </div>
        </div>

        <div className=" p-8 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
            Users per Department
          </h2>

          {loading ? (
            <p className="text-center text-gray-500">Loading chart...</p>
          ) : Object.keys(departments).length === 0 ? (
            <p className="text-center text-red-500">
              No department data available
            </p>
          ) : (
            <div className="w-full">
              <Bar data={chartData} />
            </div>
          )}
        </div>
      </div>
    </>
  );
};
