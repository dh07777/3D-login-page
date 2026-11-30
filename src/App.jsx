import { useEffect, useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage.js";
import FloatingShapes from "./components/FloatingShapes.jsx";
import TiltCard from "./components/TiltCard.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import LoginForm from "./components/LoginForm.jsx";
import SignupForm from "./components/SignupForm.jsx";
import ForgotPassword from "./components/ForgotPassword.jsx";
import Dashboard from "./components/Dashboard.jsx";

export default function App() {
  const [theme, setTheme] = useLocalStorage("aurora-theme", "dark");
  const [savedEmail, setSavedEmail] = useLocalStorage("aurora-remembered-email", "");
  const [view, setView] = useState("login"); // login | signup | forgot | success
  const [user, setUser] = useState("");

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  const signedIn = (email) => { setUser(email); setView("success"); };

  return (
    <main className="page">
      <FloatingShapes />
      <ThemeToggle theme={theme} onToggle={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <TiltCard>
        <div className="brand depth">Aurora</div>
        {/* key remounts the view so the 3D enter animation replays on each change */}
        <section key={view} className="view">
          {view === "login" && (
            <LoginForm savedEmail={savedEmail} onRemember={setSavedEmail}
              onForgot={() => setView("forgot")} onSignup={() => setView("signup")} onSuccess={signedIn} />
          )}
          {view === "signup" && <SignupForm onBack={() => setView("login")} onSuccess={signedIn} />}
          {view === "forgot" && <ForgotPassword onBack={() => setView("login")} />}
          {view === "success" && <Dashboard user={user} onSignOut={() => setView("login")} />}
        </section>
      </TiltCard>
    </main>
  );
}
