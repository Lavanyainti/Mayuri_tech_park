import React, { useEffect, useState } from "react";
import axios from "axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const AllEnquiry = () => {
  const [data, setData] = useState([]);
  const BASE_URL = "http://localhost:5009/";

  const fetchEnquiries = async () => {
    try {
      const res = await axios.get(`${BASE_URL}api/getEnquiries`);
      setData(res.data.enquiries || []);
      console.log(res.data.enquiries)
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  const prepareExportData = () => {
  return data.map((item) => ({
    Name: item.name,
    Phone: item.number,
    Email: item.email,
    Project: item.projectID ? item.projectID.title : "-",
    Type: item.type,
    Date: formatDate(item.createdAt),
  }));
};

const exportExcel = () => {
  const exportData = prepareExportData();

  const worksheet = XLSX.utils.json_to_sheet(exportData);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Enquiries");

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const fileData = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  saveAs(fileData, "Enquiries.xlsx");
};

const exportCSV = () => {
  const exportData = prepareExportData();

  const worksheet = XLSX.utils.json_to_sheet(exportData);

  const csv = XLSX.utils.sheet_to_csv(worksheet);

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });

  saveAs(blob, "Enquiries.csv");
};

  return (
    <div className="w-full px-3 md:px-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3 mb-4">
        <h2 className="text-lg font-semibold text-blue-900">
          All Enquiries
        </h2>

        <div className="flex gap-2 flex-wrap">
          <button className="bg-green-600 text-white px-3 py-2 rounded-lg text-sm" onClick={exportExcel}>
            Export Excel
          </button>
          <button className="bg-gray-200 px-3 py-2 rounded-lg text-sm" onClick={exportCSV}>
            Export CSV
          </button>
        </div>
      </div>

      {/* MOBILE + TABLET (0 → 991px) */}
      <div className="md:hidden space-y-3">
        {data.length > 0 ? (
          data.map((item) => (
            <div key={item._id} className="bg-white p-4 rounded-xl shadow flex flex-col gap-2">

              <div className="flex justify-between items-center mb-1">
                <h3 className="font-semibold text-blue-900 truncate">
                  {item.name}
                </h3>
                <span
                  className={`px-2 py-1 text-xs rounded-full
                    ${item.type === "home" && "bg-blue-100 text-blue-700"}
                    ${item.type === "project" && "bg-green-100 text-green-700"}
                    ${item.type === "contact" && "bg-orange-100 text-orange-700"}
                  `}
                >
                  {item.type}
                </span>
              </div>

              <div className="flex flex-col gap-1 text-sm">
                <p className="text-gray-600 break-words">{item.number}</p>
                <p className="text-blue-600 break-words truncate">{item.email}</p>
                <p className="text-gray-700 truncate">{item.projectID?item.projectID.title : "—"}</p>
              </div>

              <p className="text-xs text-gray-500 mt-1">
                {formatDate(item.createdAt)}
              </p>

            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">No enquiries found</p>
        )}
      </div>

      {/* DESKTOP (992px+) */}
      <div className="hidden md:block overflow-scroll">
        <table className="w-full border-collapse min-w-[750px]">

          <thead>
            <tr className="bg-gray-100 text-left text-sm text-gray-600">
              <th className="p-3">Name</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Email</th>
              <th className="p-3">Project</th>
              <th className="p-3">Type</th>
              <th className="p-3">Date & Time</th>
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((item) => (
                <tr key={item._id} className="border-b hover:bg-gray-50">

                  <td className="p-3 font-medium text-blue-900">{item.name}</td>
                  <td className="p-3 text-gray-600">{item.number}</td>
                  <td className="p-3 text-blue-600 break-all">{item.email}</td>
                  <td className="p-3 text-gray-700">{item.projectID?item.projectID.title : "—"}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 text-xs rounded-full
                        ${item.type === "home" && "bg-blue-100 text-blue-700"}
                        ${item.type === "project" && "bg-green-100 text-green-700"}
                        ${item.type === "contact" && "bg-orange-100 text-orange-700"}
                      `}
                    >
                      {item.type}
                    </span>
                  </td>
                  <td className="p-3 text-gray-500 text-sm">{formatDate(item.createdAt)}</td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center p-6 text-gray-500">
                  No enquiries found
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default AllEnquiry;