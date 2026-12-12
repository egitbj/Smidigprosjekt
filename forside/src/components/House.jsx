import { useRef, useState } from "react";

// Et 3D-hus laget med vanlig CSS (ingen 3D-bibliotek).
// - Hold musa over: huset spinner én runde og stopper med fronten mot deg
// - Hold inne venstre museknapp og dra: snu huset som en 3D-modell
// - Klikk: velg prosjektet
export default function House({ project, selected, onSelect }) {
  const [rot, setRot] = useState({ x: 0, y: 0 }); // hvor mye brukeren har dratt
  const [dragging, setDragging] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const start = useRef({ x: 0, y: 0, moved: 0 });

  function handleDown(e) {
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY, moved: 0 };
    setDragging(true);
    setSpinning(false);
  }

  function handleMove(e) {
    if (!dragging) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    start.current.moved = Math.abs(dx) + Math.abs(dy);
    // Sideveis dra = snu rundt, opp/ned = vippe (litt begrenset)
    setRot({ x: Math.max(-60, Math.min(60, -dy * 0.5)), y: dx * 0.8 });
  }

  function handleUp() {
    if (!dragging) return;
    setDragging(false);
    if (start.current.moved < 6) onSelect(project.id); // det var et klikk
    setRot({ x: 0, y: 0 }); // huset glir tilbake med fronten mot deg
  }

  const houseStyle = {
    transform: `rotateX(${-14 + rot.x}deg) rotateY(${rot.y}deg)`,
    transition: dragging ? "none" : "transform 0.9s cubic-bezier(.3,1.5,.5,1)",
    "--wall": project.color,
    "--roof": project.roof,
  };

  return (
    <div
      className={
        "scene" + (selected ? " selected" : "") + (dragging ? " grabbing" : "")
      }
      onPointerEnter={() => !dragging && setSpinning(true)}
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      onPointerUp={handleUp}
      onPointerCancel={handleUp}
      onKeyDown={(e) =>
        (e.key === "Enter" || e.key === " ") && onSelect(project.id)
      }
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={"Prosjekt " + project.id + ": " + project.name}
    >
      <div className="house" style={houseStyle}>
        <div
          className={spinning ? "spinner spin" : "spinner"}
          onAnimationEnd={() => setSpinning(false)}
        >
          <div className="face front">
            <span className="window" />
            <span className="window w-right" />
            <span className="door" />
          </div>
          <div className="face back">
            <span className="window mid" />
          </div>
          <div className="face side-left">
            <span className="window mid" />
          </div>
          <div className="face side-right">
            <span className="window mid" />
          </div>
          <div className="gable front-gable">{project.id}</div>
          <div className="gable back-gable" />
          <div className="roof roof-left" />
          <div className="roof roof-right" />
          <div className="shadow" />
        </div>
      </div>
      <div className="label">
        <b>Prosjekt {project.id}</b>
        <span>{project.name}</span>
      </div>
    </div>
  );
}
