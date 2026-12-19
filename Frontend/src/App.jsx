import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard"
import AddInternship from "./pages/AddInternship";
import EditInternship from "./pages/EditInternship";
import ViewInternship from "./pages/ViewInternship";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1>InternTrack</h1>} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register/>} />
        

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard/>} /> 
          <Route path="/add-internship" element={<AddInternship />} />
          <Route
          path="/edit-internship/:id"
          element={<EditInternship />}
          />
          <Route
          path="/view-internship/:id"
          element={<ViewInternship />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;