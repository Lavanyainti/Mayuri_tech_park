import React, { useEffect, useRef } from "react";
import building5 from "../assets/building5.png";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  const bgRef = useRef(null);

  // ================= PARALLAX =================
  useEffect(() => {
    const handleScroll = () => {
      if (!bgRef.current) return;

      const rect = bgRef.current.getBoundingClientRect();
      const scrollProgress = rect.top * 0.2;

      bgRef.current.style.transform = `translateY(${scrollProgress}px) scale(1.1)`;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <footer className="relative text-white overflow-hidden ">

      {/* ================= PARALLAX BACKGROUND ================= */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          ref={bgRef}
          className="absolute inset-[-20%] bg-cover bg-center will-change-transform"
          style={{ backgroundImage: `url(${building5})` }}
        />
      </div>

      {/* SOFT GRADIENT (NOT BLACK OVERLAY) */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50" />

      {/* CONTENT */}
      <div className="relative z-10 pt-16">

        {/* TOP SECTION */}
        <div className="max-w-7xl mx-auto px-6 lg:px-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/20">

          {/* Company */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold leading-tight">
              MAYURI
              <span className="block text-sm font-normal">
                Builders & Developers
              </span>
            </h2>

            <p className="text-sm text-gray-200">
              Creating exceptional living spaces with quality, innovation and trust.
            </p>

            <div className="flex gap-4 pt-2">
              <FaFacebookF className="cursor-pointer hover:text-yellow-400 transition" />
              <FaInstagram className="cursor-pointer hover:text-yellow-400 transition" />
              <FaLinkedinIn className="cursor-pointer hover:text-yellow-400 transition" />
              <FaTwitter className="cursor-pointer hover:text-yellow-400 transition" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-200">
              <li onClick={() => navigate("/")} className="cursor-pointer hover:text-white">Home</li>
              <li onClick={() => navigate("/about")} className="cursor-pointer hover:text-white">About Us</li>
              <li onClick={() => navigate("/projects")} className="cursor-pointer hover:text-white">Projects</li>
              <li onClick={() => navigate("/gallery")} className="cursor-pointer hover:text-white">Gallery</li>
              <li onClick={() => navigate("/contact")} className="cursor-pointer hover:text-white">Contact Us</li>
            </ul>
          </div>

          {/* Projects */}
          <div>
            <h3 className="font-semibold mb-4">Our Projects</h3>
            <ul className="space-y-2 text-gray-200">
              <li>Completed Projects</li>
              <li>Ongoing Projects</li>
              <li>Upcoming Projects</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>

            <div className="space-y-3 text-gray-200 text-sm">
              <p className="flex gap-2 items-start">
                <FaMapMarkerAlt className="mt-1 text-yellow-400" />
                Vijayawada, Andhra Pradesh
              </p>

              <p className="flex gap-2 items-center">
                <FaPhoneAlt className="text-yellow-400" />
                +91 00000 00000
              </p>

              <p className="flex gap-2 items-center">
                <FaEnvelope className="text-yellow-400" />
                info@mayuribuilders.com
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-7xl mx-auto px-6 lg:px-16 py-8 border-b border-white/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">

            <p className="text-gray-200 text-center md:text-left">
              Have questions? Our team is ready to assist you.
            </p>

            <div className="flex gap-4">
              <button
                onClick={() => navigate("/contact")}
                className="border border-white px-6 py-2 hover:bg-white hover:text-black transition"
              >
                Contact Us
              </button>

              <button className="bg-yellow-500 flex items-center gap-2 px-6 py-2 text-black font-semibold hover:bg-yellow-400 transition">
                <FaWhatsapp />
                WhatsApp Us
              </button>
            </div>

          </div>
        </div>

        {/* BOTTOM */}
        <div className="text-center text-sm text-gray-300 py-6">
          © {new Date().getFullYear()} Mayuri Builders & Developers. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;