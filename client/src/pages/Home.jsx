import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

import building5 from "../assets/building5.png";
import building4 from "../assets/bg_image.png";
import building3 from "../assets/building3.jpg";
import building2 from "../assets/parallex2.png";
import img3 from '../assets/building8.avif'
import img4 from '../assets/building9.avif'
import enquiry from '../assets/enquiry.jpg'
import building10 from "../assets/building10.jpg";
import building11 from "../assets/building11.jpg";
import building12 from "../assets/building12.jpg";
import services4 from "../assets/services4.png";
import services5 from "../assets/services5.png";
import services6 from "../assets/services6.png";
import services7 from "../assets/services7.png";
import services8 from "../assets/services8.png";


// core + module CSS
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
/* ================= ANIMATION ================= */
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

/* ================= BASE URL ================= */
const BASE_URL = "http://localhost:5009/"; // adjust to your server

const Home = () => {
  const navigate = useNavigate();

   useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  /* ================= FORM STATES ================= */
  const [name, setName] = useState("");
  const [email, setMail] = useState("");
  const [number, setNumber] = useState("");

  /* ================= PROJECTS ================= */
  const [projects, setProjects] = useState([]);

  /* ================= ABOUT ================= */

const [isDesktop, setIsDesktop] = useState(false);

/* detect screen size */
useEffect(() => {
  const checkScreen = () => {
    setIsDesktop(window.innerWidth >= 1024); // lg breakpoint
  };

  checkScreen();
  window.addEventListener("resize", checkScreen);
  return () => window.removeEventListener("resize", checkScreen);
}, []);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await axios.get(`${BASE_URL}api/getProjects`);
        setProjects(data.projects);
      } catch (err) {
        console.log(err);
        toast.error("Error fetching projects");
      }
    };
    fetchProjects();
  }, []);

  /* ================= FORM SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedNumber = number.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) return toast.error("Name is required");
    if (!trimmedNumber) return toast.error("Phone number is required");
    if (!trimmedEmail) return toast.error("Email is required");

    if (!/^[a-zA-Z\s]+$/.test(trimmedName))
      return toast.error("Name can only contain letters");
    if (!/^\d{10}$/.test(trimmedNumber))
      return toast.error("Phone number must be 10 digits only");
    if (!/^\S+@\S+\.\S+$/.test(trimmedEmail))
      return toast.error("Please enter a valid email");

    try {
      await axios.post(`${BASE_URL}api/saveEnquiry`, {
        name: trimmedName,
        email: trimmedEmail,
        number: trimmedNumber,
        type: "Home",
      });

      toast.success("Submitted successfully");

      setName("");
      setMail("");
      setNumber("");

     // Download brochure (DEV + PROD SAFE)
    try {
  const res = await fetch("/brochure.pdf");
  const blob = await res.blob();
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Mayuri-Tech-Park.pdf"; // filename
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
} catch (err) {
  toast.error("Failed to download brochure");
  console.log(err);
}
    } catch {
      toast.error("Something went wrong");
    }
  };

  /* ================= WHATSAPP ================= */
  const handleWhatsapp = () => {
    window.open(
      `https://wa.me/9550327339?text=Hi I am interested in Mayuri Tech Park`,
      "_blank"
    );
  };

  const sections = [
  {
    title: "Modern Architecture",
    desc: "Experience contemporary design with world-class construction quality and attention to detail.",
    img: building10,
  },
  {
    title: "Prime Location",
    desc: "Strategically located with seamless connectivity to major hubs and city landmarks.",
    img: building12,
  },
  {
    title: "Luxury Amenities",
    desc: "Enjoy premium lifestyle with curated amenities designed for comfort and elegance.",
    img: building11,
  },
  {
    title: "Trusted Investment",
    desc: "Secure your future with high-value properties built for long-term growth.",
    img: building5,
  },
];

const section = "py-15 md:py-32";

const heroImages = [building4, building10, building11, building5];
const [current, setCurrent] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrent((prev) => (prev + 1) % heroImages.length);
  }, 4000);
  return () => clearInterval(interval);
}, []);

