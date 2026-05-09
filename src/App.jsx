import { useState } from "react";
import "./App.css";
import NavBar from "./Components/NavBar.jsx";
import Hero from "./Components/Hero.jsx";
import About from "./Components/About/About.jsx";

function App() {
  console.log("working");

  return (
    <>
      <Hero />
      <About />
    </>
  );
}

export default App;
