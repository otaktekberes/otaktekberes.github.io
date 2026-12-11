const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Buka menu' : 'Tutup menu');
  navigation?.classList.toggle('is-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Buka menu');
    navigation.classList.remove('is-open');
  });
});

const healthLabel = document.querySelector('[data-health]');
if (healthLabel) {
  fetch('/health', { headers: { Accept: 'text/plain' } })
    .then((response) => {
      if (!response.ok) throw new Error('Health check failed');
      return response.text();
    })
    .then((body) => {
      healthLabel.textContent = body.trim() === 'ok' ? 'runtime siap' : 'respons diterima';
    })
    .catch(() => {
      healthLabel.textContent = 'runtime lokal';
      document.querySelector('.live-indicator i')?.classList.add('is-offline');
    });
}

async function copyText(text, button, successLabel = 'TERSALIN') {
  const original = button.textContent;
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = successLabel;
  } catch {
    button.textContent = 'SALIN MANUAL';
  }
  window.setTimeout(() => { button.textContent = original; }, 1600);
}

document.querySelector('[data-copy]')?.addEventListener('click', (event) => {
  const code = document.querySelector('.code-window pre code')?.innerText ?? '';
  copyText(code, event.currentTarget, 'TERSALIN');
});

document.querySelector('[data-copy-command]')?.addEventListener('click', (event) => {
  copyText('cargo run', event.currentTarget, 'TERSALIN');
});
