import { Link } from "react-router"; // ✅ use react-router-dom, not react-router
import App from "../App/App";
import { useEffect, useState } from "react";

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center min-h-[50vh]">
      <span className="loading loading-ring loading-lg text-primary"></span>
    </div>
  );
};

const Apps = ({ data }) => {
  const [trendingApps, setTrendingApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (data && data.length > 0) {
      setTimeout(() => {
        setTrendingApps(data.slice(0, 8));
        setLoading(false);
      }, 600); 
    }
  }, [data]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="px-6 py-10">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800">Trending Apps</h1>
        <p className="text-gray-500 mt-2">
          Explore all trending apps on the market developed by us
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {trendingApps.map((singleApp) => (
          <App key={singleApp.id} singleApp={singleApp} />
        ))}
      </div>

      <div className="flex justify-center mt-10">
        <Link to="/allApps">
          <button className="btn text-white bg-linear-to-r from-[#632EE3] to-[#9F62F2] px-20">Show All</button>
        </Link>
      </div>
    </div>
  );
};

export default Apps;
