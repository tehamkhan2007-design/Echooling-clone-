import './App.css';
import { Routes, Route } from "react-router-dom";
import Navbar from './Components/Navbar';
import Footer from "./Components/Footer";
import ScrollToTop from './Components/ScrollToTop';

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import CoursesPage from "./pages/CoursesPage";
import EventsPage from "./pages/EventsPage";
import BlogPage from "./pages/BlogPage";
import ContactPage from "./pages/ContactPage";
import FaqPage from './pages/FaqPage';
import WebDevelopmentPage from './pages/WebDevelopmentPage';
import GraphicDesignPage from './pages/GraphicDesignPage';
import InstructorsPage from './pages/InstructorsPage';

function App() {
  return (
<div className="min-h-screen bg-gray-50 flex flex-col justify-between overflow-x-hidden w-full max-w-full">      <ScrollToTop />
      <Navbar />
<main className="flex-grow w-full max-w-full overflow-x-hidden">        
  <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/web-development" element={<WebDevelopmentPage />} />
          <Route path="/courses/design" element={<GraphicDesignPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/instructors" element={<InstructorsPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;