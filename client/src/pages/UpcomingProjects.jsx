import React, { useEffect, useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import axios from "axios";

/* ================= GLASS STYLE ================= */

const glass =
  "relative backdrop-blur-2xl bg-white/10 border border-white/30 shadow-[0_10px_40px_rgba(0,0,0,0.25)] rounded-2xl overflow-hidden";

/* ================= COMPONENT ================= */

const UpcomingProjects = () => {

  const [projectData, setProjectData] = useState([]);
  const BASE_URL = "http://localhost:5009/";

  useEffect(() => {
    const getProjects = async () => {
      try {
        const result = await axios.get(
          `${BASE_URL}api/getProjectsByStatus?status=upcoming`
        );
        setProjectData(result.data.projects);
      } catch (err) {
        console.log(err);
      }
    };

    getProjects();
  }, []);

  return (
    <div className="pt-8 pb-14 px-2">

      {projectData.length===0?(
        <div className="flex flex-col items-center justify-center py-5">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            No Completed Projects Found
          </h2>
          <p className="text-white text-center max-w-md">
            There are currently no upcoming projects available. Please check back later.
          </p>
        </div>
      ):(
         

      <div className="flex flex-wrap justify-center gap-10">

        {projectData.map((item, index) => (

          <motion.div
            key={item._id}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-120px" }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
              delay: index * 0.08,
            }}
            whileHover={{ y: -8 }}
            className={`${glass}
              w-full
              sm:w-[47%]
              lg:w-[22%]
              group transition-all duration-300`}
          >

            {/* Glass Shine */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent opacity-20 pointer-events-none" />

            {/* ================= IMAGE ================= */}

            <div className="relative h-[220px] overflow-hidden">

              <img
                src={
                  item.heroImage
                    ? BASE_URL + item.heroImage.replace(/\\/g, "/")
                    : "https://via.placeholder.com/300"
                }
                alt={item.name}
                className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* STATUS BADGE */}
              <span className="absolute top-4 left-4 px-4 py-1 text-xs uppercase tracking-wide text-white rounded-full backdrop-blur-lg bg-orange-700/90">
                Upcoming
              </span>

            </div>

            {/* ================= CONTENT ================= */}

            <div className="p-5 space-y-3">

              <h1 className="text-lg font-semibold text-blue-900">
                {item.name}
              </h1>

              <p className="flex items-center gap-2 text-sm text-gray-700 font-semibold">
                <FaMapMarkerAlt />
                {item.location}
              </p>

              <motion.button
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.03 }}
                className="w-full mt-4 py-2 rounded-xl
                bg-blue-900 text-white
                hover:bg-blue-950
                shadow-lg transition"
              >
                View Details
              </motion.button>

            </div>

          </motion.div>

        ))}
      </div>
      )}

     

    </div>
  );
};

export default UpcomingProjects;