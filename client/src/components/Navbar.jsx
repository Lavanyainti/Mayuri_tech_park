import React, { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";
import toast from "react-hot-toast";

const Navbar = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* ================= ACTIVE TAB AUTO ================= */
  const activeTab = location.pathname;

  /* ================= SCROLL EFFECT ================= */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ================= CLOSE MOBILE ON ROUTE CHANGE ================= */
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
    <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl z-50">

      {/* ================= NAVBAR ================= */}
      <div
        className={`
          rounded-2xl px-6 md:px-10
          flex justify-between items-center
          h-18 md:h-22
          backdrop-blur-xl
          border transition-all duration-500

          ${
            scrolled
              ? "bg-black/60  shadow-2xl border-3 border-white/50"
              : "bg-white/20 border-white/30 shadow-lg"
          }
        `}
      >

        {/* ================= LOGO ================= */}
       <div
  className="flex items-center  cursor-pointer"
  onClick={() => handleNav("/")}
>
  <img
    src={logo}
    alt="logo"
    className="h-14 md:h-16 lg:h-[72px] w-auto object-contain -mr-1"
  />

  <div className="leading-tight">
    <h1 className="font-semibold text-lg md:text-xl text-white">
      MAYURI
    </h1>

    <span
      className={`block text-xs md:text-sm font-normal transition ${
        scrolled ? "text-white/70" : "text-white/80"
      }`}
    >
      Builders & Developers
    </span>
  </div>
</div>
        {/* ================= HAMBURGER ================= */}
        <div className="max-[900px]:block hidden text-white">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>

        {/* ================= DESKTOP MENU ================= */}
        <div className="max-[900px]:hidden flex items-center gap-6 text-white">

          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNav(item.path)}
              className={`px-4 py-2 rounded-full transition-all duration-300 hover:scale-105
              ${
                activeTab === item.path
                  ? "bg-white/30 text-white shadow-md"
                  : "hover:bg-white/20"
              }`}
            >
              {item.name}
            </button>
          ))}

        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`max-[900px]:flex hidden mt-2 backdrop-blur-xl border rounded-2xl shadow-lg
        flex-col items-center gap-5 py-6 transition-all duration-300 text-white
        ${
          scrolled
            ? "bg-black/60 border-white/10"
            : "bg-white/20 border-white/30"
        }
        ${
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-5 pointer-events-none"
        }`}
      >

        {navItems.map((item) => (
          <button key={item.path} onClick={() => handleNav(item.path)}>
            <span
              className={`text-lg transition ${
                activeTab === item.path
                  ? "font-semibold"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {item.name}
            </span>
          </button>
        ))}

      </div>
    </div>
  );
};

export default Navbar;