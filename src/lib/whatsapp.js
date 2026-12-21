/** Enlace wa.me con solo dígitos; texto opcional prellenado. */
export function waLink(number, text) {
  const digits = String(number).replace(/\D/g, '');
  const base = `https://wa.me/${digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
