import { useState } from "react";
import Header from "./components/Header";
import Slideshow from "./components/Slideshow";
import SearchBar from "./components/SearchBar";
import Projects from "./components/Projects";
import { slides, slideTime, projects } from "./data";
import "./App.css";

export default function App() {
  const [selectedId, setSelectedId] = useState("A");

  const selectedProject = projects.find((project) => project.id === selectedId);

  return (
    <div className="page">
      <Slideshow images={slides} time={slideTime} />

      <Header />

      <main className="hero">
        <h1>Finn hjemmet ditt i et nytt prosjekt</h1>

        <p className="lead">
          Utforsk fem nye boligprosjekter. Snu på husene, og velg det som
          frister.
        </p>

        <SearchBar projects={projects} />

        <Projects
          projects={projects}
          selectedId={selectedId}
          selectedProject={selectedProject}
          onSelect={setSelectedId}
        />
      </main>
    </div>
  );
}
