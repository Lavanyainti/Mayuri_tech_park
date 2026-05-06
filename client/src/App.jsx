import React, { useRef, Suspense, lazy } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Toaster } from "react-hot-toast"
import ScrollToTop from "./components/ScrollToTop";;

/* ✅ LAZY PAGES */

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const OngoingProjects = lazy(() => import("./pages/OngoingProjects"));
const UpcomingProjects = lazy(() => import("./pages/UpcomingProjects"));
const CompletedProjects = lazy(() => import("./pages/CompletedProjects"));
const ProjectDetails = lazy(() => import("./pages/ProjectDetails"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Contact = lazy(() => import("./pages/Contact"));

/* ✅ ADMIN LAZY */
const Dashboard = lazy(() => import("./admin/Dashboard"));
const EditProject = lazy(() => import("./admin/EditProject"));
const AdminLogin = lazy(() => import("./admin/AdminLogin"));

/* ✅ SIMPLE LOADER */
const Loader = () => (
  <div className="h-screen flex justify-center items-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900"></div>
  </div>
);

const App = () => {
  const projectsRef = useRef(null);
  const location = useLocation();

  const isAdmin = location.pathname.startsWith("/dashboard");

  return (
    <div>
      <ScrollToTop />
      {!isAdmin && <Navbar />}

      <Toaster position="top-center" reverseOrder={false} />

      {/* ✅ Suspense WRAPPER */}
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home projectsRef={projectsRef} />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/ongoing" element={<OngoingProjects />} />
          <Route path="/upcoming" element={<UpcomingProjects />} />
          <Route path="/completed" element={<CompletedProjects />} />
          <Route path="/details/:id" element={<ProjectDetails />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />

          {/* ADMIN */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/edit-project/:id" element={<EditProject />} />
          <Route path="/login" element={<AdminLogin />} />
        </Routes>
      </Suspense>

      {!isAdmin && <Footer />}
    </div>
  );
};

export default App;