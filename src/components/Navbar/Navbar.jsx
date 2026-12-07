import { ArrowUpRight } from 'lucide-react';
import { WHATSAPP_URL } from '../../utils/constants';
import './Navbar.css';

const Navbar = ({ scrolled }) => {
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

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`navbar-cta ${scrolled ? 'navbar-cta-scrolled' : ''}`}
        >
          <span>Reserva una llamada</span>
          <ArrowUpRight className="navbar-cta-icon" />
        </a>
      </nav>
    </header>
  );
};

export default Navbar;
