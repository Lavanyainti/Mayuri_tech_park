import React, { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import toast from "react-hot-toast";

const Navbar = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);

  const activeTab = location.pathname;

  /* CLOSE MOBILE MENU ON ROUTE CHANGE */
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  /* ================= USER ================= */
  const getUser = () => {
    const userData = localStorage.getItem("userData");
    if (!userData) return null;

    try {
      return JSON.parse(userData);
    } catch {
      localStorage.removeItem("userData");
      return null;
    }
  };

  /* ================= NAVIGATION ================= */
  const handleNav = (path) => {

    if (path === "/dashboard") {
      const user = getUser();

      if (!user?.token) {
        toast.error("Please login first");
        return navigate("/login");
      }

      try {
        const decoded = JSON.parse(atob(user.token.split(".")[1]));

        if (Date.now() > decoded.exp * 1000) {
          localStorage.removeItem("userData");
          toast.error("Session expired");
          return navigate("/login");
        }

      } catch {
        localStorage.removeItem("userData");
        toast.error("Invalid token");
        return navigate("/login");
      }
    }

    navigate(path);
  };

  const navItems = [
    { name: "Admin", path: "/dashboard" },
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="w-full bg-black text-white shadow-md">

      <div className="max-w-7xl mx-auto px-6 md:px-10">

        <div className="flex justify-between items-center h-20">

          {/* LOGO */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => handleNav("/")}
          >
            <img
              src={logo}
              alt="logo"
              className="h-14 md:h-16 w-auto object-contain"
            />

            <div className="leading-tight ml-1">
              <h1 className="font-semibold text-lg md:text-xl">
                MAYURI
              </h1>

              <span className="block text-xs md:text-sm text-white/70">
                Builders & Developers
              </span>
            </div>
          </div>

          {/* HAMBURGER */}
          <div className="max-[900px]:block hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
            </button>
          </div>

          {/* DESKTOP MENU */}
          <div className="max-[900px]:hidden flex items-center gap-6">

            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`px-4 py-2 rounded-full transition-all duration-300
                ${
                  activeTab === item.path
                    ? "bg-white/20"
                    : "hover:bg-white/10"
                }`}
              >
                {item.name}
              </button>
            ))}

          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="max-[900px]:flex hidden flex-col items-center gap-6 py-6 bg-black">
          {navItems.map((item) => (
            <button key={item.path} onClick={() => handleNav(item.path)}>
              <span
                className={`text-lg ${
                  activeTab === item.path
                    ? "font-semibold"
                    : "text-white/80"
                }`}
              >
                {item.name}
              </span>
            </button>
          ))}
        </div>
      )}

    </nav>
  );
};

export default Navbar;