(function exposeServiceContent(root) {
  const services = {
    laptop: {
      id: {
        number: '01',
        category: 'PERANGKAT',
        label: 'SERVIS LAPTOP',
        formValue: 'Servis laptop',
        titleLines: ['Laptop bermasalah?', 'Mulai dari diagnosis.'],
        description: 'Ceritakan gejalanya. Perangkat ditinjau, pilihan penanganan dan estimasi dijelaskan, lalu pengerjaan dimulai setelah disetujui.',
        highlights: [
          'Perbaikan hardware dan software',
          'Upgrade SSD atau RAM setelah cek kompatibilitas',
          'Install ulang, setup, dan perawatan',
        ],
        note: 'Tindakan ditentukan setelah pemeriksaan.',
        action: 'Bicarakan servis',
      },
      en: {
        number: '01',
        category: 'HARDWARE',
        label: 'LAPTOP SERVICE',
        formValue: 'Laptop service',
        titleLines: ['Laptop not working?', 'Start with a diagnosis.'],
        description: 'Describe what is happening. The device is reviewed, the repair options and estimate are explained, and work starts after you approve.',
        highlights: [
          'Hardware and software repairs',
          'SSD or RAM upgrade after compatibility checks',
          'Reinstall, setup, and maintenance',
        ],
        note: 'The next steps are determined after inspection.',
        action: 'Talk about the service',
      },
    },
    website: {
      id: {
        number: '02',
        category: 'DIGITAL',
        label: 'PEMBUATAN WEBSITE',
        formValue: 'Pembuatan website',
        titleLines: ['Website untuk bisnis', 'yang ingin tampil jelas.'],
        description: 'Mulai dari tujuan usaha dan materi yang sudah tersedia. Halaman, fitur, dan ruang lingkup dibahas sebelum pengerjaan.',
        highlights: [
          'Landing page dan profil usaha',
          'Tampilan responsif untuk ponsel dan desktop',
          'Tautan WhatsApp atau formulir kontak',
        ],
        note: 'Ruang lingkup disepakati sebelum mulai.',
        action: 'Bicarakan website',
      },
      en: {
        number: '02',
        category: 'DIGITAL',
        label: 'WEBSITE BUILD',
        formValue: 'Website build',
        titleLines: ['A business website', 'that looks clear.'],
        description: 'Start with your business goal and the materials you already have. Pages, features, and scope are discussed before work begins.',
        highlights: [
          'Landing page and business profile',
          'Responsive layout for phone and desktop',
          'WhatsApp link or contact form',
        ],
        note: 'The scope is agreed before work starts.',
        action: 'Talk about the website',
      },
    },
  };

  function getServiceContent(key, lang = 'id') {
    const service = services[key];
    if (!service) return null;
    const content = service[lang] || service.id;
    return { ...content, titleLines: [...content.titleLines], highlights: [...content.highlights] };
  }

  const api = { getServiceContent };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ServiceContent = api;
})(typeof window === 'undefined' ? globalThis : window);
