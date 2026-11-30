export default function ThemeToggle({ theme, onToggle }) {
  const dark = theme === "dark";
  return (
    <button className="theme-toggle" onClick={onToggle} aria-label={`Switch to ${dark ? "light" : "dark"} theme`}>
      <span className={`knob ${dark ? "" : "light"}`}>{dark ? "☾" : "☀"}</span>
    </button>
  );
}
