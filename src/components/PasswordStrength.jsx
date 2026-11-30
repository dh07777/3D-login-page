import { passwordStrength } from "../utils/validators.js";
const LABELS = ["Too weak", "Weak", "Fair", "Good", "Strong"];
export default function PasswordStrength({ value }) {
  if (!value) return null;
  const s = passwordStrength(value);
  return (
    <div className={`strength s${s}`} aria-live="polite">
      <div className="bars">{[1, 2, 3, 4].map((i) => <span key={i} className={i <= s ? "on" : ""} />)}</div>
      <small>{LABELS[s]}</small>
    </div>
  );
}