const services = [
  { title: "Real Estate\nDevelopment", img: services4, bg: "bg-white" },
  { title: "Project\nManagement", img: services5, bg: "bg-[#e5f074]" },
  { title: "Investment &\nCapital", img: services6, bg: "bg-white" },
];

const services2 = [
  { title: "Construction\nManagement", img: services8 },
  { title: "Architecture &\nDesign", img: services7 },
];

const ServiceCard = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.03 }}
      className="relative bg-white rounded-[45px] h-[380px] md:h-[320px]  p-10 overflow-hidden group cursor-pointer  shadow-lg"
    >
      {/* ===== SIMPLE YELLOW HOVER FILL ===== */}
     <div className="absolute inset-0 overflow-hidden">
  <div
    className="
      absolute -top-1/2 -right-1/2
      w-[200%] h-[200%]
      bg-[#e5f074]
      rotate-45
      scale-0
      group-hover:scale-100
      origin-top-right
      transition-transform duration-700 ease-out
    "
  />
</div>

      {/* ===== WHITE CUT CORNER ===== */}
      <div className="absolute -top-[1px] -right-[1px] z-20 bg-[#fafafa] h-24 w-24 rounded-bl-[45px]" />

      {/* ===== ICON ===== */}
      <div className="absolute top-5 right-5 z-30 transition-transform duration-300 group-hover:scale-110">
        <div className=" p-4 rounded-full shadow-md">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="black"
            strokeWidth="3"
          >
            <path d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
        </div>
      </div>

      {/* ===== IMAGE (BOTTOM LEFT FIXED) ===== */}
      <img
        src={item.img}
        alt={item.title}
        className="
          absolute -left-10 sm:top-40 top-60
          w-[85%] object-contain object-left-bottom 
          z-10 transition-transform duration-500 
          group-hover:scale-105
        "
      />

      {/* ===== TEXT ===== */}
      <div className="relative z-20 group-hover:text-black">
        <h3 className="text-2xl md:text-3xl font-extrabold whitespace-pre-line leading-tight">
          {item.title}
        </h3>
      </div>
    </motion.div>
  );
};
  return (
   <div className="relative overflow-hidden font-[Poppins]">
      {/* ===== SOFT GLOBAL BG ===== */}
      

      {/* ================= HERO ================= */}
<section className="relative sm:h-full h-[90vh] flex items-center pb-20 md:pb-40 overflow-visible">

 {/* ================= BACKGROUND SLIDER ================= */}
  {heroImages.map((img, i) => (
    <motion.img
      key={i}
      src={img}
      className="absolute inset-0 w-full h-full object-cover"
      initial={{ opacity: 0 }}
      animate={{ opacity: current === i ? 1 : 0 }}
      transition={{ duration: 1 }}
    />
  ))}

  {/* ================= OVERLAY ================= */}
  <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/30 to-black/10" />

  {/* ================= CONTENT ================= */}
 <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 flex items-center min-h-screen sm:pt-0 pt-40">
  <motion.div
    key={current}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.2 }}
    className="max-w-xl text-white text-center md:text-left mx-auto md:mx-0 px-2 md:px-0"
  >
    <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold leading-tight md:leading-tight">
      {[
        <>Luxury Living <br /> <span className="text-gray-300">Starts Here</span></>,
        <>Build Your Future <br /> <span className="text-gray-300">With Us</span></>,
        <>Premium Spaces <br /> <span className="text-gray-300">Redefined</span></>,
        <>Smart Investment <br /> <span className="text-gray-300">Opportunities</span></>,
      ][current]}
    </h1>

    <p className="mt-6 text-gray-200">
      Premium residential & commercial developments crafted for modern lifestyle.
    </p>

    {/* Added 'justify-center' for mobile and 'md:justify-start' for desktop */}
    <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-8">
      <button
        onClick={() => navigate("/projects")}
        className="bg-white text-black px-7 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition"
      >
        View Projects
      </button>

      <button
        onClick={() => navigate("/contact")}
        className="border border-white px-7 py-3 rounded-full backdrop-blur-md hover:bg-white hover:text-black transition"
      >
        Contact Us
      </button>
    </div>
  </motion.div>
