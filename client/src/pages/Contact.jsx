import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import building5 from "../assets/building5.png";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const Contact = () => {
  const navigate = useNavigate();
  const BASE_URL = "http://localhost:5009/";
  const [name, setName] = useState("");
  const [email, setMail] = useState("");
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();

  const trimmedName = name.trim();
  const trimmedNumber = number.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();

  // ================= EMPTY FIELD VALIDATION =================
  if (!trimmedName) {
    toast.error("Name is required");
    return;
  }
  if (!trimmedNumber) {
    toast.error("Phone number is required");
    return;
  }
  if (!trimmedEmail) {
    toast.error("Email is required");
    return;
  }
  if (!trimmedMessage) {
    toast.error("Message is required");
    return;
  }

  // ================= FORMAT VALIDATION =================
  if (!/^[a-zA-Z\s]+$/.test(trimmedName)) {
    toast.error("Name can only contain letters");
    return;
  }

  if (!/^\d{10}$/.test(trimmedNumber)) {
    toast.error("Phone number must be exactly 10 digits");
    return;
  }

  if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
    toast.error("Please enter a valid email");
    return;
  }

  // Optional: limit message length
  if (trimmedMessage.length > 500) {
    toast.error("Message cannot exceed 500 characters");
    return;
  }

  // ================= SUBMIT FORM =================
  try {
    await axios.post(`${BASE_URL}api/saveEnquiry`, {
      name: trimmedName,
      email: trimmedEmail,
      number: trimmedNumber,
      message: trimmedMessage,
      type: "Contact",
     
    });

    toast.success("Enquiry submitted!");

    setName("");
    setMail("");
    setNumber("");
    setMessage("");

   
  } catch (err) {
    toast.error("Something went wrong");
    console.log(err);
  }
};

 const handleWhatsapp = () => {
    window.open(
      `https://wa.me/9550327339?text=Hi I am interested in Mayuri Tech Park`,
      "_blank"
    );
  };
  return (
    <div className="relative flex flex-col w-full overflow-hidden">

      {/* ---------- BLUR BACKGROUND ---------- */}
      <div className="fixed inset-0 -z-10">
                    <img
                      src={building5}
                      className="w-full h-full object-cover scale-110"
                    />
            
                    {/* luxury gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-white/20 backdrop-blur-sm"/>
              </div>

      {/* ---------- HERO SECTION ---------- */}
      <div className="relative mt-32 px-4 md:px-10">

  {/* centered container */}
  <div className="relative max-w-7xl mx-auto h-[260px] md:h-[340px]">

    {/* IMAGE */}
    <img
      src={building5}
      alt=""
      className="w-full h-full object-cover rounded-3xl"
    />

    {/* DARK OVERLAY */}
    <div className="absolute inset-0 bg-black/40 rounded-3xl" />

    {/* TEXT PERFECTLY ALIGNED */}
    <div className="absolute inset-0 flex items-end">
      <div className="p-6 md:p-10 text-white">
        <motion.h1
                    className="text-4xl font-bold"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 1 }}
                  >
                    Contact
                  </motion.h1>
        <motion.p className="flex items-center gap-2 mt-2"  initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 1 }}>
           Get your enquiry
        </motion.p>
      </div>
    </div>

  </div>
</div>

      {/* ---------- HEADER ---------- */}
      <motion.div
        className="text-center my-12 px-4 pt-5"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        variants={fadeUpVariant}
      >
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          Get In Touch
        </h1>
        <p className="text-white">We'd love to hear from you!</p>
      </motion.div>

      {/* ---------- CONTACT INFO + MAP ---------- */}
      <motion.div
        className="flex flex-col lg:flex-row gap-8 mb-16 px-4 lg:px-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
        variants={fadeUpVariant}
      >
        {/* CONTACT INFO (GLASS) */}
        <div className="lg:w-1/2 backdrop-blur-xl  border border-white/30 p-8 rounded-2xl shadow-xl flex flex-col gap-6">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">
            Contact Information
          </h2>

          <div className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-blue-900 w-5 h-5" />
            <span>123 Main Street, Springfield, IL 62701</span>
          </div>

          <div className="flex items-center gap-3">
            <FaPhoneAlt className="text-blue-900 w-5 h-5" />
            <span>+1 (123) 456-7890</span>
          </div>

          <div className="flex items-center gap-3">
            <FaEnvelope className="text-blue-900 w-5 h-5" />
            <span>info@example.com</span>
          </div>

          <div className="flex items-center gap-4 mt-4">
            <FaFacebookF className="w-5 h-5 text-blue-900 hover:text-blue-700 cursor-pointer" />
            <FaTwitter className="w-5 h-5 text-blue-900 hover:text-blue-700 cursor-pointer" />
            <FaLinkedinIn className="w-5 h-5 text-blue-900 hover:text-blue-700 cursor-pointer" />
          </div>
        </div>

        {/* MAP (GLASS WRAPPER) */}
        <div className="lg:w-1/2 backdrop-blur-xl bg-white/40 border border-white/30 p-4 rounded-2xl shadow-xl flex flex-col gap-4">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3827.2082957270295!2d80.56136737492469!3d16.414244284316332!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35f6b505eda9a7%3A0x78bc4cda0a07679e!2sMayuri%20Tech%20Park!5e0!3m2!1sen!2sin!4v1775315842044!5m2!1sen!2sin"
            className="w-full h-64 md:h-80 rounded-xl border-0"
            loading="lazy"
            title="map"
          ></iframe>

          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="text-center bg-blue-900 text-white py-2 rounded-lg hover:bg-blue-800 transition"
          >
            View on Google Maps
          </a>
        </div>
      </motion.div>

      {/* ---------- CONTACT FORM (GLASS) ---------- */}
      <div className=" flex items-center justify-center">
        <motion.div
        className="backdrop-blur-xl md:w-[30%] w-full border border-white/30 p-8 md:p-12 rounded-2xl shadow-xl mx-4 md:mx-20 mb-20"
        initial="hidden"
        whileInView="visible"
        variants={fadeUpVariant}
      >
        <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-6">
          Send Us a Message
        </h2>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 max-w-2xl mx-auto"
        >
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-3 rounded-lg border border-white/30 backdrop-blur-md   shadow-md outline-none"
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            className="p-3 rounded-lg border border-white/30 backdrop-blur-md   shadow-md outline-none"
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setMail(e.target.value)}
            className="p-3 rounded-lg border border-white/30 backdrop-blur-md  shadow-md outline-none"
          />

          <textarea
            rows={4}
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="p-3 rounded-lg border border-white/30 backdrop-blur-md  shadow-md resize-none outline-none"
          />

          <button
            type="submit"
            className="bg-blue-900 text-white py-3 rounded-lg hover:bg-blue-800 transition"
          >
            Send Message
          </button>
        </form>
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

export default Contact;