import { useState } from "react";
import InputField from "./InputField.jsx";
import Button from "./Button.jsx";
import { validateEmail } from "../utils/validators.js";

export default function ForgotPassword({ onBack }) {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [sent, setSent] = useState(false);
  const error = validateEmail(email);

  const submit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!error) setSent(true);
  };

  if (sent)
    return (
      <div>
        <h1 className="depth">Check your inbox</h1>
        <p className="sub depth">Demo only: if this were real, a reset link would be sent to {email}.</p>
        <Button type="button" onClick={onBack}>Back to sign in</Button>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate>
      <h1 className="depth">Reset your password</h1>
      <p className="sub depth">Enter your email and we'll send a reset link.</p>
      <InputField id="reset-email" label="Email" type="email" value={email} autoComplete="email"
        onChange={(e) => setEmail(e.target.value)} onBlur={() => setTouched(true)} error={touched && error} />
      <Button type="submit">Send reset link</Button>
      <button type="button" className="link center" onClick={onBack}>Back to sign in</button>
    </form>
  );
}
