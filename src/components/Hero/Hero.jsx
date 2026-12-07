import { ArrowUpRight } from 'lucide-react';
import './Hero.css';

const Hero = ({ onOpenBooking }) => {
  return (
    <section id="hero" className="hero">
      <img
        src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=2000&q=80"
        alt="Infraestructura de ingeniería eléctrica de alta tensión"
        className="hero-bg"
      />
      <div className="hero-overlay" />

      <div className="container hero-content">
        <div className="hero-inner">
          <p className="hero-tag hero-stagger">
            CMP Consultoría Tecnológica // Colombia
          </p>

          <h1 className="hero-title hero-stagger">
            Tu ingeniería es el{' '}
            <span className="hero-title-accent">Algoritmo</span>
          </h1>

          <p className="hero-description hero-stagger">
            Construimos instrumentos digitales para empresas de ingeniería
            eléctrica, energía solar y climatización en Colombia. Posicionamiento
            en Google, filtración inteligente y cierre directo por WhatsApp.
          </p>

          <div className="hero-actions hero-stagger">
            <button
              type="button"
              onClick={onOpenBooking}
              className="hero-btn-primary"
            >
              <span>Reserva una llamada</span>
              <ArrowUpRight className="hero-btn-icon" />
            </button>

            <a href="#archivo" className="hero-btn-secondary">
              Ver vistas previas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
