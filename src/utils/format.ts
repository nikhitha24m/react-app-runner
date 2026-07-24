export function nowLabel(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function generateDocId(): string {
  return `MTR-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 900) + 100)}`;
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function estimatePages(body: string): number {
  return Math.ceil(body.length / 1800) + 1;
}

export function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}