</div>

  {/* ========================================================= */}
  {/* ================= DESKTOP FLOATING CARDS ================= */}
  {/* ========================================================= */}
  <div className="hidden md:block absolute left-0 w-full bottom-[-90px] px-6 lg:px-16 z-20">
    <motion.div
      className="max-w-7xl mx-auto grid grid-cols-3 gap-10"
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.3 }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.25,
          },
        },
      }}
    >

      {[
        {
          title: "High Quality",
          desc: "Premium construction with modern design and finest materials.",
          type: "white",
        },
        {
          title: "Professional Service",
          desc: "24/7 support and customer satisfaction with expert guidance.",
          type: "white",
        },
        {
          title: "Trusted Partnership",
          desc: "Building long-term relationships with transparency and trust.",
          type: "image",
          img: building5,
        },
      ].map((item, i) => (

        <motion.div
          key={i}
          className={`group relative overflow-hidden rounded-2xl shadow-2xl h-64 p-10 flex flex-col justify-end ${
            item.type === "white" ? "bg-white" : ""
          }`}
          variants={{
            hidden: { opacity: 0, y: 120, scale: 0.8 },
            show: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: 0.7, ease: "easeOut" },
            },
          }}
          whileHover={{ scale: 1.03 }}
        >

          <div className="absolute inset-0 overflow-hidden">
            <div className="
              absolute inset-0
              bg-gradient-to-tr from-black/90 via-black/80 to-black/60
              transform translate-x-full -translate-y-full rotate-45
              group-hover:translate-x-0 group-hover:translate-y-0
              transition-all duration-700 ease-out
            " />
          </div>

          {/* WHITE CARD */}
          {item.type === "white" && (
            <div className="relative z-10 group-hover:text-white">
              <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
              <p className="text-base text-gray-600 group-hover:text-gray-200">
                {item.desc}
              </p>
            </div>
          )}

          {/* IMAGE CARD */}
         {item.type === "image" && (
          <>
            {/* background image */}
            <img
              src={item.img}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* BASE DARK LAYER */}
            <div className="absolute inset-0 bg-black/20" />

            {/* RIGHT-UP CORNER DARK SWEEP */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="
                absolute -top-full -right-full w-[200%] h-[200%]
                bg-black/80
                transform rotate-45
                group-hover:translate-x-1/2 group-hover:translate-y-1/2
                transition-all duration-700 ease-out
              " />
            </div>

            {/* TEXT */}
            <div className="relative z-10 text-white">
              <h3 className="text-2xl font-semibold mb-3">
                {item.title}
              </h3>

              <p className="text-base leading-relaxed text-gray-200">
                {item.desc}
              </p>
            </div>
          </>
        )}



        </motion.div>
      ))}

    </motion.div>
  </div>

</section>

{/* ========================================================= */}
{/* ================= MOBILE CARDS (BELOW HERO) ============= */}
{/* ========================================================= */}
<div className="block md:hidden px-6 mt-1">

  <div
    className="max-w-7xl mx-auto grid grid-cols-1 gap-6"  
  >

    {[
      {
        title: "High Quality",
        desc: "Premium construction with modern design and finest materials.",
        type: "white",
      },
      {
        title: "Professional Service",
        desc: "24/7 support and customer satisfaction with expert guidance.",
        type: "white",
      },
      {
        title: "Trusted Partnership",
        desc: "Building long-term relationships with transparency and trust.",
        type: "image",
        img: building5,
      },
    ].map((item, i) => (

      <div
        key={i}
        className="group relative overflow-hidden rounded-2xl shadow-2xl h-64 p-10 flex flex-col justify-end bg-white"
        
      >

       <div className="absolute inset-0 overflow-hidden">
            <div className="
              absolute inset-0
              bg-gradient-to-tr from-black/90 via-black/80 to-black/60
              transform translate-x-full -translate-y-full rotate-45
              group-hover:translate-x-0 group-hover:translate-y-0
              transition-all duration-700 ease-out
            " />
          </div>

          {/* WHITE CARD */}
          {item.type === "white" && (
            <div className="relative z-10 group-hover:text-white">
              <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
              <p className="text-base text-gray-600 group-hover:text-gray-200">
                {item.desc}
              </p>
            </div>
          )}

        {/* IMAGE CARD */}
        {item.type === "image" && (
          <>
            {/* background image */}
            <img
              src={item.img}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* BASE DARK LAYER */}
            <div className="absolute inset-0 bg-black/20" />

            {/* RIGHT-UP CORNER DARK SWEEP */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="
                absolute -top-full -right-full w-[200%] h-[200%]
                bg-black/80
                transform rotate-45
                group-hover:translate-x-1/2 group-hover:translate-y-1/2
                transition-all duration-700 ease-out
              " />
            </div>

            {/* TEXT */}
            <div className="relative z-10 text-white">
              <h3 className="text-2xl font-semibold mb-3">
                {item.title}
              </h3>

              <p className="text-base leading-relaxed text-gray-200">
                {item.desc}
              </p>
            </div>
          </>
        )}



      </div>
    ))}

  </div>
