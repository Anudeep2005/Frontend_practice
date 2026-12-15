import { useContext, createContext, useState } from "react";

function App() {
  return (
    <div>
      <LightBulb />
    </div>
  );
}

const BulbContext = createContext();

function BulbProvider({ children }) {
  const [isLit, toggleState] = useState(false);
  return (
    <BulbContext.Provider value={{ bulb: isLit, toggle: toggleState }}>
      {children}
    </BulbContext.Provider>
  );
}

function LightBulb() {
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
      <BulbProvider>
        <BulbState />
        <ToggleBulbState />
      </BulbProvider>
    </div>
  );
}

function BulbState() {
  const { bulb } = useContext(BulbContext);
  return (
    <div>
      {
        <div>
          {bulb ? (
            <img src="https://www.w3schools.com/js/pic_bulbon.gif"></img>
          ) : (
            <img src="https://www.w3schools.com/js/pic_bulboff.gif"></img>
          )}
        </div>
      }
    </div>
  );
}

function ToggleBulbState() {
  const { toggle } = useContext(BulbContext);
  function Toggle() {
    toggle((state) => !state);
  }

  return (
    <div>
      <button onClick={Toggle}>Toggle</button>
    </div>
  );
}
export default App;
