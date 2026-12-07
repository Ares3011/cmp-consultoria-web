import { useState } from 'react';
import { X, Calendar, CheckCircle } from 'lucide-react';
import './BookingModal.css';

const BookingModal = ({ isOpen, onClose, onSubmitBooking }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    empresa: '',
    whatsapp: '',
    correo: '',
    especialidad: 'Ingeniería Eléctrica (RETIE)',
    fechaHora: '',
  });
  const [status, setStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      await onSubmitBooking(formData);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err.message || 'No se pudo registrar la reserva. Intenta de nuevo.'
      );
    }
  };

  const handleResetAndClose = () => {
    setStatus('idle');
    setErrorMsg('');
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <button
          type="button"
          className="modal-close"
          onClick={handleResetAndClose}
          aria-label="Cerrar modal"
        >
          <X className="modal-close-icon" />
        </button>

        {status === 'success' ? (
          <div className="modal-success">
            <CheckCircle className="modal-success-icon" />
            <h3 className="modal-title">¡Llamada reservada!</h3>
            <p className="modal-subtitle">
              Recibimos tus datos correctamente. Nuestro equipo confirmará tu
              cita por WhatsApp y correo electrónico.
            </p>
            <button
              type="button"
              className="modal-submit"
              onClick={handleResetAndClose}
            >
              Volver a la página
            </button>
          </div>
        ) : (
          <>
            <div className="modal-header">
              <span className="modal-tag">
                <Calendar className="modal-tag-icon" />
                Agenda tu demo técnica
              </span>
              <h3 className="modal-title">Reserva una llamada</h3>
              <p className="modal-subtitle">
                Déjanos tus datos para agendar una sesión de diagnóstico para tu
                empresa.
              </p>
            </div>

            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="modal-field">
                <label htmlFor="nombre" className="modal-label">
                  Nombre completo
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Ej. Carlos Mendoza"
                  className="modal-input"
                />
              </div>

              <div className="modal-field">
                <label htmlFor="empresa" className="modal-label">
                  Empresa
                </label>
                <input
                  id="empresa"
                  name="empresa"
                  type="text"
                  required
                  value={formData.empresa}
                  onChange={handleChange}
                  placeholder="Ej. Ingeniería Andina S.A.S."
                  className="modal-input"
                />
              </div>

              <div className="modal-row">
                <div className="modal-field">
                  <label htmlFor="whatsapp" className="modal-label">
                    WhatsApp
                  </label>
                  <input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    required
                    value={formData.whatsapp}
                    onChange={handleChange}
                    placeholder="+57 300 000 0000"
                    className="modal-input"
                  />
                </div>

                <div className="modal-field">
                  <label htmlFor="correo" className="modal-label">
                    Correo electrónico
                  </label>
                  <input
                    id="correo"
                    name="correo"
                    type="email"
                    required
                    value={formData.correo}
                    onChange={handleChange}
                    placeholder="correo@empresa.com"
                    className="modal-input"
                  />
                </div>
              </div>

              <div className="modal-row">
                <div className="modal-field">
                  <label htmlFor="especialidad" className="modal-label">
                    Especialidad
                  </label>
                  <select
                    id="especialidad"
                    name="especialidad"
                    value={formData.especialidad}
                    onChange={handleChange}
                    className="modal-input"
                  >
                    <option value="Ingeniería Eléctrica (RETIE)">
                      Ingeniería Eléctrica (RETIE)
                    </option>
                    <option value="Energía Solar Fotovoltaica">
                      Energía Solar Fotovoltaica
                    </option>
                    <option value="Climatización y Refrigeración (HVAC)">
                      Climatización y Refrigeración (HVAC)
                    </option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>

                <div className="modal-field">
                  <label htmlFor="fechaHora" className="modal-label">
                    Fecha y hora preferida
                  </label>
                  <input
                    id="fechaHora"
                    name="fechaHora"
                    type="datetime-local"
                    required
                    value={formData.fechaHora}
                    onChange={handleChange}
                    className="modal-input"
                  />
                </div>
              </div>

              {status === 'error' && (
                <p className="modal-error">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="modal-submit"
              >
                {status === 'loading'
                  ? 'Enviando reserva...'
                  : 'Confirmar reserva'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default BookingModal;
