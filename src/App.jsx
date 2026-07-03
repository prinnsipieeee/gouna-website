import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Main Pages
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Projects from './pages/Projects';
import Careers from './pages/Careers';

// Services (Main at Sub-pages)
import ServicesMain from './pages/services/ServicesMain';
import Marine from './pages/services/Marine';
import Mechanical from './pages/services/Mechanical';
import Electrical from './pages/services/Electrical';
import Civil from './pages/services/Civil';


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Lahat ng pages na nasa loob nito ay gagamit ng MainLayout */}
        <Route path="/" element={<MainLayout />}>
          
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          
          {/* Nested Routes para sa Services */}
          <Route path="services">
            <Route index element={<ServicesMain />} />
            <Route path="marine" element={<Marine />} />
            <Route path="mechanical" element={<Mechanical />} />
            <Route path="electrical" element={<Electrical />} />
            <Route path="civil" element={<Civil />} />
          </Route>

          {/* Iba pang bagong pages */}
          <Route path="projects" element={<Projects />} />
          <Route path="careers" element={<Careers />} />
          <Route path="contact" element={<Contact />} />
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
}