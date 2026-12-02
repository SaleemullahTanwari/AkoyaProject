

import React from 'react'
import Navbar from "./Component/common/navbar";
 import HomePage from './Component/pages/HomePage';
import { Route, Routes } from "react-router-dom";
import Footer from './Component/common/footer';
import Services from './Component/pages/Services';
import About from './Component/pages/About';
import Mission from './Component/pages/Mission';
import Contact from './Component/pages/Contact';
import WellcomePopup from './Component/pages/WellcomePopup';
import FloatingLogo from './Component/common/FloatingLogo';
 import BookNow from './Component/pages/BookNow';

const App = () => {
  return (
    <div>
       <WellcomePopup/>
      <Navbar/>
      <Routes>
         <Route path="/" element={<HomePage />} />
         <Route path="/Services" element={<Services />} />
         <Route path="/About" element={<About />} />
         <Route path="/vision-mission" element={<Mission/>} />
         <Route path="/contact" element={<Contact/>} />
         <Route path="/book-now" element={<BookNow />} />
       



     
      </Routes>
      <Footer/>
       <FloatingLogo />
    </div>
  )
}

export default App
