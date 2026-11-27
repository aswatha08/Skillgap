import { NavLink } from "react-router-dom";
import { GraduationCap } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">

      <NavLink to="/" className="flex items-center gap-2">
        <GraduationCap className="text-blue-600" size={30} />

        <span className="text-2xl font-bold text-blue-600">
          SkillBridge
        </span>
      </NavLink>

      <div className="flex items-center gap-6">

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive
              ? "text-blue-600 font-semibold"
              : "text-gray-600 hover:text-blue-600"
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/career-profile"
          className={({ isActive }) =>
            isActive
              ? "text-blue-600 font-semibold"
              : "text-gray-600 hover:text-blue-600"
          }
        >
          Career Profile
        </NavLink>

      </div>
    </nav>
  );
}

export default Navbar;