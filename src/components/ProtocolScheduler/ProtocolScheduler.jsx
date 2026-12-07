import { useEffect, useState } from 'react';
import { Calendar } from 'lucide-react';
import { DAYS } from '../../utils/constants';
import './ProtocolScheduler.css';

const ProtocolScheduler = () => {
  const [selectedDay, setSelectedDay] = useState(2);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let mounted = true;
    const runCycle = () => {
      if (!mounted) return;
      setSaved(false);
      setSelectedDay((prev) => (prev + 1) % DAYS.length);

      setTimeout(() => {
        if (!mounted) return;
        setSaved(true);
      }, 1500);
    };

    const loop = setInterval(runCycle, 3500);
    return () => {
      mounted = false;
      clearInterval(loop);
    };
  }, []);

  return (
    <div className="scheduler-card">
      <div className="scheduler-header">
        <span className="scheduler-label">Agenda Automática</span>
        <Calendar className="scheduler-icon" />
      </div>

      <div>
        <h4 className="scheduler-title">Agenda de Visitas Técnicas</h4>
        <p className="scheduler-desc">
          El sistema asigna disponibilidad y confirma por WhatsApp
          automáticamente.
        </p>

        <div className="scheduler-days">
          {DAYS.map((day, idx) => (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(idx)}
              className={`scheduler-day ${
                selectedDay === idx ? 'scheduler-day-active' : ''
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        <div className="scheduler-footer">
          <span className="scheduler-status">
            {saved ? 'Protocolo guardado ✓' : 'Selección automática'}
          </span>
          <span
            className={`scheduler-save-badge ${
              saved ? 'scheduler-save-active' : ''
            }`}
          >
            Guardar
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProtocolScheduler;
