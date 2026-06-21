import { PROTOTYPE_NETWORK_STATUS } from "@the-game/shared";

export function App() {
  return (
    <main>
      <h1>the-game Prototype</h1>
      <button type="button">Enter Prototype</button>
      <p>Network: {PROTOTYPE_NETWORK_STATUS}</p>
    </main>
  );
}
