import { useState } from "react";
import InputField from "./InputField.jsx";
import Button from "./Button.jsx";
import PasswordStrength from "./PasswordStrength.jsx";
import { validateName, validateEmail, validatePassword, validateConfirm } from "../utils/validators.js";

export default function SignupForm({ onBack, onSuccess }) {
  const [f, setF] = useState({ name: "", email: "", password: "", confirm: "" });
  const [terms, setTerms] = useState(false);
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }));
  const errors = {
    name: validateName(f.name), email: validateEmail(f.email),
    password: validatePassword(f.password), confirm: validateConfirm(f.password, f.confirm),
    terms: terms ? "" : "Accept the terms to continue.",
  };
  const show = (k) => touched[k] && errors[k];

  const submit = (e) => {
    e.preventDefault();
    setTouched({ name: 1, email: 1, password: 1, confirm: 1, terms: 1 });
    if (Object.values(errors).some(Boolean)) {
      setShake(true); setTimeout(() => setShake(false), 500); return;
    }
    setLoading(true);
    setTimeout(() => { setLoading(false); onSuccess(f.email); }, 1200); // demo only
  };

  return (
    <form onSubmit={submit} noValidate className={shake ? "shake" : ""}>
      <h1 className="depth">Create your account</h1>
      <p className="sub depth">Takes less than a minute. Demo only, nothing is stored.</p>
      <InputField id="su-name" label="Full name" value={f.name} autoComplete="name" onChange={set("name")} onBlur={blur("name")} error={show("name")} />
      <InputField id="su-email" label="Email" type="email" value={f.email} autoComplete="email" onChange={set("email")} onBlur={blur("email")} error={show("email")} />
      <InputField id="su-pw" label="Password" type="password" value={f.password} autoComplete="new-password" onChange={set("password")} onBlur={blur("password")} error={show("password")} />
      <PasswordStrength value={f.password} />
      <InputField id="su-confirm" label="Confirm password" type="password" value={f.confirm} autoComplete="new-password" onChange={set("confirm")} onBlur={blur("confirm")} error={show("confirm")} />
      <label className="check terms">
        <input type="checkbox" checked={terms} onChange={(e) => { setTerms(e.target.checked); setTouched((t) => ({ ...t, terms: true })); }} />
        <span className="box" /> I agree to the terms
      </label>
      {show("terms") && <p className="error" role="alert">{errors.terms}</p>}
      <Button type="submit" loading={loading}>Create account</Button>
      <button type="button" className="link center" onClick={onBack}>Already have an account? Sign in</button>
    </form>
  );
}
