import { Link } from "react-router-dom";
import { GraduationCap, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">

      <Link to="/" className="flex items-center gap-2">
        <GraduationCap size={32} className="text-purple-600" />
        <h1 className="text-2xl font-bold text-gray-800">
          SkillBridge
        </h1>
      </Link>

      <div className="flex items-center gap-6 text-gray-600">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/resume-analysis">Resume Analysis</Link>
        <Link to="/skill-gap">Skill Gap</Link>
        <Link to="/roadmap">Roadmap</Link>

        <UserCircle size={28} className="text-purple-600" />
      </div>

    </nav>
  );
}

export default Navbar;