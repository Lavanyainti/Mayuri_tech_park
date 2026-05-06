import React, { useRef, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const AddProject = () => {
  const fileInputRef = useRef(null);
  const heroInputRef = useRef(null);

  const amenitiesList = [
    "Parking","24/7 Security","CCTV Surveillance","Power Backup","Water Supply",
    "Lift","Gym","Swimming Pool","Jogging Track","Yoga Area","Clubhouse",
    "Children Play Area","Garden","Walking Path","Indoor Games",
    "Multipurpose Hall","Visitor Parking","EV Charging","Intercom","Waste Management"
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

  const allowedImages = ["image/jpeg","image/jpg","image/png","image/webp"];
  const allowedPdf = "application/pdf";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    const validImages = files.filter(file => allowedImages.includes(file.type));
    if (validImages.length !== files.length) {
      alert("Some files are invalid. Only JPG, PNG, JPEG, WEBP allowed");
      e.target.value = "";
      return;
    }
    setFormData({ ...formData, images: validImages });
  };

  const handleHeroImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!allowedImages.includes(file.type)) {
      alert("Only JPG, PNG, JPEG, WEBP allowed");
      e.target.value = "";
      return;
    }
    setFormData({ ...formData, heroImage: file });
  };

  const handleFile = (e) => {
    const { name, files } = e.target;
    const file = files[0];
    if (!file) return;

    if (name === "brochure" && file.type !== allowedPdf) {
      alert("Brochure must be PDF");
      e.target.value = "";
      return;
    }

    if (name === "floorPlan" && file.type !== allowedPdf && !allowedImages.includes(file.type)) {
      alert("Floor Plan must be Image or PDF");
      e.target.value = "";
      return;
    }

    setFormData({ ...formData, [name]: file });
  };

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
      const result = await axios.post("http://localhost:5009/api/add", data);
      console.log(result.data);
      toast.success("Project added successfully");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="w-full overflow-x-hidden">
      <div className="w-full max-w-full px-3 sm:px-4 md:px-6 lg:px-10 py-4 sm:py-6 bg-gray-100 min-h-screen">
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 text-blue-900">
          Add New Project
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">

          {/* BASIC INFO */}
          <div className="bg-white w-full min-w-0 p-3 sm:p-5 md:p-6 rounded-2xl shadow">
            <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-blue-900">
              Basic Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div className="flex flex-col gap-1 min-w-0">
                <p className="text-sm font-bold text-blue-900">Project Name</p>
                <input
                  type="text"
                  name="title"
                  placeholder="Enter project name"
                  value={formData.title}
                  onChange={handleChange}
                  className="p-2 sm:p-3 rounded-lg w-full min-w-0 focus:ring-2 focus:ring-blue-500 shadow-md outline-none"
                />
              </div>

              <div className="flex flex-col gap-1 min-w-0">
                <p className="text-sm font-bold text-blue-900">Location</p>
                <input
                  type="text"
                  name="location"
                  placeholder="Enter project location"
                  value={formData.location}
                  onChange={handleChange}
                  className="p-2 sm:p-3 rounded-lg w-full min-w-0 focus:ring-2 focus:ring-blue-500 shadow-md outline-none"
                />
              </div>

              <div className="flex flex-col gap-1 sm:col-span-2 min-w-0">
                <p className="text-sm font-bold text-blue-900">Category</p>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="p-2 sm:p-3 rounded-lg w-full min-w-0 focus:ring-2 focus:ring-blue-500 shadow-md "
                >
                  <option value="completed">Completed</option>
                  <option value="ongoing">Ongoing</option>
                  <option value="upcoming">Upcoming</option>
                </select>
              </div>
            </div>
          </div>

          {/* DETAILS */}
          <div className="bg-white w-full min-w-0 p-3 sm:p-5 md:p-6 rounded-2xl shadow">
            <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-blue-900">
              Project Details
            </h2>
            <textarea
              name="description"
              placeholder="Enter short description"
              value={formData.description}
              onChange={handleChange}
              className="p-2 sm:p-3 mb-3 rounded-lg w-full min-w-0 shadow-md outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              name="fullDescription"
              placeholder="Enter full description"
              value={formData.fullDescription}
              onChange={handleChange}
              className="p-2 sm:p-3 mb-3 rounded-lg w-full min-w-0 shadow-md outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="mapUrl"
              placeholder="Enter Google Map URL"
              value={formData.mapUrl}
              onChange={handleChange}
              className="p-2 sm:p-3 mb-3 rounded-lg w-full min-w-0 shadow-md outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <input
                type="text"
                name="units"
                placeholder="Enter number of units"
                value={formData.units}
                onChange={handleChange}
                className="p-2 sm:p-3 rounded-lg w-full min-w-0 shadow-md outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                name="price"
                placeholder="Enter price per units"
                value={formData.price}
                onChange={handleChange}
                className="p-2 sm:p-3 rounded-lg w-full min-w-0 shadow-md outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* MEDIA */}
          <div className="bg-white w-full min-w-0 p-3 sm:p-5 md:p-6 rounded-2xl shadow">
            <h2 className="text-base sm:text-lg font-semibold mb-3 text-blue-900">
              Media & Gallery
            </h2>
            <p className="text-sm text-blue-900 pb-1 font-semibold">Hero Image</p>
            <input type="file" ref={heroInputRef} placeholder="Select hero image" onChange={handleHeroImage} className="cursor-pointer focus:ring-2 focus:ring-blue-500 w-full text-sm shadow-md p-2 sm:p-3 rounded-lg outline-none" accept="image/jpg,image/jpeg,image/png,image/webp"/>
            {formData.heroImage && (
              <div className="relative mt-3 w-fit">
                <img
                  src={URL.createObjectURL(formData.heroImage)}
                  className="h-24 w-full max-w-[130px] object-cover rounded-lg"
                  alt="Hero Preview"
                />

                <button
                  type="button"
                  onClick={() => {
              setFormData(prev => ({ ...prev, heroImage: null }));

              if (heroInputRef.current) {
                heroInputRef.current.value = "";
              }
            }}
                  className="absolute top-1 right-1 bg-black/50 hover:bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs"
                >
                  ✕
                </button>
              </div>
            )}
            <p className="mt-3 text-sm pb-1 font-semibold text-blue-900">Gallery Images</p>
            <input ref={fileInputRef} type="file" multiple placeholder="Select gallery images" onChange={handleImages} className="cursor-pointer focus:ring-2 focus:ring-blue-500 w-full outline-none text-sm shadow-md p-2 sm:p-3 rounded-lg" accept="image/jpg,image/jpeg,image/png,image/webp"/>
            {/* IMAGE PREVIEW WITH REMOVE BUTTON */}
            <div className="flex flex-wrap gap-2 mt-4">
              {formData.images.map((img, i) => (
                <div key={i} className="relative">
                  <img
                    src={URL.createObjectURL(img)}
                    className="h-20 w-full max-w-[100px] sm:h-24 sm:max-w-[130px] object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const updated = formData.images.filter((_, index) => index !== i);
                      setFormData({ ...formData, images: updated });
                      if (fileInputRef.current) {
                      const dt = new DataTransfer();

                      updated.forEach(file => dt.items.add(file));

                      fileInputRef.current.files = dt.files;
                    }
                    }}
                    className="absolute top-1 right-1 bg-black/50 text-white w-5 h-5 text-xs rounded-full"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* DOCUMENTS */}
          <div className="bg-white w-full min-w-0 p-3 sm:p-5 md:p-6 rounded-2xl shadow">
            <h2 className="text-base sm:text-lg font-semibold mb-3 text-blue-900">Documents</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2 min-w-0">
                <p className="text-sm font-bold text-blue-900">Brochure (PDF)</p>
                <input type="file" name="brochure" placeholder="Upload brochure PDF" accept="application/pdf" onChange={handleFile} className="focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer text-sm shadow-md p-2 sm:p-3 rounded-lg"/>
                {formData.brochure && (
                  <div className="relative bg-gray-100 p-2 rounded-lg flex items-center justify-between min-w-0">
                    <span className="text-sm text-gray-700 truncate">{formData.brochure.name}</span>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, brochure: null })}
                      className="ml-2 bg-black/50 hover:bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                    >✕</button>
                  </div>
                )}
              </div>
              <div className="flex flex-col gap-2 min-w-0">
                <p className="text-sm font-bold text-blue-900">Floor Plan</p>
                <input type="file" name="floorPlan" placeholder="Upload floor plan" onChange={handleFile} className="focus:ring-2 focus:ring-blue-500 cursor-pointer outline-none text-sm shadow-md p-2 sm:p-3 rounded-lg"/>
                {formData.floorPlan && (
                  <div className="relative bg-gray-100 p-2 rounded-lg flex items-center justify-between min-w-0">
                    <span className="text-sm text-gray-700 truncate">{formData.floorPlan.name}</span>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, floorPlan: null })}
                      className="ml-2 bg-black/50 hover:bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center"
                    >✕</button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* AMENITIES */}
          <div className="bg-white w-full min-w-0 p-3 sm:p-5 md:p-6 rounded-2xl shadow">
            <h2 className="text-base sm:text-lg font-semibold mb-3 text-blue-900">Amenities</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {amenitiesList.map((item, index) => (
                <label key={index} className="flex items-center gap-2 text-sm min-w-0 cursor-pointer">
                  <input
                  className="cursor-pointer"
                    type="checkbox"
                    value={item}
                    checked={formData.amenities.includes(item)}
                    onChange={(e) => {
                      const { checked, value } = e.target;
                      if (checked) setFormData({...formData, amenities: [...formData.amenities, value]});
                      else setFormData({...formData, amenities: formData.amenities.filter(a => a !== value)});
                    }}
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>

          {/* SUBMIT */}
          <div className="flex justify-center sm:justify-end">
            <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg">
              Add Project
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProject;