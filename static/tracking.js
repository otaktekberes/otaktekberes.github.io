(function () {
  const measurementId = window.OTAKTEK_GA4_ID;
  if (!measurementId || !/^G-[A-Z0-9]{6,}$/.test(measurementId)) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag('js', new Date());
  gtag('config', measurementId, { anonymize_ip: true });

  function track(name, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, Object.assign({ transport_type: 'beacon' }, params || {}));
    }
  }

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href*="wa.me"]');
    if (!link) return;
    track('whatsapp_click', {
      cta: link.dataset.cta || 'direct',
      language: document.documentElement.lang === 'en' ? 'en' : 'id',
    });
  });

  document.querySelectorAll('.service-detail').forEach((details) => {
    details.addEventListener('toggle', () => {
      if (!details.open) return;
      track('service_detail_open', {
        service: details.querySelector('.service-detail-title')?.textContent.trim() || 'website',
        language: document.documentElement.lang === 'en' ? 'en' : 'id',
      });
    });
  });

  const form = document.querySelector('#inquiry-form');
  if (form) {
    form.addEventListener('submit', () => {
      track('generate_lead', {
        service: form.querySelector('#service-choice')?.value || 'unknown',
        language: document.documentElement.lang === 'en' ? 'en' : 'id',
      });
    });
  }
})();