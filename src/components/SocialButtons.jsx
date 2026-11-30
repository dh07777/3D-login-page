import Button from "./Button.jsx";
// Demo only: these buttons do not contact any provider.
export default function SocialButtons({ onPick }) {
  return (
    <>
      <div className="divider"><span>or continue with</span></div>
      <div className="social">
        <Button type="button" variant="ghost" onClick={() => onPick("demo@google.example")}>Google</Button>
        <Button type="button" variant="ghost" onClick={() => onPick("demo@github.example")}>GitHub</Button>
      </div>
    </>
  );
}
