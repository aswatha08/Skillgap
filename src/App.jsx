import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import WorkspaceLayout from "./components/WorkspaceLayout";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CareerProfile from "./pages/CareerProfile";
import ResumeAnalysis from "./pages/ResumeAnalysis";
import SkillGap from "./pages/SkillGap";
import CareerRecommendations from "./pages/CareerRecommendations";
import LearningRoadmap from "./pages/LearningRoadmap";
import Progress from "./pages/Progress";
import Assessment from "./pages/Assessment";
import RecruiterDashboard from "./pages/RecruiterDashboard";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Workspace Layout */}
        <Route element={<WorkspaceLayout />}>

          <Route path="/dashboard" element={<Dashboard />} />

          <Route
            path="/career-profile"
            element={<CareerProfile />}
          />

          <Route
            path="/resume-analysis"
            element={<ResumeAnalysis />}
          />

          <Route path="/skill-gap" element={<SkillGap />} />

          <Route
            path="/careers"
            element={<CareerRecommendations />}
          />

          <Route path="/roadmap" element={<LearningRoadmap />} />

          <Route path="/progress" element={<Progress />} />

          <Route path="/assessment" element={<Assessment />} />

          <Route
            path="/recruiter-dashboard"
            element={<RecruiterDashboard />}
          />

        </Route>

        {/* Invalid URL */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;