import Sidebar from "../components/Sidebar";
import DashboardCard from "../components/DashboardCard";
import ProgressBar from "../components/ProgressBar";
import {
  Code,
  Target,
  Briefcase,
  BookOpen
} from "lucide-react";

function Dashboard() {

  return (
    <div className="flex bg-gray-50 min-h-screen">

      <Sidebar />

      <main className="flex-1 p-8">

        <h1 className="text-3xl font-bold text-gray-800">
          Student Dashboard
        </h1>

        <p className="text-gray-500 mt-2 mb-8">
          Welcome back! Track your career development.
        </p>

        {/* Statistics */}

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

          <DashboardCard
            title="Skills Identified"
            value="12"
            description="From your resume"
            icon={Code}
          />

          <DashboardCard
            title="Skill Gap"
            value="35%"
            description="Skills remaining"
            icon={Target}
          />

          <DashboardCard
            title="Career Matches"
            value="5"
            description="Recommended job roles"
            icon={Briefcase}
          />

          <DashboardCard
            title="Learning Progress"
            value="65%"
            description="Overall completion"
            icon={BookOpen}
          />

        </div>

        {/* Progress */}

        <div className="grid lg:grid-cols-2 gap-6 mt-8">

          <div className="bg-white p-7 rounded-xl shadow">

            <h2 className="text-xl font-bold mb-6">
              Learning Progress
            </h2>

            <ProgressBar label="React.js" progress={80} />
            <ProgressBar label="Node.js" progress={60} />
            <ProgressBar label="MongoDB" progress={45} />
            <ProgressBar label="Express.js" progress={70} />

          </div>

          <div className="bg-white p-7 rounded-xl shadow">

            <h2 className="text-xl font-bold mb-5">
              Recommended Career
            </h2>

            <div className="bg-purple-50 p-5 rounded-lg">

              <h3 className="text-xl font-bold text-purple-700">
                Full Stack Developer
              </h3>

              <p className="text-gray-600 mt-2">
                Your current skills show a good starting point
                for a Full Stack Developer career.
              </p>

              <p className="text-green-600 font-bold mt-4">
                85% Skill Match
              </p>

            </div>

          </div>

        </div>

        {/* Recent Activity */}

        <div className="bg-white p-7 rounded-xl shadow mt-8">

          <h2 className="text-xl font-bold mb-5">
            Recent Activities
          </h2>

          <div className="space-y-4 text-gray-600">

            <p>Resume analysis completed.</p>
            <p>React.js learning progress updated.</p>
            <p>New career recommendation generated.</p>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;