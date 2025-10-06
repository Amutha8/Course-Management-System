import React, { useState, useEffect, useRef, useContext } from "react";
import ReactDOM from "react-dom";
import { FaBell,  FaUser } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { AuthenticationContext } from "./Authcontext";

export const Navigationn: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ top: 0, right: 0 });
  const navigate = useNavigate();
  const location = useLocation();
  const authContext = useContext(AuthenticationContext);
  if (!authContext) return <p>Please log in.</p>;

  const { logout } = authContext;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    function updatePosition() {
      if (buttonRef.current) {
        const rect = buttonRef.current.getBoundingClientRect();
        setPosition({
          top: rect.bottom + 4,
          right: window.innerWidth - rect.right,
        });
      }
    }
    if (isOpen) {
      updatePosition();
      window.addEventListener("scroll", updatePosition);
      window.addEventListener("resize", updatePosition);
    }
    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, [isOpen]);

  const dropdown = isOpen
    ? ReactDOM.createPortal(
        <div
          ref={dropdownRef}
          className="bg-white border border-gray-300 rounded-lg shadow-lg w-48 z-[9999]"
          style={{
            position: "fixed",
            top: position.top,
            right: position.right,
          }}
        >
          <button
            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
            onClick={() => {
              setIsOpen(false);
              navigate("/Profile");
            }}
          >
            Edit Profile
          </button>
          <button
            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
            onClick={() => {
              setIsOpen(false);
              logout();
            }}
          >
            Logout
          </button>
        </div>,
        document.body
      )
    : null;

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-[#2e9ba8] py-2 px-6 flex justify-between items-center sticky top-0 z-50">
      <button onClick={() => navigate("/")}>
        <div className="flex items-center gap-3 cursor-pointer">
          <img
            src="../images/puzzle(1).png"
            alt="logo"
            className="w-8 h-8"
            draggable={false}
          />
          <h3 className="text-3xl font-bold text-cyan-400 select-none">
            coursera
          </h3>
        </div>
      </button>

      <div className="flex gap-x-8">
        <button onClick={() => navigate("/")}>
          <p
            className={`text-white ${
              isActive("/")
                ? "font-bold underline decoration-2 leading-normal"
                : ""
            }`}
          >
            Home
          </p>
        </button>
        <button onClick={() => navigate("/CourseCard")}>
          <p
            className={`text-white ${
              isActive("/CourseCard") ? "font-bold underline decoration-2" : ""
            }`}
          >
            All courses
          </p>
        </button>
        <button onClick={() => navigate("/Dashboard")}>
          <p
            className={`text-white ${
              isActive("/Dashboard") ? "font-bold underline decoration-2" : ""
            }`}
          >
            Dashboard
          </p>
        </button>
      </div>
      <div>
        <button
        ref={buttonRef}
        onClick={() => navigate('/Notifications')}
       
        className="p-2 hover:bg-gray-200"
      >
        <FaBell size={24} className="text-white" />
      </button>
      <button
        ref={buttonRef}
        onClick={() => setIsOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={isOpen}
        className="p-2  hover:bg-gray-200"
      >
        <FaUser size={24} className="text-white" />
      </button>
      </div>
      

      {dropdown}
    </nav>
  );
};
