export function parseBookingLink(raw: string): { url: string; room: string | null } | null {
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return null;
  }

  // This prevents a foreign QR sticker from opening a fake page.
  if (url.protocol !== 'https:' || (url.hostname !== 'ucll.be' && !url.hostname.endsWith('.ucll.be'))) {
    return null;
  }

  const start = url.searchParams.get('start');
  if (start !== null) {
    const startTime = new Date(start);
    const now = Date.now();
    if (!Number.isNaN(startTime.getTime()) && startTime.getTime() < now) {
      const format = start.match(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?(\.\d+)?(Z|[+-]\d{2}:\d{2})?$/);
      if (format) {
        const zone = format[3];
        const pad = (value: number) => String(value).padStart(2, '0');
        let next: Date;
        if (zone) {
          const offset = zone === 'Z' ? 0 : (zone[0] === '+' ? 1 : -1) *
            (Number(zone.slice(1, 3)) * 60 + Number(zone.slice(4, 6)));
          next = new Date((Math.floor((now + offset * 60000) / 1800000) + 1) * 1800000);
        } else {
          next = new Date(now);
          next.setMinutes(Math.floor(next.getMinutes() / 30) * 30 + 30, 0, 0);
        }
        const year = zone ? next.getUTCFullYear() : next.getFullYear();
        const month = zone ? next.getUTCMonth() : next.getMonth();
        const day = zone ? next.getUTCDate() : next.getDate();
        const hours = zone ? next.getUTCHours() : next.getHours();
        const minutes = zone ? next.getUTCMinutes() : next.getMinutes();
        const seconds = format[1] ? ':00' : '';
        const fraction = format[2]?.replace(/\d/g, '0') ?? '';
        url.searchParams.set('start', `${year}-${pad(month + 1)}-${pad(day)}T${pad(hours)}:${pad(minutes)}${seconds}${fraction}${zone ?? ''}`);
      } else {
        // A date-only or non-ISO value cannot express a half-hour in its original format.
        const next = new Date(now);
        next.setMinutes(Math.floor(next.getMinutes() / 30) * 30 + 30, 0, 0);
        const pad = (value: number) => String(value).padStart(2, '0');
        url.searchParams.set('start', `${next.getFullYear()}-${pad(next.getMonth() + 1)}-${pad(next.getDate())}T${pad(next.getHours())}:${pad(next.getMinutes())}:00`);
      }
    }
  }
  return { url: url.toString(), room: url.searchParams.get('rooms') };
}

// Accepted: https://rooster.ucll.be/freemeetingtime/overview?campus=CON&rooms=B012&duration=30&start=2026-12-28T18:30:00
// Rejected: https://ucll.be.example.com/freemeetingtime/overview?rooms=B012
