import { ArrowUpRight } from 'lucide-react';
import { INDUSTRIES, WHATSAPP_URL } from '../../utils/constants';
import './IndustryArchive.css';

const IndustryArchive = () => {
  return (
    <section id="archivo" className="archive-section">
      <div className="container">
        <div className="archive-header">
          <h2 className="archive-title">
            Arquitectura adaptada a{' '}
            <span className="archive-title-accent">tu industria</span>
          </h2>
        </div>

        <div className="archive-list">
          {INDUSTRIES.map((item) => (
            <div key={item.tag} className="archive-card">
              <div className="archive-info">
                <span className="archive-tag">{item.tag}</span>
                <h3 className="archive-card-title">{item.title}</h3>
                <p className="archive-card-desc">{item.desc}</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="archive-cta"
                >
                  <span>{item.cta}</span>
                  <ArrowUpRight className="archive-cta-icon" />
                </a>
              </div>

              <div className="archive-preview">
                <div className="archive-preview-bar">
                  <div className="archive-dots">
                    <span className="archive-dot" />
                    <span className="archive-dot" />
                    <span className="archive-dot" />
                  </div>
                  <span className="archive-domain">{item.domain}</span>
                  <span className="archive-badge">{item.badge}</span>
                </div>

                <div className="archive-image-wrap">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="archive-image"
                  />
                  <div className="archive-image-overlay">
                    <span className="archive-preview-sub">
                      {item.previewSubtitle}
                    </span>
                    <h4 className="archive-preview-title">
                      {item.previewTitle}
                    </h4>
                  </div>
                </div>

                <div className="archive-preview-footer">
                  <div>
                    <strong className="archive-footer-title">
                      {item.previewFooter}
                    </strong>
                    <span className="archive-footer-sub">
                      Cobertura nacional • Colombia
                    </span>
                  </div>
                  <span className="archive-whatsapp-pill">WhatsApp</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustryArchive;
