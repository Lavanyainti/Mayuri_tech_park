import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import building5 from "../assets/building5.png";
import { FaWhatsapp } from "react-icons/fa";

const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const Gallery = () => {
  const [projects, setProjects] = useState([]);
  const [activeTab, setActiveTab] = useState("all");
  const [expandedProject, setExpandedProject] = useState(null);

  const BASE_URL = "http://localhost:5009/";

  // FETCH PROJECTS
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get(`${BASE_URL}api/getProjects`);
        setProjects(res.data.projects || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProjects();
  }, []);

  // FILTER
  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((project) => project.status === activeTab);

      const handleWhatsapp = () => {
    window.open(
      `https://wa.me/9550327339?text=Hi I am interested in Mayuri Tech Park`,
      "_blank"
    );
  };

  return (
    <div className="relative pb-20 overflow-hidden">

      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10">
        <img src={building5} className="w-full h-full object-cover scale-110" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-white/20 backdrop-blur-sm" />
      </div>

      {/* HERO */}
      <div className="relative mt-32 px-4 md:px-10">
        <div className="relative max-w-7xl mx-auto h-[260px] md:h-[340px]">
          <img src={building5} className="w-full h-full object-cover rounded-3xl" />
          <div className="absolute inset-0 bg-black/40 rounded-3xl" />
          <div className="absolute inset-0 flex items-end p-8 text-white">
            <h1 className="text-4xl font-bold">Gallery</h1>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6 pt-12">

        {/* TABS */}
        <div className="flex gap-3 mb-12">
          {["all", "completed", "ongoing", "upcoming"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-xl transition ${
                activeTab === tab
                  ? "bg-white/30 text-white shadow-lg"
                  : "text-white hover:bg-white/20"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* ✅ ONLY PROJECT CHECK */}
        {filteredProjects.length === 0 ? (

          <div className="flex justify-center items-center h-[30px] text-white text-xl font-semibold">
            No Projects Available
          </div>

        ) : (

          <div className="flex flex-col">
            {filteredProjects.map((project) => {

              const isExpanded = expandedProject === project._id;
              const imagesToShow = isExpanded
                ? project.images
                : project.images.slice(0, 6);

              return (
                <motion.div
                  key={project._id}
                  className="mb-16 backdrop-blur-lg bg-white/30 border border-white/30 rounded-xl p-6 shadow-md"
                  initial="hidden"
                  whileInView="visible"
                  variants={fadeUpVariants}
                >

                  {/* TITLE */}
                  <h2 className="text-2xl font-semibold text-blue-900 mb-6">
                    {project.title}
                    <span className="text-gray-500 ml-2 capitalize">
                      .{project.status}
                    </span>
                  </h2>

                  {/* IMAGES */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                    <AnimatePresence>
                      {imagesToShow.map((img, i) => (
                        <motion.div
                          key={img}
                          className="overflow-hidden rounded-lg"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ delay: i * 0.05 }}
                        >
                          <img
                            src={BASE_URL + img.replace(/\\/g, "/")}
                            className="w-full h-[240px] object-cover hover:scale-105 transition duration-500"
                          />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  {/* VIEW ALL */}
                  {project.images.length > 6 && (
                    <div className="flex justify-center mt-6">
                      <button
                        onClick={() =>
                          setExpandedProject(isExpanded ? null : project._id)
                        }
                        className="border border-blue-800 text-blue-800 px-6 py-2 rounded-md hover:bg-white/40 transition"
                      >
                        {isExpanded ? "Show Less" : "View All Images →"}
                      </button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

        )}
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

export default Gallery;