/* ============================================================
   ZTECH ⚡(3.0) — Multi-page app: shared shell + page modules
   ============================================================ */
'use strict';

const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const P  = PORTFOLIO;
const PAGE = document.body.dataset.page || 'home';
const pageUrl = id => P.pages.find(p => p.id === id)?.url || '#';

/* ---------- SVG icon set ---------- */
const ICONS = {
  'map-pin': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  'graduation-cap': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
  'languages': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>',
  'clock': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  'mail': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
  'phone': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  'globe': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
  'code': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/></svg>',
  'palette': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
  'layout': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
  'monitor': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>',
  'server': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01"/><path d="M6 18h.01"/></svg>',
  'database': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>',
  'share': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
  'cpu': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>',
  'zap': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>',
  'shield': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>',
  'terminal': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m4 17 6-6-6-6"/><path d="M12 19h8"/></svg>',
  'pen-tool': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z"/><path d="m18 13-1.375-6.874a2.414 2.414 0 0 0-2.414-1.847H4.5a2 2 0 0 0-2 2v6.5a2 2 0 0 0 2 2h3"/><path d="M5 21h13"/></svg>',
  'sparkles': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
  'award': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/></svg>',
  'puzzle': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303.515.076.877.529 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.937-.558-1.013-1.073-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 1.998c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02Z"/></svg>',
  'users': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  'refresh': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg>',
  'message': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
  'external': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
  'github': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  'linkedin': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
  'twitter': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>',
  'dribbble': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.814zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.17zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.825 0-1.63.1-2.4.285zm10.335 3.483c-.218.29-1.935 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.38z"/></svg>',
  'behance': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zM3 11h3.584c2.508 0 2.906-3-.312-3H3v3zm3.391 3H3v3.016h3.341c3.055 0 2.868-3.016.05-3.016z"/></svg>',
  'whatsapp': '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>'
};
const SOCIAL_ICONS = { github: 'github', linkedin: 'linkedin', twitter: 'twitter', dribbble: 'dribbble', behance: 'behance', whatsapp: 'whatsapp' };

/* ---------- Theme ---------- */
function initTheme() {
  const saved = localStorage.getItem('theme') || 'dark';
  applyTheme(saved);
  $('#theme-toggle')?.addEventListener('click', () => {
    const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('theme', next);
  });
}
function applyTheme(t) {
  document.documentElement.classList.toggle('dark', t === 'dark');
  document.documentElement.classList.toggle('light', t === 'light');
  $('#theme-toggle')?.setAttribute('aria-pressed', String(t === 'dark'));
}

