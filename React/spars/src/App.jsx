import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <div>
      {/* <a href="/">Home</a> |<a href="/Anusu/names">Names</a> 
      THE DUMB WAY TO NAVIGATE!
      */}
      <BrowserRouter>
        <Link to="/">Home</Link> | <Link to="/Anusu/names">Names</Link>
        {/* Doesn't have a loader. */}
        <Routes>
          <Route path="/" element={<Landing />}></Route>
          <Route path="/Anusu/Names" element={<Names />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

function Landing() {
  return <div>Welcome to our website!</div>;
}

function Names() {
  return <div>Anu Ammu</div>;
}

export default App;
