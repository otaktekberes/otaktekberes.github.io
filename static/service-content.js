(function exposeServiceContent(root) {
  const services = {
    laptop: {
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
    website: {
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
  };

  function getServiceContent(key) {
    const service = services[key];
    if (!service) return null;
    return { ...service, titleLines: [...service.titleLines], highlights: [...service.highlights] };
  }

  const api = { getServiceContent };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ServiceContent = api;
})(typeof window === 'undefined' ? globalThis : window);
