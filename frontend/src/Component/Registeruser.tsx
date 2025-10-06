import { useEffect, useState } from "react";
import axios from "axios";

const Registeruser = () => {
  interface User {
    _id: string;
    name: string;
    dept: string;
    email: string;
    role: string;
  }
  const [users, setUsers] = useState<User[]>([]);
  const [selectedDept, setSelectedDept] = useState<string>("all");
  const userId = JSON.parse(localStorage.getItem("user") || "{}")._id;

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:3002/auth/getUser");
      const filteredUsers = response.data.filter(
        (user: User) => user.dept !== "admin"
      );
      setUsers(filteredUsers);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };
  
  const uniqueDepts = Array.from(new Set(users.map((user) => user.dept)));

  const filteredUsers =
    selectedDept === "all"
      ? users
      : users.filter((user) => user.dept === selectedDept);

  const makeAdmin = async (userId: string) => {
    try {
      await axios.patch(`http://localhost:3002/auth/${userId}/make-admin`);
      alert("User promoted to admin");
      fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Failed to promote user");
    }
  };
  return (
    <>
      <div className=" mx-auto py-3 px-2">
        <h2 className="text-2xl font-bold mb-4 text-center text-gray-700">
          Registered Users
        </h2>
        <div className="mb-4 text-center">
          <select
            className="p-2 border text-center border border-2 bg-white w-1/4 rounded-full"
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
          >
            <option value="all">All users</option>
            {uniqueDepts.map((dept) => (
              <option key={dept} value={dept}>
                {dept.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
        <table className=" px-10 mx-auto my-auto bg-white border border-gray-300 lg:w-1/2 md:w-full sm:w-full">
          <thead>
            <tr className="bg-gray-700 text-white">
              <th className="py-2 px-2 border border-2 border-gray-700">
                Name
              </th>
              <th className="py-2 px-2 border border-2 border-gray-700">
                Department
              </th>
              <th className="py-2 px-2 border border-2  border-gray-700">
                Emailid
              </th>
              <th className="py-2 px-2 border border-2  border-gray-700">
                Roles
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => {
                return (
                  <tr key={user._id} className="text-center border">
                    <td className="py-2 px-2 border border-2 border-gray-700">
                      {user.name}
                    </td>
                    <td className="py-2 px-2 border border-2 border-gray-700">
                      {user.dept}
                    </td>
                    <td className="py-2 px-2 border border-2 border-gray-700">
                      {user.email}
                    </td>
                    <td className="py-2 px-2 border border-2 border-gray-700">
                      {user.role[0] === "admin" ? (
                        <button
                          disabled
                          className="bg-gray-400 p-2 text-white rounded-md cursor-not-allowed"
                        >
                          Already Admin
                        </button>
                      ) : (
                        <button
                          onClick={() => makeAdmin(userId)}
                          className="bg-gray-700 p-2 text-white rounded-md hover:bg-gray-800"
                        >
                          Make as Admin
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={2} className="text-center py-4">
                  No Enrolled Users Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Registeruser;
