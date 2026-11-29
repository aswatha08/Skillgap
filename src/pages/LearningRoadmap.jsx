import Sidebar from "../components/Sidebar";
import RoadmapCard from "../components/RoadmapCard";

function LearningRoadmap() {

  const roadmap = [
    {
      title: "HTML & CSS",
      duration: "2 Weeks",
      description: "Learn webpage structure and styling.",
      status: "Completed"
    },
    {
      title: "JavaScript",
      duration: "3 Weeks",
      description: "Learn programming fundamentals and DOM manipulation.",
      status: "Completed"
    },
    {
      title: "React.js",
      duration: "4 Weeks",
      description: "Learn components, hooks and frontend development.",
      status: "In Progress"
    },
    {
      title: "Node.js and Express.js",
      duration: "3 Weeks",
      description: "Learn backend development and REST APIs.",
      status: "Pending"
    },
    {
      title: "MongoDB",
      duration: "2 Weeks",
      description: "Learn database management and CRUD operations.",
      status: "Pending"
    }
  ];

  return (
    <div className="flex bg-gray-50 min-h-screen">

      <Sidebar />

      <main className="flex-1 p-8">

        <h1 className="text-3xl font-bold">
          Personalized Learning Roadmap
        </h1>

        <p className="text-gray-500 mt-2 mb-8">
          Follow your learning path to become a Full Stack Developer.
        </p>

        <div className="space-y-5">

          {roadmap.map((item, index) => (

            <RoadmapCard
              key={index}
              title={item.title}
              duration={item.duration}
              description={item.description}
              status={item.status}
            />

          ))}

        </div>

      </main>

    </div>
  );
}

export default LearningRoadmap;