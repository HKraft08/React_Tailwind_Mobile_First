import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import NavBar from "./components/NavBar.jsx";
import Title from './ui/Title.jsx';
import SearchBar from "./components/SearchBar.jsx";
import DoctorCard from "./components/DoctorCard.jsx";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <NavBar />
      <Title/>
      <SearchBar/>
      <DoctorCard/>
    </div>
  );
}

export default App;
