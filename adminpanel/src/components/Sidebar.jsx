import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { name: "Dashboard", path: "/" },
    { name: "Announcements", path: "/announcements" },
    { name: "Events", path: "/events" },
    { name: "Media", path: "/media" },
    { name: "Wing", path: "/teams" },
    { name: "Members", path: "/members" },
  ];

  return (
    <div className="sticky top-0 left-0 self-start w-64 h-screen bg-[#0a3d91] text-white p-6 font-poppins">
      {/* Logo */}
      <div className="flex flex-col items-center mb-6">
        <img src={logo} alt="Logo" className="w-16 h-16 md:w-40 md:h-20 mb-2" />
        <h2 className="text-lg md:text-xl font-bold text-white mt-2">Admin Panel</h2>
      </div>

      {/* Nav */}
      <ul className="space-y-3 md:space-y-4 mt-4 md:mt-6">
        {links.map((link) => (
          <li key={link.path}>
            <Link
              to={link.path}
              className={`block px-3 py-2 md:px-4 md:py-2 rounded-md text-sm md:text-base transition-all duration-200 ${
                location.pathname === link.path
                  ? "bg-blue-600 text-white font-semibold"
                  : "hover:bg-blue-700 hover:text-gray-200"
              }`}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
