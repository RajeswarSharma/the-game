import { PrototypeScene } from "../scene/PrototypeScene";
import { DebugOverlay } from "./DebugOverlay";

export function PrototypeShell() {
  return (
    <main className="prototype-shell" aria-label="Prototype Test Field">
      <PrototypeScene />
      <DebugOverlay />
    </main>
  );
}
