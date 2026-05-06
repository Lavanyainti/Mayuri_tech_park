import React, { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditProject = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const amenitiesList = [
    "Parking", "24/7 Security", "CCTV Surveillance", "Power Backup",
    "Water Supply", "Lift", "Gym", "Swimming Pool", "Jogging Track",
    "Yoga Area", "Clubhouse", "Children Play Area", "Garden",
    "Walking Path", "Indoor Games", "Multipurpose Hall",
    "Visitor Parking", "EV Charging", "Intercom", "Waste Management"
  ];

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    category: "ongoing",
    description: "",
    fullDescription: "",
    mapUrl: "",
    units: "",
    price: "",
    amenities: [],
    heroImage: null,
    images: [],
    brochure: null,
    floorPlan: null,
  });

  // For existing media previews
  const [existingHero, setExistingHero] = useState(null);
  const [existingImages, setExistingImages] = useState([]);
  const [existingBrochure, setExistingBrochure] = useState(null);
  const [existingFloor, setExistingFloor] = useState(null);

  const BASE_URL = "http://localhost:5009/";

  // Fetch project data on load
  useEffect(() => {
    const getProject = async () => {
      try {
        const res = await axios.get(`${BASE_URL}api/getProjectByID/${id}`);
        const data = res.data.data; // ✅ Fix: use .data

        // Prefill form fields
        setFormData({
          title: data.title || "",
          location: data.location || "",
          category: data.status || "ongoing",
          description: data.description || "",
          fullDescription: data.fulldescription || "",
          mapUrl: data.mapUrl || "",
          units: data.units || "",
          price: data.price || "",
          amenities: data.amenities || [],
          heroImage: null,
          images: [],
          brochure: null,
          floorPlan: null,
        });

        // Set existing files for preview
        setExistingHero(data.heroImage ? BASE_URL + data.heroImage.replace(/\\/g, "/") : null);
        setExistingImages(data.images ? data.images.map(img => BASE_URL + img.replace(/\\/g, "/")) : []);
        setExistingBrochure(data.brochure ? BASE_URL + data.brochure.replace(/\\/g, "/") : null);
        setExistingFloor(data.floorPlan ? BASE_URL + data.floorPlan.replace(/\\/g, "/") : null);

      } catch (err) {
        console.log(err);
      }
    };

    getProject();
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle hero image
  const handleHeroImage = (e) => {
    setFormData(prev => ({ ...prev, heroImage: e.target.files[0] }));
  };

  // Handle gallery images
  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    setFormData(prev => ({ ...prev, images: files }));
  };

  // Handle brochure/floorPlan
  const handleFile = (e) => {
    const { name, files } = e.target;
    setFormData(prev => ({ ...prev, [name]: files[0] }));
  };

  // Handle amenities toggle
  const toggleAmenity = (value, checked) => {
    if (checked) {
      setFormData(prev => ({ ...prev, amenities: [...prev.amenities, value] }));
    } else {
      setFormData(prev => ({ ...prev, amenities: prev.amenities.filter(a => a !== value) }));
    }
  };

  // Submit updated project
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();

    data.append("title", formData.title);
    data.append("location", formData.location);
    data.append("status", formData.category);
    data.append("description", formData.description);
    data.append("fulldescription", formData.fullDescription);
    data.append("mapUrl", formData.mapUrl);
    data.append("units", formData.units);
    data.append("price", formData.price);
    data.append("amenities", JSON.stringify(formData.amenities));

    if (formData.heroImage) data.append("heroImage", formData.heroImage);
    formData.images.forEach(img => data.append("images", img));
    if (formData.brochure) data.append("brochure", formData.brochure);
    if (formData.floorPlan) data.append("floorPlan", formData.floorPlan);

    try {
      await axios.put(`${BASE_URL}api/updateProject/${id}`, data);
      alert("Project updated successfully!");
      navigate("/admin");
    } catch (err) {
      console.log(err);
      alert("Update failed");
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-blue-900">Edit Project</h1>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* BASIC INFO */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4 text-blue-900">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-bold text-blue-900">Project Name</p>
              <input type="text" name="title" value={formData.title} onChange={handleChange}
                     className="p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            </div>
            <div>
              <p className="text-sm font-bold text-blue-900">Location</p>
              <input type="text" name="location" value={formData.location} onChange={handleChange}
                     className="p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            </div>
            <div className="md:col-span-2">
              <p className="text-sm font-bold text-blue-900">Category</p>
              <select name="category" value={formData.category} onChange={handleChange}
                      className="p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="previous">Previous</option>
                <option value="ongoing">Ongoing</option>
                <option value="upcoming">Upcoming</option>
              </select>
            </div>
          </div>
        </div>

        {/* DETAILS */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4 text-blue-900">Project Details</h2>
          <textarea name="description" placeholder="Short Description" value={formData.description} onChange={handleChange}
                    className="p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"/>
          <textarea name="fullDescription" placeholder="Full Description" value={formData.fullDescription} onChange={handleChange}
                    className="p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"/>
          <input type="text" name="mapUrl" placeholder="Google Map URL" value={formData.mapUrl} onChange={handleChange}
                 className="p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500 mb-2"/>
          <div className="grid md:grid-cols-2 gap-4">
            <input type="text" name="units" placeholder="Number of Units" value={formData.units} onChange={handleChange}
                   className="p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
            <input type="text" name="price" placeholder="Price per sq.ft" value={formData.price} onChange={handleChange}
                   className="p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
          </div>
        </div>

        {/* MEDIA */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4 text-blue-900">Media & Gallery</h2>

          <p className="font-bold">Hero Image</p>
          {existingHero && !formData.heroImage && (
            <img src={existingHero} alt="hero" className="h-32 w-48 object-cover rounded mb-2"/>
          )}
          <input type="file" onChange={handleHeroImage} className="p-3 rounded w-full"/>

          <p className="font-bold mt-4">Gallery Images</p>
          <div className="flex gap-2 flex-wrap mb-2">
            {existingImages.length > 0 && formData.images.length === 0 &&
              existingImages.map((img, i) => <img key={i} src={img} alt="" className="h-24 w-32 object-cover rounded"/>)}
            {formData.images.map((img, i) => <img key={i} src={URL.createObjectURL(img)} alt="" className="h-24 w-32 object-cover rounded"/>)}
          </div>
          <input type="file" multiple onChange={handleImages} className="p-3 rounded w-full"/>
        </div>

        {/* DOCUMENTS */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4 text-blue-900">Documents</h2>
          {existingBrochure && !formData.brochure && (
            <a href={existingBrochure} target="_blank" rel="noreferrer" className="text-blue-600">Existing Brochure</a>
          )}
          <input type="file" name="brochure" onChange={handleFile} accept="application/pdf" className="p-3 rounded w-full"/>

          {existingFloor && !formData.floorPlan && (
            <a href={existingFloor} target="_blank" rel="noreferrer" className="text-blue-600">Existing Floor Plan</a>
          )}
          <input type="file" name="floorPlan" onChange={handleFile} className="p-3 rounded w-full"/>
        </div>

        {/* AMENITIES */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4 text-blue-900">Amenities</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {amenitiesList.map((item, idx) => (
              <label key={idx} className="flex items-center gap-2 p-2 cursor-pointer hover:bg-blue-50 rounded">
                <input type="checkbox" checked={formData.amenities.includes(item)}
                       onChange={(e) => toggleAmenity(item, e.target.checked)}
                       className="accent-blue-600"/>
                <span className="text-sm">{item}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg shadow">
            Update Project
          </button>
        </div>

      </form>
    </div>
  );
};

export default EditProject;