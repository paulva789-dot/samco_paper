import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";

import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Locations from "./pages/Locations";
import Contact from "./pages/Contact";

import "./styles/main.css";

function App(){
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  return(
    <>
      <Navbar/>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/locations" element={<Locations/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>

      <ScrollTop/>

      <Footer/>
    </>
  )
}

export default App;