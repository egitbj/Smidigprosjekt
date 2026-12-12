import { useState } from "react";
import Slideshow from "./components/Slideshow.jsx";
import House from "./components/House.jsx";
import { slides, slideTime, projects } from "./data.js";

export default function App() {
  const [selectedId, setSelectedId] = useState("A");
  const chosen = projects.find((p) => p.id === selectedId);

  return (
    <div className="page">
      <Slideshow images={slides} time={slideTime} />

      <header className="topbar">
        <div className="logo">
          Bolig<span>.</span>Velgerne
        </div>
        <nav>
          <a href="#">Eiendom</a>
          <a href="#">Nye prosjekter</a>
          <a href="#" className="login">
            Logg inn
          </a>
        </nav>
      </header>

      <main className="hero">
        <h1>Finn hjemmet ditt i et nytt prosjekt</h1>
        <p className="lead">
          Utforsk fem nye boligprosjekter. Snu på husene, og velg det som
          frister.
        </p>

        <form className="search" onSubmit={(e) => e.preventDefault()}>
          <input
            type="search"
            placeholder="Søk etter sted, prosjekt eller boligtype"
          />
          <button type="submit">Søk</button>
        </form>

        <section className="projects">
          <h2>Velg prosjekt</h2>
          <div className="houses">
            {projects.map((p) => (
              <House
                key={p.id}
                project={p}
                selected={p.id === selectedId}
                onSelect={setSelectedId}
              />
            ))}
          </div>
          <p className="hint">
            Hold musa over et hus, eller hold inne venstre museknapp og dra for
            å snu det.
          </p>
        </section>

        <article className="info" key={chosen.id}>
          <div className="info-letter" style={{ background: chosen.roof }}>
            {chosen.id}
          </div>
          <div className="info-text">
            <h3>{chosen.name}</h3>
            <p>
              {chosen.place} · {chosen.homes} boliger · {chosen.status}
            </p>
          </div>
          <div className="info-price">
            <small>Pris fra</small>
            <strong>kr {chosen.price}</strong>
          </div>
          <a className="info-btn" href="/Testmottaker">
            Meld interesse
          </a>
        </article>
      </main>
    </div>
  );
}