/* ---------- Shared shell: header, drawer, footer ---------- */
function renderShell() {
  const navLinks = P.pages.map(p =>
    `<a href="${p.url}" data-page="${p.id}" class="${p.id === PAGE ? 'active' : ''}">${p.label}</a>`).join('');

  document.title = `${P.site.name} — ${P.pages.find(p => p.id === PAGE)?.label || 'Home'}`;

  // Inject header if placeholder exists
  const headerHost = $('#site-header');
  if (headerHost) {
    headerHost.innerHTML = `
      <div class="container nav-inner">
        <a href="index.html" class="brand" aria-label="zTech home">
          <img src="assets/logo.png" alt="zTech Logo" class="brand-logo" />
          <span class="brand-text">zTech<span class="accent">⚡</span>(3.0)</span>
        </a>
        <nav class="nav-links" aria-label="Primary">${navLinks}</nav>
        <div class="nav-actions">
          <button id="theme-toggle" class="icon-btn" aria-label="Toggle dark/light mode" aria-pressed="true">
            <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
            <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          </button>
          <a href="contact.html" class="btn btn-primary btn-sm nav-cta">Work With Us</a>
          <button id="hamburger" class="icon-btn hamburger" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-drawer">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>`;
  }

  const drawer = $('#mobile-drawer');
  if (drawer) {
    drawer.innerHTML = `
      <div class="drawer-header">
        <img src="assets/logo.png" alt="zTech Logo" class="brand-logo" />
        <span class="brand-text">zTech<span class="accent">⚡</span>(3.0)</span>
        <button id="drawer-close" class="icon-btn" aria-label="Close menu">✕</button>
      </div>
      <nav class="drawer-links" aria-label="Mobile">${navLinks}</nav>
      <a href="contact.html" class="btn btn-primary drawer-cta">Work With Us</a>`;
  }
  const overlay = $('#drawer-overlay');
  if (overlay && !overlay.dataset.bound) {
    overlay.dataset.bound = '1';
    overlay.addEventListener('click', closeDrawer);
  }

  const footer = $('#site-footer');
  if (footer) {
    footer.innerHTML = `
      <div class="container footer-inner">
        <div class="footer-brand">
          <img src="assets/logo.png" alt="zTech Logo" class="brand-logo" />
          <span class="brand-text">zTech<span class="accent">⚡</span>(3.0)</span>
          <p class="footer-tagline">${P.hero.summary.split('.')[0]}.</p>
          <div class="availability-badge"><span class="pulse-dot"></span> ${P.site.availability}</div>
        </div>
        <div class="footer-col">
          <h4>Quick Links</h4>
          <nav aria-label="Footer">${P.pages.map(p => `<a href="${p.url}">${p.label}</a>`).join('')}<a href="${P.site.portfolioUrl}" target="_blank" rel="noopener">Portfolio ↗</a></nav>
        </div>
        <div class="footer-col">
          <h4>Our Services</h4>
          <nav aria-label="Services">${P.services.items.slice(0,6).map(sv => `<a href="services.html">${sv.title}</a>`).join('')}</nav>
        </div>
        <div class="footer-col">
          <h4>Contact Us</h4>
          <div class="footer-contact">
            <p>${P.site.email}<br>${P.site.phone}<br>${P.site.phone2}<br>${P.site.location}</p>
            <div class="footer-socials">${socialHtml()}</div>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© <span id="year"></span> ${P.site.name}</p>
      </div>`;
    $('#year').textContent = new Date().getFullYear();
  }
}
function socialHtml() {
  return Object.entries(P.site.social).map(([k, url]) =>
    `<a href="${url}" target="_blank" rel="noopener noreferrer" class="social-icon" aria-label="${k}">${ICONS[SOCIAL_ICONS[k]]}</a>`).join('') +
    `<a href="https://wa.me/${P.site.whatsapp}" target="_blank" rel="noopener noreferrer" class="social-icon" aria-label="WhatsApp">${ICONS.whatsapp}</a>`;
}

/* ---------- Drawer ---------- */
function initDrawer() {
  const drawer = $('#mobile-drawer'), ham = $('#hamburger');
  if (!drawer || !ham) return;
  const open = () => { drawer.classList.add('open'); $('#drawer-overlay').hidden = false; ham.classList.add('open'); ham.setAttribute('aria-expanded', 'true'); document.body.style.overflow = 'hidden'; };
  const close = () => { drawer.classList.remove('open'); $('#drawer-overlay').hidden = true; ham.classList.remove('open'); ham.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; };
  ham.addEventListener('click', () => drawer.classList.contains('open') ? close() : open());
  $('#drawer-close').addEventListener('click', close);
  $$('#drawer-links a, .drawer-cta', drawer).forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}
