import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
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

        {/* Public Routes */}

        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Home />
              <Footer />
            </>
          }
        />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />


        {/* Protected Student and Recruiter Routes */}

        <Route element={<ProtectedRoute />}>

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/resume-analysis"
            element={<ResumeAnalysis />}
          />

          <Route
            path="/skill-gap"
            element={<SkillGap />}
          />

          <Route
            path="/careers"
            element={<CareerRecommendations />}
          />

          <Route
            path="/roadmap"
            element={<LearningRoadmap />}
          />

          <Route
            path="/progress"
            element={<Progress />}
          />

          <Route
            path="/assessment"
            element={<Assessment />}
          />

          <Route
            path="/recruiter-dashboard"
            element={<RecruiterDashboard />}
          />

        </Route>


        {/* Unknown Routes */}

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;