import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

import building5 from "../assets/building5.png";

import CompletedProjects from "./CompletedProjects";
import OngoingProjects from "./OngoingProjects";
import UpcomingProjects from "./UpcomingProjects";
import All from "./All";

import { FaBuilding } from "react-icons/fa";
import { MdCheckCircle, MdUpcoming } from "react-icons/md";
import { FaHammer } from "react-icons/fa";

/* ================= ANIMATION ================= */

const fadeUp = {
  hidden: { opacity: 0, y: 70 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: "easeOut" },
  },
};

/* ================= GLASS STYLE ================= */

const glass =
  "relative backdrop-blur-2xl bg-white/10 border border-white/30 shadow-[0_10px_40px_rgba(0,0,0,0.25)] rounded-2xl";
  
  const handleWhatsapp = () => {
    window.open(
      `https://wa.me/9550327339?text=Hi I am interested in Mayuri Tech Park`,
      "_blank"
    );
  };

/* ================= COMPONENT ================= */

const Projects = () => {
  const [activeSection, setActiveSection] = useState("all");

  const renderSection = () => {
    switch (activeSection) {
      case "all":
        return <All />;
      case "completed":
        return <CompletedProjects />;
      case "ongoing":
        return <OngoingProjects />;
      case "upcoming":
        return <UpcomingProjects />;
      default:
        return <All />;
    }
  };

  return (
    <div className="relative overflow-hidden">

      {/* ================================================= */}
      {/* ✅ FULL WIDTH BLUR BACKGROUND (FIXED PROPERLY) */}
      {/* ================================================= */}

       <div className="fixed inset-0 -z-10">
              <img
                src={building5}
                className="w-full h-full object-cover scale-110"
              />
      
              {/* luxury gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-white/20 backdrop-blur-sm"/>
        </div>

      {/* ================================================= */}
      {/* HERO */}
      {/* ================================================= */}

     <div className="pb-1 text-center pt-42">
      <h1 className="text-5xl text-white font-bold">Our Projects</h1>
     </div>

      {/* ================================================= */}
      {/* MAIN CONTENT */}
      {/* ================================================= */}

      <div className="py-16 px-4 sm:px-8 lg:px-16">

        {/* ---------- TABS ---------- */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false }}
          className={` p-2 max-w-5xl mx-auto  `}
        >
          <div className="grid grid-cols-2 sm:flex justify-center gap-4">

            {[
              { key: "all", icon: <FaBuilding />, label: "All" },
              { key: "completed", icon: <MdCheckCircle />, label: "Completed" },
              { key: "ongoing", icon: <FaHammer />, label: "Ongoing" },
              { key: "upcoming", icon: <MdUpcoming />, label: "Upcoming" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveSection(tab.key)}
                className={`flex items-center justify-center gap-2
                px-6 py-3 rounded-xl transition-all duration-300
                text-sm md:text-base 
                ${
                  activeSection === tab.key
                    ? "bg-white/30 text-white shadow-lg"
                    : "text-white hover:bg-white/20"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* ---------- PROJECT SECTION ---------- */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false }}
          className={` mt-12 p-6`}
        >
          {renderSection()}
        </motion.div>

      </div>
      {/* ================= WHATSAPP ================= */}
<div
  onClick={handleWhatsapp}
  className="fixed bottom-5 right-5 bg-green-500 text-white p-4 rounded-full shadow-lg cursor-pointer hover:scale-110 transition z-50"
>
  <FaWhatsapp size={24} />
</div>
    </div>
  );
};

export default Projects;