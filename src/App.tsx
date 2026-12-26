import { Routes, Route } from "react-router-dom";
import Accueil from "./componnents/accueil";      // ← était "./src/Accueil"
import Dashboard from "./componnents/dashbord";   // ← était "./src/Dashboard"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Accueil />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}