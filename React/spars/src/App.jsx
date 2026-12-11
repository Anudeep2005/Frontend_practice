import { useRef, useState } from "react";

function App() {
  const timerRef = useRef();
  const [value, setValue] = useState(0);
  function stopInterval() {
    clearInterval(timerRef.current);
  }

  function startInterval() {
    const id = setInterval(() => {
      setValue((value) => value + 1);
    }, 1000);
    timerRef.current = id;
  }

  return (
    <div>
      {value} <br></br>
      <button onClick={startInterval}>START</button>
      <button onClick={stopInterval}>STOP</button>
    </div>
  );
}

export default App;
