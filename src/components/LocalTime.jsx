import { useEffect, useState } from 'react';

const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Warsaw' });

// Current time in Lublin, so a visitor can see whether I am likely to be online.
export default function LocalTime() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(timer);
  }, []);

  return <time dateTime={now.toISOString()}>{format.format(now)}</time>;
}
