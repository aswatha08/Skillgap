function DashboardCard({ title, value, description, icon: Icon }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">

      <div className="flex justify-between items-center">

        <div>
          <p className="text-gray-500 text-sm">{title}</p>

          <h2 className="text-3xl font-bold text-gray-800 mt-2">
            {value}
          </h2>

          <p className="text-sm text-gray-400 mt-2">
            {description}
          </p>
        </div>

        {Icon && (
          <div className="bg-purple-100 p-3 rounded-lg">
            <Icon className="text-purple-600" size={28} />
          </div>
        )}

      </div>

    </div>
  );
}

export default DashboardCard;