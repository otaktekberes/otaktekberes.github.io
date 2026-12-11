const CONTACT_WHATSAPP = '6282128043450'; // Nomor WhatsApp bisnis dengan kode negara, hanya angka.

const root = document.documentElement;
const LANG = root.lang === 'en' ? 'en' : 'id';
const isEnglish = LANG === 'en';
const themeToggle = document.querySelector('[data-theme-toggle]');
function setTheme(theme, persist = false) {
  const isDark = theme === 'dark';
  root.dataset.theme = isDark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark ? '#171a16' : '#f4f1e8');
  themeToggle?.setAttribute('aria-pressed', String(isDark));
  themeToggle?.setAttribute('aria-label', isDark ? (isEnglish ? 'Turn off dark mode' : 'Aktifkan mode normal') : (isEnglish ? 'Turn on dark mode' : 'Aktifkan mode gelap'));
  const label = themeToggle?.querySelector('[data-theme-label]');
  if (label) label.textContent = isDark ? (isEnglish ? 'Theme: dark' : 'Tema: gelap') : (isEnglish ? 'Theme: light' : 'Tema: normal');
  if (persist) {
    try { localStorage.setItem('otaktek_beres-theme', isDark ? 'dark' : 'light'); } catch {}
  }
}
let initialTheme = 'light';
try {
  const savedTheme = localStorage.getItem('otaktek_beres-theme') ?? localStorage.getItem('otakatik_beres-theme');
  initialTheme = savedTheme === 'dark' ? 'dark' : 'light';
} catch {}
setTheme(initialTheme);
themeToggle?.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true));

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');
menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? (isEnglish ? 'Close menu' : 'Tutup menu') : (isEnglish ? 'Open menu' : 'Buka menu'));
  navigation?.classList.toggle('is-open', !isOpen);
});
navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', isEnglish ? 'Open menu' : 'Buka menu');
  navigation.classList.remove('is-open');
}));
document.querySelectorAll('[data-select-service]').forEach((link) => link.addEventListener('click', () => {
  const select = document.querySelector('#service-choice');
  if (select) {
    select.value = link.dataset.selectService;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }
}));

const serviceTabs = [...document.querySelectorAll('[data-service-tab]')];
const servicePanel = document.querySelector('#service-panel');
function activateServiceTab(key, moveFocus = false) {
  const content = window.ServiceContent?.getServiceContent(key, LANG);
  const activeTab = serviceTabs.find((tab) => tab.dataset.serviceTab === key);
  if (!content || !activeTab || !servicePanel) return;

  serviceTabs.forEach((tab) => {
    const isActive = tab === activeTab;
    tab.setAttribute('aria-selected', String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
    tab.classList.toggle('is-active', isActive);
  });
  servicePanel.setAttribute('aria-labelledby', activeTab.id);
  document.querySelector('#service-category').textContent = `${content.number} / ${content.category}`;
  document.querySelector('#service-active-index').textContent = content.number;
  const title = document.querySelector('#service-title');
  const emphasized = document.createElement('em');
  emphasized.textContent = content.titleLines[1];
  title.replaceChildren(document.createTextNode(content.titleLines[0]), document.createElement('br'), emphasized);
  document.querySelector('#service-description').textContent = content.description;
  document.querySelector('#service-highlights').replaceChildren(...content.highlights.map((text) => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  }));
  document.querySelector('#service-note').textContent = content.note;
  const action = document.querySelector('#service-action');
  const arrow = action.querySelector('svg')?.cloneNode(true);
  action.replaceChildren(document.createTextNode(`${content.action} `), ...(arrow ? [arrow] : []));
  action.dataset.selectService = content.formValue;
  servicePanel.classList.remove('is-entering');
  void servicePanel.offsetWidth;
  servicePanel.classList.add('is-entering');
  if (moveFocus) activeTab.focus();
}
serviceTabs.forEach((tab) => {
  tab.addEventListener('click', () => activateServiceTab(tab.dataset.serviceTab));
  tab.addEventListener('keydown', (event) => {
    const currentIndex = serviceTabs.indexOf(tab);
    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % serviceTabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + serviceTabs.length) % serviceTabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = serviceTabs.length - 1;
    else return;
    event.preventDefault();
    const nextTab = serviceTabs[nextIndex];
    activateServiceTab(nextTab.dataset.serviceTab, true);
  });
});
const initialService = serviceTabs.find((tab) => tab.getAttribute('aria-selected') === 'true');
if (initialService) activateServiceTab(initialService.dataset.serviceTab);
document.querySelectorAll('[data-service-jump]').forEach((link) => {
  link.addEventListener('click', () => activateServiceTab(link.dataset.serviceJump));
});

