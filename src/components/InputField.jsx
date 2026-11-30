import { useState } from "react";

export default function InputField({ id, label, type = "text", value, onChange, onBlur, error, autoComplete }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  return (
    <div className={`field ${error ? "has-error" : ""}`}>
      <div className="field-box">
        <input id={id} type={isPassword && show ? "text" : type} value={value} placeholder=" "
          onChange={onChange} onBlur={onBlur} autoComplete={autoComplete}
          aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} />
        <label htmlFor={id}>{label}</label>
        <span className="field-line" />
        {isPassword && (
          <button type="button" className="eye" onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"} aria-pressed={show}>
            {show ? (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 3l18 18M10.6 6.1A10 10 0 0112 6c6 0 9.5 6 9.5 6a16 16 0 01-3.2 3.8M6.5 7.5A16 16 0 002.5 12S6 18 12 18a9.7 9.7 0 004-.9"/></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="3"/></svg>
            )}
          </button>
        )}
      </div>
      {error && <p className="error" id={`${id}-err`} role="alert">{error}</p>}
    </div>
  );
}
