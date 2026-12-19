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

    function toggleTheme() {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('tisha-theme', next); } catch (_) {}
      syncThemeControl();
    }

    themeToggle.addEventListener('click', toggleTheme);
    const projectsToggle = document.getElementById('projectsToggle');
    const projectToggleState = document.getElementById('projectToggleState');
    const projectPanel = document.getElementById('projectPanel');
    const featuredSection = projectsToggle.closest('.featured');
    let projectPanelSettleTimer;

    function settleProjectPanel() {
      clearTimeout(projectPanelSettleTimer);
      const expanded = projectsToggle.getAttribute('aria-expanded') === 'true';
      projectPanel.style.visibility = expanded ? 'visible' : 'hidden';
      projectPanel.inert = !expanded;
      projectPanel.setAttribute('aria-hidden', String(!expanded));
    }

    projectPanel.addEventListener('transitionend', event => {
      if (event.target === projectPanel && event.propertyName === 'grid-template-rows') settleProjectPanel();
    });

    projectsToggle.addEventListener('click', () => {
      const expanded = projectsToggle.getAttribute('aria-expanded') === 'true';
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      clearTimeout(projectPanelSettleTimer);

      projectsToggle.setAttribute('aria-expanded', String(!expanded));
      projectToggleState.textContent = expanded ? 'Show' : 'Hide';
      featuredSection.classList.toggle('is-collapsed', expanded);

      if (!expanded) {
        projectPanel.style.visibility = 'visible';
        projectPanel.inert = false;
        projectPanel.setAttribute('aria-hidden', 'false');
      }

      if (reduceMotion) {
        settleProjectPanel();
      } else {
        projectPanelSettleTimer = setTimeout(settleProjectPanel, 360);
      }
    });

    window.addEventListener('keydown', event => {
      if (event.key.toLowerCase() !== 't' || event.repeat || event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target;
      if (target instanceof Element && target.closest('input, textarea, select, [contenteditable="true"], [role="textbox"]')) return;
      event.preventDefault();
      toggleTheme();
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

    async function copyEmail(email) {
      if (navigator.clipboard?.writeText && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          return true;
        } catch (_) {
          // Fall through to the legacy method if the Clipboard API is unavailable.
        }
      }

      let field;
      try {
        field = document.createElement('textarea');
        field.value = email;
        field.setAttribute('readonly', '');
        field.setAttribute('aria-hidden', 'true');
        field.tabIndex = -1;
        field.style.position = 'fixed';
        field.style.left = '-9999px';
        field.style.top = '0';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        return document.execCommand('copy');
      } catch (_) {
        return false;
      } finally {
        field?.remove();
      }
    }

    document.getElementById('copyEmail').addEventListener('click', async () => {
      const email = 'tishajhabak22@gmail.com';
      const copied = await copyEmail(email);
      showToast(copied ? 'Email copied to clipboard' : `Could not copy email. Copy it manually: ${email}`);
    });
