import { useParams, useLoaderData } from "react-router";
import { AiTwotoneLike } from "react-icons/ai";
import { FaDownload, FaStar, FaReact } from "react-icons/fa";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const LoadingSpinner = () => (
  <div className="flex justify-center items-center min-h-[60vh]">
    <span className="loading loading-ring loading-lg text-primary"></span>
  </div>
);

const AppDetails = () => {
  const { id } = useParams();
  const apps = useLoaderData();
  const [loading, setLoading] = useState(true);
  const [installing, setInstalling] = useState(false); // NEW STATE
  const [app, setApp] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    if (apps && apps.length > 0) {
      setTimeout(() => {
        const foundApp = apps.find((a) => a.id === parseInt(id));
        setApp(foundApp);

        const installedApps =
          JSON.parse(localStorage.getItem("installedApps")) || [];
        const alreadyInstalled = installedApps.some(
          (a) => a.id === parseInt(id)
        );
        setIsInstalled(alreadyInstalled);

        setLoading(false);
      }, 500);
    }
  }, [apps, id]);

  if (loading) return <LoadingSpinner />;
  if (!app)
    return <p className="text-center text-red-500 mt-10">App not found.</p>;

  const { title, image, downloads, ratingAvg, companyName, ratings } = app;

  const ratingsData = (ratings || [
    { name: "1 star", count: 510 },
    { name: "2 star", count: 800 },
    { name: "3 star", count: 2300 },
    { name: "4 star", count: 7400 },
    { name: "5 star", count: 17690 },
  ]).slice().reverse();

  const handleInstall = () => {
    if (installing || isInstalled) return;

    setInstalling(true);

    setTimeout(() => {
      const installedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
      const alreadyInstalled = installedApps.some((a) => a.id === app.id);

      if (!alreadyInstalled) {
        installedApps.push(app);
        localStorage.setItem("installedApps", JSON.stringify(installedApps));
        toast.success(`${title} installed successfully!`);
        setIsInstalled(true);
      } else {
        toast.info("App is already installed.");
      }

      setInstalling(false);
    }, 2000);
  };

  const handleUninstall = () => {
    const installedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
    const updated = installedApps.filter((a) => a.id !== app.id);
    localStorage.setItem("installedApps", JSON.stringify(updated));
    toast.warn(`${title} installed.`);
    setIsInstalled(false);
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-6">
      <div className="grid md:grid-cols-2 gap-10 items-center mb-10">
        <div>
          <img
            src={image}
            alt={title}
            className="w-full h-72 object-cover rounded-2xl shadow-md"
          />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-3">{title}</h1>
          <p className="text-gray-600 mb-2 italic">
            Developed by{" "}
            <span className="font-medium text-primary">{companyName}</span>
          </p>
          <div className="divider"></div>

          <div className="grid grid-cols-3 gap-5 text-center mt-5">
            <div>
              <FaDownload className="text-green-500 text-3xl mx-auto mb-2" />
              <p className="font-semibold">Downloads</p>
              <span className="text-lg font-black text-gray-600">{downloads}+</span>
            </div>

            <div>
              <FaStar className="text-yellow-400 text-3xl mx-auto mb-2" />
              <p className="font-semibold">Avg Rating</p>
              <span className="text-lg font-black text-gray-600">{ratingAvg}</span>
            </div>

            <div>
              <AiTwotoneLike className="text-primary text-3xl mx-auto mb-2" />
              <p className="font-semibold">Total Reviews</p>
              <span className="text-lg font-black text-gray-600">54k</span>
            </div>
          </div>

          <div className="mt-6">
            {isInstalled ? (
              <button
                onClick={handleUninstall}
                className="btn bg-red-700 text-white w-full md:w-auto"
              >
                installed
              </button>
            ) : (
              <button
                onClick={handleInstall}
                disabled={installing || isInstalled}
                className={`btn w-full md:w-auto flex items-center justify-center gap-2 ${
                  installing
                    ? "btn-warning"
                    : isInstalled
                    ? "btn-disabled bg-gray-400 text-white"
                    : "btn-primary"
                }`}
              >
                {installing ? (
                  <>
                    <span className="loading loading-spinner"></span>
                    Installing...
                  </>
                ) : (
                  <>
                    <FaReact className="text-cyan-400 text-xl animate-spin-slow" />
                    Install Now (291 MB)
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="divider"></div>

      <div className="bg-base-200 p-6 rounded-2xl shadow-sm mb-10">
        <h3 className="text-xl font-semibold mb-4">Ratings</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart
            data={ratingsData}
            layout="vertical"
            margin={{ left: 30, right: 20 }}
          >
            <XAxis type="number" hide />
            <YAxis
              dataKey="name"
              type="category"
              width={80}
              tick={{ fill: "#555", fontSize: 12 }}
            />
            <Tooltip formatter={(value) => `${value} Reviews`} />
            <Bar dataKey="count" radius={[0, 8, 8, 0]}>
              {ratingsData.map((_, index) => (
                <Cell key={index} fill="#fb923c" />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="divider"></div>
      <div>
      <p className="text-gray-700 leading-relaxed mb-4"> This focus app takes the proven Pomodoro technique and makes it even more practical for modern lifestyles. Instead of just setting a timer, it builds a complete environment for deep work, minimizing distractions and maximizing concentration. Users can create custom work and break intervals, track how many sessions they complete each day, and review detailed statistics about their focus habits over time. The design is minimal and calming, reducing cognitive load so you can focus entirely on the task at hand. Notifications gently let you know when to pause and when to resume, helping you maintain a healthy rhythm between work and rest. </p>

       <p className="text-gray-700 leading-relaxed mb-4">A unique feature of this app is the integration of task lists with timers. You can assign each task to a specific Pomodoro session, making your schedule more structured. The built-in analytics show not only how much time you’ve worked but also which tasks consumed the most energy. This allows you to reflect on your efficiency and adjust your workflow accordingly. The app also includes optional background sounds such as white noise, nature sounds, or instrumental music to create a distraction-free atmosphere. </p>
        <p className="text-gray-700 leading-relaxed mb-4">For people who struggle with procrastination, the app provides motivational streaks and achievements. Completing multiple Pomodoro sessions unlocks milestones, giving a sense of accomplishment. This gamified approach makes focusing more engaging and less like a chore. Whether you’re studying for exams, coding, writing, or handling office work, the app adapts to your routine. By combining focus tracking, task management, and motivational tools, this Pomodoro app ensures that you not only work harder but also smarter. It is a personal trainer for your brain, keeping you disciplined, refreshed, and productive throughout the day.</p> <p className="text-gray-700 leading-relaxed mb-4"> Users can create custom work and break intervals, track focus sessions, and review detailed statistics about their performance over time. The calm, minimal design keeps your attention on tasks that matter. </p>
        </div>
    </div>
  );
};

export default AppDetails;
