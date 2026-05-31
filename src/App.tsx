import { Routes, Route } from 'react-router-dom'
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Experiences from "./components/Experiences";
import Formation from "./components/Formation";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import ProjectDetail from "./components/ProjectDetail";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={
        <div>
          <div className="p-5 md:px-[15%]">
            <Navbar />
            <Home />
          </div>
          <About />
          <div className="p-5 md:px-[15%]">
            <Experiences />
            <Formation />
            <Projects />
          </div>
          <Footer />
        </div>
      } />
      <Route path="/projet/:id" element={<ProjectDetail />} />
    </Routes>
  );
}