import { Navigate, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ProductsPage from './pages/ProductsPage';
import Contact from './pages/Contact';
import Team from './pages/Team';
import Seo from './components/Seo';
import './index.css';

function App() {
  return (
    <>
      <Seo />
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/team" element={<Team />} />
        <Route path="/services" element={<Services />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/expertise" element={<Navigate to="/services" replace />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