const inquiryForm = document.querySelector('#inquiry-form');
const formStatus = document.querySelector('#form-status');
const serviceChoice = document.querySelector('#service-choice');
const detailsField = document.querySelector('#customer-details');
const serviceHint = document.querySelector('#service-form-hint');
const serviceGuidance = isEnglish ? {
  'Laptop service': {
    placeholder: 'Example: laptop runs hot, shuts down suddenly, or needs an SSD upgrade.',
    hint: 'Mention the symptoms, when they started, and the laptop model if known.',
  },
  'Website build': {
    placeholder: 'Example: business profile, service pages, and a WhatsApp contact button.',
    hint: 'Describe the type of business, the website goal, and the features you need.',
  },
  'Not sure': {
    placeholder: 'Describe your problem or goal; we will map it together.',
    hint: "That's fine if you are not sure yet. Start with your need.",
  },
} : {
  'Servis laptop': {
    placeholder: 'Contoh: laptop cepat panas, mati mendadak, atau perlu upgrade SSD.',
    hint: 'Sebutkan gejala, kapan mulai terjadi, dan model laptop jika diketahui.',
  },
  'Pembuatan website': {
    placeholder: 'Contoh: profil usaha, halaman layanan, dan tombol kontak WhatsApp.',
    hint: 'Ceritakan jenis usaha, tujuan website, dan fitur yang dibutuhkan.',
  },
  'Belum yakin': {
    placeholder: 'Ceritakan kendala atau tujuan Anda; kita petakan bersama.',
    hint: 'Tidak apa-apa belum tahu layanannya. Mulai dari kebutuhan Anda saja.',
  },
};
function updateServiceGuidance() {
  const guidance = serviceGuidance[serviceChoice?.value];
  if (guidance) {
    if (detailsField) detailsField.placeholder = guidance.placeholder;
    if (serviceHint) serviceHint.textContent = guidance.hint;
  } else {
    if (detailsField) detailsField.placeholder = isEnglish ? 'Laptop symptoms or a description of the website you need' : 'Gejala laptop atau gambaran website yang dibutuhkan';
    if (serviceHint) serviceHint.textContent = isEnglish ? 'Choose a service to see what you should prepare.' : 'Pilih layanan untuk melihat info yang sebaiknya disiapkan.';
  }
}
serviceChoice?.addEventListener('change', updateServiceGuidance);

const requiredFields = inquiryForm ? [...inquiryForm.querySelectorAll('[required]')] : [];
const progressTrack = document.querySelector('#form-progress');
const progressBar = document.querySelector('#form-progress-bar');
const progressText = document.querySelector('#form-progress-text');
function updateFormProgress() {
  if (!window.FormUtils || !progressTrack) return;
  const { count, total, percent } = window.FormUtils.getCompletion(requiredFields.map((field) => field.value));
  progressTrack.setAttribute('aria-valuemax', String(total));
  progressTrack.setAttribute('aria-valuenow', String(count));
  if (progressBar) progressBar.style.width = `${percent}%`;
  if (progressText) progressText.textContent = `${count}/${total} ${isEnglish ? 'complete' : 'lengkap'}`;
}
requiredFields.forEach((field) => {
  field.addEventListener('input', updateFormProgress);
  field.addEventListener('change', updateFormProgress);
});
updateFormProgress();
inquiryForm?.addEventListener('reset', () => {
  window.setTimeout(() => {
    updateServiceGuidance();
    updateFormProgress();
  }, 0);
});

inquiryForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!inquiryForm.reportValidity()) return;
  const data = new FormData(inquiryForm);
  const url = window.FormUtils?.buildWhatsAppUrl(CONTACT_WHATSAPP, Object.fromEntries(data.entries()));
  if (!url) {
    formStatus.textContent = isEnglish ? 'WhatsApp number is not valid. Check CONTACT_WHATSAPP in static/teknoberes.js.' : 'Nomor WhatsApp belum valid. Periksa CONTACT_WHATSAPP di static/teknoberes.js.';
    formStatus.className = 'form-status is-error';
    return;
  }
  window.open(url, '_blank', 'noopener,noreferrer');
  formStatus.textContent = isEnglish ? 'WhatsApp message prepared in a new tab.' : 'Pesan WhatsApp sudah disiapkan di tab baru.';
  formStatus.className = 'form-status is-success';
});

// Motion is progressive enhancement: content stays visible without observer support.
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

  document.querySelectorAll('.hero-copy, .hero-index, .service-tab, .service-panel, .process-step, .faq-list details, .contact-copy, .contact-form').forEach((element) => {
    element.dataset.reveal = 'pending';
    revealObserver.observe(element);
  });

  const navLinks = [...(navigation?.querySelectorAll('a[href^="#"]') ?? [])];
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if (navLinks.length && observedSections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      const active = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!active) return;
      navLinks.forEach((link) => {
        if (link.getAttribute('href') === `#${active.target.id}`) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }, { threshold: [0.15, 0.35, 0.6], rootMargin: '-18% 0px -60% 0px' });
    observedSections.forEach((section) => sectionObserver.observe(section));
  }
}

document.querySelectorAll('.faq-list details').forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    document.querySelectorAll('.faq-list details[open]').forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

