import { motion } from "framer-motion";

interface InnerBannerProps {
  course_name: string;
  description: string;
  btnText?: string;
  imageUrls?: string;
  onClick?: () => void;
}

function InnerBanner({
  course_name,
  description,
  btnText,
  onClick,
  imageUrls,
}: InnerBannerProps) {
  const defaultImage =
    "https://cdn.pixabay.com/photo/2016/11/19/15/04/laptop-1839732_1280.jpg";
  const bgImage = imageUrls || defaultImage;

  return (
    <div
      className="relative py-20 px-4 md:px-8 min-h-[480px] flex items-center justify-center overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="absolute inset-0 bg-[#2e9ba8]/70 z-0" />
      <div className="max-w-7xl w-full mx-auto flex flex-col items-start z-10">
        <motion.div
          className="w-full max-w-4xl text-white text-left"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold leading-tight drop-shadow-lg">
            {course_name}
          </h2>
          <p className="mt-4 text-lg md:text-xl font-light opacity-90 leading-relaxed">
            {description}
          </p>
          {btnText && (
            <button
              onClick={onClick}
              className="mt-8 px-8 py-3 bg-[#ff8c00] hover:bg-[#e67e00] text-white font-semibold rounded-lg shadow-xl transition duration-300 transform hover:scale-105"
            >
              {btnText}
            </button>
          )}
        </motion.div>

        <div className="w-full md:w-1/2 hidden md:flex justify-center relative" />
      </div>
    </div>
  );
}

export default InnerBanner;
