import { Briefcase, ArrowRight } from "lucide-react";

function JobRoleCard({ title, match, description, onView }) {

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">

      <Briefcase size={30} className="text-purple-600 mb-4" />

      <h3 className="text-xl font-bold text-gray-800">
        {title}
      </h3>

      <p className="text-gray-500 mt-2">
        {description}
      </p>

      <div className="mt-4">

        <span className="text-green-600 font-semibold">
          {match}% Match
        </span>

      </div>

      <button
        onClick={onView}
        className="flex items-center gap-2 text-purple-600 mt-5 font-semibold"
      >
        View Details <ArrowRight size={18} />
      </button>

    </div>
  );
}

export default JobRoleCard;