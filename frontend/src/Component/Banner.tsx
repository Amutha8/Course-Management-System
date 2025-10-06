import { motion } from "framer-motion";
import { Navigation } from "./Navigation";
import { Navigationn } from "./Navigationn";
import { AuthenticationContext } from "./Authcontext";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
export const Banner = () => {
  const authContext = useContext(AuthenticationContext);
  if (!authContext) return <p>Please log in.</p>;
  const { user } = authContext;
  const navigate = useNavigate();
  return (
    <>
      {!user ? <Navigation /> : <Navigationn />}
      <div className="bg-[#2e9ba8] w-full min-h-[560px] flex flex-col md:flex-row items-center justify-between px-4 md:px-8 pt-12 md:pt-0 relative overflow-hidden">
        <div className="w-full md:w-1/2 flex items-center justify-center mt-12 md:mt-0 z-10 ">
          <motion.div
            className="max-w-xl text-center md:text-left text-white leading-relaxed"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Empowering Legal
              <br />
              Minds through <span className="text-cyan-300">Interactive</span>
              <br />
              Online <span className="text-cyan-300">Education</span>
            </h2>

            <p className="text-lg sm:text-xl mt-5 opacity-90">
              Become professionals and be ready to join the world.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/CourseCard")}
              className="px-8 py-3 mt-6 rounded-full bg-gradient-to-r from-[#e4572e] to-[#ff7c52] shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Get Started
            </motion.button>
          </motion.div>
        </div>

        <div className="w-full md:w-1/2 flex items-center justify-center py-8 px-4 z-10">
          <div className="relative w-full max-w-[520px] h-[440px] sm:h-[400px]">
            <motion.img
              src="https://media.istockphoto.com/id/1442442053/photo/young-happy-woman-employee-or-student-sitting-at-desk-using-laptop.jpg?s=612x612&w=0&k=20&c=UYr7B5DzaddtrsUh3Lj5R1vLWsNx85tmvdAU7pb7Sy0="
              alt="Team discussion"
              className="absolute top-[30%] left-[40%] w-[60%] h-[60%] object-cover rounded-[30px] shadow-xl z-20"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            />
            <motion.img
              src="https://media.istockphoto.com/id/2172317014/photo/happy-hispanic-man-working-on-laptop-at-home.jpg?s=612x612&w=0&k=20&c=9evc002hmjsuha6TiO8OftVTuZIE71Hr3qhmq8vRRH0="
              alt="Person on laptop"
              className="absolute top-0 left-[0%] w-[55%] h-[60%] object-cover rounded-[30px] shadow-xl z-10"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />

           <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-[#e4572e] rounded-full z-0" />
            <div className="absolute -top-6 right-0 w-12 h-12 bg-[#e4572e] rounded-full z-0" />
            <div className="absolute bottom-0 -right-8 w-16 h-16 bg-[#facc15] rounded-full z-0" />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#e4572e] rounded-full z-0 translate-x-[-40%] translate-y-[50%]" />
        <div className="absolute top-0 left-1/2 w-16 h-16 bg-cyan-400 rounded-full z-0 translate-x-1/2 translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-20 h-20 bg-[#facc15] rounded-tl-[100px] z-0 translate-x-[50%] translate-y-[50%]" />
        <div className="absolute top-8 right-[20%] w-4 h-4 bg-teal-700 rounded-full z-0" />
      </div>
    </>
  );
};
