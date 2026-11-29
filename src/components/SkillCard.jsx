function SkillCard({ name, level, category }) {

  return (
    <div className="bg-white p-5 rounded-xl shadow-md">

      <div className="flex justify-between">

        <h3 className="font-semibold text-gray-800">
          {name}
        </h3>

        <span className="text-purple-600 text-sm">
          {level}%
        </span>

      </div>

      <p className="text-gray-400 text-sm mt-1">
        {category}
      </p>

      <div className="w-full bg-gray-200 rounded-full h-2 mt-4">

        <div
          className="bg-purple-600 h-2 rounded-full"
          style={{ width: `${Math.min(100, Math.max(0, level))}%` }}
        />

      </div>

    </div>
  );
}

export default SkillCard;