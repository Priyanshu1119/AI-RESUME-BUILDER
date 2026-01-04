import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Preview from "./pages/preview";
import Dashboard from "./pages/Dashboard";
import Layout from "./pages/layout";
import ResumeBuilder from "./pages/ResumeBuilder";
import Login from "./pages/Login";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />

      <Route path="app" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="builder/:resumeId" element={<ResumeBuilder />} />
          </Route>
        <Route path="view/:resumeId" element={<Preview />} />
        <Route path="login" element={<Login />} />
    
    </Routes>
  );
};

export default App;


