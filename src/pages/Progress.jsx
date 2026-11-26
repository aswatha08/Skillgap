import Sidebar from "../components/Sidebar";
import ProgressBar from "../components/ProgressBar";
import { TrendingUp } from "lucide-react";

function Progress() {

  return (
    <div className="flex bg-gray-50 min-h-screen">

      <Sidebar />

      <main className="flex-1 p-8">

        <h1 className="text-3xl font-bold">
          Progress Tracking
        </h1>

        <p className="text-gray-500 mt-2 mb-8">
          Monitor your learning journey and skill development.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-8">

          <div className="bg-white p-6 rounded-xl shadow">
            <TrendingUp className="text-purple-600 mb-3" />
            <h2 className="text-gray-500">Overall Progress</h2>
            <p className="text-3xl font-bold">65%</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-gray-500">Completed Skills</h2>
            <p className="text-3xl font-bold">5</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-gray-500">Remaining Skills</h2>
            <p className="text-3xl font-bold">3</p>
          </div>

        </div>

        <div className="bg-white p-7 rounded-xl shadow">

          <h2 className="text-xl font-bold mb-7">
            Skill Development Progress
          </h2>

          <ProgressBar label="HTML & CSS" progress={100} />
          <ProgressBar label="JavaScript" progress={100} />
          <ProgressBar label="React.js" progress={80} />
          <ProgressBar label="Node.js" progress={50} />
          <ProgressBar label="Express.js" progress={40} />
          <ProgressBar label="MongoDB" progress={30} />

        </div>

      </main>

    </div>
  );
}

export default Progress;