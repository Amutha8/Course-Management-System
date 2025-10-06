import Enrolluser from "../Component/Enrolluser";
import { Admin } from "./Admin";

export const Adminenroll = () => {
  return (
    <>
      <div className="w-1/5 bg-gray-700">
        <Admin />
      </div>
      <div className="flex min-h-screen">
        <div className="flex-grow p-6">
          <Enrolluser />
        </div>
      </div>
    </>
  );
};
