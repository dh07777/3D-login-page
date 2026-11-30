import { useState } from "react";
import InputField from "./InputField.jsx";
import Button from "./Button.jsx";
import SocialButtons from "./SocialButtons.jsx";
import { validateEmail, validatePassword } from "../utils/validators.js";

export default function LoginForm({ savedEmail, onRemember, onForgot, onSignup, onSuccess }) {
  const [email, setEmail] = useState(savedEmail || "");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(!!savedEmail);
  const [touched, setTouched] = useState({});
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);

  const errors = { email: validateEmail(email), password: validatePassword(password) };
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }));

  const submit = (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (errors.email || errors.password) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }
    setLoading(true);
    // Demo only: fake delay, no backend, no real authentication.
    setTimeout(() => {
      onRemember(remember ? email : "");
      setLoading(false);
      onSuccess(email);
    }, 1200);
  };

  return (
    <form onSubmit={submit} noValidate className={shake ? "shake" : ""}>
      <h1 className="depth">Welcome back</h1>
      <p className="sub depth">Sign in to continue to your workspace.</p>
      <InputField id="email" label="Email" type="email" value={email} autoComplete="email"
        onChange={(e) => setEmail(e.target.value)} onBlur={blur("email")} error={touched.email && errors.email} />
      <InputField id="password" label="Password" type="password" value={password} autoComplete="current-password"
        onChange={(e) => setPassword(e.target.value)} onBlur={blur("password")} error={touched.password && errors.password} />
      <div className="row">
        <label className="check">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          <span className="box" /> Remember me
        </label>
        <button type="button" className="link" onClick={onForgot}>Forgot password?</button>
      </div>
      <Button type="submit" loading={loading}>Sign in</Button>
      <SocialButtons onPick={onSuccess} />
      <button type="button" className="link center" onClick={onSignup}>New here? Create an account</button>
      <p className="hint">Demo UI only. Nothing is sent anywhere.</p>
    </form>
  );
}
