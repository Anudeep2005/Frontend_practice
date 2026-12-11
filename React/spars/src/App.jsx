import { useEffect, useRef } from "react";
import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  Outlet,
} from "react-router-dom";

function App() {
  const inpref = useRef();
  return (
    <div>
      {/* <a href="/">Home</a> |<a href="/Anusu/names">Names</a> 
      THE DUMB WAY TO NAVIGATE!
      */}
      {/* <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route path="/" element={<Landing />}></Route>
            <Route path="*" element={<ErrorPage />}></Route>
            <Route path="/Anusu" element={<Layout />}>
              <Route path="/Anusu/Names" element={<Names />} />
              <Route path="/Anusu/ages" element={<Ages />} />
              <Route path="/Anusu/day" element={<Day />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter> */}

      <input ref={inpref} type={"text"}></input>
      <button onClick={focus}>Press</button>
    </div>
  );

  function focus() {
    inpref.current.focus();
  }
}

// function Layout() {
//   return (
//     <div style={{ height: "100vh" }}>
//       <div style={{ height: "90vh" }}>
//         <Outlet />
//       </div>
//       Footer
//     </div>
//   );
// }
// function Header() {
//   return (
//     <div>
//       <Link to="/">Home</Link> | <Link to="/Anusu/names">Names</Link> |{" "}
//       <Link to="/Anusu/ages">Age</Link> | <Link to="/Anusu/day">Day</Link>
//       {/* Doesn't have a loader. */}
//     </div>
//   );
// }
// function Ages() {
//   return "21";
// }

// function Day() {
//   return <div>30th August 2026</div>;
// }

// function ErrorPage() {
//   return <div>404 PAGE NOT FOUND!</div>;
// }

// function Landing() {
//   return <div>Welcome to our website!</div>;
// }

// function Names() {
//   const navigate = useNavigate();

//   function redirectBack() {
//     navigate("/");
// //   }

//   useEffect(() => {
//     setTimeout(() => {
//       redirectBack();
//     }, 5000);
//     // const id = setInterval(() => {
//     //   redirectBack();
//     // }, 3000);
//     // clearInterval(id);
//   });

//   return (
//     <div>
//       {/* <button onClick={redirectBack}> GO BACK!</button> */}
//       Anu Ammu
//     </div>
//   );
// }

export default App;
