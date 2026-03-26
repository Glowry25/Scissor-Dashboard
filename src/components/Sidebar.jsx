import { useNavigate } from "react-router-dom";
import Logo from "../assets/Logo.png";
import { LayoutDashboard } from "lucide-react";
import { BookOpenText } from "lucide-react";
import { Settings } from "lucide-react";
import { Headphones } from "lucide-react";
import { LogOut } from "lucide-react";

function Sidebar({ isOpen, setIsOpen }) {
  const navigate = useNavigate();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div
        className={`
    w-64 bg-white p-5 z-50 h-full

    fixed top-0 left-0 transform transition-transform duration-300
    ${isOpen ? "translate-x-0" : "-translate-x-full"}

    md:static md:translate-x-0 md:flex md:flex-col md:shadow-sm md:border-r
  `}
      >
        <div className="flex justify-between items-center mb-6">
          <img src={Logo} alt="Logo" className="w-28" />

          <button
            onClick={() => setIsOpen(false)}
            className="md:hidden text-xl"
          >
            ✕
          </button>
        </div>

        <hr className="border-gray-200 mb-6" />

        <p className="text-xs text-gray-400 mb-4">MAIN</p>

        <div className="flex flex-col gap-2 mb-6">
          <div className="flex items-center gap-3 p-2 rounded-lg bg-blue-50 text-blue-600 cursor-pointer">
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </div>

          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
            <BookOpenText className="w-5 h-5" />
            Courses
          </div>
        </div>

        <p className="text-xs text-gray-400 mb-2">OTHERS</p>

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
            <Settings className="w-5 h-5" />
            Settings
          </div>

          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
            <Headphones className="w-5 h-5" />
            Support
          </div>

          <div
            onClick={() => {
              localStorage.removeItem("user");
              setIsOpen(false);
              navigate("/");
            }}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-red-100 text-red-500 cursor-pointer mt-6"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </div>
        </div>
      </div>
    </>
  );
}
export default Sidebar;
