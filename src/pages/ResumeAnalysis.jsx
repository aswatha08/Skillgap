import Sidebar from "../components/Sidebar";
import ResumeUpload from "../components/ResumeUpload";
import SkillBadge from "../components/SkillBadge";
import { useState } from "react";

function ResumeAnalysis() {

  const [skills, setSkills] = useState([]);

  const handleUpload = (file) => {
    console.log("Selected resume:", file);
    alert("Resume selected. Gemini AI integration will be added in the backend phase.");

    // Temporary sample data for UI testing
    setSkills(["Java", "HTML", "CSS", "JavaScript"]);
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">

      <Sidebar />

      <main className="flex-1 p-8">

        <h1 className="text-3xl font-bold">
          AI Resume Analysis
        </h1>

        <p className="text-gray-500 mt-2 mb-8">
          Upload your resume to identify your skills and career strengths.
        </p>

        <ResumeUpload onUpload={handleUpload} />

        {skills.length > 0 && (

          <div className="bg-white p-7 rounded-xl shadow mt-8">

            <h2 className="text-xl font-bold mb-5">
              Extracted Skills
            </h2>

            <div className="flex flex-wrap gap-3">

              {skills.map((skill, index) => (
                <SkillBadge
                  key={index}
                  skill={skill}
                  type="existing"
                />
              ))}

            </div>

          </div>

        )}

      </main>

    </div>
  );
}

export default ResumeAnalysis;