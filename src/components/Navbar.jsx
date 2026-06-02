export default function Navbar({ page, setPage }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-black px-4">
      <button className="navbar-brand text-danger fw-bold btn-reset" onClick={() => setPage('home')}>
        FitZone
      </button>

      <div className="ms-auto d-flex gap-3">
        <button className={`nav-link btn-reset ${page === 'home' ? 'text-danger' : ''}`} onClick={() => setPage('home')}>Home</button>
        <button className={`nav-link btn-reset ${page === 'shop' ? 'text-danger' : ''}`} onClick={() => setPage('shop')}>Shop</button>
        <button className={`nav-link btn-reset ${page === 'plans' ? 'text-danger' : ''}`} onClick={() => setPage('plans')}>Plans</button>
        <button className={`nav-link btn-reset ${page === 'contact' ? 'text-danger' : ''}`} onClick={() => setPage('contact')}>Contact</button>
      </div>
    </nav>
  );
}