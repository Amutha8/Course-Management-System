import { yupResolver } from "@hookform/resolvers/yup";
import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from 'yup';

const schema=yup.object().shape({
    name:yup.string().required(),
    city:yup.string().required()
})
export const Practice = () => {
  interface Course {
    _id: string;
    image: string;
    title: string;
    author: string;
    description: string;
    price: number;
  }

  const [course, setCourse] = useState<Course[]>([]);

  const getCourse = async () => {
    try {
      const res = await axios.get("http://localhost:3002/course");
      setCourse(res.data);
      console.log(res);
    } catch {
      alert("Error to Fetching the course");
    }
  };
  const onSubmit=()=>{

  }

  const {register,handleSubmit,formState:{errors}}=useForm({
    resolver:yupResolver(schema)
  })
  return (
    <>
      <button onClick={getCourse} className="border border-2 p-3">
        click
      </button>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input type="text" {...register("name")}/>
        <p>{errors?.name?.message}</p>
        <input type="text" {...register("city")}/>
        <p>{errors?.city?.message}</p>
        <button>submit</button>
      </form>
      <div>
        {course ? (
          course.map((values, index) => (
            <h1 tabIndex={index}>{values.title}</h1>
          ))
        ) : (
          <div>No courses found</div>
        )}
      </div>


    </>
  );
};
