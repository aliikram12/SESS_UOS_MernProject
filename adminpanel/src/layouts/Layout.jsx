import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom"; // 👈 Import Outlet

export default function Layout() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex">
      {/* Overlay for Mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-10 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`sticky top-0 left-0 w-64 bg-[#0a3d91] text-white 
        transform z-20 transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0 md:relative md:block`}
      >
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 min-h-screen bg-gray-50">
        {/* Topbar (visible only on mobile < md) */}
        <div className="p-4 md:hidden flex items-center justify-between bg-[#0a3d91] text-white">
          <h1 className="font-bold">Admin Panel</h1>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none"
          >
            {/* Hamburger Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                // Close Icon
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                // Hamburger Icon
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Page Content */}
        <div className="p-6">
          <Outlet /> {/* 👈 Ab ye nested routes render karega */}
        </div>
      </div>
    </div>
  );
}
