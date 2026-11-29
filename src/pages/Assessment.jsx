import { useState } from "react";
import Sidebar from "../components/Sidebar";

function Assessment() {

  const questions = [
    {
      question: "Which library is used to build React user interfaces?",
      options: ["Express", "React", "MongoDB", "Node"],
      answer: "React"
    },
    {
      question: "Which technology is used for server-side JavaScript?",
      options: ["CSS", "HTML", "Node.js", "Bootstrap"],
      answer: "Node.js"
    },
    {
      question: "Which database is used in the MERN stack?",
      options: ["MySQL", "MongoDB", "Oracle", "PostgreSQL"],
      answer: "MongoDB"
    }
  ];

  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const handleSubmit = () => {

    let total = 0;

    questions.forEach((q, index) => {
      if (answers[index] === q.answer) {
        total++;
      }
    });

    setScore(total);
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">

      <Sidebar />

      <main className="flex-1 p-8">

        <h1 className="text-3xl font-bold">
          Skill Assessment
        </h1>

        <p className="text-gray-500 mt-2 mb-8">
          Test your technical knowledge.
        </p>

        <div className="bg-white p-8 rounded-xl shadow">

          {questions.map((q, index) => (

            <div key={index} className="mb-8">

              <h3 className="font-semibold text-lg mb-4">
                {index + 1}. {q.question}
              </h3>

              <div className="grid md:grid-cols-2 gap-3">

                {q.options.map(option => (

                  <label
                    key={option}
                    className="border p-3 rounded-lg cursor-pointer hover:bg-purple-50"
                  >

                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={option}
                      checked={answers[index] === option}
                      onChange={() =>
                        setAnswers({
                          ...answers,
                          [index]: option
                        })
                      }
                      className="mr-3"
                    />

                    {option}

                  </label>

                ))}

              </div>

            </div>

          ))}

          <button
            onClick={handleSubmit}
            disabled={Object.keys(answers).length !== questions.length}
            className="bg-purple-600 text-white px-7 py-3 rounded-lg disabled:opacity-50"
          >
            Submit Assessment
          </button>

          {score !== null && (

            <div className="mt-6 bg-purple-50 p-5 rounded-lg">

              <h2 className="text-xl font-bold text-purple-700">
                Your Score: {score}/{questions.length}
              </h2>

              <p className="text-gray-600 mt-2">
                {score === questions.length
                  ? "Excellent! All answers are correct."
                  : "Review the topics and try again."}
              </p>

            </div>

          )}

        </div>

      </main>

    </div>
  );
}

export default Assessment;