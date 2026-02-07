import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Assessment from './pages/Assessment';
import Roadmap from './pages/Roadmap';
import Colleges from './pages/Colleges';
import Timeline from './pages/Timeline';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SkillGapAnalyzer from './pages/SkillGapAnalyzer';
import CareerQuiz from './pages/CareerQuiz';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import CareerComparison from './pages/CareerComparison';
import LearningPath from './pages/LearningPath';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/colleges" element={<Colleges />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/skill-gap" element={<SkillGapAnalyzer />} />
            <Route path="/career-quiz" element={<CareerQuiz />} />
            <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
            <Route path="/career-comparison" element={<CareerComparison />} />
            <Route path="/learning-path" element={<LearningPath />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

