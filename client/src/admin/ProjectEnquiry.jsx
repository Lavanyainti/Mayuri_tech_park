import React, { useEffect, useState } from "react";
import axios from "axios";

const ProjectEnquiry = () => {
  const [data, setData] = useState([]);
  const BASE_URL = "http://localhost:5009/";

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get(`${BASE_URL}api/getEnquiries`);

      const filtered = res.data.enquiries.filter(
        (item) => item.type === "Project" // ✅ fix
      );

      setData(filtered);
    } catch (err) {
      console.log(err);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  return (
    <div>

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-blue-900">
          Project Enquiries
        </h1>

        
      </div>

      {/* ================= MOBILE VIEW ================= */}
      <div className="grid gap-4 sm:hidden">
        {data.length > 0 ? (
          data.map((item) => (
            <div
              key={item._id}
              className="bg-white p-4 rounded-xl shadow border"
            >
              <h3 className="font-semibold text-blue-900">
                {item.name}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                {formatDate(item.createdAt)}
              </p>

              <div className="mt-3 space-y-1 text-sm text-gray-600">
                <p><b>Phone:</b> {item.number}</p>
                <p className="truncate"><b>Email:</b> {item.email}</p>
                <p className="text-blue-700 font-medium">
                  <b>Project:</b> {item.projectID?.title || "N/A"}
                </p>
              </div>

              <div className="flex gap-2 mt-4">
                <a
                  href={`tel:${item.number}`}
                  className="flex-1 text-center bg-gray-100 py-2 rounded"
                >
                  Call
                </a>
                <a
                  href={`mailto:${item.email}`}
                  className="flex-1 text-center bg-blue-900 text-white py-2 rounded"
                >
                  Email
                </a>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">
            No Project Enquiries
          </p>
        )}
      </div>

      {/* ================= DESKTOP TABLE ================= */}
      <div className="hidden sm:block overflow-x-auto border rounded-lg">
        <table className="w-full text-sm">

          {/* HEADER */}
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Phone</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Project</th>
              <th className="p-3 text-left">Date & Time</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {data.length > 0 ? (
              data.map((item) => (
                <tr
                  key={item._id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="p-3 font-medium text-blue-900">
                    {item.name}
                  </td>

                  <td className="p-3 text-gray-600">
                    {item.number}
                  </td>

                  <td className="p-3 text-blue-600 truncate max-w-[200px]">
                    {item.email}
                  </td>

                  <td className="p-3 text-blue-700 font-medium">
                    {item.projectID?.title || "N/A"}
                  </td>

                  <td className="p-3 text-gray-500">
                    {formatDate(item.createdAt)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center p-6 text-gray-500">
                  No Project Enquiries Found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default ProjectEnquiry;