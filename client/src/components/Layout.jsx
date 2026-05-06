import Navbar from "./Navbar";

const Layout = ({ children }) => {
  return (
    <div className="bg-[#f7f7f7] min-h-screen">

      {/* floating space */}
      <div className="pt-6">
        <Navbar />
      </div>

      {children}

    </div>
  );
};

export default Layout;