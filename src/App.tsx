import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Clients from "./pages/Clients";
import Analytics from "./pages/Analytics";
import Team from "./pages/Team";
import Calendar from "./pages/Calendar";
import Settings from "./pages/Settings";

function App() {
  const location = useLocation();

  const getActiveItem = () => {
    switch (location.pathname) {
      case "/":
        return "Dashboard";
      case "/projects":
        return "Projects";
      case "/clients":
        return "Clients";
      case "/analytics":
        return "Analytics";
      case "/team":
        return "Team";
      case "/calendar":
        return "Calendar";
      case "/settings":
        return "Settings";
      default:
        return "Dashboard";
    }
  };

  return (
    <div className="flex bg-black min-h-screen text-white overflow-hidden">
      <Sidebar activeItem={getActiveItem()} />

      <main className="flex-1 ml-[280px] p-8 overflow-y-auto">
        <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/team" element={<Team />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;