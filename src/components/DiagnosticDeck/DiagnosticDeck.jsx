import { useEffect, useState } from 'react';
import { Cpu } from 'lucide-react';
import { DIAGNOSTIC_CARDS } from '../../utils/constants';
import './DiagnosticDeck.css';

const DiagnosticDeck = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DIAGNOSTIC_CARDS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="diagnostic-card">
      <div className="diagnostic-header">
        <span className="diagnostic-label">Diagnóstico Comercial</span>
        <Cpu className="diagnostic-icon" />
      </div>

      <div className="diagnostic-stack">
        {DIAGNOSTIC_CARDS.map((card, idx) => {
          const offset =
            (idx - activeIndex + DIAGNOSTIC_CARDS.length) %
            DIAGNOSTIC_CARDS.length;

          return (
            <div
              key={card.title}
              className={`diagnostic-item diagnostic-pos-${offset}`}
            >
              <div className="diagnostic-item-top">
                <span className="diagnostic-tag">{card.tag}</span>
                <span className="diagnostic-metric">{card.metric}</span>
              </div>
              <h4 className="diagnostic-title">{card.title}</h4>
              <p className="diagnostic-desc">{card.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DiagnosticDeck;
