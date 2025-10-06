import { Admin } from "./Admin";
import Registeruser from "../Component/Registeruser";

export const Adminuser = () => {
  return (
    <>
      <div className="w-1/5 bg-gray-700">
        <Admin />
      </div>

      <div className="flex min-h-screen">
        <div className="flex-grow p-6">
          <Registeruser />
        </div>
      </div>
    </>
  );
};
