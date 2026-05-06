import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  FaParking, FaShieldAlt, FaVideo, FaBolt, FaTint, FaArrowUp,
  FaDumbbell, FaSwimmingPool, FaRunning, FaPrayingHands,
  FaUsers, FaChild, FaLeaf, FaWalking, FaGamepad, FaHome,
  FaCarSide, FaChargingStation, FaPhone, FaTrashAlt,
  FaMapMarkerAlt, FaBuilding, FaRulerCombined,
  FaTasks, FaFilePdf
} from "react-icons/fa";



import { motion } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";

import building5 from "../assets/building5.png";

/* ================= GLASS STYLE ================= */

const glass =
  "backdrop-blur-2xl bg-white/10 border border-white/30 shadow-[0_10px_40px_rgba(0,0,0,0.25)] rounded-2xl";

/* ================= ANIMATION ================= */

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" }
  }
};

const ProjectDetails = () => {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [number,setNumber] = useState("");

  const [projectByID,setProjectByID] = useState();
  const { id } = useParams();
  console.log(id)
  const BASE_URL = "http://localhost:5009/";

  /* ================= API ================= */

  useEffect(() => {
    const getProjectByID = async () => {
      try {
        const res = await axios.get(`${BASE_URL}api/getProjectByID/${id}`);
        setProjectByID(res.data.data);
      } catch(err){
        console.log(err);
      }
    };
    getProjectByID();
  },[id]);

  /* ================= AMENITIES ================= */

  const amenityIcons = {
    Parking:FaParking,
    "24/7 Security":FaShieldAlt,
    "CCTV Surveillance":FaVideo,
    "Power Backup":FaBolt,
    "Water Supply":FaTint,
    Lift:FaArrowUp,
    Gym:FaDumbbell,
    "Swimming Pool":FaSwimmingPool,
    "Jogging Track":FaRunning,
    "Yoga Area":FaPrayingHands,
    Clubhouse:FaUsers,
    "Children Play Area":FaChild,
    Garden:FaLeaf,
    "Walking Path":FaWalking,
    "Indoor Games":FaGamepad,
    "Multipurpose Hall":FaHome,
    "Visitor Parking":FaCarSide,
    "EV Charging":FaChargingStation,
    Intercom:FaPhone,
    "Waste Management":FaTrashAlt
  };

  /* ================= FORM ================= */

  const handleSubmit = async (e) => {
  e.preventDefault();

  const trimmedName = name.trim();
  const trimmedNumber = number.trim();
  const trimmedEmail = email.trim();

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

  // ================= SUBMIT FORM =================
  try {
    await axios.post(`${BASE_URL}api/saveEnquiry`, {
      name: trimmedName,
      email: trimmedEmail,
      number: trimmedNumber,
      type: "Project",
      projectID: id,
    });

    toast.success("Enquiry submitted!");

    setName("");
    setEmail("");
    setNumber("");

    // Download brochure
   try {
  const res = await fetch(BASE_URL + projectByID.brochure);
  const blob = await res.blob();

  const url = window.URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "brochure.pdf";

  document.body.appendChild(link);
  link.click();
  link.remove();

  window.URL.revokeObjectURL(url);
} catch (err) {
  toast.error("Failed to download brochure");
  console.log(err);
}

  } catch (err) {
    toast.error("Something went wrong");
    console.log(err);
  }
};

  if(!projectByID)
    return <h1 className="text-center mt-20 text-xl">Project Not Found</h1>;

  return (

<div className="space-y-20">

{/* ================= GLOBAL BLUR BACKGROUND ================= */}

<div className="fixed inset-0 -z-10">
              <img
                src={building5}
                className="w-full h-full object-cover scale-110"
              />
      
              {/* luxury gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-white/20 backdrop-blur-sm"/>
        </div>

{/* ================= HERO (REDUCED SIZE) ================= */}

<motion.div
className="max-w-7xl mx-auto px-4 pt-28"
initial="hidden"
whileInView="visible"
variants={fadeUp}
>

<div className="relative h-[260px] md:h-[340px] rounded-3xl overflow-hidden shadow-xl mt-5">

<img
src={BASE_URL+projectByID.heroImage.replace(/\\/g,"/")}
className="w-full h-full object-cover"
/>

<div className="absolute inset-0 bg-black/50 flex items-end">

<div className="p-6 md:p-10 text-white">
<h1 className="text-2xl md:text-4xl font-bold">
{projectByID.title}
</h1>

<p className="flex items-center gap-2 mt-2">
<FaMapMarkerAlt/> {projectByID.location}
</p>

</div>
</div>
</div>

</motion.div>

{/* ================= OVERVIEW ================= */}

<div className="max-w-7xl mx-auto px-4 mt-14">

<div className="grid lg:grid-cols-2 gap-10">

<motion.div
className={`${glass} p-8`}
variants={fadeUp}
initial="hidden"
whileInView="visible"
>

<h2 className="text-2xl font-semibold mb-5 text-blue-950">
Overview
</h2>

<p className="text-white mb-6">
{projectByID.description}
</p>

<div className="grid sm:grid-cols-3 gap-4">

{[
{icon:FaBuilding,label:"Units",value:projectByID.units},
{icon:FaRulerCombined,label:"Price",value:`₹${projectByID.price}/Sq.Ft`},
{icon:FaTasks,label:"Status",value:projectByID.status}
].map((card,i)=>(
<div className="bg-white/20 backdrop-blur-xl p-4 rounded-xl 
flex flex-col justify-center items-center text-center h-[120px]">
<card.icon className="mx-auto mb-2 text-blue-900"/>
<p className="text-sm text-gray-600">{card.label}</p>
<p className="font-semibold">{card.value}</p>
</div>
))}

</div>

<p className="mt-6 text-white">
{projectByID.fulldescription}
</p>

</motion.div>

{/* MAP */}

<motion.div
className={`${glass} overflow-hidden`}
variants={fadeUp}
initial="hidden"
whileInView="visible"
>

<iframe
src={projectByID.mapUrl}
className="w-full h-[350px] border-0"
loading="lazy"
title="map"
/>

</motion.div>

</div>
</div>

{/* ================= CONTENT + SIDEBAR ================= */}

<div className="max-w-7xl mx-auto px-4 mt-16 grid lg:grid-cols-[2fr_1fr] gap-10">

{/* LEFT CONTENT */}

<div className="space-y-14">

{/* GALLERY */}

<motion.section
className={`${glass} p-8`}
variants={fadeUp}
initial="hidden"
whileInView="visible"
>

<h2 className="text-2xl font-semibold mb-6 text-blue-950">
Gallery
</h2>

<div className="grid grid-cols-2 sm:grid-cols-3 gap-3">

{projectByID.images?.map((img,i)=>(
<img
key={i}
src={BASE_URL+img.replace(/\\/g,"/")}
className="h-40 w-full object-cover rounded-xl hover:scale-105 transition"
/>
))}

</div>

</motion.section>

{/* AMENITIES */}

<motion.section
className={`${glass} p-8`}
variants={fadeUp}
initial="hidden"
whileInView="visible"
>

<h2 className="text-2xl font-semibold mb-6 text-blue-950">
Amenities
</h2>

<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 ">

{projectByID.amenities?.map((item,i)=>{
const Icon=amenityIcons[item]||FaBuilding;

return(
<div
  key={i}
  className="bg-white/20 backdrop-blur-xl p-5 rounded-xl 
  flex sm:flex-row flex-col  justify-center items-center text-center h-[120px]"
>
<Icon size={22}/>
<p className="mt-2 text-sm">{item}</p>
</div>
);
})}

</div>

</motion.section>

{/* DOWNLOADS */}

<motion.section
className={`${glass} p-6 flex flex-wrap gap-4 mb-5`}
variants={fadeUp}
initial="hidden"
whileInView="visible"
>

<a
href={BASE_URL+projectByID.brochure}
target="_blank"
rel="noreferrer"
className="bg-red-500 text-white px-6 py-3 rounded-lg flex items-center gap-2"
>
<FaFilePdf/> Download Brochure
</a>

{projectByID.floorPlan && (
<a
href={BASE_URL+projectByID.floorPlan}
target="_blank"
rel="noreferrer"
className="bg-green-500 text-white px-6 py-3 rounded-lg flex items-center gap-2"
>
<FaFilePdf/> View Floor Plan
</a>
)}

</motion.section>

</div>

{/* RIGHT SIDEBAR — NOT CHANGED */}

<div className="space-y-8 pb-5">

<div className="sticky top-20 space-y-8">

<motion.div
className={`${glass} p-6 text-center `}
variants={fadeUp}
initial="hidden"
whileInView="visible"
>

<h3 className="text-2xl font-semibold mb-4 text-white">
Enquire Now
</h3>

<form onSubmit={handleSubmit} className="flex flex-col gap-4">

<input value={name} onChange={e=>setName(e.target.value)}
placeholder="Name" required
className="p-3 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white/20 outline-none border border-white/30"/>

<input value={number} onChange={e=>setNumber(e.target.value)}
placeholder="Phone" required
className="p-3 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white/20 outline-none border border-white/30"/>

<input value={email} onChange={e=>setEmail(e.target.value)}
placeholder="Email" required
className="p-3 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white/20 outline-none border border-white/30"/>

<button className="bg-blue-900 text-white py-3 rounded-lg hover:bg-blue-950">
Submit & Download Brochure
</button>

</form>

</motion.div>

<motion.div
className={`${glass} p-6 text-white bg-blue-900/70`}
variants={fadeUp}
initial="hidden"
whileInView="visible"
>
<h3 className="text-xl font-semibold mb-3">
Luxury Living
</h3>
<p className="text-sm text-gray-200">
Premium lifestyle with world-class amenities and modern architecture designed for comfort and elegance.
</p>
</motion.div>

</div>
</div>

</div>

</div>
);
};

export default ProjectDetails;