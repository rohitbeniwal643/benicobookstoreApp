import { Routes, Route } from "react-router-dom";
import Home from "./home/Home";
import Course from "./components/Course";
import Contact from "./components/Contact";
import Login from "./components/Login";
import About from "./components/About";
import Signup from './components/Signup'


export default function App() {
  return (
    <>
    <div className='dark:bg-scale-900 dark:text-white'>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/course" element={<Course />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
  <Route path="/signup" element={<Signup />} />
         <Route path="/About" element={<About />} />
       
      
      </Routes>
      </div>
    </>
  );
}