function closeDrawer() {
  $('#mobile-drawer')?.classList.remove('open');
  const o = $('#drawer-overlay'); if (o) o.hidden = true;
  $('#hamburger')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ---------- Scroll effects ---------- */
function initScrollEffects() {
  const navbar = $('#navbar'), progress = $('#scroll-progress'), btt = $('#back-to-top');
  const onScroll = () => {
    const y = window.scrollY;
    navbar?.classList.toggle('scrolled', y > 30);
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    btt?.classList.toggle('show', y > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  btt?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------- Reveal on scroll ---------- */
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  $$('.reveal').forEach(el => io.observe(el));
}

/* ---------- Modal & toast ---------- */
let lastFocus;
function openModal(html) {
  lastFocus = document.activeElement;
  $('#modal-body').innerHTML = html;
  $('#modal-overlay').hidden = false;
  document.body.style.overflow = 'hidden';
  $('#modal-close')?.focus();
}
function closeModal() {
  $('#modal-overlay').hidden = true;
  document.body.style.overflow = '';
  lastFocus?.focus?.();
}
function initModal() {
  $('#modal-close')?.addEventListener('click', closeModal);
  $('#modal-overlay')?.addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#modal-overlay') && !$('#modal-overlay').hidden) closeModal(); });
}
let toastTimer;
function toast(msg) {
  const t = $('#toast'); if (!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}
function copyText(text, label = 'Copied to clipboard!') {
  navigator.clipboard?.writeText(text).then(() => toast(label)).catch(() => toast('Copy failed — select manually.'));
}

/* ---------- Counter animation ---------- */
function initCounters() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, target = +el.dataset.target, suffix = el.dataset.suffix || '';
      const dur = 1400, t0 = performance.now();
      const step = t => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  $$('.metric-value[data-target]').forEach(el => io.observe(el));
}

/* ---------- Typing effect ---------- */
function initTyping(el, words) {
  if (!el) return;
  let ri = 0, ci = 0, del = false;
  const tick = () => {
    const w = words[ri];
    el.textContent = w.slice(0, ci) + (ci === w.length && !del ? '...' : '');
    let d = del ? 45 : 85;
    if (!del && ci === w.length) { d = 1600; del = true; }
    else if (del && ci === 0) { del = false; ri = (ri + 1) % words.length; d = 400; }
    else ci += del ? -1 : 1;
    setTimeout(tick, d);
  };
  tick();
}

/* ============================================================
   PAGE MODULES
   ============================================================ */
function pageHome() {
  $('#hero-summary') && ($('#hero-summary').textContent = P.hero.summary);
  $('#availability-text') && ($('#availability-text').textContent = P.site.availability);
  $('#hero-socials') && ($('#hero-socials').innerHTML = socialHtml());
  initTyping($('#typing-sub'), P.hero.roles);

  // Pillars
  const pg = $('#pillars');
  if (pg) pg.innerHTML = P.pillars.map((p, i) => `
    <a href="${p.link}" class="pillar-card glass reveal d${i+1}">
      <div class="service-icon">${ICONS[p.icon] || ICONS.code}</div>
      <h3>${p.title}</h3><p>${p.desc}</p>
      <span class="service-link">${p.linkLabel} →</span>
    </a>`).join('');

  // Featured projects (first 3)
  const fg = $('#featured-projects');
  if (fg) {
    fg.innerHTML = P.projects.items.slice(0, 3).map(p => `
      <article class="project-card reveal">
        <div class="project-thumb" style="background: linear-gradient(135deg, ${p.color}cc, ${p.color}55)">
          ${p.img ? `<img src="${p.img}" alt="${p.title}" loading="lazy">` : `<span class="project-cat-badge">${p.category}</span>${p.title.split(' ').map(w => w[0]).join('').slice(0, 2)}`}
          <span class="project-cat-badge">${p.category}</span>${p.demo?'<span class="demo-badge">Demo</span>' : ''}
        </div>
        <div class="project-body">
          <h3>${p.title}</h3><p>${p.desc}</p>
          <div class="tech-tags">${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
          <div class="project-actions">
            ${p.live !== '#' ? `<a href="${p.live}" target="_blank" rel="noopener" class="link-btn">${ICONS.external} Live</a>` : ''}
            <a href="projects.html" class="link-btn case-study">Case Study →</a>
          </div>
        </div>
      </article>`).join('');
  }

  // Metrics + testimonials strip
  const mg = $('#home-metrics');
  if (mg) mg.innerHTML = P.about.metrics.map((m, i) => `
    <div class="metric-card reveal d${i+1}">
      <div class="metric-value" data-target="${m.value}" data-suffix="${m.suffix}">0${m.suffix}</div>
      <div class="metric-label">${m.label}</div>
    </div>`).join('');
  initCounters();

  const tg = $('#home-testimonials');
  if (tg) tg.innerHTML = P.testimonials.slice(0, 3).map(t => `
    <div class="t-card">
      <div class="t-stars">${'★'.repeat(t.rating)}</div>
      <p class="t-quote">"${t.quote}"</p>
      <div class="t-person">
        <div class="t-avatar" style="background: linear-gradient(135deg, ${t.color}, ${t.color}88)">${t.initials}</div>
        <div><div class="t-name">${t.name}</div><div class="t-role">${t.role} · ${t.org}</div></div>
      </div>
    </div>`).join('');
}

function pageAbout() {
  $('#about-bio') && ($('#about-bio').innerHTML = P.about.bio.map(p => `<p>${p}</p>`).join(''));

  const dg = $('#about-details');
  if (dg) dg.innerHTML = P.about.details.map(d => `
    <div class="detail-item">
      ${ICONS[d.icon] || ICONS.globe}
      <div><div class="d-label">${d.label}</div>
      <div class="d-value">${d.href ? `<a href="${d.href}" target="_blank" rel="noopener">${d.value}</a>` : d.value}</div></div>
      ${d.copyable ? `<button class="copy-btn" data-copy="${d.value}">Copy</button>` : ''}
    </div>`).join('');
  $$('.copy-btn', dg).forEach(b => b.addEventListener('click', () => copyText(b.dataset.copy, 'Email copied!')));

  const mg = $('#about-metrics');
  if (mg) mg.innerHTML = P.about.metrics.map((m, i) => `
    <div class="metric-card reveal d${i+1}">
      <div class="metric-value" data-target="${m.value}" data-suffix="${m.suffix}">0${m.suffix}</div>
      <div class="metric-label">${m.label}</div>
    </div>`).join('');
  initCounters();

  const vg = $('#values-grid');
  if (vg) vg.innerHTML = P.about.values.map(v => `
    <div class="soft-card reveal">
      ${ICONS[v.icon]}<h4>${v.title}</h4><p>${v.desc}</p>
    </div>`).join('');
}

let skillFilter = 'All';
function pageSkills() {
  const fg = $('#skills-filters');
  if (!fg) return;
  fg.innerHTML = P.skills.filters.map(c =>
    `<button role="tab" class="${c === skillFilter ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('');
  $$('#skills-filters button').forEach(b => b.addEventListener('click', () => {
    skillFilter = b.dataset.cat;
    $$('#skills-filters button').forEach(x => x.classList.toggle('active', x === b));
    renderSkills();
  }));
  renderSkills();
}
function renderSkills() {
  const wrap = $('#skills-groups');
  const groups = Object.entries(P.skills.groups)
    .filter(([name]) => skillFilter === 'All' || name === skillFilter);
  wrap.innerHTML = groups.map(([name, g], gi) => `
    <div class="skill-group reveal">
      <div class="skill-group-head">
        <h3>${name}</h3><p>${g.desc}</p>
      </div>
      <div class="skills-grid">
        ${g.items.map(s => `
          <div class="skill-card" title="${s.note || s.name}">
            <div class="skill-card-top">
              <div class="skill-icon">${ICONS[s.icon] || ICONS.code}</div>
              <div><h4>${s.name}</h4><div class="skill-exp">${s.note || ''}</div></div>
            </div>
            <div class="skill-bar"><div class="skill-bar-fill" data-level="${s.level}"></div></div>
            <div class="skill-pct">${s.level}%</div>
          </div>`).join('')}
      </div>
    </div>`).join('');
  requestAnimationFrame(() => requestAnimationFrame(() => {
    $$('.skill-bar-fill').forEach(b => b.style.width = b.dataset.level + '%');
  }));
  initReveal();
}

function pageServices() {
  // Process steps
  const pg = $('#process-steps');
  if (pg) pg.innerHTML = P.services.process.map(s => `
    <div class="process-step reveal">
      <div class="process-num">${s.step}</div>
      <h4>${s.title}</h4><p>${s.desc}</p>
    </div>`).join('');

  const sg = $('#services-grid');
  if (sg) sg.innerHTML = P.services.items.map(s => `
    <div class="service-card reveal">
      <div class="service-icon">${ICONS[s.icon] || ICONS.code}</div>
      <h3>${s.title}</h3>
      <p class="service-desc">${s.desc}</p>
      <div class="service-problem"><strong>The problem:</strong> ${s.problem}</div>
      <ul class="service-benefits">${s.benefits.map(b => `<li>${b}</li>`).join('')}</ul>
      <div class="service-audience"><strong>Best for:</strong> ${s.audience}</div>
      <details class="service-scope"><summary>Scope & deliverables</summary><ul class="service-deliverables">${s.scope.map(d => `<li>${d}</li>`).join('')}</ul></details>
      <a href="contact.html?service=${encodeURIComponent(s.title)}" class="service-link">${s.cta} →</a>
    </div>`).join('');
}

let projFilter = 'All', projQuery = '';
function pageProjects() {
  const fg = $('#project-filters');
  if (fg) {
    fg.innerHTML = P.projects.filters.map(c =>
      `<button role="tab" class="${c === projFilter ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('');
    $$('#project-filters button').forEach(b => b.addEventListener('click', () => {
      projFilter = b.dataset.cat;
      $$('#project-filters button').forEach(x => x.classList.toggle('active', x === b));
      renderProjects();
    }));
  }
  const search = $('#project-search');
  if (search) search.addEventListener('input', e => { projQuery = e.target.value.toLowerCase(); renderProjects(); });
  renderProjects();
}
function renderProjects() {
  const items = P.projects.items.filter(p =>
    (projFilter === 'All' || p.category === projFilter) &&
    (!projQuery || (p.title + ' ' + p.desc + ' ' + p.tech.join(' ')).toLowerCase().includes(projQuery)));
  const grid = $('#projects-grid'), nr = $('#no-results');
  if (nr) nr.hidden = items.length > 0;
  if (!grid) return;
  grid.innerHTML = items.map(p => {
    const idx = P.projects.items.indexOf(p);
    return `
    <article class="project-card reveal visible">
      <div class="project-thumb" style="background: linear-gradient(135deg, ${p.color}cc, ${p.color}55)">
        ${p.img ? `<img src="${p.img}" alt="${p.title}" loading="lazy">` : `<span class="project-cat-badge">${p.category}</span>${p.title.split(' ').map(w => w[0]).join('').slice(0, 2)}`}
        <span class="project-cat-badge">${p.category}</span>${p.demo?'<span class="demo-badge">Demo</span>' : ''}
      </div>
      <div class="project-body">
        <h3>${p.title}</h3><p>${p.desc}</p>
        <div class="tech-tags">${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
        <div class="project-actions">
          ${p.live !== '#' ? `<a href="${p.live}" target="_blank" rel="noopener" class="link-btn">${ICONS.external} Live Demo</a>` : ''}
          <button class="link-btn case-study" data-case="${idx}">Case Study</button>
        </div>
      </div>
    </article>`;
  }).join('');
  $$('#projects-grid [data-case]').forEach(b => b.addEventListener('click', () => openCaseStudy(+b.dataset.case)));
}
function openCaseStudy(idx) {
  const p = P.projects.items[idx], cs = p.caseStudy;
  openModal(`
    <h3 id="modal-title">${p.title}</h3>
    <div class="case-meta">
      <span class="tech-tag">${p.category}</span>
      ${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
    </div>
    <h4>Problem</h4><p>${cs.problem}</p>
    <h4>Solution Architecture</h4><p>${cs.architecture}</p>
    <h4>Key Features</h4><ul>${cs.features.map(f => `<li>${f}</li>`).join('')}</ul>
    <h4>Challenges Overcome</h4><p>${cs.challenges}</p>
    <h4>Outcome</h4><p><strong style="color:var(--green)">${cs.outcome}</strong></p>
    <div class="modal-actions">
      ${p.live !== '#' ? `<a href="${p.live}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">${ICONS.external} Live Demo</a>` : ''}
      <a href="contact.html?service=${encodeURIComponent(p.title)}" class="btn btn-ghost btn-sm">Request Similar Work</a>
    </div>`);
}

function pageInsights() {
  const posts = (typeof INSIGHTS !== 'undefined' ? INSIGHTS : P.insights).posts;
  const bg = $('#blog-grid');
  if (!bg) return;
  const idx = parseInt(new URLSearchParams(location.search).get('post') || '-1', 10);

  if (idx >= 0 && posts[idx]) {
    const p = posts[idx];
    const related = posts.map((x, i) => ({x, i})).filter(o => o.i !== idx).slice(0, 3);
    const shareUrl = encodeURIComponent(location.href);
    bg.innerHTML = `
      <article class="article-full reveal visible">
        <a href="insights.html" class="link-btn" style="margin-bottom:1.5rem">← All articles</a>
        <div class="blog-meta"><span class="blog-cat">${p.category}</span>${(p.tags||[]).map(t=>`<span class="blog-tag">${t}</span>`).join('')}<span>${p.date}</span><span>·</span><span>${p.readTime}</span></div>
        <h1 class="article-title">${p.title}</h1>
        <p class="article-intro">${p.intro}</p>
        ${p.sections.map(s => `<h2>${s.h}</h2>${s.p.map(par => `<p>${par}</p>`).join('')}`).join('')}
        <div class="share-row">
          <span>Share:</span>
          <a class="share-btn" href="https://twitter.com/intent/tweet?url=${shareUrl}&text=${encodeURIComponent(p.title)}" target="_blank" rel="noopener">X / Twitter</a>
          <a class="share-btn" href="https://www.facebook.com/sharer/sharer.php?u=${shareUrl}" target="_blank" rel="noopener">Facebook</a>
          <a class="share-btn" href="https://wa.me/?text=${encodeURIComponent(p.title + ' ' + location.href)}" target="_blank" rel="noopener">WhatsApp</a>
          <button class="share-btn" id="copy-link">Copy Link</button>
        </div>
        <h3 style="margin-top:2.5rem">Related articles</h3>
        <div class="related-grid">${related.map(o => `
          <a href="insights.html?post=${o.i}" class="blog-card">
            <div class="blog-meta"><span class="blog-cat">${o.x.category}</span><span>${o.x.readTime}</span></div>
            <h4>${o.x.title}</h4><p>${o.x.excerpt}</p>
          </a>`).join('')}</div>
        <div style="margin-top:2rem"><a href="contact.html" class="btn btn-primary btn-sm">Discuss this topic with us →</a></div>
      </article>`;
    $('#copy-link')?.addEventListener('click', () => copyText(location.href, 'Link copied!'));
  } else {
    bg.innerHTML = posts.map((p, i) => `
      <a href="insights.html?post=${i}" class="blog-card reveal">
        <div class="blog-meta"><span class="blog-cat">${p.category}</span><span>${p.date}</span><span>·</span><span>${p.readTime}</span></div>
        ${p.tags ? `<div class="blog-tags">${p.tags.map(t=>`<span class="blog-tag">${t}</span>`).join('')}</div>` : ''}
        <h3>${p.title}</h3><p>${p.excerpt}</p>
        <span class="blog-read">Read Article →</span>
      </a>`).join('');
  }
}

/* ---------- Contact page ---------- */
function pageContact() {
  const cg = $('#contact-cards');
  if (cg) cg.innerHTML = P.contact.channels.map(c => `
    <div class="contact-item">
      <div class="ci-icon">${ICONS[c.icon] || ICONS.globe}</div>
      <div style="flex:1"><div class="ci-label">${c.label}</div>
        <div class="ci-value">${c.href ? `<a href="${c.href}" target="_blank" rel="noopener">${c.value}</a>` : c.value}</div></div>
      ${c.copyable ? `<button class="copy-btn" data-copy="${c.value}">Copy</button>` : ''}
    </div>`).join('');
  $$('#contact-cards .copy-btn').forEach(b => b.addEventListener('click', () => copyText(b.dataset.copy, 'Copied!')));

  const sel = $('#f-service');
  if (sel) {
    sel.innerHTML = '<option value="">Select a service…</option>' +
      P.contact.formServices.map(s => `<option value="${s}">${s}</option>`).join('');
    const pre = new URLSearchParams(location.search).get('service');
    if (pre) sel.value = pre;
  }
  const bud = $('#f-budget');
  if (bud) bud.innerHTML = '<option value="">Select…</option>' +
    P.contact.budgets.map(b => `<option value="${b}">${b}</option>`).join('');

  const form = $('#contact-form');
  if (!form) return;
  const fields = { name: $('#f-name'), email: $('#f-email'), phone: $('#f-phone'), service: $('#f-service'), message: $('#f-details') };
  const rules = {
    name: v => v.trim().length >= 2 ? '' : 'Please enter your full name (min 2 characters).',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Please enter a valid email address.',
    phone: v => v.trim().length >= 9 ? '' : 'Please enter a valid phone number.',
    service: v => v !== '' ? '' : 'Please select a service.',
    message: v => v.trim().length >= 10 ? '' : 'Please provide project details (min 10 characters).'
  };
  Object.entries(fields).forEach(([key, el]) => {
    if (!el) return;
    const check = () => {
      const err = rules[key](el.value);
      const g = el.closest('.form-group');
      g.classList.toggle('invalid', !!err && el.dataset.touched === '1');
      g.classList.toggle('valid', !err && el.value !== '');
      g.querySelector('.error-msg').textContent = el.dataset.touched === '1' ? (err || '') : '';
      return !err;
    };
    el.addEventListener('blur', () => { el.dataset.touched = '1'; check(); });
    el.addEventListener('input', check);
    el.addEventListener('change', check);
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    Object.values(fields).forEach(el => el && (el.dataset.touched = '1'));
    const valid = Object.entries(fields).every(([k, el]) => el && !rules[k](el.value));
    const status = $('#form-status');
    if (!valid) { status.textContent = 'Please fix the highlighted fields.'; status.className = 'form-status error'; return; }
    const btn = $('#submit-btn'), spinner = $('.btn-spinner', btn), label = $('.btn-label', btn);
    btn.disabled = true; spinner.hidden = false; label.textContent = 'Sending…';
    status.textContent = '';
    setTimeout(() => {
      btn.disabled = false; spinner.hidden = true; label.textContent = 'Send Inquiry';
      status.textContent = '✓ Inquiry sent! Our team will respond within 24 hours.';
      status.className = 'form-status success';
      form.reset();
      Object.values(fields).forEach(el => { if (el) { el.dataset.touched = ''; el.closest('.form-group').classList.remove('valid', 'invalid'); } });
      toast('Inquiry sent successfully!');
    }, 1600);
  });
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderShell();
  initTheme();
  initDrawer();
  initScrollEffects();
  initModal();
  ({ home: pageHome, about: () => { pageAbout(); pageSkills(); }, services: pageServices,
     projects: pageProjects, insights: pageInsights,
     contact: pageContact })[PAGE]?.();
  initReveal();
});
