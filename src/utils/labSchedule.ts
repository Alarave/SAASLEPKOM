// Jadwal sesi praktikum F4112 (Senin-Kamis & Sabtu, Jumat, Minggu tutup).
export const LAB_SESSIONS = {
  normal: ['07.30-10.00', '10.00-12.30', '13.00-15.30', '15.45-18.15', '18.30-21.00'],
  friday: ['07.00-09.00', '09.00-11.30', '13.30-16.00', '16.00-18.30', '18.30-21.00'],
};

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split('.').map(Number);
  return h * 60 + m;
}

export function getCurrentSession(date = new Date()) {
  const day = date.getDay();
  const isSunday = day === 0;
  const isFriday = day === 5;
  const sessions = isFriday ? LAB_SESSIONS.friday : LAB_SESSIONS.normal;
  const nowMinutes = date.getHours() * 60 + date.getMinutes();

  const activeIndex = isSunday
    ? -1
    : sessions.findIndex((range) => {
        const [start, end] = range.split('-').map(toMinutes);
        return nowMinutes >= start && nowMinutes < end;
      });

  return {
    isSunday,
    isFriday,
    sessions,
    activeIndex,
    label: isSunday
      ? 'Hari Minggu lab tutup'
      : activeIndex < 0
      ? 'Sedang di luar sesi praktikum'
      : `Sekarang Sesi ${activeIndex}`,
    scheduleName: isFriday ? 'Jadwal Jumat' : 'Jadwal Senin-Kamis dan Sabtu',
  };
}
