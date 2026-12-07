import { ArrowUpRight, BarChart3, Settings, Rocket } from 'lucide-react';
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
            Digitalizamos tu empresa.{' '}
            <span className="hero-title-accent">
              Automatizamos tu crecimiento.
            </span>
          </h1>

          <div className="hero-description hero-stagger">
            <p>
              Desarrollamos páginas web profesionales, automatizaciones
              inteligentes y soluciones digitales personalizadas para empresas de
              todos los sectores.
            </p>
            <p>
              Potenciamos tu presencia en Google, optimizamos tus procesos,
              facilitamos la captación de clientes y reducimos las tareas
              manuales mediante tecnología e inteligencia artificial.
            </p>
          </div>

          <div className="hero-pillars hero-stagger">
            <div className="hero-pillar">
              <span className="hero-pillar-icon-box">
                <BarChart3 className="hero-pillar-icon" />
              </span>
              <span className="hero-pillar-text">Más visibilidad</span>
            </div>

            <div className="hero-pillar">
              <span className="hero-pillar-icon-box">
                <Settings className="hero-pillar-icon" />
              </span>
              <span className="hero-pillar-text">Menos trabajo manual</span>
            </div>

            <div className="hero-pillar">
              <span className="hero-pillar-icon-box">
                <Rocket className="hero-pillar-icon" />
              </span>
              <span className="hero-pillar-text">
                Más oportunidades de negocio
              </span>
            </div>
          </div>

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
