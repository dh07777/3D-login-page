import Button from "./Button.jsx";
const TILES = [["Projects", 12], ["Tasks", 48], ["Team", 7]];
export default function Dashboard({ user, onSignOut }) {
  return (
    <div>
      <h1 className="depth">You're in</h1>
      <p className="sub depth">Signed in as {user} (demo). No real session was created.</p>
      <div className="tiles">
        {TILES.map(([label, n], i) => (
          <div key={label} className="tile" style={{ animationDelay: `${0.1 + i * 0.1}s` }}>
            <strong>{n}</strong><span>{label}</span>
          </div>
        ))}
      </div>
      <Button type="button" onClick={onSignOut}>Sign out</Button>
    </div>
  );
}
