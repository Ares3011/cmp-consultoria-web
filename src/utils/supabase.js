const SUPABASE_URL = 'https://pezqmalsfcfgsftmlbqr.supabase.co';
const SUPABASE_KEY = 'sb_publishable_U39iI79Od_YQnxKHUiUqvg_H9W4OwJp';
const N8N_WEBHOOK_URL = 'http://localhost:5678/webhook/reservas-cmp';

export const getBookedHoursByDate = async (dateStr) => {
  if (!dateStr) return new Set();

  const startLocal = new Date(`${dateStr}T00:00:00`);
  const endLocal = new Date(`${dateStr}T23:59:59.999`);

  const url = `${SUPABASE_URL}/rest/v1/reservas_llamadas?select=fecha_hora&fecha_hora=gte.${encodeURIComponent(
    startLocal.toISOString()
  )}&fecha_hora=lte.${encodeURIComponent(endLocal.toISOString())}`;

  const response = await fetch(url, {
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
    },
  });

  if (!response.ok) return new Set();

  const rows = await response.json();
  const booked = new Set();

  rows.forEach((row) => {
    const dt = new Date(row.fecha_hora);
    const hh = String(dt.getHours()).padStart(2, '0');
    const mm = String(dt.getMinutes()).padStart(2, '0');
    booked.add(`${hh}:${mm}`);
  });

  return booked;
};

export const createCallBooking = async (booking) => {
  const fechaIso = new Date(`${booking.fecha}T${booking.hora}:00`).toISOString();

  const response = await fetch(`${SUPABASE_URL}/rest/v1/reservas_llamadas`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      nombre: booking.nombre,
      empresa: booking.empresa,
      whatsapp: booking.whatsapp,
      correo: booking.correo,
      especialidad: booking.especialidad,
      fecha_hora: fechaIso,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Error al guardar la reserva en Supabase');
  }

  // Notificar a n8n para crear el evento en Google Calendar (no bloqueante)
  fetch(N8N_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nombre: booking.nombre,
      empresa: booking.empresa,
      whatsapp: booking.whatsapp,
      correo: booking.correo,
      especialidad: booking.especialidad,
      fecha_hora: fechaIso,
    }),
  }).catch(() => {});
};
