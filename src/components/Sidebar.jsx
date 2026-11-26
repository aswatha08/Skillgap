import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Target,
  Briefcase,
  BookOpen,
  TrendingUp,
  ClipboardCheck
} from "lucide-react";

function Sidebar() {

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Resume Analysis", path: "/resume-analysis", icon: FileText },
    { name: "Skill Gap", path: "/skill-gap", icon: Target },
    { name: "Career Recommendations", path: "/careers", icon: Briefcase },
    { name: "Learning Roadmap", path: "/roadmap", icon: BookOpen },
    { name: "Progress Tracking", path: "/progress", icon: TrendingUp },
    { name: "Assessments", path: "/assessment", icon: ClipboardCheck }
  ];

  return (
    <aside className="w-64 bg-white shadow-lg min-h-screen p-5">

      <h2 className="text-lg font-bold text-purple-600 mb-8">
        Student Portal
      </h2>

      <div className="space-y-3">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-lg transition ${
                  isActive
                    ? "bg-purple-100 text-purple-700 font-semibold"
                    : "text-gray-600 hover:bg-gray-100"
                }`
              }
            >
              <Icon size={20} />
              {item.name}
            </NavLink>
          );
        })}

      </div>

    </aside>
  );
}

export default Sidebar;