import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Overview from "./pages/Overview";
import SectionsList from "./pages/SectionsList";
import SectionDetail from "./pages/SectionDetail";
import StudyPlanPage from "./pages/StudyPlanPage";
import CourseMap from "./pages/CourseMap";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="overview" element={<Overview />} />
        <Route path="sections" element={<SectionsList />} />
        <Route path="sections/:id" element={<SectionDetail />} />
        <Route path="plan" element={<StudyPlanPage />} />
        <Route path="map" element={<CourseMap />} />
      </Route>
    </Routes>
  );
}
