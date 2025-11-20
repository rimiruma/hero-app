import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { MdOutlineHome } from "react-icons/md";
import { FaAppStore } from "react-icons/fa6";
import { FaGithub, FaDownload } from "react-icons/fa";
import logo from "../../assets/logo.png";

const Navbar = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path) => {
    if (location.pathname === path) return; // already there
    setLoading(true);
    setTimeout(() => {
      navigate(path);
      setLoading(false);
    }, 1000); // 1 second delay before page load
  };

  const linkClasses = (path) =>
    `ml-3 flex items-center gap-1 transition duration-200 ${
      location.pathname === path
        ? "text-primary border-b-2 border-primary pb-1"
        : "hover:text-primary"
    }`;

  return (
    <div className="navbar bg-base-100 shadow-md px-4 md:px-8 sticky top-0 z-50">
      <div className="navbar-start flex items-center gap-2">
        <img src={logo} alt="logo" className="w-10 h-10" />
        <button
          onClick={() => handleNavigation("/")}
          className="btn btn-ghost text-xl font-bold normal-case text-primary"
        >
          HERO.IO
        </button>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-semibold">
          <li>
            <button onClick={() => handleNavigation("/")} className={linkClasses("/")}>
              <MdOutlineHome className="text-lg" />
              Home
            </button>
          </li>

          <li>
            <button
              onClick={() => handleNavigation("/allApps")}
              className={linkClasses("/allApps")}
            >
              <FaAppStore />
              Apps
            </button>
          </li>

          <li>
            <button
              onClick={() => handleNavigation("/installation")}
              className={linkClasses("/installation")}
            >
              <FaDownload />
              Installation
            </button>
          </li>
        </ul>
      </div>

      <div className="navbar-end">
        <a
          href="https://github.com/rimiruma"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary flex items-center gap-2"
        >
          <FaGithub /> Contribute
        </a>
      </div>

      {/* Loading overlay */}
      {loading && (
        <div className="fixed inset-0 bg-white/70 flex items-center justify-center z-[100]">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      )}
    </div>
  );
};

export default Navbar;
