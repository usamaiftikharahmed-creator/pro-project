import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminDashboard from "./pages/AdminDashboard";
import ExhibitorDashboard from "./pages/ExhibitorDashboard";
import AttendeeDashboard from "./pages/AttendeeDashboard";
import Home from "./pages/Home";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

      <Route path="/admin" element={<AdminDashboard />} />

      <Route path="/exhibitor" element={<ExhibitorDashboard />} />

      <Route path="/attendee" element={<AttendeeDashboard />} />
    </Routes>
  );
}

export default App;