</div>

{/* About */}
  <section
  className={`${section} relative bg-white text-black overflow-hidden`}
>

  {/* BACKGROUND */}
  <div
    className="absolute inset-0 opacity-10 bg-no-repeat bg-left bg-contain pointer-events-none"
    style={{ backgroundImage: `url(${building5})` }}
  />

  {/* MAIN GRID */}
  <div className="relative max-w-7xl mx-auto px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

    {/* ================= LEFT ================= */}
    <motion.div
      initial={isDesktop ? { opacity: 0, x: -60 } : false}
      whileInView={isDesktop ? { opacity: 1, x: 0 } : false}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.8 }}
      className="text-center lg:text-left"
    >
      <p className="text-sm tracking-widest text-gray-500 mb-4">
        ● ABOUT US
      </p>

      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
        Crafting Spaces That <br /> Define Lifestyle
      </h2>

      <p className="mt-6 text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
        We design and develop premium residential and commercial spaces
        that combine modern architecture with functionality and elegance.
      </p>

      <button
        onClick={() => navigate("/about")}
        className="mt-8 border-b-2 border-black pb-1 font-semibold hover:opacity-70 transition"
      >
        MORE ABOUT US →
      </button>
    </motion.div>

    {/* ================= RIGHT ================= */}
    <motion.div
      initial={isDesktop ? { opacity: 0, x: 60, scale: 0.9 } : false}
      whileInView={isDesktop ? { opacity: 1, x: 0, scale: 1 } : false}
      transition={{ duration: 0.9 }}
      className="relative flex flex-col items-center lg:items-start"
    >

      {/* IMAGE */}
      <motion.img
        src={building5}
        className="rounded-2xl w-full max-w-md lg:max-w-full h-[280px] sm:h-[350px] lg:h-[420px] object-cover shadow-xl"
        whileHover={isDesktop ? { scale: 1.02 } : {}}
      />

      {/* EXPERIENCE CARD */}
      <motion.div
        initial={isDesktop ? { opacity: 0, y: 40, scale: 0.8 } : false}
        whileInView={isDesktop ? { opacity: 1, y: 0, scale: 1 } : false}
        transition={{ duration: 0.6 }}
        whileHover={isDesktop ? { scale: 1.05 } : {}}
        className="mt-4 lg:absolute lg:-bottom-6 lg:-left-6 bg-white shadow-xl rounded-2xl p-6 w-full lg:w-auto text-center lg:text-left"
      >
        <p className="text-3xl font-bold">15+</p>
        <p className="text-gray-500 text-sm">Years Experience</p>
      </motion.div>

      {/* STATS CARD */}
      <motion.div
        initial={isDesktop ? { opacity: 0, x: 40 } : false}
        whileInView={isDesktop ? { opacity: 1, x: 0 } : false}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-4 lg:mt-0 lg:absolute lg:top-10 lg:-right-10 bg-white shadow-xl rounded-2xl p-6 space-y-4 w-full lg:w-auto"
      >
        <div className="text-center lg:text-left">
          <p className="text-2xl font-bold">50+</p>
          <p className="text-gray-500 text-sm">Projects</p>
        </div>

        <div className="text-center lg:text-left">
          <p className="text-2xl font-bold">500+</p>
          <p className="text-gray-500 text-sm">Happy Clients</p>
        </div>
      </motion.div>

    </motion.div>
  </div>

