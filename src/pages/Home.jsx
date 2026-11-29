import { Link , useNavigate } from "react-router-dom";
import {
  Brain,
  Target,
  Briefcase,
  BookOpen,
  TrendingUp,
  ArrowRight,
  GraduationCap
} from "lucide-react";

function Home() {
  const features = [
    {
      icon: Brain,
      title: "AI Resume Analysis",
      description: "Analyze your resume and automatically identify your existing skills."
    },
    {
      icon: Target,
      title: "Skill Gap Analysis",
      description: "Discover the missing skills required to achieve your dream career."
    },
    {
      icon: Briefcase,
      title: "Career Recommendations",
      description: "Find suitable job roles based on your skills and qualifications."
    },
    {
      icon: BookOpen,
      title: "Learning Roadmaps",
      description: "Get personalized learning paths to develop industry-ready skills."
    },
    {
      icon: TrendingUp,
      title: "Progress Tracking",
      description: "Monitor your learning progress and measure your improvement."
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white px-10 py-24 text-center">

        <h1 className="text-5xl font-bold mb-6">
          Bridge Your Skills. Build Your Future.
        </h1>

        <p className="text-lg text-indigo-100 max-w-2xl mx-auto mb-8">
          SkillBridge is an AI-powered career development platform
          that helps students identify skill gaps, explore career
          opportunities, and become job-ready.
        </p>

        <div className="flex justify-center gap-4">

          <Link
            to="/register"
            className="bg-white text-purple-700 px-7 py-3 rounded-lg font-semibold hover:bg-gray-100"
          >
            Get Started <ArrowRight className="inline" size={18} />
          </Link>

          <Link
            to="/login"
            className="border border-white px-7 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-700"
          >
            Login
          </Link>

        </div>

      </section>

      {/* Features */}
      <section className="px-10 py-20">

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
          Everything You Need to Become Job-Ready
        </h2>

        <p className="text-gray-500 text-center mb-12">
          Smart tools to guide your career development.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="bg-white p-7 rounded-xl shadow hover:shadow-lg transition"
              >
                <Icon size={38} className="text-purple-600 mb-5" />

                <h3 className="text-xl font-bold mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-500">
                  {feature.description}
                </p>
              </div>
            );
          })}

        </div>

      </section>

      {/* CTA */}
      <section className="bg-purple-50 text-center py-16 px-5">

        <GraduationCap size={50} className="mx-auto text-purple-600 mb-4" />

        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Start Building Your Career Today
        </h2>

        <p className="text-gray-500 mb-7">
          Identify your skills, close your skill gaps, and achieve your career goals.
        </p>

        <Link
          to="/register"
          className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700"
        >
          Create Your Account
        </Link>

      </section>

    </div>
  );
}

export default Home;