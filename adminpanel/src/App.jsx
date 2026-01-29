import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";   
import Dashboard from "./pages/Dashboard";
import Announcements from "./pages/Announcements";
import Events from "./pages/Events";
import Media from "./pages/Media";
import Teams from "./pages/Teams";
import Members from "./pages/Members";

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/events" element={<Events />} />
          <Route path="/media" element={<Media />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/members" element={<Members />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
