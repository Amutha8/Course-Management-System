import { useContext } from "react";
import { AuthenticationContext } from "./Authcontext";
import { Navigationn } from "./Navigationn";
import { Navigation } from "./Navigation";

export const About = () => {
  const authContext = useContext(AuthenticationContext);
  if (!authContext) return <p>Please log in.</p>;

  const { user } = authContext;
  return (
    <>
      {!user ? <Navigation /> : <Navigationn />}
      <div className="h-screen flex flex-col">
        <div className=" text-center my-auto px-5">
          <h2 className="font-bold text-2xl text-gray-700 mb-3">About us</h2>
          <p className="text-gray-800 text-lg mb-4">
            Welcome to Coursera, your ultimate destination for high-quality
            online courses designed to help you learn, grow, and succeed. At
            coursera we are passionate <br />
            about making education accessible to everyone. Whether you're a
            beginner exploring new skills or a professional looking to <br />{" "}
            advance your career, our carefully curated courses cater to learners
            of all levels.
          </p>
        </div>
        <div className="h-1/2 flex justify-around ">
          <div className="h-2/3 w-1/5 shadow border rounded-2xl">
            <img
              src="https://img.freepik.com/free-vector/globalization-concept-illustration_114360-8551.jpg?ga=GA1.1.905505182.1741925232&semt=ais_hybrid"
              alt=""
              className="w-2/3 mb-2 mx-auto hover:p-0.5"
            />
            <p className="text-center font-semibold text-gray-800">
              12 Global Offices
            </p>
          </div>
          <div className=" h-2/3 w-1/5 shadow border rounded-2xl">
            <img
              src="https://img.freepik.com/free-vector/flat-illustration-people-looking-up_23-2148981318.jpg?ga=GA1.1.905505182.1741925232&semt=ais_hybrid"
              alt=""
              className="w-2/3 mb-2 mx-auto hover:p-0.5"
            />
            <p className="text-center font-semibold text-gray-800">
              7,500+ Professors
            </p>
          </div>
          <div className="h-2/3 w-1/5 shadow border rounded-2xl">
            <img
              src="https://img.freepik.com/free-vector/people-networking-circular-diagram-template-web-connection_1017-57651.jpg?ga=GA1.1.905505182.1741925232"
              alt=""
              className="w-2/3 mb-2 mx-auto hover:p-0.5"
            />
            <p className="text-center font-semibold text-gray-800">
              1,50,000+ Students
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
