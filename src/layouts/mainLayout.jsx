import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar/Navbar";

const MainLayout = () => {
  return (
    <>
      <Navbar />
       <main className="pt-20">
        <Outlet />
      </main>

      {/* Footer */}
    </>
  );
};

export default MainLayout;
