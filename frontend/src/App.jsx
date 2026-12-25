import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import GuestRoute from "./routes/GuestRoute";
import ProtectedRoute from "./routes/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Register from "./pages/Register";
import TermsAndConditions from "./pages/TermsAndConditions";
import Students from "./pages/Students";
import ExploreSkills from "./pages/ExploreSkills";
import Requests from "./pages/Requests";
import Profile from "./pages/Profile";
import RoleRoute from "./routes/RoleRoute";
import ManageSkills from "./pages/ManageSkills";
import Explore from "./pages/Explore";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/find-a-skill" element={<ExploreSkills />} />
          <Route path="/requests" element={<Requests />} />
          <Route path="/profile" element={<Profile />} />

          <Route element={<RoleRoute allowedRoles={["teacher", "admin"]} />}>
            <Route path="/manage-skills" element={<ManageSkills />} />
          </Route>
        </Route>
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
