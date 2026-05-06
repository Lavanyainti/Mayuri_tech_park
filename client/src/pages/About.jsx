import React from "react";
import { motion } from "framer-motion";
import { FiClock, FiHome, FiSmile, FiUsers } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

import building5 from "../assets/building5.png";
import vision from "../assets/vision.png";
import mission from "../assets/mission.png";
import experience from "../assets/experience.webp";
import quality from "../assets/quality.png";
import timer from "../assets/timer.png";
import cstSatisfaction from "../assets/cstSatisfaction.jpg";
import team from "../assets/team.jpg";
import expert1 from "../assets/expert1.jpg";
import expert2 from "../assets/expert2.webp";
import expert3 from "../assets/expert3.webp";
import expert4 from "../assets/expert4.jpg";
import expert5 from "../assets/expert5.avif";

/* ================= ANIMATION ================= */

const fadeUp = {
  hidden: { opacity: 0, y: 70 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: "easeOut" }
  }
};

/* ================= PREMIUM GLASS STYLE ================= */

const glass =
  "backdrop-blur-3xl bg-white/10 border border-white/30 shadow-[0_20px_60px_rgba(0,0,0,0.25)] rounded-2xl overflow-hidden";

   const handleWhatsapp = () => {
    window.open(
      `https://wa.me/9550327339?text=Hi I am interested in Mayuri Tech Park`,
      "_blank"
    );
  };

/* ================= COMPONENT ================= */

const About = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* ===== FULL PAGE BACKGROUND IMAGE ===== */}
      <div className="fixed inset-0 -z-10">
        <img
          src={building5}
          className="w-full h-full object-cover scale-110"
        />

        {/* luxury gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-white/20 backdrop-blur-sm"/>
      </div>

      {/* ================= HERO ================= */}

      <div className="pt-40 pb-16 text-center text-white p">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          className="text-4xl md:text-6xl font-bold"
        >
          About Mayuri Builders
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          className="mt-4 max-w-2xl mx-auto text-gray-200"
        >
          Creating premium living spaces with modern architecture,
          trust and innovation.
        </motion.p>
      </div>

      {/* ================= MAIN ================= */}

      <div className="px-4 sm:px-8 lg:px-16 space-y-24">

        {/* WELCOME SECTION */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <motion.div variants={fadeUp} initial="hidden" whileInView="show">
            <h2 className="text-3xl font-bold text-white mb-4 ">
              Welcome To Mayuri Builders & Developers
            </h2>

            <p className="text-gray-200">
              We create modern residential and commercial spaces combining
              innovation, quality construction and long-term value.
            </p>

            {/* Vision Mission */}
            <div className="grid sm:grid-cols-2 gap-6 mt-8">

              {[{
                img:vision,
                title:"Our Vision",
                desc:"To become a trusted real estate brand delivering sustainable developments."
              },{
                img:mission,
                title:"Our Mission",
                desc:"Deliver high-quality projects with modern design and customer satisfaction."
              }].map((item,i)=>(
                <motion.div
                  key={i}
                  variants={fadeUp}
                  whileHover={{ scale:1.05 }}
                  className={`${glass} p-6 text-center`}
                >
                  <img src={item.img} className="w-12 mx-auto mb-4"/>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="text-gray-200 text-sm mt-2">{item.desc}</p>
                </motion.div>
              ))}

            </div>
          </motion.div>

          {/* IMAGE CARD */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            className={glass}
          >
            <img src={building5} className="h-[420px] w-full object-cover"/>
          </motion.div>

        </div>

        {/* ================= EXPERIENCE ================= */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          className={`${glass} p-10`}
        >
          <div className="grid md:grid-cols-4 gap-6">

            {[
              {icon:<FiClock/>,title:"10+",sub:"Years Experience"},
              {icon:<FiHome/>,title:"50+",sub:"Projects"},
              {icon:<FiSmile/>,title:"1000+",sub:"Happy Customers"},
              {icon:<FiUsers/>,title:"2M+",sub:"Sq.Ft Developed"}
            ].map((s,i)=>(
              <motion.div
                key={i}
                whileHover={{ scale:1.05 }}
                className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-xl p-6 text-center text-white"
              >
                <div className="text-3xl mb-2 flex justify-center">{s.icon}</div>
                <h4 className="font-bold">{s.title}</h4>
                <p className="text-sm text-gray-200">{s.sub}</p>
              </motion.div>
            ))}

          </div>
        </motion.div>

        {/* ================= WHY CHOOSE US ================= */}

        <div>
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            Why Choose Us
          </h2>

          <div className="flex flex-wrap justify-center gap-8">

            {[quality,timer,cstSatisfaction,team].map((img,i)=>(
              <motion.div
                key={i}
                whileHover={{ scale:1.05 }}
                className={`${glass} w-[260px] p-6 text-center`}
              >
                <img src={img} className="w-14 h-14 mx-auto mb-4 rounded-full"/>
                <h3 className="text-white font-semibold">
                  {["Quality Construction","Time Delivery","Customer Satisfaction","Experienced Team"][i]}
                </h3>
              </motion.div>
            ))}

          </div>
        </div>

        {/* ================= TEAM ================= */}

        <div className="pb-24">

          <h2 className="text-3xl font-bold text-center text-white mb-12">
            Meet Our Team
          </h2>

          <div className="flex flex-wrap justify-center gap-8">

            {[expert1,expert2,expert3,expert4,expert5].map((img,i)=>(
              <motion.div
                key={i}
                whileHover={{ scale:1.05 }}
                className={`${glass} w-[240px]`}
              >
                <img src={img} className="h-[180px] w-full object-cover"/>

                <div className="p-4 text-center text-white">
                  <h4 className="font-semibold">
                    {["Siddhart Rao","Priya Sharma","Anil Patel","Neha Verma","Sneha Gupta"][i]}
                  </h4>
                  <p className="text-sm text-gray-200">
                    {["CEO","Sales Director","Operations Manager","Architect","Executive"][i]}
                  </p>
                </div>
              </motion.div>
            ))}

          </div>
        </div>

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

export default About;