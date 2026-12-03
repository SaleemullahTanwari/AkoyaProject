



// import React from "react";
// import Navbar from "./Component/common/Navbar";
// import HomePage from "./Component/pages/HomePage";
// import { Route, Routes } from "react-router-dom";
// import Footer from "./Component/common/Footer";
// import Services from "./Component/pages/Services";
// import About from "./Component/pages/About";
// import Mission from "./Component/pages/Mission";
// import Contact from "./Component/pages/Contact";
// import WellcomePopup from "./Component/pages/WellcomePopup";
// import FloatingLogo from "./Component/common/FloatingLogo";
// import BookNow from "./Component/pages/BookNow";
// import NotFound from "./Component/pages/NotFound";

// const App = () => {
//   return (
//     <div>
//       <WellcomePopup />
//       <Navbar />

//       <Routes>
//         <Route path="/" element={<HomePage />} />
//         <Route path="/services" element={<Services />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/vision-mission" element={<Mission />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/book-now" element={<BookNow />} />

//         {/* /login has no page on purpose, so it (and any wrong link) shows the 404 page */}
//         <Route path="*" element={<NotFound />} />
//       </Routes>

//       <Footer />
//       <FloatingLogo />
//     </div>
//   );
// };

// export default App;








import React from "react";
import { Outlet, Route, Routes } from "react-router-dom";
import Navbar from "./Component/common/Navbar";
import Footer from "./Component/common/Footer";
import FloatingLogo from "./Component/common/FloatingLogo";
import HomePage from "./Component/pages/HomePage";
import Services from "./Component/pages/Services";
import About from "./Component/pages/About";
import Mission from "./Component/pages/Mission";
import Contact from "./Component/pages/Contact";
import WellcomePopup from "./Component/pages/WellcomePopup";
import BookNow from "./Component/pages/BookNow";
import NotFound from "./Component/pages/NotFound";

// Everything that belongs to the normal website (navbar, footer, popups).
// The 404 page is outside of it, so it shows on its own.
const SiteLayout = () => {
  return (
    <div>
      <WellcomePopup />
      <Navbar />
      <Outlet />
      <Footer />
      <FloatingLogo />
    </div>
  );
};

const App = () => {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/vision-mission" element={<Mission />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/book-now" element={<BookNow />} />
      </Route>

      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;