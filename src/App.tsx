import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Coaching from "./pages/Coaching";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PrivateCoaching from "./pages/PrivateCoaching";
import GroupCoaching from "./pages/GroupCoaching";
import SummerCamp from "./pages/SummerCamp";
import AvailabilityForm from "./components/AvailabilityForm";
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/coaching" element={<Coaching />} />
        <Route path="/coaching/private" element={<PrivateCoaching />} />
        <Route path="/coaching/group" element={<GroupCoaching />} />
        <Route path="/coaching/summercamp" element={<SummerCamp />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/availability" element={<AvailabilityForm />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
