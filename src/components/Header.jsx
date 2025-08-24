import React, { useState, useEffect } from "react";
import { FaRegUserCircle } from "react-icons/fa";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setShowNavbar(false); // scrolling down → hide
      } else {
        setShowNavbar(true); // scrolling up → show
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`w-full fixed top-0 left-0 z-50 bg-black-900 backdrop-blur-md h-22 px-4 sm:px-6 lg:px-8 transition-transform duration-300 ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="relative flex items-center h-full">
        {/* Left: Logo */}
        <div className="flex-shrink-0">
          <img
            src="/logo.png.png"
            alt="Logo"
            className="h-10 w-auto rounded"
          />
        </div>

        {/* Center: Menu */}
        <div className="absolute left-1/2 transform -translate-x-1/2 flex space-x-4">
          <a
            href="#"
            style={{ textDecoration: "none" }}
            className="px-3 py-1.5 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white rounded-md text-light"
          >
            Games
          </a>

          <a
            href="#"
            style={{ textDecoration: "none" }}
            className="px-3 py-1.5 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white rounded-md text-light"
          >
            Newswire
          </a>
          <a
            href="#"
            style={{ textDecoration: "none" }}
            className="px-3 py-1.5 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white rounded-md text-light"
          >
            Videos
          </a>
          <a
            href="#"
            style={{ textDecoration: "none" }}
            className="px-3 py-1.5 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white rounded-md text-light"
          >
            Downloads
          </a>
          <a
            href="#"
            style={{ textDecoration: "none" }}
            className="px-3 py-1.5 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white rounded-md text-light"
          >
            Store
          </a>
          <a
            href="#"
            style={{ textDecoration: "none" }}
            className="px-3 py-1.5 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white rounded-md text-light"
          >
            Support
          </a>
        </div>

        {/* Right: Notifications + Profile */}
        <div className="ml-auto flex items-center space-x-4">
          <a
            href="#"
            style={{ textDecoration: "none" }}
            className="px-3 py-1.5 text-sm font-medium text-white bg-gray-950/50 rounded-md"
          >
            Dashboard
          </a>
          <button className="relative rounded-full p-1 text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 me-3">
            <span className="sr-only">View notifications</span>
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
              />
            </svg>
          </button>

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              className="flex rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <span className="sr-only">Open user menu</span>
              <FaRegUserCircle className="h-6 w-6 rounded-full text-white " />
            </button>

            {profileMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-gray-800 ring-1 ring-black ring-opacity-5 focus:outline-none">
                <a
                  href="#"
                  className="block px-4 py-2 text-sm text-gray-300 hover:bg-white/5"
                >
                  Your Profile
                </a>
                <a
                  href="#"
                  className="block px-4 py-2 text-sm text-gray-300 hover:bg-white/5"
                >
                  Settings
                </a>
                <a
                  href="#"
                  className="block px-4 py-2 text-sm text-gray-300 hover:bg-white/5"
                >
                  Sign out
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="sm:hidden ml-auto">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <span className="sr-only">Open main menu</span>
            {mobileMenuOpen ? (
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-gray-900/50 backdrop-blur-md px-2 pt-2 pb-3 space-y-1">
          <a
            href="#"
            className="block px-3 py-2 rounded-md text-base font-medium text-white bg-gray-950/50"
          >
            Dashboard
          </a>
          <a
            href="#"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white"
          >
            Team
          </a>
          <a
            href="#"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white"
          >
            Projects
          </a>
          <a
            href="#"
            className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white"
          >
            Calendar
          </a>
        </div>
      )}
    </nav>
  );
}
