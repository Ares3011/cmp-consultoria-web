const SUPABASE_URL = 'https://pezqmalsfcfgsftmlbqr.supabase.co';
const SUPABASE_KEY = 'sb_publishable_U39iI79Od_YQnxKHUiUqvg_H9W4OwJp';

export const createCallBooking = async (booking) => {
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
      fecha_hora: new Date(booking.fechaHora).toISOString(),
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || 'Error al guardar la reserva en Supabase');
  }
};
