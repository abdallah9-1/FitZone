import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Plans from './pages/Plans.jsx';
import Contact from './pages/Contact.jsx';

export default function App() {
  const [page, setPage] = useState('home');

  return (
    <div className="app-shell bg-dark text-white">
      <Navbar page={page} setPage={setPage} />

      {page === 'home' && <Home setPage={setPage} />}
      {page === 'shop' && <Shop />}
      {page === 'plans' && <Plans />}
      {page === 'contact' && <Contact />}

      <Footer />
    </div>
  );
}