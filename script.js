(() => {
      let saved;
      try { saved = localStorage.getItem('tisha-theme'); } catch (_) {}
      const theme = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      document.documentElement.dataset.theme = theme;
    })();

const root = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const themeText = document.getElementById('themeText');
    const themeIcon = document.getElementById('themeIcon');
    const toast = document.getElementById('toast');
    let toastTimer;

    function syncThemeControl() {
      const dark = root.dataset.theme === 'dark';
      themeText.textContent = dark ? 'Light mode' : 'Dark mode';
      themeToggle.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
      themeIcon.innerHTML = dark
        ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>'
        : '<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>';
    }
    syncThemeControl();
    themeToggle.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('tisha-theme', next); } catch (_) {}
      syncThemeControl();
    });

    function showToast(message) {
      toast.textContent = message;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
    }

    document.getElementById('saveContact').addEventListener('click', () => {
      const contact = [
        'BEGIN:VCARD', 'VERSION:3.0', 'N:Jhabak;Tisha;;;', 'FN:Tisha Jhabak',
        'TITLE:Software Development Engineer | AI Software Engineer | Backend Engineer',
        'EMAIL;TYPE=INTERNET:tishajhabak22@gmail.com', 'END:VCARD', ''
      ].join('\r\n');
      const blob = new Blob([contact], { type: 'text/vcard;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Tisha-Jhabak.vcf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    document.getElementById('copyEmail').addEventListener('click', async () => {
      const email = 'tishajhabak22@gmail.com';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const field = document.createElement('textarea');
          field.value = email;
          field.setAttribute('readonly', '');
          field.style.position = 'fixed';
          field.style.opacity = '0';
          document.body.appendChild(field);
          field.select();
          const copied = document.execCommand('copy');
          field.remove();
          if (!copied) throw new Error('Copy command failed');
        }
        showToast('Email copied to clipboard');
      } catch (_) {
        showToast(`Email: ${email}`);
      }
    });
