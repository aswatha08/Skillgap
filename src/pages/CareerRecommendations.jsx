import Sidebar from "../components/Sidebar";
import JobRoleCard from "../components/JobRoleCard";

function CareerRecommendations() {

  const careers = [
    {
      title: "Full Stack Developer",
      match: 85,
      description: "Develop frontend and backend web applications."
    },
    {
      title: "Frontend Developer",
      match: 90,
      description: "Build interactive and responsive user interfaces."
    },
    {
      title: "Java Developer",
      match: 75,
      description: "Develop enterprise applications using Java."
    },
    {
      title: "Data Analyst",
      match: 65,
      description: "Analyze datasets and generate business insights."
    },
    {
      title: "AI/ML Engineer",
      match: 60,
      description: "Build intelligent systems using machine learning."
    }
  ];

  return (
    <div className="flex bg-gray-50 min-h-screen">

      <Sidebar />

      <main className="flex-1 p-8">

        <h1 className="text-3xl font-bold">
          Career Recommendations
        </h1>

        <p className="text-gray-500 mt-2 mb-8">
          Explore career opportunities based on your skills.
        </p>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {careers.map((career, index) => (

            <JobRoleCard
              key={index}
              title={career.title}
              match={career.match}
              description={career.description}
              onView={() => alert(`Selected: ${career.title}`)}
            />

          ))}

        </div>

      </main>

    </div>
  );
}

export default CareerRecommendations;