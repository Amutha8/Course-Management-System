import { NavLink } from "react-router-dom";
import {
  FaBars,
  FaSignInAlt,
  FaUsers,
  FaUserCheck,
  FaUserEdit,
} from "react-icons/fa";
import { useContext, useState } from "react";
import { AuthenticationContext } from "../Component/Authcontext";

export const Admin = () => {
  const [isOpen, setIsOpen] = useState(true);
  const authContext = useContext(AuthenticationContext);
  if (!authContext) return <p>Please log in.</p>;
  const { logout } = authContext;
  return (
    <>
      <div className="flex flex-row">
        <button
          className="p-3 text-white bg-gray-700 fixed top-4 left-4 z-50 rounded-md"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaBars size={24} /> : <FaBars size={24} />}
        </button>
        <div
          className={`fixed top-0 left-0 h-screen bg-gray-700 w-64 p-4 transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "-translate-x-64"
          }`}
        >
          <div className="flex mx-2 mt-16">
            <img src="../images/puzzle(1).png" className="" />
            <h3 className="my-auto text-3xl font-bold text-white">coursera</h3>
          </div>
          <ul className="grid text-white mt-10 mx-3 font-semibold gap-y-4">
            <NavLink to="/Admindashboard">
              <div className="flex gap-x-1 mb-3">
                <p>
                  <FaSignInAlt className="text-2xl" />
                </p>
                Dashboard
              </div>
            </NavLink>

            <NavLink to="/Adminaction">
              <div className="flex gap-x-1 mt-4 mb-3">
                <p>
                  <FaUserEdit className="text-2xl" />
                </p>
                Actions
              </div>
            </NavLink>
            <hr />
            <NavLink to="/Adminuser">
              <div className="flex gap-x-1 mt-4 mb-3">
                <p>
                  <FaUsers className="text-2xl" />
                </p>
                UserList
              </div>
            </NavLink>
            <NavLink to="/Adminenroll">
              <div className="flex gap-x-1 mb-3">
                <p>
                  <FaUserCheck className="text-2xl" />
                </p>
                Enrolled List
              </div>
            </NavLink>
            <hr />

            <button onClick={logout}>
              <div className="flex gap-x-1 mt-3">
                <p>
                  <FaSignInAlt className="text-2xl" />
                </p>
                Logout
              </div>
            </button>
            <br />
          </ul>
        </div>
      </div>
    </>
  );
};
