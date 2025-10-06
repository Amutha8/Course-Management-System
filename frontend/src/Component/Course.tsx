import { useState, useEffect } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useParams } from "react-router-dom";

const schema = yup.object().shape({
  image: yup.string().required("Image is required"),
  title: yup.string().required("Course title is required"),
  author: yup.string().required("Instructor name is required"),
  description: yup.string().required("Description is required"),
  price: yup
    .number()
    .typeError("Price must be a number")
    .required("Price is required"),
});

type FormData = {
  image: string;
  title: string;
  author: string;
  description: string;
  price: number;
};

interface Course extends FormData {
  _id: string;
}

const Course = () => {
  const { id: courseid } = useParams();
  const [filtercourse, setFiltercourse] = useState<Course | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    mode: "onChange",
    defaultValues: {
      image: "",
      title: "",
      author: "",
      description: "",
      price: 0,
    },
  });


  useEffect(() => {
    if (courseid) {
      handleEdit(courseid);
    }
  }, [courseid]);

  const handleEdit = async (id: string) => {
    try {
      const response = await axios.get(`http://localhost:3002/course/${id}`);
      const courseData: Course = response.data;
      setFiltercourse(courseData);

      setValue("image", courseData.image);
      setValue("title", courseData.title);
      setValue("author", courseData.author);
      setValue("description", courseData.description);
      setValue("price", courseData.price);
    } catch (error) {
      console.error("Error fetching course:", error);
    }
  };

  const handleUpdate = async (data: FormData) => {
    if (!filtercourse) return;
    try {
      await axios.put(`http://localhost:3002/course/${filtercourse._id}`, data);
      toast.success("Updated successfully");
      setFiltercourse(null);
      reset();
    } catch (error) {
      toast.error("Error updating course");
    }
  };

 
  const onSubmit = async (data: FormData) => {
    try {
      await axios.post("http://localhost:3002/course/createCourse", data);
      toast.success("Course registered successfully");
      reset();
    } catch (error) {
      toast.error("Error in registering course");
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex justify-center items-center border h-screen"
      >
        <div className="shadow-md rounded-xl p-6 border mx-auto lg:w-1/3 md:w-full sm:w-full">
          <h2 className="text-2xl font-bold text-center mb-4 text-gray-700">
            Course Form
          </h2>
          <div className="grid gap-x-4 mt-3">
            <div>
              <input
                className="mt-4 w-full p-2 border border-gray-300 rounded mb-2"
                {...register("image")}
                placeholder="Enter Image URL"
              />
              <p className="text-red-700">{errors.image?.message}</p>
            </div>

            <div>
              <input
                className="mt-4 w-full p-2 border border-gray-300 rounded mb-2"
                {...register("title")}
                placeholder="Enter Course Title"
              />
              <p className="text-red-700">{errors.title?.message}</p>
            </div>

            <div>
              <input
                className="mt-4 w-full p-2 border border-gray-300 rounded mb-2"
                {...register("author")}
                placeholder="Enter Author name"
              />
              <p className="text-red-700">{errors.author?.message}</p>
            </div>

            <div>
              <input
                className="mt-4 w-full p-2 border border-gray-300 rounded mb-2"
                {...register("description")}
                placeholder="Enter Course Description"
              />
              <p className="text-red-700">{errors.description?.message}</p>
            </div>

            <div>
              <input
                type="number"
                className="mt-4 w-full p-2 border border-gray-300 rounded"
                {...register("price")}
                placeholder="Enter Course Price"
              />
              <p className="text-red-700">{errors.price?.message}</p>
            </div>
          </div>

          <div className="flex justify-center gap-4 mt-4">
            {!filtercourse ? (
              <button
                type="submit"
                className="px-4 py-2 w-full rounded bg-blue-600 text-white"
              >
                Submit
              </button>
            ) : (
              <button
                type="button"
                className="px-4 py-2 w-full rounded bg-green-700 text-white"
                onClick={handleSubmit(handleUpdate)}
              >
                Update
              </button>
            )}
          </div>
        </div>
      </form>
      <ToastContainer />
    </>
  );
};

export default Course;