</section>
    {/* Projects */}
{/* ================= EXPLORE PROJECTS ================= */}
{/* ================= EXPLORE PROJECTS ================= */}
<motion.section
  className="sm:py-10 py-1 text-black"
  initial={isDesktop ? "hidden" : false}
  whileInView={isDesktop ? "show" : false}
  viewport={{ once: false, amount: 0.2 }}
  variants={
    isDesktop
      ? {
          hidden: {},
          show: { transition: { staggerChildren: 0.2 } },
        }
      : {}
  }
>
  <div className="max-w-7xl mx-auto px-6 lg:px-16">

    {/* ================= HEADER ================= */}
    <motion.div
      className="mb-16 flex justify-center"
      style={{ fontFamily: "Space Grotesk, sans-serif" }}
      initial={isDesktop ? { opacity: 0, y: 40 } : false}
      whileInView={isDesktop ? { opacity: 1, y: 0 } : false}
      transition={{ duration: 0.6 }}
    >
      <div className="text-center md:text-left">

        {/* DESKTOP */}
        <div className="hidden md:block relative">
          <h2 className="text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight">
            EXPLORE <br />
            <span className="relative inline-block">
              OUR NEWEST
              <span className="absolute -left-40 top-1/2 -translate-y-1/2 text-xs tracking-[0.4em] text-gray-400 whitespace-nowrap">
                ● PORTFOLIO
              </span>
            </span>
            <br />
            PROJECTS
          </h2>
        </div>

        {/* MOBILE */}
        <div className="block md:hidden text-center">
          <p className="text-xs tracking-[0.4em] text-gray-400 mb-3">
            ● PORTFOLIO
          </p>

          <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight">
            EXPLORE <br />
            OUR NEWEST <br />
            PROJECTS
          </h2>
        </div>

      </div>
    </motion.div>

    {/* ================= GRID ================= */}
    {projects.length >= 4 && (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">

        {projects.slice(0, 4).map((project, index) => {

          const imageHeights = [
            "h-[320px]",
            "h-[250px]",
            "h-[450px]",
            "h-[260px]",
          ];
          const smImageHeights=[
            "h-[250px]",
            "h-[250px]",
            "h-[250px]",
            "h-[250px]",
          ]

          const isTextTop = index % 2 === 1;

          return (
            <motion.div
              key={project._id}
              className="flex flex-col gap-2"
              initial={
                isDesktop
                  ? { opacity: 0, y: 80, scale: 0.92 }
                  : { opacity: 1 }
              }
              whileInView={
                isDesktop
                  ? { opacity: 1, y: 0, scale: 1 }
                  : {}
              }
              viewport={{ once: false, amount: 0.3 }}
              transition={
                isDesktop
                  ? { duration: 0.6, ease: "easeOut" }
                  : {}
              }
            >

              {/* ===== DESKTOP TOP TEXT ===== */}
              {isTextTop && (
                <div className="px-1 hidden lg:block">
                  <h3 className="text-2xl font-bold uppercase tracking-wide">
                    {project.title}
                  </h3>

                  <button
                    onClick={() => navigate(`/details/${project._id}`)}
                    className="text-sm font-bold mt-1 border-b border-black hover:opacity-70"
                  >
                    SEE FULL PROJECT →
                  </button>
                </div>
              )}

              {/* ================= IMAGE ================= */}
              <motion.div
                onClick={() => navigate(`/details/${project._id}`)}
                className="relative overflow-hidden rounded-lg cursor-pointer group"
                whileHover={isDesktop ? { scale: 1.02 } : {}}
                transition={{ duration: 0.3 }}
              >
                <img
                  src={BASE_URL + project.heroImage.replace(/\\/g, "/")}
                  alt={project.imagesAlt?.[0] || project.title}
                  className={`w-full object-cover ${
  isDesktop
    ? imageHeights[index]
    : "h-[260px] "
} transition duration-700 ease-out ${
                    isDesktop ? "group-hover:scale-110" : ""
                  }`}
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-90" />

                {/* LOCATION BADGE */}
                <div className="absolute top-3 left-3 flex items-center gap-2 bg-white/80 backdrop-blur-md text-black text-xs px-3 py-1 rounded-full shadow-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-4 h-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 11c1.657 0 3-1.343 3-3S13.657 5 12 5s-3 1.343-3 3 1.343 3 3 3z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 8.5c0 7-7.5 12.5-7.5 12.5S4.5 15.5 4.5 8.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>

                  <span>{project.location || "Prime Location"}</span>
                </div>
              </motion.div>

              {/* MOBILE TEXT */}
              <div className="px-1 lg:hidden text-center">
                <h3 className="text-2xl font-bold uppercase tracking-wide">
                  {project.title}
                </h3>

                <button
                  onClick={() => navigate(`/details/${project._id}`)}
                  className="text-sm font-bold mt-1 border-b border-black"
                >
                  SEE FULL PROJECT →
                </button>
              </div>

              {/* DESKTOP BOTTOM TEXT */}
              {!isTextTop && (
                <div className="px-1 hidden lg:block">
                  <h3 className="text-2xl font-bold uppercase tracking-wide">
                    {project.title}
                  </h3>

                  <button
                    onClick={() => navigate(`/details/${project._id}`)}
                    className="text-sm font-bold mt-1 border-b border-black hover:opacity-70"
                  >
                    SEE FULL PROJECT →
                  </button>
                </div>
              )}

            </motion.div>
          );
        })}
      </div>
    )}
  </div>
