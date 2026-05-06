import React, { useState } from 'react';
import { FaBuilding } from "react-icons/fa";
import { MdCheckCircle } from "react-icons/md";
import { FaHammer } from "react-icons/fa";
import { MdUpcoming } from "react-icons/md";
import AdminCompleted from './AdminCompleted';
import AdminOngoing from './AdminOngoing';
import AdminUpcoming from './AdminUpcoming';
import AdminAll from './AdminAll';
import building5 from '../assets/building5.png';

const AdminProjects = () => {
  const [activeSection, setActiveSection] = useState('all');

  const renderSection = () => {
    switch (activeSection) {
      case "all": return <AdminAll />;
      case "completed": return <AdminCompleted />;
      case "ongoing": return <AdminOngoing />;
      case "upcoming": return <AdminUpcoming />;
      default: return <AdminAll />;
    }
  };

  return (
    <div className="relative flex flex-col w-full min-h-screen">

      {/* ---------- BACKGROUND IMAGE WITH GLASS BLUR ---------- */}
      <div className="fixed inset-0 -z-10">
        <img src={building5} className="w-full h-full object-cover scale-110" alt="background" />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      </div>

      {/* ---------- Tabs ---------- */}
      <div className='pt-8 px-4 md:px-10 flex flex-col items-center'>
        <div className='grid grid-cols-2 sm:flex gap-3 sm:gap-4 mb-6'>
          <button
            onClick={() => setActiveSection('all')}
            className={`w-full sm:w-auto px-4 py-2 text-blue-900 border-b transition
              ${activeSection === 'all' ? 'border-blue-900' : 'border-transparent'}`}
          >
            <p className='flex gap-2 justify-center items-center text-sm md:text-base'>
              <FaBuilding /> All
            </p>
          </button>

          <button
            onClick={() => setActiveSection('completed')}
            className={`w-full sm:w-auto px-4 py-2 text-blue-900 border-b transition
              ${activeSection === 'completed' ? 'border-blue-900' : 'border-transparent'}`}
          >
            <p className='flex gap-2 justify-center items-center text-sm md:text-base'>
              <MdCheckCircle /> Completed
            </p>
          </button>

          <button
            onClick={() => setActiveSection('ongoing')}
            className={`w-full sm:w-auto px-4 py-2 text-blue-900 border-b transition
              ${activeSection === 'ongoing' ? 'border-blue-900' : 'border-transparent'}`}
          >
            <p className='flex gap-2 justify-center items-center text-sm md:text-base'>
              <FaHammer /> Ongoing
            </p>
          </button>

          <button
            onClick={() => setActiveSection('upcoming')}
            className={`w-full sm:w-auto px-4 py-2 text-blue-900 border-b transition
              ${activeSection === 'upcoming' ? 'border-blue-900' : 'border-transparent'}`}
          >
            <p className='flex gap-2 justify-center items-center text-sm md:text-base'>
              <MdUpcoming /> Upcoming
            </p>
          </button>
        </div>

        {/* ---------- Render Section Cards ---------- */}
        <div className="w-full py-6">
          {renderSection()}
        </div>
      </div>
    </div>
  );
};

export default AdminProjects;