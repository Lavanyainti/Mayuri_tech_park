import React, { useEffect, useState } from 'react'
import { FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdminOngoing = () => {
  const navigate = useNavigate();
  const [projectData, setProjectData] = useState([]);
  const BASE_URL = "http://localhost:5009/";

  useEffect(() => {
    const getProjects = async () => {
      try {
        const result = await axios.get(`${BASE_URL}api/getProjectsByStatus?status=ongoing`);
        setProjectData(result.data.projects);
      } catch (err) {
        console.log(err);
      }
    };
    getProjects();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      await axios.delete(`${BASE_URL}api/deleteProject/${id}`);
      setProjectData(projectData.filter(p => p._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

 return (
  <div className='pt-8 pb-5'>

    {/* ✅ NO PROJECTS */}
    {projectData.length === 0 ? (

      <div className="flex justify-center items-center h-[300px] text-xl font-semibold text-gray-500">
        No Ongoing Projects Available
      </div>

    ) : (

      <div className='flex flex-col sm:flex-row sm:flex-wrap gap-10 justify-center'>
        {projectData.map((item, index) => (
          <motion.div
            key={item._id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.1 }}
            className='w-full sm:w-[48%] lg:w-[20%] bg-white border border-gray-200 rounded-lg shadow-[0_2px_10px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_18px_rgba(0,0,0,0.1)] transition overflow-hidden'
          >
            <div className='relative h-[200px]'>
              <img
                src={
                  item.heroImage
                    ? BASE_URL + item.heroImage.replace(/\\/g, "/")
                    : "https://via.placeholder.com/300"
                }
                alt={item.title}
                className='w-full h-full object-cover'
              />
              <span className='absolute top-3 left-0 px-3 py-1 text-sm text-white bg-gray-800'>
                Ongoing
              </span>
            </div>

            <div className='p-4'>
              <h1 className='text-lg font-semibold border-b border-gray-200 pb-1'>
                {item.title}
              </h1>

              <p className='text-gray-500 text-sm mt-2 flex gap-2 items-center'>
                <FaMapMarkerAlt /> {item.location}
              </p>

              <div className='mt-4 flex gap-2'>
                <button
                  className='flex-1 bg-blue-900 text-white py-2 rounded-lg hover:bg-blue-950 transition'
                  onClick={() => navigate(`/details/${item._id}`)}
                >
                  View
                </button>

                <button
                  className='flex-1 bg-yellow-600 text-white py-2 rounded-lg hover:bg-yellow-700 transition'
                  onClick={() => navigate(`/edit-project/${item._id}`)}
                >
                  Edit
                </button>

                <button
                  className='flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition'
                  onClick={() => handleDelete(item._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    )}

  </div>
);


}

export default AdminOngoing;