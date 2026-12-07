import { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';
import { TELEMETRY_MESSAGES } from '../../utils/constants';
import './LiveTelemetry.css';

const LiveTelemetry = () => {
  const [msgIndex, setMsgIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = TELEMETRY_MESSAGES[msgIndex];
    const speed = isDeleting ? 28 : 52;

    const timer = setTimeout(() => {
      if (!isDeleting && displayed.length < current.length) {
        setDisplayed(current.slice(0, displayed.length + 1));
      } else if (!isDeleting && displayed.length === current.length) {
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && displayed.length > 0) {
        setDisplayed(current.slice(0, displayed.length - 1));
      } else if (isDeleting && displayed.length === 0) {
        setIsDeleting(false);
        setMsgIndex((prev) => (prev + 1) % TELEMETRY_MESSAGES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayed, isDeleting, msgIndex]);

  return (
    <div className="telemetry-card">
      <div className="telemetry-header">
        <span className="telemetry-label">Telemetría de Captación</span>
        <span className="telemetry-live">
          <span className="telemetry-dot" />
          EN VIVO
        </span>
      </div>

      <div className="telemetry-console">
        <div className="telemetry-cmd">
          <Terminal className="telemetry-cmd-icon" />
          <span>cmp-engine --colombia --prod</span>
        </div>
        <div className="telemetry-output">
          <span className="telemetry-prompt">&gt;</span>
          {displayed}
          <span className="telemetry-cursor" />
        </div>
      </div>

      <div className="telemetry-stats">
        <div className="telemetry-stat-box">
          <span className="telemetry-stat-label">LATENCIA WEB</span>
          <span className="telemetry-stat-value">0.94s LCP</span>
        </div>
        <div className="telemetry-stat-box">
          <span className="telemetry-stat-label">CONVERSIÓN</span>
          <span className="telemetry-stat-accent">WhatsApp +57</span>
        </div>
      </div>
    </div>
  );
};

export default LiveTelemetry;
