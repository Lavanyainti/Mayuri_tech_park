import React, { useEffect, useState } from "react";
import axios from "axios";

const ContactEnquiry = () => {
  const [data, setData] = useState([]);
  const BASE_URL = "http://localhost:5009/";

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get(`${BASE_URL}api/getEnquiries`);

      const filtered = res.data.enquiries.filter(
        (item) => item.type === "Contact" // ✅ fix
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
      <div className="flex justify-between items-center mb-6 flex-wrap gap-2">
        <h1 className="text-xl sm:text-2xl font-bold text-blue-900">
          Contact Enquiries
        </h1>

        <span className="text-sm text-gray-500">
          Total: {data.length}
        </span>
      </div>

      {/* MOBILE + TABLE COMBINED CLEAN DESIGN */}
      <div className="grid gap-4">

        {data.length > 0 ? (
          data.map((item) => (
            <div
              key={item._id}
              className="bg-white border border-gray-100 rounded-xl p-5 
              shadow-sm hover:shadow-md transition"
            >

              {/* TOP */}
              <div className="flex justify-between items-start gap-3 flex-wrap">
                
                <div>
                  <h3 className="text-lg font-semibold text-blue-900">
                    {item.name}
                  </h3>

                  <p className="text-xs text-gray-400 mt-1">
                    {formatDate(item.createdAt)}
                  </p>
                </div>

                {/* TYPE BADGE */}
                <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded-full">
                  Contact
                </span>

              </div>

              {/* DETAILS */}
              <div className="mt-4 grid sm:grid-cols-2 gap-3 text-sm">

                <p>
                  <span className="text-gray-500 font-medium">Phone:</span><br/>
                  <span className="text-gray-800">{item.number}</span>
                </p>

                <p className="break-all">
                  <span className="text-gray-500 font-medium">Email:</span><br/>
                  <span className="text-blue-600">{item.email}</span>
                </p>

              </div>

              {/* MESSAGE */}
              {item.message && (
                <div className="mt-4 bg-gray-50 p-3 rounded-lg text-sm text-gray-700">
                  {item.message}
                </div>
              )}

              {/* ACTIONS */}
              <div className="flex gap-2 mt-5">

                <a
                  href={`mailto:${item.email}`}
                  className="flex-1 text-center bg-blue-900 text-white py-2 rounded-lg text-sm hover:bg-blue-800 transition"
                >
                  Reply
                </a>

                <a
                  href={`tel:${item.number}`}
                  className="flex-1 text-center bg-gray-100 py-2 rounded-lg text-sm hover:bg-gray-200 transition"
                >
                  Call
                </a>

              </div>

            </div>
          ))
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-500 text-sm">
              No contact enquiries found
            </p>
          </div>
        )}

      </div>

    </div>
  );
};

export default ContactEnquiry;