import NavBar from "./components/Navbar";
import Home from "./pages/Home";

import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contacts from "./pages/Contacts";
import "./App.css";
import Footer from "./components/Footer";

function App() {
  return (
    <>
     <NavBar />
      <Home/>
      <About />
      <Skills />
      <Projects />
      <Contacts />
      <Footer/>
    </>
  );
}

export default App;
