import { useState } from "react";
import { UploadCloud, FileText } from "lucide-react";

function ResumeUpload({ onUpload }) {

  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      alert("Please upload a PDF file");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      alert("File size must be below 5 MB");
      return;
    }

    setFile(selectedFile);
  };

  const handleUpload = () => {
    if (!file) {
      alert("Please select a resume first");
      return;
    }

    onUpload(file);
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-md text-center">

      <UploadCloud size={50} className="mx-auto text-purple-600 mb-4" />

      <h2 className="text-xl font-bold mb-2">
        Upload Your Resume
      </h2>

      <p className="text-gray-500 mb-5">
        Upload your PDF resume for AI-powered analysis.
      </p>

      <input
        type="file"
        accept=".pdf,application/pdf"
        onChange={handleFileChange}
        className="block mx-auto mb-4"
      />

      {file && (
        <p className="text-green-600 flex justify-center gap-2 mb-4">
          <FileText size={20} />
          {file.name}
        </p>
      )}

      <button
        onClick={handleUpload}
        disabled={!file}
        className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 disabled:opacity-50"
      >
        Analyze Resume
      </button>

    </div>
  );
}

export default ResumeUpload;