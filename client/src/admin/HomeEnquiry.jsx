import React, { useEffect, useState } from "react";
import axios from "axios";

const HomeEnquiry = () => {

  const [data, setData] = useState([]);
  const BASE_URL = "http://localhost:5009/";

  // FETCH HOME ENQUIRIES
  const fetchData = async () => {
    try {
      const res = await axios.get(`${BASE_URL}api/getEnquiries`);
      
      // filter only home
      const filtered = res.data.enquiries.filter(
        (item) => item.type === "Home"
      );

      setData(filtered);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  return (
    <div>

      {/* HEADER */}
      <h2 className="text-lg font-semibold text-blue-900 mb-6">
        Home Page Enquiries
      </h2>

      {/* GRID */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

        {data.length > 0 ? (
          data.map((item) => (
            <div
              key={item._id}
              className="bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition"
            >
              
              {/* NAME */}
              <h3 className="text-lg font-semibold text-blue-900 mb-2">
                {item.name}
              </h3>

              {/* DETAILS */}
              <div className="space-y-1 text-sm text-gray-600">
                <p><span className="font-medium">Phone:</span> {item.number}</p>
                <p><span className="font-medium">Email:</span> {item.email}</p>
              </div>

              {/* DATE */}
              <p className="text-xs text-gray-400 mt-3">
                {formatDate(item.createdAt)}
              </p>

              {/* ACTIONS */}
              <div className="flex gap-2 mt-4">

                <a
                  href={`mailto:${item.email}`}
                  className="flex-1 text-center bg-blue-900 text-white py-2 rounded-lg text-sm hover:bg-blue-800"
                >
                  Email
                </a>

                <a
                  href={`tel:${item.number}`}
                  className="flex-1 text-center bg-gray-200 py-2 rounded-lg text-sm hover:bg-gray-300"
                >
                  Call
                </a>

              </div>

            </div>
          ))
        ) : (
          <p className="text-gray-500 col-span-full text-center">
            No home enquiries found
          </p>
        )}

      </div>

    </div>
  );
};

export default HomeEnquiry;