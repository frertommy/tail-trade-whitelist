/* ============================================================================
   TAIL.TRADE — Whitelist site · shared runtime
   Injects identical chrome on every page (background, header+nav, footer,
   connect modal, toast) so the 3 pages stay perfectly consistent. Each page
   only ships its <main class="page"> content + a page script. Exposes window.Tail.
   ========================================================================== */
(function () {
  const LOGO = `<svg viewBox="0 0 117 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.9868 13C17.9868 15.2091 19.7763 17 21.9839 17H23.9824V18H21.9839C19.7763 18 17.9868 19.7909 17.9868 22V24H16.9875V22C16.9875 19.7909 15.198 18 12.9905 18H10.9919V17H12.9905C15.198 17 16.9875 15.2091 16.9875 13V3H17.9868V13Z"/><path d="M6.99486 2C6.99486 4.20914 8.78441 6 10.9919 6H12.9905V7H10.9919C8.78441 7 6.99486 8.79086 6.99486 11V21H5.9956V11C5.9956 8.79086 4.20605 7 1.99853 7H0V6H1.99853C4.20605 6 5.9956 4.20914 5.9956 2V0H6.99486V2Z"/><path d="M40.2985 8.3916H37.4442V17.0996H36.0692V8.3916H33.2158V7.09961H40.2985V8.3916Z"/><path clip-rule="evenodd" d="M46.5234 7.1709L49.5291 17.0996H48.0604L48.0389 17.0283L47.3471 14.6641H43.2993L42.6074 17.0283L42.5859 17.0996H41.1173L44.1219 7.1709L44.1434 7.09961H46.502L46.5234 7.1709ZM43.6789 13.3721H46.9665L45.3319 7.80371H45.3144L43.6789 13.3721Z" fill-rule="evenodd"/><path d="M57.0948 8.3916H54.5761V15.8076H57.0948V17.0996H50.6835V15.8076H53.2012V8.3916H50.6835V7.09961H57.0948V8.3916Z"/><path d="M60.6664 15.8076H65.7866V17.0996H59.2914V7.09961H60.6664V15.8076Z"/><path d="M83.1284 8.3916H80.274V17.0996H78.8991V8.3916H76.0457V7.09961H83.1284V8.3916Z"/><path clip-rule="evenodd" d="M88.559 7.09961C89.0707 7.09965 89.5209 7.17585 89.9076 7.33008C90.2911 7.47398 90.6121 7.67228 90.8659 7.92578C91.1285 8.17882 91.3239 8.47658 91.4504 8.81738C91.5853 9.14627 91.6524 9.49424 91.6524 9.86035V10.2803C91.6524 10.6638 91.5436 11.0443 91.3314 11.4209C91.1334 11.788 90.8277 12.0703 90.4209 12.2725V12.2979C90.6806 12.3551 90.8935 12.4708 91.0532 12.6494C91.2333 12.8509 91.3167 13.1298 91.3167 13.4717V17.0996H89.9417V13.7236C89.9417 13.4954 89.8883 13.3358 89.7973 13.2295C89.7136 13.1317 89.5545 13.0684 89.286 13.0684H86.336V17.0996H84.961V7.09961H88.559ZM86.336 11.7764H88.4185C89.0694 11.7764 89.5308 11.6378 89.8217 11.3809C90.1211 11.1153 90.2774 10.726 90.2774 10.1963V9.94434C90.2774 9.47408 90.1229 9.10551 89.8198 8.82812L89.8178 8.82617C89.5269 8.54356 89.0674 8.3916 88.4185 8.3916H86.336V11.7764Z" fill-rule="evenodd"/><path clip-rule="evenodd" d="M97.9193 7.1709L100.925 17.0996H99.4562L99.4348 17.0283L98.7429 14.6641H94.6951L94.0032 17.0283L93.9818 17.0996H92.5131L95.5177 7.1709L95.5392 7.09961H97.8978L97.9193 7.1709ZM95.0747 13.3721H98.3623L96.7278 7.80371H96.7102L95.0747 13.3721Z" fill-rule="evenodd"/><path clip-rule="evenodd" d="M105.243 7.09961C106.469 7.09964 107.386 7.39218 107.972 7.99805C108.558 8.60362 108.84 9.55905 108.84 10.8398V13.3604C108.84 14.641 108.558 15.5956 107.972 16.2012C107.386 16.8073 106.469 17.0996 105.243 17.0996H101.925V15.7939H102.764V8.3916H101.925V7.09961H105.243ZM104.139 15.8076H105.075C105.498 15.8076 105.857 15.7665 106.153 15.6855C106.457 15.6052 106.703 15.4725 106.894 15.29C107.084 15.0993 107.225 14.8453 107.315 14.5234C107.414 14.1974 107.465 13.7836 107.465 13.2764V10.9238C107.465 10.4166 107.414 10.0028 107.316 9.67969C107.225 9.35685 107.085 9.10117 106.894 8.9248C106.702 8.73157 106.457 8.59473 106.154 8.51465C105.858 8.4337 105.498 8.39162 105.075 8.3916H104.139V15.8076Z" fill-rule="evenodd"/><path d="M116.916 8.3916H112.16V11.4404H116.832V12.7324H112.16V15.8076H117V17.0996H110.785V7.09961H116.916V8.3916Z"/></svg>`;
  const MARK = `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.9868 13C17.9868 15.2091 19.7763 17 21.9839 17H23.9824V18H21.9839C19.7763 18 17.9868 19.7909 17.9868 22V24H16.9875V22C16.9875 19.7909 15.198 18 12.9905 18H10.9919V17H12.9905C15.198 17 16.9875 15.2091 16.9875 13V3H17.9868V13Z"/><path d="M6.99486 2C6.99486 4.20914 8.78441 6 10.9919 6H12.9905V7H10.9919C8.78441 7 6.99486 8.79086 6.99486 11V21H5.9956V11C5.9956 8.79086 4.20605 7 1.99853 7H0V6H1.99853C4.20605 6 5.9956 4.20914 5.9956 2V0H6.99486V2Z"/></svg>`;
  const I_GOOGLE = `<svg viewBox="0 0 24 24" fill="none"><path d="M21.6 12.227c0-.709-.064-1.39-.182-2.045H12v3.868h5.382a4.6 4.6 0 0 1-1.996 3.018v2.51h3.232c1.891-1.742 2.982-4.305 2.982-7.35Z" fill="#4285F4"/><path d="M12 22c2.7 0 4.964-.895 6.618-2.422l-3.232-2.51c-.895.6-2.04.955-3.386.955-2.605 0-4.81-1.76-5.596-4.123H3.064v2.59A9.996 9.996 0 0 0 12 22Z" fill="#34A853"/><path d="M6.404 13.9A5.999 5.999 0 0 1 6.09 12c0-.659.114-1.3.314-1.9V7.51H3.064A9.996 9.996 0 0 0 2 12c0 1.614.386 3.14 1.064 4.49l3.34-2.59Z" fill="#FBBC05"/><path d="M12 5.977c1.468 0 2.786.505 3.823 1.496l2.868-2.868C16.96 2.99 14.696 2 12 2A9.996 9.996 0 0 0 3.064 7.51l3.34 2.59C7.19 7.737 9.395 5.977 12 5.977Z" fill="#EA4335"/></svg>`;
  const I_WALLET = `<svg viewBox="0 0 24 24" fill="none" stroke="#B2ED68" stroke-width="1.7"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 9h18M16 13.5h2.5"/></svg>`;
  const PAGES = [['join', 'Join', 'index.html'], ['spot', 'Your Spot', 'spot.html'], ['invite', 'Invite', 'invite.html']];
  const page = document.body.dataset.page || 'join';

  /* tiny element factory used throughout chrome injection */
  function el(tag, cls) { const n = document.createElement(tag); if (cls) n.className = cls; return n; }

  /* ── inject chrome ────────────────────────────────────────────── */
  const bg = el('div', 'bg'); bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = `<canvas id="bgGrid"></canvas><div class="bg-aurora"></div>`;
  const grain = el('div', 'bg-grain'); grain.setAttribute('aria-hidden', 'true');
  document.body.prepend(grain); document.body.prepend(bg);

  const hdr = el('header', 'hdr'); hdr.id = 'hdr';
  hdr.innerHTML = `
    <a class="hdr-logo" href="index.html" aria-label="TAIL.TRADE">${LOGO}</a>
    <nav class="hdr-nav" id="nav">
      ${PAGES.map(([id, label, href]) => `<a data-page="${id}" href="${href}"${id === page ? ' class="active"' : ''}>${label}</a>`).join('')}
      <span class="hdr-ink" id="ink"></span>
    </nav>
    <div class="hdr-right">
      <span class="badge"><span class="dot"></span>Whitelist Open</span>
      <button class="btn btn-lime btn-sm" data-action="join">Join Whitelist</button>
    </div>
    <button class="hdr-burger" id="burger" aria-label="Menu">☰</button>`;
  document.body.appendChild(hdr);

  const ftr = el('footer', 'ftr');
  ftr.innerHTML = `
    <div class="ftr-in">
      <div class="ftr-logo">${LOGO}</div>
      <nav class="ftr-links">
        <a href="https://docs.tail.trade" target="_blank" rel="noopener">Docs</a>
        <a href="https://docs.tail.trade/" target="_blank" rel="noopener">Support</a>
        <a href="https://docs.tail.trade/terms_of_use" target="_blank" rel="noopener">Terms</a>
        <a href="https://docs.tail.trade/privacy" target="_blank" rel="noopener">Privacy</a>
      </nav>
      <div class="ftr-meta">Non-custodial settlement on Solana · Audited by Trail of Bits, OpenZeppelin, Halborn &amp; Sherlock.</div>
      <div class="ftr-tag"><span>© 2026 TAIL.TRADE · The First Perp for Sports.</span><span class="ftr-ver">WHITELIST v1.0</span></div>
    </div>`;
  document.body.appendChild(ftr);

  const modal = el('div', 'modal-root'); modal.id = 'connect'; modal.hidden = true;
  modal.innerHTML = `
    <div class="modal-scrim" data-action="close"></div>
    <div class="modal" role="dialog" aria-modal="true" aria-label="Join the whitelist">
      <button class="modal-x" data-action="close" aria-label="Close">✕</button>
      <div class="modal-head">${MARK}<span>TAIL.TRADE</span></div>
      <h3 class="modal-title">Join the whitelist</h3>
      <p class="modal-sub">Reserve your spot. Long your conviction.</p>
      <form class="modal-form" id="joinForm">
        <input type="email" placeholder="you@email.com" aria-label="Email" required />
        <button class="btn btn-lime" type="submit">Continue →</button>
      </form>
      <div class="modal-or"><span>or</span></div>
      <div class="modal-methods">
        <button class="m-btn" data-action="connect">${I_GOOGLE} Continue with Google</button>
        <button class="m-btn" data-action="connect">${I_WALLET} Connect Wallet</button>
      </div>
      <div class="modal-foot">🛡 Protected by Privy</div>
    </div>`;
  document.body.appendChild(modal);

  const toast = el('div', 'toast'); toast.id = 'toast';
  document.body.appendChild(toast);

  /* ── nav: spring underline + scrolled state + burger ──────────── */
  const nav = hdr.querySelector('#nav'), ink = hdr.querySelector('#ink');
  function moveInk(target) {
    const a = target || nav.querySelector('a.active'); if (!a) { ink.style.opacity = 0; return; }
    ink.style.left = a.offsetLeft + 'px'; ink.style.width = a.offsetWidth + 'px'; ink.style.opacity = 1;
  }
  nav.querySelectorAll('a').forEach(a => a.addEventListener('mouseenter', () => moveInk(a)));
  nav.addEventListener('mouseleave', () => moveInk());
  setTimeout(() => moveInk(), 60); addEventListener('resize', () => moveInk());

  const onScroll = () => hdr.classList.toggle('scrolled', scrollY > 12);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  hdr.querySelector('#burger').addEventListener('click', () => hdr.classList.toggle('nav-open'));

  /* ── connect modal ────────────────────────────────────────────── */
  function openConnect() { modal.hidden = false; document.body.style.overflow = 'hidden'; setTimeout(() => modal.querySelector('input')?.focus(), 80); }
  function closeConnect() { modal.hidden = true; document.body.style.overflow = ''; }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-action]'); if (!t) return;
    const act = t.dataset.action;
    if (act === 'join') { e.preventDefault(); openConnect(); }
    else if (act === 'close') closeConnect();
    else if (act === 'connect') { e.preventDefault(); goJoined(); }
  });
  modal.querySelector('#joinForm').addEventListener('submit', (e) => { e.preventDefault(); goJoined(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeConnect(); });
  function goJoined() {
    closeConnect();
    try { sessionStorage.setItem('tail_joined', '1'); } catch (_) {}
    if (page === 'spot') { location.reload(); }
    else { location.href = 'spot.html'; }
  }

  /* ── animated grid background (lime dot-matrix with a drifting glow) ── */
  (function grid() {
    const cv = bg.querySelector('#bgGrid'); if (!cv) return;
    const ctx = cv.getContext('2d'); let W, H, dpr, t = 0, raf, running = true;
    const GAP = 38, R = 1.1;
    function size() { dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      // drifting focal point
      const fx = W * (0.5 + 0.32 * Math.sin(t * 0.00018)), fy = H * (0.42 + 0.3 * Math.cos(t * 0.00013));
      for (let y = GAP; y < H; y += GAP) {
        for (let x = GAP; x < W; x += GAP) {
          const dx = x - fx, dy = y - fy, d = Math.sqrt(dx * dx + dy * dy);
          const glow = Math.max(0, 1 - d / 360);
          const tw = 0.5 + 0.5 * Math.sin(t * 0.001 + x * 0.05 + y * 0.04);
          const a = 0.05 + glow * 0.5 * tw;
          ctx.beginPath(); ctx.arc(x, y, R + glow * 1.6, 0, 7);
          ctx.fillStyle = `rgba(178,237,104,${a})`; ctx.fill();
        }
      }
      t += 16; if (running) raf = requestAnimationFrame(draw);
    }
    size(); draw(); addEventListener('resize', size);
    document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) raf = requestAnimationFrame(draw); else cancelAnimationFrame(raf); });
  })();

  /* ── reveal-on-scroll (premium staggered entrance) ────────────── */
  const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  function bindReveals(root = document) { root.querySelectorAll('.reveal:not(.in)').forEach(elm => io.observe(elm)); }
  bindReveals();

  /* ── utilities exposed to pages ───────────────────────────────── */
  window.Tail = {
    MARK, LOGO,
    toast(msg, ok = true) {
      toast.innerHTML = (ok ? '<span class="ok">✓</span>' : '') + `<span>${msg}</span>`;
      toast.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => toast.classList.remove('show'), 2400);
    },
    copy(text, msg = 'Copied to clipboard') {
      const done = () => this.toast(msg);
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done).catch(() => fallback());
      else fallback();
      function fallback() { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (_) {} ta.remove(); done(); }
    },
    openConnect, closeConnect, bindReveals,
    joined() { try { return sessionStorage.getItem('tail_joined') === '1'; } catch (_) { return false; } },
    // springy count-up for stat numbers
    countTo(node, to, { dur = 1400, dp = 0, prefix = '', suffix = '', commas = true } = {}) {
      const from = 0, start = performance.now(), ease = (x) => 1 - Math.pow(1 - x, 3);
      const fmt = (v) => { let s = v.toFixed(dp); if (commas) s = (+s).toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp }); return prefix + s + suffix; };
      (function step(now) { const p = Math.min(1, (now - start) / dur), v = from + (to - from) * ease(p); node.textContent = fmt(v); if (p < 1) requestAnimationFrame(step); })(start);
    },
  };
})();
