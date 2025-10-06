import Course from "../Component/Course";
import { Admin } from "./Admin";

export const Admincourse = () => {
  return (
    <>
      <div className="w-1/6 bg-gray-700">
        <Admin />
      </div>
      <div className="mx-auto">
        <Course />
      </div>
    </>
  );
};
