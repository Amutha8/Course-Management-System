import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaEdit, FaTrash, FaPlusCircle, FaPlus } from "react-icons/fa";

const ViewCourse = () => {
  interface Course {
    _id: string;
    image: string;
    title: string;
    author: string;
    description: string;
    price: number;
  }

  const navigate = useNavigate();
  const [courses, setCourses] = useState<Course[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [contentid, setContentid] = useState<string>("");

  
  const [contents, setContents] = useState({
    firstcontent: "",
    secondcontent: "",
    thirdcontent: "",
    fourthcontent: "",
    fifthcontent: "",
  });

  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get("http://localhost:3002/course");
      setCourses(response.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(searchText.toLowerCase())
  );

  const displayedCourses = searchText ? filteredCourses : courses;

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await axios.delete(`http://localhost:3002/course/${id}`);
        setCourses(courses.filter((course) => course._id !== id));
      } catch (error) {
        console.error("Error deleting course:", error);
      }
    }
  };

  const handleClick = (id: string) => {
    setContentid(id);
    setShowModal(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setContents((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = { contentid, ...contents };
      await axios.post("http://localhost:3002/content/PostContent", payload);
      setMessage("Content Added Successfully!");
      setTimeout(() => setShowModal(false), 2000);
      setContents({
        firstcontent: "",
        secondcontent: "",
        thirdcontent: "",
        fourthcontent: "",
        fifthcontent: "",
      });
    } catch (error) {
      setMessage("Error adding content");
    }
  };

  return (
    <>
      <div className="px-8">
        <div className="flex justify-between gap-x-4 mt-10 mb-3 mx-auto w-2/3 ">
          <button
            className="flex gap-x-2 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
            onClick={() => navigate("/Admincourse")}
          >
            <FaPlus className="text-xl mt-1" />
            Add Course
          </button>
          <input
            type="text"
            className="border border-gray-400 rounded-md px-2 w-1/3 text-black"
            placeholder="Search..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>

        <table className="text-sm mx-auto bg-white border border-gray-300 lg:w-2/3 md:w-full sm:w-full">
          <thead>
            <tr className="bg-gray-700 text-white">
              <th className="py-3 px-2">Image</th>
              <th className="py-3 px-2">Course Title</th>
              <th className="py-3 px-2">Instructor</th>
              <th className="py-3 px-2">Description</th>
              <th className="py-3 px-2">Price</th>
              <th className="py-3 px-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayedCourses.length > 0 ? (
              displayedCourses.map((course) => (
                <tr key={course._id} className="text-center border">
                  <td className="py-3 px-2">
                    <img
                      src={course.image}
                      alt="Course"
                      className="w-16 h-16 mx-auto"
                    />
                  </td>
                  <td className="py-1 px-2">{course.title}</td>
                  <td className="py-1 px-2">{course.author}</td>
                  <td className="py-1 px-2">{course.description}</td>
                  <td className="py-1 px-2">${course.price}</td>
                  <td className="py-1 px-2">
                    <div className="flex gap-2 justify-center">
                      <button
                        onClick={() => navigate(`/Admincourse/${course._id}`)}
                      >
                        <FaEdit className="w-6 h-6 text-blue-600 cursor-pointer" />
                      </button>
                      <button onClick={() => handleDelete(course._id)}>
                        <FaTrash className="w-6 h-6 text-red-600 cursor-pointer" />
                      </button>
                      <button onClick={() => handleClick(course._id)}>
                        <FaPlusCircle className="w-6 h-6 text-green-600 cursor-pointer" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="text-center py-4" colSpan={6}>
                  No courses available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      
      {showModal && (
        <form onSubmit={handleAdd}>
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-white p-6 rounded-lg shadow-lg w-1/3">
              <h2 className="text-2xl font-bold text-center mb-4 text-gray-800">
                Adding Content
              </h2>

              {Object.keys(contents).map((key) => (
                <input
                  key={key}
                  name={key}
                  value={(contents as any)[key]}
                  onChange={handleChange}
                  className="w-full p-2 border border-gray-300 rounded mb-2"
                  placeholder={`Enter ${key}`}
                />
              ))}

              <div className="flex justify-center gap-4">
                <button
                  type="button"
                  className="bg-red-700 text-white px-4 py-2 rounded"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded bg-gray-800 text-white"
                >
                  Submit
                </button>
              </div>
              {message && (
                <p className="mt-3 text-center text-sm text-gray-700">
                  {message}
                </p>
              )}
            </div>
          </div>
        </form>
      )}
    </>
  );
};

export default ViewCourse;
