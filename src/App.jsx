import { Route, Routes } from "react-router-dom";
import Header from "./Components/Header/Header";
import About from "./Components/Pages/About";
import Contact from "./Components/Pages/Contact";
import Home from "./Components/Pages/Home";
import NotFound from "./Components/Pages/Not-Found";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home name="Home" />} />
        <Route path="/about" element={<About name="About" />} />
        <Route path="/contact" element={<Contact name="Contact" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
