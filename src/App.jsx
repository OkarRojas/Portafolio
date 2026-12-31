import { useState, useCallback } from 'react';
import Header from './components/Header';
import BentoGrid from './components/BentoGrid';
import ProjectModal from './components/ProjectModal';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleSelectProject = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <div className="app-shell">
      <a className="skip-link" href="#proyectos">
        Saltar a proyectos
      </a>
      <Header />
      <BentoGrid onSelectProject={handleSelectProject} />
      <Footer />
      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </div>
  );
}
