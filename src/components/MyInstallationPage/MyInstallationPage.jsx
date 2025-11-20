import { useEffect, useState } from "react";
import { FaDownload, FaStar } from "react-icons/fa";
import { toast } from "react-toastify";

const MyInstallationPage = () => {
  const [installedApps, setInstalledApps] = useState([]);
  const [sortOption, setSortOption] = useState("default");

  useEffect(() => {
    const storedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
    setInstalledApps(storedApps);
  }, []);

  const handleUninstall = (id, title) => {
    const updated = installedApps.filter((a) => a.id !== id);
    localStorage.setItem("installedApps", JSON.stringify(updated));
    setInstalledApps(updated);
    toast.warn(`${title} installed.`);
  };

  const handleSort = (option) => {
    let sortedApps = [...installedApps];

    if (option === "size-asc") {
      sortedApps.sort((a, b) => a.size - b.size);
    } else if (option === "size-desc") {
      sortedApps.sort((a, b) => b.size - a.size);
    } else if (option === "name") {
      sortedApps.sort((a, b) => a.title.localeCompare(b.title));
    }

    setInstalledApps(sortedApps);
    setSortOption(option);
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-6">
         <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800">Your Installed Apps</h1>
        <p className="text-gray-500 mt-2">
          Explore all trending apps on the market developed by us
        </p>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-3 md:mb-0">
          {installedApps.length} App{installedApps.length !== 1 && "s"} Found
        </h2>

        <div className="flex items-center gap-2">
          <select
            id="sort"
            value={sortOption}
            onChange={(e) => handleSort(e.target.value)}
            className="select select-bordered select-sm w-44"
          >
            <option value="default">Sort By Size</option>
            <option value="size-asc">(High → Low)</option>
            <option value="size-desc">(Low → High)</option>
          </select>
        </div>
      </div>

      {installedApps.length === 0 ? (
        <p className="text-center text-gray-500">No apps installed yet.</p>
      ) : (
        <div className="grid gap-4">
          {installedApps.map((app) => (
            <div
              key={app.id}
              className="flex flex-col sm:flex-row items-center justify-between bg-base-200 p-4 rounded-xl shadow-sm"
            >
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img
                  src={app.image}
                  alt={app.title}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div>
                  <h3 className="font-bold text-lg">{app.title}</h3>
                  <p className="text-sm text-gray-500">{app.size} MB</p>
                  <div className="flex gap-2 mt-1 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <FaDownload /> {app.downloads}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaStar className="text-yellow-500" /> {app.ratingAvg}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleUninstall(app.id, app.title)}
                className="btn bg-red-700 px-6 text-white btn-sm mt-3 sm:mt-0"
              >
                Uninstall
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyInstallationPage;
