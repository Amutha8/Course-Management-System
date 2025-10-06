import { useEffect, useState } from "react";
import { io } from "socket.io-client";

interface Course {
  title: string;
  description?: string;
}

const socket = io("http://localhost:3002");

function Notifications() {
  const [notifications, setNotifications] = useState<Course[]>([]); 

  useEffect(() => {
   
    const savedNotifications = JSON.parse(localStorage.getItem("notifications") || "[]");
    setNotifications(savedNotifications);
  
    socket.on("newCourse", (course: Course) => {
      setNotifications((prev) => {
        const updatedNotifications = [...prev, course];
        localStorage.setItem("notifications", JSON.stringify(updatedNotifications)); 
        return updatedNotifications;
      });
    });
  
    return () => {
      socket.off("newCourse");
    };
  }, []);
  

  return (
    <div className="max-w-md mx-auto mt-5 p-4 bg-white shadow-lg rounded-lg">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">📢 New Course Notifications</h2>
      <ul className="space-y-2">
        {notifications.length === 0 ? (
          <p className="text-gray-500">No new courses yet.</p>
        ) : (
          notifications.map((course, index) => (
            <li key={index} className="p-3 bg-blue-100 border-l-4 border-blue-500 text-blue-900 rounded-md shadow-md">
              <span className="font-medium">{course.title}</span> is now available!
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default Notifications;
