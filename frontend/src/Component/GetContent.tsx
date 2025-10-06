import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const GetContent = () => {
  type ContentData = {
    _id: string;
    courseid: string;
    firstcontent: string;
    secondcontent: string;
    thirdcontent: string;
    fourthcontent: string;
    fifthcontent: string;
  };

  const [progressValue, setProgressValue] = useState(20);
  const [content, setContent] = useState<ContentData | null>(null);
  const [currentFieldIndex, setCurrentFieldIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const fields: (keyof ContentData)[] = [
    "firstcontent",
    "secondcontent",
    "thirdcontent",
    "fourthcontent",
    "fifthcontent",
  ];

  const { id: courseid } = useParams();
  const navigate = useNavigate();
 const userId = JSON.parse(localStorage.getItem("user") || "{}")._id;
  useEffect(() => {
    if (courseid && userId) {
      loadContentAndProgress();
    }
  }, [courseid]);

  const loadContentAndProgress = async () => {
    try {
      const contentRes = await axios.get(`http://localhost:3002/content/${courseid}`);
      const contentData = contentRes.data;
      setContent(contentData);

      const progressRes = await axios.get(
        `http://localhost:3002/progress-track/course/${courseid}/user/${userId}`
      );

      const savedProgress = progressRes.data.progressValue;
      const savedIndex = Math.floor(savedProgress / 20) - 1;
      setCurrentFieldIndex(savedIndex >= 0 ? savedIndex : 0);
      setProgressValue(savedProgress);
    } catch (error) {
      console.log("Progress not found, starting at beginning");
      setCurrentFieldIndex(0);
      setProgressValue(20);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNext = async () => {
    if (currentFieldIndex < fields.length - 1) {
      const newIndex = currentFieldIndex + 1;
      const newProgress = (newIndex + 1) * 20;

      setCurrentFieldIndex(newIndex);
      setProgressValue(newProgress);

      try {
        const data = { progressValue: newProgress };
        await axios.put(
          `http://localhost:3002/progress-track/course/${courseid}/user/${userId}`,
          data
        );
      } catch (error) {
        console.log("Failed to update progress on next");
      }
    }
  };

  const handlePrevious = () => {
    if (currentFieldIndex > 0) {
      setCurrentFieldIndex((prevIndex) => prevIndex - 1);
    }
  };

  const handleQuit = async () => {
    try {
      const data = { progressValue };
      await axios.put(
        `http://localhost:3002/progress-track/course/${courseid}/user/${userId}`,
        data
      );
      navigate("/Dashboard");
    } catch (error) {
      console.log("Failed to save progress on quit");
    }
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50">
        <div className="bg-white px-8 py-6 rounded-lg shadow-xl text-center animate-pulse">
          <p className="text-xl font-medium text-gray-700">Loading content...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {content && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-2xl transition-all duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl  font-bold text-gray-800">
                Continuous Learning Grows Your Career
              </h2>
              <button
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
                onClick={handleQuit}
              >
                Quit
              </button>
            </div>

            <div className="bg-gray-100 p-5 rounded-lg border-l-4 border-blue-600 min-h-[120px] shadow-sm">
              <p className="text-gray-700 text-lg leading-relaxed">
                {content[fields[currentFieldIndex]]}
              </p>
            </div>

            <div className="flex justify-between items-center mt-6">
              <button
                onClick={handlePrevious}
                disabled={currentFieldIndex === 0}
                className={`px-5 py-2 rounded-md font-medium transition ${
                  currentFieldIndex === 0
                    ? "bg-gray-300 cursor-not-allowed text-gray-600"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                Previous
              </button>

              <button
                onClick={handleNext}
                disabled={currentFieldIndex === fields.length - 1}
                className={`px-5 py-2 rounded-md font-medium transition ${
                  currentFieldIndex === fields.length - 1
                    ? "bg-gray-300 cursor-not-allowed text-gray-600"
                    : "bg-green-600 text-white hover:bg-green-700"
                }`}
              >
                Next 
              </button>
            </div>

            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-green-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${progressValue}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-500 mt-1 text-right">{progressValue}% completed</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GetContent;
