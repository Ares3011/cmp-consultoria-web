import { ArrowUpRight } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ scrolled, onOpenBooking }) => {
  return (
    <header className="navbar-header">
      <nav
        aria-label="Navegación principal"
        className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}
      >
        <a
          href="#hero"
          className="navbar-brand"
          aria-label="CMP Consultoría Tecnológica"
        >
          <img
            src={scrolled ? '/logo-color.png' : '/logo-white.png'}
            alt="CMP Consultoría Tecnológica"
            className="navbar-logo"
          />
        </a>

        <div className="navbar-links">
          <a href="#features" className="navbar-link">
            Sistema
          </a>
          <a href="#manifiesto" className="navbar-link">
            Manifiesto
          </a>
          <a href="#archivo" className="navbar-link">
            Especialidades
          </a>
        </div>

        <button
          type="button"
          onClick={onOpenBooking}
          className={`navbar-cta ${scrolled ? 'navbar-cta-scrolled' : ''}`}
        >
          <span>Reserva una llamada</span>
          <ArrowUpRight className="navbar-cta-icon" />
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
