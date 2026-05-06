import React, { useState } from 'react'
import { AiFillDashboard, AiOutlinePlusCircle, AiOutlineFileText, AiOutlineComment } from "react-icons/ai";
import { FiMenu } from "react-icons/fi";
import OngoingProjects from '../pages/OngoingProjects';
import AddProject from './AddProject';
import AdminProjects from './AdminProjects';
import { useNavigate } from 'react-router-dom';
import AdminEnquiry from './AdminEnquiry';
import { MdHomeFilled, MdLogout } from "react-icons/md";
import { RiMessage2Fill } from "react-icons/ri";
import { BiTask } from "react-icons/bi";

const Dashboard = () => {

  const [activeSection, setActiveSection] = useState("enquiry");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const renderSection = () => {
    switch (activeSection) {
      case "enquiry":
        return <AdminEnquiry />;
      case "addProject":
        return <AddProject />;
      case "adminProjects":
        return <AdminProjects />;
      default:
        return <OngoingProjects />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">

      {/* ================= SIDEBAR ================= */}
      <div className={`
        fixed md:static top-0 left-0 h-screen z-50
        bg-blue-950 text-white w-64
        transform ${open ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0 transition-transform duration-300
        flex flex-col
      `}>

        {/* HEADER */}
        <div className="px-5 py-4 border-b border-blue-800">
          <h2 className="text-xl font-bold tracking-wide">Admin</h2>
        </div>

        {/* MENU */}
        <div className="flex-1 p-3 space-y-1">

          {/* ITEM */}
          <div
            onClick={() => { setActiveSection("enquiry"); setOpen(false); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition
              ${activeSection === 'enquiry'
                ? 'bg-blue-800'
                : 'hover:bg-blue-900'}
            `}
          >
            <RiMessage2Fill className="text-lg" />
            <span className="text-sm font-medium">Enquiry</span>
          </div>

          <div
            onClick={() => { setActiveSection("addProject"); setOpen(false); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition
              ${activeSection === 'addProject'
                ? 'bg-blue-800'
                : 'hover:bg-blue-900'}
            `}
          >
            <AiOutlinePlusCircle className="text-lg" />
            <span className="text-sm font-medium">Add Project</span>
          </div>

          <div
            onClick={() => { setActiveSection("adminProjects"); setOpen(false); }}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition
              ${activeSection === 'adminProjects'
                ? 'bg-blue-800'
                : 'hover:bg-blue-900'}
            `}
          >
            <BiTask className="text-lg" />
            <span className="text-sm font-medium">View Projects</span>
          </div>

          {/* HOME */}
          <div
            onClick={() => navigate('/')}
            className="flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer hover:bg-blue-900 mt-3"
          >
            <MdHomeFilled className="text-lg" />
            <span className="text-sm font-medium">Home</span>
          </div>

        </div>
        <div
            onClick={() => {
              localStorage.removeItem("userData"); // clear token
              navigate("/login"); // go to login page
            }}
            className="flex items-center gap-3 px-2 py-3 rounded-lg justify-center cursor-pointer hover:bg-blue-900 mt-auto mb-3 bg-blue-950 text-white"
          >
            <MdLogout className="text-lg" />
            <span className="text-sm font-medium">Logout</span>
          </div>

      </div>

      {/* OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* ================= MAIN ================= */}
      <div className="flex-1 flex flex-col">

        {/* TOP BAR */}
        <div className="flex items-center justify-between bg-white p-4 shadow md:hidden">
          <FiMenu size={22} onClick={() => setOpen(true)} className="cursor-pointer" />
          <h1 className="font-semibold">Admin Panel</h1>
        </div>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-100">
          {renderSection()}
        </div>

      </div>

    </div>
  );
};

export default Dashboard;