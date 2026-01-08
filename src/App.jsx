import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layout/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Inbox from "./pages/Inbox";
import Report from "./pages/Report";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/inbox" element={<Inbox />} />
          <Route path="/report" element={<Report />} />

          <Route path="/projects/all" element={<div>All Projects</div>} />
          <Route path="/projects/active" element={<div>Active Projects</div>} />
          <Route
            path="/projects/archived"
            element={<div>Archived Projects</div>}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
