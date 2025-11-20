import { Link } from "react-router";
import logo from "../../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#1A1A1A] to-[#111] text-gray-300">
      <div className="max-w-[1100px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
          
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <img src={logo} alt="AF Company Logo" className="w-10 h-10" />
              <Link
                to="/"
                className="btn btn-ghost text-xl font-bold normal-case text-white"
              >
                AF COMPANY
              </Link>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              AF Company is a trusted name in digital solutions, building
              high-quality web and mobile applications tailored to meet
              business and user needs. We focus on reliability, innovation,
              and design excellence to help clients succeed in the modern world.
            </p>
          </div>

          <div>
            <h6 className="text-white font-semibold mb-4">Company</h6>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Our Vision</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
            </ul>
          </div>

          <div>
            <h6 className="text-white font-semibold mb-4">Services</h6>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Mobile Apps</a></li>
              <li><a href="#" className="hover:text-white">Web Development</a></li>
              <li><a href="#" className="hover:text-white">Cloud Solutions</a></li>
            </ul>
          </div>

          <div>
            <h6 className="text-white font-semibold mb-4">Information</h6>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 my-8"></div>

        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} AF Company. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center md:justify-end gap-6 text-sm">
            <a
              href="https://facebook.com"
              className="hover:text-white flex items-center gap-2"
            >
              📘 Facebook
            </a>
            <a
              href="https://linkedin.com"
              className="hover:text-white flex items-center gap-2"
            >
              💼 LinkedIn
            </a>
            <a
              href="https://twitter.com"
              className="hover:text-white flex items-center gap-2"
            >
              🌐 Twitter
            </a>
            <a
              href="mailto:support@afcompany.com"
              className="hover:text-white flex items-center gap-2"
            >
              ✉️ support@afcompany.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
