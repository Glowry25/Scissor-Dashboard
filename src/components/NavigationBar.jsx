import { useEffect, useState } from "react";
import Avatar from "../assets/Avatar.png";

function NavigationBar({ setIsOpen }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">

    
      <div className="flex items-center gap-3">
        <img src={Avatar} alt="" />

        <div>
          <h3 className="font-semibold text-sm">
            Hi {user ? user.name : "Guest"}
          </h3>

          <p className="text-xs text-gray-500">
            Welcome back 👋
          </p>
        </div>
      </div>

      
      <div className="flex items-center gap-4">
        <span className="cursor-pointer text-gray-500">🔍</span>
        <span className="cursor-pointer text-gray-500">🔔</span>
      </div>
      <button
  onClick={() => setIsOpen(true)}
  className="md:hidden text-2xl text-blue-500"
>
  ☰
</button>
    </div>
    
  );
}

export default NavigationBar;