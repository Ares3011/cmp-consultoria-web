import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../../utils/constants';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <img
              src="/logo-white.png"
              alt="CMP Consultoría Tecnológica"
              className="footer-logo"
            />
            <p className="footer-desc">
              Ingeniería, Tecnología, Marketing, IA y Automatización para
              empresas de ingeniería eléctrica, energía solar y climatización en
              Colombia.
            </p>
          </div>

          <div className="footer-nav-group">
            <div className="footer-col">
              <span className="footer-col-title">NAVEGACIÓN</span>
              <a href="#features" className="footer-link">
                Sistema
              </a>
              <a href="#manifiesto" className="footer-link">
                Manifiesto
              </a>
              <a href="#archivo" className="footer-link">
                Especialidades
              </a>
            </div>

            <div className="footer-col">
              <span className="footer-col-title">CONTACTO DIRECTO</span>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="footer-whatsapp-btn"
              >
                <MessageCircle className="footer-whatsapp-icon" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 CMP Consultoría Tecnológica. Todos los derechos reservados.
          </span>
          <span>COLOMBIA</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
