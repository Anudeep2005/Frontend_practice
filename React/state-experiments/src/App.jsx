// import { useContext, createContext, useState } from "react";

// function App() {
//   return (
//     <div>
//       <LightBulb />
//     </div>
//   );
// }

// const BulbContext = createContext();

// function BulbProvider({ children }) {
//   const [isLit, toggleState] = useState(false);
//   return (
//     <BulbContext.Provider value={{ bulb: isLit, toggle: toggleState }}>
//       {children}
//     </BulbContext.Provider>
//   );
// }

// function LightBulb() {
//   return (
//     <div
//       style={{
//         display: "flex",
//         justifyContent: "center",
//         flexDirection: "column",
//         alignItems: "center",
//         height: "100vh",
//         gap: 20,
//       }}
//     >
//       <BulbProvider>
//         <BulbState />
//         <ToggleBulbState />
//       </BulbProvider>
//     </div>
//   );
// }

// function BulbState() {
//   const { bulb } = useContext(BulbContext);
//   return (
//     <div>
//       {
//         <div>
//           {bulb ? (
//             <img src="https://www.w3schools.com/js/pic_bulbon.gif"></img>
//           ) : (
//             <img src="https://www.w3schools.com/js/pic_bulboff.gif"></img>
//           )}
//         </div>
//       }
//     </div>
//   );
// }

// function ToggleBulbState() {
//   const { toggle } = useContext(BulbContext);
//   function Toggle() {
//     toggle((state) => !state);
//   }

//   return (
//     <div>
//       <button onClick={Toggle}>Toggle</button>
//     </div>
//   );
// }
// export default App;

import { useContext, createContext, useState } from "react";

function App() {
  return <div>{<Parent />}</div>;
}
const CountValueContext = createContext();
function CountProvider({ children }) {
  const [count, setCount] = useState(0);

  return (
    <CountValueContext.Provider value={{ count: count, setCount: setCount }}>
      {children}
    </CountValueContext.Provider>
  );
}
function Parent() {
  return (
    <div>
      <CountProvider>
        <Increase></Increase>
        <Decrease></Decrease>
        <Value></Value>
      </CountProvider>
    </div>
  );
}

function Increase() {
  const { setCount } = useContext(CountValueContext);
  return <button onClick={() => setCount((prev) => prev + 1)}>Increase</button>;
}

function Decrease() {
  const { setCount } = useContext(CountValueContext);
  return <button onClick={() => setCount((prev) => prev - 1)}>Decrease</button>;
}

function Value() {
  const { count } = useContext(CountValueContext);
  return <p>Count : {count}</p>;
}

export default App;
