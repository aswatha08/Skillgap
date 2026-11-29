function Loading({ message = "Please wait..." }) {

  return (
    <div className="flex flex-col justify-center items-center p-10">

      <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin" />

      <p className="text-gray-600 mt-4">
        {message}
      </p>

    </div>
  );
}

export default Loading;