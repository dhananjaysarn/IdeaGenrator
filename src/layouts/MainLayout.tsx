import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import GalaxyBackground from "../components/galaxy/GalaxyBackground";

export default function MainLayout() {
  return (
    <>
      <GalaxyBackground />

      <Navbar />

      <main className="pt-20 min-h-screen">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}