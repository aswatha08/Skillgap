function RoadmapCard({ title, duration, description, status }) {

  return (
    <div className="bg-white p-5 rounded-xl shadow-md border-l-4 border-purple-500">

      <div className="flex justify-between items-center">

        <h3 className="font-bold text-lg">
          {title}
        </h3>

        <span className={`text-sm px-3 py-1 rounded-full ${
          status === "Completed"
            ? "bg-green-100 text-green-700"
            : status === "In Progress"
            ? "bg-yellow-100 text-yellow-700"
            : "bg-gray-100 text-gray-600"
        }`}>
          {status}
        </span>

      </div>

      <p className="text-gray-500 mt-2">
        {description}
      </p>

      <p className="text-purple-600 text-sm mt-3">
        Duration: {duration}
      </p>

    </div>
  );
}

export default RoadmapCard;