function ProgressBar({ label, progress }) {

  return (
    <div className="mb-5">

      <div className="flex justify-between mb-2">
        <span className="font-medium text-gray-700">
          {label}
        </span>

        <span className="text-purple-600 font-semibold">
          {progress}%
        </span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3">

        <div
          className="bg-purple-600 h-3 rounded-full transition-all"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />

      </div>

    </div>
  );
}

export default ProgressBar;