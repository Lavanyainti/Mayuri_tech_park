import React, { useState } from "react";
import AllEnquiry from "./AllEnquiry";
import HomeEnquiry from "./HomeEnquiry";
import ProjectEnquiry from "./ProjectEnquiry";
import ConatctEnquiry from "./ConatctEnquiry";

const AdminEnquiry = () => {
  const [activeTab, setActiveTab] = useState("all");

  const tabs = [
    { key: "all", label: "All Enquiries" },
    { key: "home", label: "Home" },
    { key: "project", label: "Project" },
    { key: "contact", label: "Contact" },
  ];

  return (
   <div className="p-3 sm:p-6 bg-gray-100 min-h-screen">

  {/* HEADER */}
  <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-3 mb-6">
    
    <h1 className="text-lg sm:text-2xl font-bold text-blue-900">
      Admin Enquiries
    </h1>

    

  </div>

  {/* TABS */}

  {/* 🔹 Mobile (grid) */}
  <div className="grid grid-cols-2 gap-2 mb-4 lg:hidden">
    {tabs.map((tab) => (
      <button
        key={tab.key}
        onClick={() => setActiveTab(tab.key)}
        className={`w-full text-center px-2 py-2 rounded-md text-xs font-medium
          ${
            activeTab === tab.key
              ? "bg-blue-900 text-white"
              : "bg-white text-gray-600 border"
          }`}
      >
        {tab.label}
      </button>
    ))}
  </div>

  {/* 🔹 Desktop (old design) */}
  <div className="hidden lg:flex gap-2 mb-4">
    {tabs.map((tab) => (
      <button
        key={tab.key}
        onClick={() => setActiveTab(tab.key)}
        className={`px-4 py-2 rounded-md text-sm font-medium transition
          ${
            activeTab === tab.key
              ? "bg-blue-900 text-white"
              : "bg-white text-gray-600 border hover:bg-gray-50"
          }`}
      >
        {tab.label}
      </button>
    ))}
  </div>

  {/* CONTENT */}
  <div className="bg-white rounded-lg shadow p-3 sm:p-4">
    {activeTab === "all" && <AllEnquiry />}
    {activeTab === "home" && <HomeEnquiry />}
    {activeTab === "project" && <ProjectEnquiry />}
    {activeTab === "contact" && <ConatctEnquiry />}
  </div>

</div>
  );
};

export default AdminEnquiry;