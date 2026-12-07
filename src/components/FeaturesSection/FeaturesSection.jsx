import DiagnosticDeck from '../DiagnosticDeck/DiagnosticDeck';
import LiveTelemetry from '../LiveTelemetry/LiveTelemetry';
import ProtocolScheduler from '../ProtocolScheduler/ProtocolScheduler';
import './FeaturesSection.css';

const FeaturesSection = () => {
  return (
    <section id="features" className="features-section">
      <div className="container">
        <div className="features-header">
          <h2 className="features-title">
            No es una vitrina.{' '}
            <span className="features-title-accent">Es un sistema.</span>
          </h2>
          <p className="features-subtitle">
            Cada componente está diseñado para convertir búsquedas técnicas en
            Google en solicitudes de cotización listas para tu equipo.
          </p>
        </div>

        <div className="features-grid">
          <DiagnosticDeck />
          <LiveTelemetry />
          <ProtocolScheduler />
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