</motion.section>

<section>

  {sections.map((item, i) => (
    <div key={i} className="relative h-[40vh] md:h-[50vh] w-full overflow-hidden">

      {/* PARALLAX IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center md:bg-fixed"
        style={{ backgroundImage: `url(${item.img})` }}
      />

      {/* 50% WHITE EFFECT */}
      <div
        className={`
          absolute top-0 h-full
          w-full md:w-1/2
          bg-white/90 md:bg-white/85
          flex items-center
          ${i % 2 === 0 ? "left-0" : "right-0"}
        `}
      >
        <div className="px-6 sm:px-10 md:px-20 max-w-lg">

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-800">
            {item.title}
          </h2>

          <div className="w-10 sm:w-12 h-[3px] bg-green-500 my-4 md:my-5" />

          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            {item.desc}
          </p>

        </div>
      </div>

    </div>
  ))}

</section>

{/* ================= SCROLLING INFO ================= */}
<section className="bg-white py-14 overflow-hidden">

<div className="relative">

{/* scrolling track */}
<div className="flex whitespace-nowrap animate-scroll md:animate-scroll-slow gap-16 text-black font-semibold text-xl">

{[
  "Luxury Living",
  "Prime Locations",
  "Modern Architecture",
  "Smart Investment",
  "High ROI Properties",
  "Premium Amenities",
  "Trusted Developer",
  "Future Ready Spaces",
].concat([
  "Luxury Living",
  "Prime Locations",
  "Modern Architecture",
  "Smart Investment",
  "High ROI Properties",
  "Premium Amenities",
  "Trusted Developer",
  "Future Ready Spaces",
]).map((item, i) => (

<span key={i} className="flex items-center gap-6">
  {item}
  <span className="text-gray-400">•</span>
</span>

))}

</div>

</div>

</section>

      {/* ================= GALLERY PREVIEW ================= */}
     {/* ================= PARALLAX GALLERY STORY ================= */}
<section className="relative min-h-[100vh] md:h-[120vh] overflow-hidden">

  {/* PARALLAX BACKGROUND */}
  <div
    className="absolute inset-0 bg-cover bg-center bg-fixed blur-sm"
    style={{ backgroundImage: `url(${building10})` }}
  />

  {/* DARK OVERLAY */}
  <div className="absolute inset-0 bg-black/5" />

  <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 h-full flex items-center">

    <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center w-full">

      {/* ================= LEFT TEXT ================= */}
      <div className="text-white max-w-xl mt-5 sm:mt-0 text-center lg:text-left mx-auto lg:mx-0">

        <p className="tracking-[0.3em] text-xs sm:text-sm opacity-80">
          ● OUR PROJECTS GALLERY
        </p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mt-5 leading-tight">
          Spaces Built <br/> For Future Living
        </h2>

        <p className="mt-4 sm:mt-6 text-sm sm:text-base text-gray-200 leading-relaxed">
          Discover thoughtfully designed residential and commercial
          developments combining luxury architecture, prime locations,
          and modern lifestyle experiences.
        </p>

        <button
          onClick={() => navigate("/gallery")}
          className="mt-6 sm:mt-8 bg-white text-black px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold hover:scale-105 transition"
        >
          Explore Gallery
        </button>

      </div>

      {/* ================= RIGHT COLLAGE ================= */}
     {/* ================= RIGHT COLLAGE ================= */}
