import { useRef } from "react";
// Rotates the card in 3D following the pointer. Children can use .depth for pop-out layers.
export default function TiltCard({ children, max = 10 }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transition = "transform 0.1s ease-out";
    el.style.transform = `rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    el.style.transition = "transform 0.7s cubic-bezier(.2,.8,.2,1)";
    el.style.transform = "rotateX(0deg) rotateY(0deg)";
  };
  return (
    <div className="tilt-scene" onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className="tilt-card" ref={ref}>
        <div className="glare" />
        {children}
      </div>
    </div>
  );
}
