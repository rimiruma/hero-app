import { useState } from "react";
import { useNavigate } from "react-router";
import { FaDownload, FaStar } from "react-icons/fa";

const App = ({ singleApp }) => {
  const { id, title, downloads, ratingAvg, image } = singleApp;
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleCardClick = () => {
    setLoading(true);
    setTimeout(() => {
      navigate(`/appDetails/${id}`);
      setLoading(false);
    }, 1000); // 1 second delay
  };

  return (
    <div
      onClick={handleCardClick}
      className="card bg-base-100 shadow-md hover:shadow-xl hover:scale-105 transition-transform cursor-pointer relative"
    >
      <figure className="p-4">
        <img
          src={image}
          alt={title}
          className="rounded-xl w-full h-48 object-cover"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title text-lg">{title}</h2>
        <div className="flex justify-between items-center mt-3 text-sm text-gray-600">
          <p className="flex items-center gap-1">
            <FaDownload className="text-green-500" /> {downloads}
          </p>
          <p className="flex items-center gap-1">
            <FaStar className="text-orange-400" /> {ratingAvg}
          </p>
        </div>
      </div>
      {loading && (
        <div className="absolute inset-0 bg-white/80 flex items-center justify-center rounded-xl z-20">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      )}
    </div>
  );
};

export default App;
