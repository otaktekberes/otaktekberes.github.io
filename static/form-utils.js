(function exposeFormUtils(root) {
  function buildWhatsAppUrl(phone, values) {
    if (typeof phone !== 'string' || !/^\d{8,15}$/.test(phone)) return null;

    const clean = (value) => String(value ?? '').trim();
    const isEnglish = typeof document !== 'undefined' && document.documentElement.lang === 'en';
    const message = isEnglish ? [
      "Hello, I'd like to consult via OtakTek_Beres.",
      `Name: ${clean(values.name)}`,
      `Contact: ${clean(values.contact)}`,
      `Service: ${clean(values.service)}`,
      `Needs: ${clean(values.details)}`,
    ] : [
      'Halo, saya ingin konsultasi melalui OtakTek_Beres.',
      `Nama: ${clean(values.name)}`,
      `Kontak saya: ${clean(values.contact)}`,
      `Layanan: ${clean(values.service)}`,
      `Kebutuhan: ${clean(values.details)}`,
    ].join('\n');

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  function getCompletion(values) {
    const total = values.length;
    const count = values.filter((value) => String(value ?? '').trim().length > 0).length;
    return { count, total, percent: total === 0 ? 0 : Math.round((count / total) * 100) };
  }

  const api = { buildWhatsAppUrl, getCompletion };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.FormUtils = api;
  }
})(typeof window === 'undefined' ? globalThis : window);