<div className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[650px]">

  {projects
    .flatMap(p => p.images)
    .slice(0, 8)
    .map((img, i) => {

      const positions = [
        "top-[5%] left-[10%] w-[30%] h-[30%] z-[5]",
        "top-[10%] right-[10%] w-[28%] h-[28%] z-[4]",
        "top-[35%] left-[5%] w-[35%] h-[40%] z-[6]",
        "top-[40%] right-[5%] w-[32%] h-[35%] z-[3]",
        "bottom-[5%] left-[20%] w-[30%] h-[30%] z-[7]",
        "bottom-[0%] right-[15%] w-[28%] h-[32%] z-[2]",
        "top-[20%] left-[35%] w-[25%] h-[25%] z-[8]",
        "bottom-[15%] right-[35%] w-[22%] h-[25%] z-[1]",
      ];

      return (
        <motion.div
          key={i}
          className={`absolute ${positions[i]} overflow-hidden  shadow-2xl group`}

          initial={{ opacity: 0, scale: 0.7 }}
          animate={{
            opacity: [0.8, 1, 0.8],
            y: [0, -10, 0],   // floating effect
            scale: [0.95, 1, 0.95],
          }}
          transition={{
            duration: 4 + i,   // different speed for each
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        >
          <img
            src={BASE_URL + img.replace(/\\/g,"/")}
            className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
          />
        </motion.div>
      );
  })}

</div>

    </div>
  </div>
</section>

 
  {/* Services */}
  <section className="relative overflow-hidden bg-[#fafafa] py-20 md:py-32 px-4 md:px-10">
  {/* HEADER */}
  <div className="text-center max-w-3xl mx-auto mb-16">
    <p className="text-[11px] font-bold tracking-[0.25em] text-gray-500 mb-4 bg-white/60 px-5 py-1.5 rounded-full inline-block border border-gray-100 shadow-sm">
      ● WHAT WE OFFER
    </p>

    <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-[1.1] tracking-tighter text-[#1a1a1a]">
      Take a brief look at some of<br className="hidden md:block" />
      the services we offer
    </h2>
  </div>

  {/* GRID */}
  <div className="max-w-[1400px] mx-auto space-y-10">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {services.map((item, i) => (
        <ServiceCard key={i} item={item} index={i} />
      ))}
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 lg:w-[70%] mx-auto">
      {services2.map((item, i) => (
        <ServiceCard key={i + 10} item={item} index={i + 3} />
      ))}
    </div>
  </div>
</section>


{/* ================= ENQUIRY SECTION ================= */}
<section className="bg-white py-5 sm:py-20 md:py-24 px-4 sm:px-10">

  {/* OUTER SHELL */}
 <div className="relative max-w-[1400px] mx-auto rounded-[60px] p-3 sm:p-6 md:p-8 overflow-hidden">

  {/* PARALLAX BACKGROUND IMAGE (REPLACES GRAY BG) */}
  <div className="absolute inset-0 overflow-hidden pointer-events-none">

  <motion.div
    className="absolute inset-[-20%] bg-cover bg-center"
    style={{
      backgroundImage: `url(${enquiry})`,
    }}
    initial={{ y: 0 }}
    whileInView={{ y: -80 }}   // 👈 real parallax movement
    viewport={{ once: false, amount: 0.3 }}
    transition={{
      duration: 1.5,
      ease: "easeOut",
    }}
  />

  {/* DARK OVERLAY (unchanged design protection) */}
  <div className="absolute inset-0 bg-black/40" />
  <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40" />

</div>

    {/* WHITE CARD */}
   <div className="relative z-10 mx-auto max-w-[900px]

px-5 sm:px-10 md:px-12
py-10 sm:py-14 md:py-20

overflow-hidden">

      {/* CONTENT */}
      <motion.div
        className="relative z-20 text-center max-w-4xl mx-auto px-2 sm:px-0"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >

        {/* TAG */}
        <div className="inline-block border border-yellow-400 rounded-full overflow-hidden mb-8 sm:mb-10">
  <motion.div
    animate={{ x: ["100%", "-100%"] }}
    transition={{
      repeat: Infinity,
      duration: 4,
      ease: "linear",
    }}
    className="whitespace-nowrap text-[11px] font-bold tracking-[0.2em] px-6 py-2 text-white"
  >
    QUICK ENQUIRY
  </motion.div>
</div>

        {/* HEADING */}
        <h2 className="text-xl sm:text-4xl md:text-6xl
mb-6 sm:mb-12 md:mb-16 font-extrabold text-white leading-[1.3] sm:leading-[1.2] tracking-tight break-words">
          Get specialist advice for residential,<br className="hidden md:block" />
          commercial or property
        </h2>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-x-10 sm:gap-y-8 max-w-4xl mx-auto"
        >

          {/* NAME */}
          <input
            type="text"
            placeholder="Your Name*"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="
  bg-white/90
  backdrop-blur-md
  rounded-full px-6 sm:px-8 py-5 sm:py-6
  outline-none w-full
  text-gray-800 placeholder-gray-400
  border border-gray-200
  shadow-sm
  focus:ring-2 focus:ring-yellow-300
  focus:border-yellow-300
  focus:bg-white
  transition-all duration-300
  hover:shadow-md
"
          />

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Email*"
            value={email}
            onChange={(e) => setMail(e.target.value)}
            className="
  bg-white/90
  backdrop-blur-md
  rounded-full px-6 sm:px-8 py-5 sm:py-6
  outline-none w-full
  text-gray-800 placeholder-gray-400
  border border-gray-200
  shadow-sm
  focus:ring-2 focus:ring-yellow-300
  focus:border-yellow-300
  focus:bg-white
  transition-all duration-300
  hover:shadow-md
"
          />

          {/* PHONE */}
          <input
            type="text"
            placeholder="Phone Number*"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            className="
  bg-white/90
  backdrop-blur-md
  rounded-full px-6 sm:px-8 py-5 sm:py-6
  outline-none w-full
  text-gray-800 placeholder-gray-400
  border border-gray-200
  shadow-sm
  focus:ring-2 focus:ring-yellow-300
  focus:border-yellow-300
  focus:bg-white
  transition-all duration-300
  hover:shadow-md
"
          />

          {/* EMPTY SLOT (layout balance) */}
          <div className="hidden md:block" />

          {/* BUTTON ROW */}
          <div className="md:col-span-2 flex flex-col md:flex-row items-center justify-between mt-6 sm:mt-8 gap-6 sm:gap-10">

            <p className="text-white font-bold text-sm text-center md:text-left leading-relaxed ">
              We're excited to connect with you!<br />
              Required fields are marked *
            </p>

            <button
              type="submit"
              className="group flex items-center gap-4 sm:gap-5 bg-[#e5f074]
              pl-8 sm:pl-10 pr-3 py-3 rounded-full font-bold text-black
              hover:scale-105 transition-transform duration-300 shadow-md"
            >
              Get A Call Back
              <div className="bg-white rounded-full p-3 shadow-sm group-hover:rotate-12 transition">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </div>
            </button>

          </div>

        </form>
      </motion.div>
    </div>

    {/* CURVED BOTTOM */}
    <div className="relative h-20 sm:h-24 w-full">

      <div className="absolute -left-10 -bottom-10 bg-white h-28 sm:h-32 w-60 sm:w-72 rounded-tr-[90px]" />

      {/* scroll top */}
      <div className="absolute right-0 bottom-0">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="bg-[#e5f074] p-4 sm:p-5 rounded-full shadow-xl hover:scale-110 transition"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="4">
            <path d="m18 15-6-6-6 6" />
          </svg>
        </button>
      </div>

    </div>
  </div>
</section>
      {/* ================= WHATSAPP ================= */}
      <div
        onClick={handleWhatsapp}
        className="fixed bottom-5 right-5 bg-green-500 text-white p-4 rounded-full shadow-lg cursor-pointer hover:scale-110 transition"
      >
        <FaWhatsapp size={24} />
      </div>
    </div>
  );
};

export default Home;