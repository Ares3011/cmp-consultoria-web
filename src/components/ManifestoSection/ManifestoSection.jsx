import './ManifestoSection.css';

const ManifestoSection = () => {
  return (
    <section id="manifiesto" className="manifesto-section">
      <img
        src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1800&q=80"
        alt="Infraestructura energética"
        className="manifesto-bg"
      />
      <div className="manifesto-overlay" />

      <div className="container manifesto-content">
        <div className="manifesto-lines">
          <p className="manifesto-line manifesto-line-muted">
            Lo normal es preguntarse: ¿cómo consigo más clientes y hago crecer mi
            negocio?
          </p>
          <p className="manifesto-line manifesto-line-main">
            Nosotros vamos más allá:{' '}
            <span className="manifesto-accent">
              ¿cómo podemos transformar tu presencia digital en un sistema que
              atraiga clientes, automatice procesos y genere nuevas
              oportunidades de negocio?
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ManifestoSection;
