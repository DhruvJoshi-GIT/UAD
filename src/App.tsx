import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Start from "./pages/Start";
import Upload from "./pages/Upload";
import Mapping from "./pages/Mapping";
import Dashboard from "./pages/Dashboard";
import IssueDetails from "./pages/IssueDetails";
import Recommendations from "./pages/Recommendations";
import Summary from "./pages/Summary";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/start" element={<Start />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/mapping" element={<Mapping />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/issues/:id" element={<IssueDetails />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/summary" element={<Summary />} />
      </Route>
    </Routes>
  );
}
