import { Link, Outlet } from "react-router-dom";
import Footer from "../components/footer";
import Navbar from "../components/navbar";
import whatsappLogo from "../assets/whastapp.png";

export default function PublicLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
            <Link
        to={"https://wa.me/6285933519783"}
        target="_blank"
        className="fixed bottom-5 right-5 flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-medium rounded-lg shadow-lg px-5 py-3 transition-all duration-300"
      >
        <img src={whatsappLogo} className="w-7 h-7" alt="WhatsApp" />
        WhatsApp
      </Link>
      <Footer />
    </>
  );
}
