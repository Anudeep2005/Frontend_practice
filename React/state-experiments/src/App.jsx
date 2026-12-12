import { useState } from "react";

function App() {
  return (
    <div>
      <LightBulb />
    </div>
  );
}

function LightBulb() {
  const [isLit, toggleState] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
        height: "100vh",
        gap: 20,
      }}
    >
      <BulbState state={isLit} />
      <ToggleBulbState fun={toggleState} />
    </div>
  );
}

function BulbState({ state }) {
  return (
    <div>
      {
        <div>
          {state ? (
            <img src="https://www.w3schools.com/js/pic_bulbon.gif"></img>
          ) : (
            <img src="https://www.w3schools.com/js/pic_bulboff.gif"></img>
          )}
        </div>
      }
    </div>
  );
}

function ToggleBulbState({ fun }) {
  function Toggle() {
    fun((state) => !state);
  }

  return (
    <div>
      <button onClick={Toggle}>Toggle</button>
    </div>
  );
}
export default App;
