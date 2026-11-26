import { useState } from "react";
import Sidebar from "../components/Sidebar";
import SkillBadge from "../components/SkillBadge";

function SkillGap() {

  const [role, setRole] = useState("Full Stack Developer");
  const [analyzed, setAnalyzed] = useState(false);

  const existingSkills = ["HTML", "CSS", "JavaScript"];

  const missingSkills = [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB"
  ];

  return (
    <div className="flex bg-gray-50 min-h-screen">

      <Sidebar />

      <main className="flex-1 p-8">

        <h1 className="text-3xl font-bold">
          Skill Gap Analysis
        </h1>

        <p className="text-gray-500 mt-2 mb-8">
          Compare your current skills with your desired career requirements.
        </p>

        <div className="bg-white p-7 rounded-xl shadow">

          <label className="block font-semibold mb-3">
            Select Your Target Job Role
          </label>

          <select
            value={role}
            onChange={(e) => {
              setRole(e.target.value);
              setAnalyzed(false);
            }}
            className="w-full border p-3 rounded-lg mb-5"
          >
            <option>Full Stack Developer</option>
            <option>Frontend Developer</option>
            <option>Backend Developer</option>
            <option>Data Analyst</option>
            <option>AI/ML Engineer</option>
            <option>Java Developer</option>
          </select>

          <button
            onClick={() => setAnalyzed(true)}
            className="bg-purple-600 text-white px-6 py-3 rounded-lg"
          >
            Analyze Skill Gap
          </button>

        </div>

        {analyzed && (

          <div className="bg-white p-7 rounded-xl shadow mt-8">

            <h2 className="text-xl font-bold mb-6">
              Analysis for {role}
            </h2>

            <h3 className="font-semibold mb-4 text-green-600">
              Your Existing Skills
            </h3>

            <div className="flex flex-wrap gap-3 mb-8">

              {existingSkills.map(skill => (
                <SkillBadge key={skill} skill={skill} type="existing" />
              ))}

            </div>

            <h3 className="font-semibold mb-4 text-red-600">
              Missing Skills
            </h3>

            <div className="flex flex-wrap gap-3">

              {missingSkills.map(skill => (
                <SkillBadge key={skill} skill={skill} type="missing" />
              ))}

            </div>

            <div className="mt-8 bg-purple-50 p-5 rounded-lg">

              <h3 className="font-bold text-purple-700">
                Recommendation
              </h3>

              <p className="text-gray-600 mt-2">
                Focus on learning React.js, Node.js, Express.js
                and MongoDB to strengthen your profile for this role.
              </p>

            </div>

          </div>

        )}

      </main>

    </div>
  );
}

export default SkillGap;