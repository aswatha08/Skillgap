import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  FileText,
  Target,
  BriefcaseBusiness,
  BookOpen,
  ChartNoAxesCombined,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Career Profile",
    path: "/career-profile",
    icon: UserRound,
  },
  {
    name: "Resume Analysis",
    path: "/resume-analysis",
    icon: FileText,
  },
  {
    name: "Skill Gap Analysis",
    path: "/skill-gap",
    icon: Target,
  },
  {
    name: "Career Recommendations",
    path: "/careers",
    icon: BriefcaseBusiness,
  },
  {
    name: "Learning Roadmap",
    path: "/roadmap",
    icon: BookOpen,
  },
  {
    name: "Progress",
    path: "/progress",
    icon: ChartNoAxesCombined,
  },
];

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-white shadow-md p-4 hidden md:block">

      <h2 className="text-gray-400 uppercase text-xs font-bold mb-5">
        Workspace
      </h2>

      <div className="space-y-2">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                }`
              }
            >
              <Icon size={20} />

              <span>{item.name}</span>
            </NavLink>
          );
        })}

      </div>
    </aside>
  );
}

export default Sidebar;