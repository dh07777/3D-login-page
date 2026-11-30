import { useEffect, useRef } from "react";
const FACES = ["front", "back", "right", "left", "top", "bottom"];
const SHAPES = [
  { type: "cube", size: 70, top: "10%", left: "7%", dur: 22, delay: 0 },
  { type: "sphere", size: 110, top: "68%", left: "10%", dur: 16, delay: -3 },
  { type: "ring", size: 120, top: "14%", left: "78%", dur: 20, delay: -6 },
  { type: "cube", size: 46, top: "72%", left: "80%", dur: 18, delay: -9 },
  { type: "sphere", size: 60, top: "42%", left: "90%", dur: 14, delay: -2 },
  { type: "ring", size: 70, top: "86%", left: "46%", dur: 24, delay: -5 },
];

export default function FloatingShapes() {
  const ref = useRef(null);
  // Mouse parallax: tilts the whole shape field toward the pointer
  useEffect(() => {
    const move = (e) => {
      const el = ref.current;
      if (!el) return;
      el.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
      el.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <div className="shapes" ref={ref} aria-hidden="true">
      {SHAPES.map((s, i) => (
        <div key={i} className="shape"
          style={{ top: s.top, left: s.left, "--s": `${s.size}px`, "--dur": `${s.dur}s`, animationDelay: `${s.delay}s` }}>
          {s.type === "cube" && (
            <div className="cube">{FACES.map((f) => <span key={f} className={`face ${f}`} />)}</div>
          )}
          {s.type === "sphere" && <div className="sphere" />}
          {s.type === "ring" && <div className="ring" />}
        </div>
      ))}
    </div>
  );
}
