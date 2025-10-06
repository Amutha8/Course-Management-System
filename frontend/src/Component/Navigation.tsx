import { FaInfoCircle, FaSignInAlt, FaUserPlus } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";

export const Navigation = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="flex bg-[#2e9ba8] py-4 px-2 overflow-x-hidden">
        <button onClick={() => navigate("/Home")}>
          <div className="flex  p-2 gap-x-3">
            <img src="../images/puzzle(1).png" className="m-auto  left-0" />
            <h3 className="my-auto text-3xl font-bold text-white ">coursera</h3>
          </div>
        </button>
        <div className="flex gap-8  text-white p-2 w-full justify-end">
          <NavLink to="/About">
            <div className="flex gap-2 text-white ">
              <p className="my-auto text-2xl">
                <FaInfoCircle />
              </p>
              About us
            </div>
          </NavLink>

          <NavLink to="/Login">
            <div className="flex gap-2 text-white ">
              <p className="my-auto text-2xl">
                <FaSignInAlt />
              </p>
              Login
            </div>
          </NavLink>
          <NavLink to="/Register">
            <div className="flex gap-2 text-white ">
              <p className="my-auto text-2xl">
                <FaUserPlus />
              </p>
              Register
            </div>
          </NavLink>
        </div>

        <div className="flex gap-x-3"></div>
      </div>
    </>
  );
};
