(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.getElementById('petals');
  if (canvas && !reduce) {
    const ctx = canvas.getContext('2d');
    let w, h, petals = [];
    const resize = () => {
      w = canvas.width = innerWidth * devicePixelRatio;
      h = canvas.height = innerHeight * devicePixelRatio;
      canvas.style.width = innerWidth + 'px';
      canvas.style.height = innerHeight + 'px';
      const count = Math.min(90, Math.max(34, Math.floor(innerWidth / 16)));
      petals = Array.from({length: count}, () => ({
        x: Math.random() * w, y: Math.random() * h,
        s: (4 + Math.random() * 7) * devicePixelRatio,
        vy: (.25 + Math.random() * .8) * devicePixelRatio,
        vx: (-.35 + Math.random() * .7) * devicePixelRatio,
        r: Math.random() * Math.PI, vr: (-.012 + Math.random() * .024),
        a: .12 + Math.random() * .38
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of petals) {
        p.y += p.vy; p.x += p.vx + Math.sin(p.y / 90) * .35 * devicePixelRatio; p.r += p.vr;
        if (p.y > h + 30) { p.y = -30; p.x = Math.random() * w; }
        if (p.x < -30) p.x = w + 30; if (p.x > w + 30) p.x = -30;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = `rgba(255,122,184,${p.a})`;
        ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * .48, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(draw);
    };
    resize(); addEventListener('resize', resize, {passive: true}); draw();
  }

  /* Blog cards: posts.json is treated as untrusted stored content.
     Everything renders through DOM creation and textContent, never
     markup strings, and URLs pass an allowlist before they reach href/src:
     same-origin paths for links and images, https only for external
     links. javascript:, data:, vbscript:, protocol-relative URLs,
     backslashes, control characters, and encoded traversal are rejected. */
  const text = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
  const safeUrl = (value, base, allowExternal) => {
    if (typeof value !== 'string') return null;
    const raw = value.trim();
    if (!raw || raw.length > 2048) return null;
    if (/[\u0000-\u0020\u007f\\]/.test(raw)) return null;
    if (raw.startsWith('//')) return null;
    if (/%2e|%5c/i.test(raw)) return null;
    const scheme = raw.match(/^([a-z][a-z0-9+.-]*):/i);
    try {
      if (scheme) {
        if (!allowExternal || scheme[1].toLowerCase() !== 'https') return null;
        const ext = new URL(raw);
        return ext.protocol === 'https:' ? ext.href : null;
      }
      const url = new URL((base || '') + raw, location.href);
      if (url.origin !== location.origin) return null;
      if (!/^https?:$/.test(url.protocol)) return null;
      return url.href;
    } catch {
      return null;
    }
  };
  const notice = message => {
    const div = document.createElement('div');
    div.className = 'notice';
    div.textContent = message;
    return div;
  };
  const postCard = (p, base) => {
    const href = safeUrl(p && p.url, base, true);
    if (!href) return null;
    const card = document.createElement('a');
    card.className = 'post';
    card.href = href;
    if (new URL(href).origin !== location.origin) {
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
    }
    const imgSrc = safeUrl(p.image, base, false);
    if (imgSrc) {
      const img = document.createElement('img');
      img.src = imgSrc;
      img.alt = text(p.imageAlt, 300);
      img.loading = 'lazy';
      card.appendChild(img);
    }
    const meta = document.createElement('div');
    meta.className = 'meta';
    const time = document.createElement('time');
    const date = text(p.date, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      time.dateTime = date;
      time.textContent = date;
    }
    const title = document.createElement('h3');
    title.textContent = text(p.title, 200) || 'Untitled';
    const excerpt = document.createElement('p');
    excerpt.textContent = text(p.excerpt, 500);
    meta.append(time, title, excerpt);
    card.appendChild(meta);
    return card;
  };
  document.querySelectorAll('[data-posts]').forEach(async el => {
    const src = safeUrl(el.getAttribute('data-posts'), '', false);
    const base = el.getAttribute('data-base') || '';
    const limit = Number(el.getAttribute('data-limit') || 0);
    if (!src || /[^a-z0-9/_.-]/i.test(base)) {
      el.replaceChildren(notice('Blog feed is warming up. Open the blog index in a moment.'));
      return;
    }
    try {
      const res = await fetch(src, {cache: 'no-cache', credentials: 'same-origin'});
      if (!res.ok) throw new Error('posts unavailable');
      const data = await res.json();
      if (!Array.isArray(data)) throw new Error('posts unavailable');
      let posts = data.filter(p => p && typeof p === 'object');
      posts.sort((a, b) => text(b.date, 10).localeCompare(text(a.date, 10)));
      if (limit > 0) posts = posts.slice(0, limit);
      const cards = posts.map(p => postCard(p, base)).filter(Boolean);
      el.replaceChildren(...(cards.length ? cards : [notice('No posts yet. First transmission soon.')]));
    } catch {
      el.replaceChildren(notice('Blog feed is warming up. Open the blog index in a moment.'));
    }
  });

  /* In-page scroll invitations (Enter the Dojo). */
  document.querySelectorAll('[data-scroll-to]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.getElementById(a.getAttribute('data-scroll-to'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block: 'start'});
    });
  });
})();
