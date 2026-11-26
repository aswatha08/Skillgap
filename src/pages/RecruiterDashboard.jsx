import Sidebar from "../components/Sidebar";
import { Users, Briefcase, UserCheck, Plus } from "lucide-react";

function RecruiterDashboard() {

  const candidates = [
    {
      name: "Arun Kumar",
      role: "Full Stack Developer",
      skills: "React, Node.js, MongoDB",
      match: "92%"
    },
    {
      name: "Priya",
      role: "Frontend Developer",
      skills: "HTML, CSS, JavaScript",
      match: "88%"
    },
    {
      name: "Rahul",
      role: "Java Developer",
      skills: "Java, Spring Boot, MySQL",
      match: "85%"
    }
  ];

  return (
    <div className="flex bg-gray-50 min-h-screen">

      <Sidebar />

      <main className="flex-1 p-8">

        <h1 className="text-3xl font-bold">
          Recruiter Dashboard
        </h1>

        <p className="text-gray-500 mt-2 mb-8">
          Manage job opportunities and discover talented candidates.
        </p>

        {/* Statistics */}

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-xl shadow">
            <Briefcase className="text-purple-600 mb-3" />
            <p className="text-gray-500">Active Jobs</p>
            <h2 className="text-3xl font-bold">8</h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <Users className="text-purple-600 mb-3" />
            <p className="text-gray-500">Total Candidates</p>
            <h2 className="text-3xl font-bold">120</h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <UserCheck className="text-purple-600 mb-3" />
            <p className="text-gray-500">Shortlisted</p>
            <h2 className="text-3xl font-bold">25</h2>
          </div>

        </div>

        {/* Add Job */}

        <button
          onClick={() => alert("Job creation form will be added soon.")}
          className="flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg mt-8"
        >
          <Plus size={20} />
          Add New Job
        </button>

        {/* Candidates */}

        <div className="bg-white p-7 rounded-xl shadow mt-8">

          <h2 className="text-xl font-bold mb-6">
            Recommended Candidates
          </h2>

          <div className="overflow-x-auto">

            <table className="w-full text-left">

              <thead>
                <tr className="border-b text-gray-500">
                  <th className="p-4">Candidate</th>
                  <th className="p-4">Job Role</th>
                  <th className="p-4">Skills</th>
                  <th className="p-4">Match</th>
                </tr>
              </thead>

              <tbody>

                {candidates.map((candidate, index) => (

                  <tr key={index} className="border-b">

                    <td className="p-4 font-semibold">
                      {candidate.name}
                    </td>

                    <td className="p-4">
                      {candidate.role}
                    </td>

                    <td className="p-4">
                      {candidate.skills}
                    </td>

                    <td className="p-4 text-green-600 font-bold">
                      {candidate.match}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </main>

    </div>
  );
}

export default RecruiterDashboard;