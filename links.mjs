export function safeLink(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  const url = value.trim();
  if (url.startsWith("/") && !url.startsWith("//")) return url;
  if (/^#[A-Za-z][\w-]*$/.test(url)) return url;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? parsed.href
      : null;
  } catch {
    return null;
  }
}
export function phoneUrl(value) {
  const number = String(value || "").trim();
  const digits = number.replace(/\D/g, "");
  if (
    !/^\+?[\d\s().-]+$/.test(number) ||
    digits.length < 10 ||
    digits.length > 15
  )
    return null;
  return `tel:${number.startsWith("+") ? "+" : ""}${digits}`;
}
export function whatsappUrl(content, unit) {
  const configured = unit?.whatsapp || content.whatsapp || "";
  if (!/^\+?[\d\s().-]+$/.test(configured)) return null;
  const digits = configured.replace(/\D/g, "");
  if (!/^\d{10,15}$/.test(digits)) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(`Olá! Gostaria de solicitar uma consulta${unit?.name ? ` na unidade ${unit.name}` : ""}. Aguardo as informações de disponibilidade e confirmação da equipe.`)}`;
}
export function visibleSections(content) {
  const present = {
    sobre: !!(content.aboutTitle || content.aboutText),
    especialidades: content.services?.length > 0,
    equipe: content.team?.length > 0,
    estrutura: content.gallery?.some((item) => item.image),
    unidades: content.units?.some(
      (item) => item.name && (item.address || item.phone || item.whatsapp),
    ),
    perguntas: content.faq?.some((item) => item.question && item.answer),
    contato: true,
  };
  return content.sections.filter(
    (section) => section.enabled && present[section.id],
  );
}
