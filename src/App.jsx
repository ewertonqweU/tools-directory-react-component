import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Handy tools in your browser</h1>
      <p>A small directory of embeddable tools for safety and verification.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Free tools can change; check each one.</small></p>
    </main>
  );
}
