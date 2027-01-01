/* Sample skin, laser and hair clinic site. ?clinic=<name>&lang=en|bn|hi. Booking panel = ../ (clinic_app). Sends and saves nothing. */
(() => {
  const $ = (i) => document.getElementById(i), P = new URLSearchParams(location.search), name = (P.get('clinic') || '').trim().slice(0, 40) || 'Your Skin Clinic';
  const known = /^e?epiderma/i.test(name) ? { hours: 'Open 10 am to 8 pm', hours2: 'All seven days', addr: 'C-2/2, 1st Floor, 2nd Street, Doctor\u2019s Colony, beside SmartBazar, City Centre, Durgapur 713216', map: 'Epiderma Cosmetology Laser Clinic City Centre Durgapur' } : { hours: 'Clinic timings', hours2: 'Your days and hours come here', addr: 'Your address, phone number and Google map come here.' };
  document.title = name + ': skin, laser and hair clinic (sample)';
  document.querySelectorAll('[data-name]').forEach((e) => { e.textContent = name; });
  $('hours').textContent = known.hours; $('hours2').textContent = known.hours2; $('addr').textContent = known.addr;
  if (known.map) { const a = document.createElement('a'); a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(known.map); a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open in Google Maps'; $('map').append(a); }

  const T = [
    ['laser', 'Laser hair reduction', 'Face, arms, legs and full body', '1785861433534-8cd4c7b994fa', '50% 40%', 1],
    ['skin', 'Acne marks and scars', 'Microneedling and laser care', '1761819920857-7edc5e808fd3', '50% 50%'],
    ['skin', 'Pigmentation', 'Melasma, freckles and dull skin', '1713085085470-fba013d67e65', '65% 50%'],
    ['hair', 'Hair loss and transplant', 'PRP, transplant and hair patch', '1785860420936-b4f8bb4de5e1', '50% 42%'],
    ['face', 'Anti-ageing care', 'Fine lines, fillers and face lifting', '1785861485926-93a13556d656', '85% 45%'],
    ['laser', 'Tattoo and mole removal', 'Checked by the doctor first', '1598300195998-364bf445842c', '55% 50%', 1],
    ['face', 'Permanent makeup', 'Brows and lips', '1785860945533-918a531bcdeb', '45% 50%'],
    ['skin', 'Red light care', 'After a session or on its own', '1798437713031-31332f1642c2', '45% 50%', 1],
    ['hair', 'Hair check-up', 'Know the cause before you treat it', '1785860333038-5c6dce348544', '50% 35%'],
  ];
  const kinds = { all: 'All', skin: 'Skin', laser: 'Laser', hair: 'Hair', face: 'Face' }; let kind = 'all';
  /* written part beside the photos: heading, lead, three points, button, booking name */
  const about = {
    skin: ['Skin care that starts with a proper look', 'Marks, patches and dull skin can have different causes. The doctor looks at your skin first, then suggests what suits it.', [['At the first visit', 'A close look at your skin and a short talk about its history'], ['Your plan', 'The treatment, the number of sessions and the gap, explained before you start'], ['Good to bring', 'Names or photos of the creams and medicines you use now']], 'Book a skin visit', 'Skin visit'],
    laser: ['Laser visits, planned around your week', 'Every area of skin is different. The doctor checks it first, then you get your session dates together.', [['At the first visit', 'The area is checked and your questions are answered'], ['Before a session', 'Clear instructions on shaving, sun and creams'], ['During a session', 'Eye protection for you and for the staff']], 'Book a laser visit', 'Laser visit'],
    hair: ['Find the cause before you choose a treatment', 'Hair fall can have many reasons. A scalp check comes first, so you do not pay for something you may not need.', [['At the first visit', 'A scalp check and a talk about health, diet and family history'], ['Your options', 'PRP, transplant or a hair patch, only if the doctor finds it suitable'], ['Good to bring', 'Recent blood reports and an older photo of your hair']], 'Book a hair visit', 'Hair visit'],
    face: ['Small changes, talked through first', 'Say what you would like to change and what you want to keep. Nothing begins until you are comfortable with the plan.', [['At the first visit', 'The doctor looks at your face and listens to what you want'], ['For permanent makeup', 'Shape and shade are agreed with you before it starts'], ['Your decision', 'Ask anything, go home and decide in your own time']], 'Book a face visit', 'Face visit'],
  };
  const treat = () => {
    $('chips').innerHTML = Object.entries(kinds).map(([k, v]) => `<button type="button" data-k="${k}" aria-pressed="${k === kind}">${v}</button>`).join('');
    $('treat').className = 'treat ' + (kind === 'all' ? 'all' : 'split');
    $('treat').innerHTML = T.filter((t) => kind === 'all' || t[0] === kind).map((t) => `<button type="button" class="${t[5] ? 'big' : ''}" data-chat="${t[1]}"><img loading="lazy" src="https://images.unsplash.com/photo-${t[3]}?w=${t[5] ? 1000 : 700}&q=78&auto=format" alt="" style="object-position:${t[4]}"><span><b>${t[1]}</b><small>${t[2]}</small><em>Book this</em></span></button>`).join('');
    if (about[kind]) { const [h, lead, points, label, want] = about[kind]; $('treat').innerHTML = `<div class="blocks n${$('treat').children.length}">${$('treat').innerHTML}</div><div class="about"><h3>${h}</h3><p>${lead}</p><dl>${points.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><button type="button" class="btn" data-chat="${want}">${label}</button></div>`; }
  };
  $('chips').onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) { kind = b.dataset.k; treat(); $('chips').querySelector('[aria-pressed=true]').focus(); } };
  treat();

  /* top section: photo, heading and booking button move through the treatments */
  const H = [
    ['Red light care', 'Red light care, on its own or after a session', 'Choose a day that suits you and get a reminder before it.', '1761819921158-c3fa28f39bf0', '55% 22%', 16],
    ['Laser hair reduction', 'Book your skin, laser or hair visit tonight', 'Choose the treatment, the day and the time from your phone, even when the clinic is closed.', '1785861775561-c6db7da314a0', '50% 30%', 12],
    ['Acne marks and scars', 'Acne marks and scars, cared for in steps', 'See the doctor first, then get the dates of every session together.', '', '', 24],
    ['Pigmentation', 'Pigmentation care planned for your skin', 'Melasma, freckles or dull skin. Pick a time and show it to the doctor.', '', '', 16],
    ['Hair check-up', 'Losing hair? Start with the cause', 'Book a hair check first. PRP or transplant is decided after that.', '1512663150964-d8f43c899f76', '50% 30%', 26],
    ['Permanent makeup', 'Permanent makeup for brows and lips', 'Talk about the shape and shade first, then pick your day.', '', '', 34],
  ].map((s) => ({ name: s[0], head: s[1], sub: s[2], t: T.find((t) => t[1] === s[0]), pic: s[3], pos: s[4], shift: s[5] || 0 }));
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches; let at = 0, asked = 0, miss = 0, held = still;
  H.forEach((s, i) => { if (i) { [['hh', s.head], ['hp', s.sub]].forEach(([id, x]) => { const e = document.createElement('span'); e.textContent = x; $(id).append(e); }); } else s.img = $('hf').querySelector('img'); });
  $('hs').innerHTML = H.map((s, i) => `<button type="button" data-s="${i}" aria-label="${s.name}" aria-pressed="${!i}"></button>`).join('');
  const photo = (i) => { const s = H[i]; if (!s.img) { s.img = new Image(); s.img.alt = s.name; s.img.style.objectPosition = s.pos || s.t[4]; s.img.style.setProperty('--s', s.shift + '%'); s.img.src = 'https://images.unsplash.com/photo-' + (s.pic || s.t[3]) + '?w=' + (innerWidth < 760 ? 1100 : 2200) + '&q=78&auto=format'; $('hf').prepend(s.img); } return s.img.decode(); };
  let runs = [];
  const move = (e, from, to) => { if (e && !still) runs.push(e.animate([{ transform: `translateX(${from}px)`, visibility: 'visible' }, { transform: `translateX(${to}px)`, visibility: 'visible' }], { duration: 750, easing: 'cubic-bezier(.6,0,.2,1)' })); };
  const slide = async (i, way = 1) => {
    const mine = ++asked; try { await photo(i); } catch { if (H[i].img) { H[i].img.remove(); H[i].img = null; } miss++; return; }
    if (mine !== asked) return; const old = at; at = i; miss = 0; if (old === i) return;
    runs.forEach((a) => a.cancel()); runs = [];
    H.forEach((s, k) => { s.img?.classList.toggle('on', k === i); $('hh').children[k].classList.toggle('on', k === i); $('hp').children[k].classList.toggle('on', k === i); $('hs').children[k].setAttribute('aria-pressed', k === i); });
    $('hn').textContent = H[i].name; $('hb').dataset.chat = H[i].name; photo((i + 1) % H.length).catch(() => {});
    const pw = $('hf').offsetWidth * way, tw = pw;
    move(H[old].img, 0, -pw); move(H[i].img, pw, 0); ['hh', 'hp'].forEach((id) => { move($(id).children[old], 0, -tw); move($(id).children[i], tw, 0); });
  };
  const label = () => { $('hold').textContent = held ? 'Play' : 'Pause'; }; label();
  $('hold').onclick = () => { held = !held; label(); if (!held) slide((at + 1) % H.length); };
  $('hs').onclick = (e) => { const b = e.target.closest('[data-s]'); if (b) { held = true; label(); const i = +b.dataset.s; slide(i, i < at ? -1 : 1); } };
  const top = $('hf').parentElement; let x0 = null; top.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  top.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - x0; if (x0 === null || Math.abs(d) < 45) return; x0 = null; held = true; label(); const way = d < 0 ? 1 : -1; slide((at + way + H.length) % H.length, way); });
  const tick = async () => { if (!(held || document.hidden || document.querySelector('dialog[open]') || $('hf').closest('.hero').getBoundingClientRect().bottom < 80)) await slide((at + 1 + miss) % H.length); setTimeout(tick, 3000); };
  setTimeout(tick, 2000);
  if (!still) addEventListener("load", async () => { for (let i = 1; i < H.length; i++) await photo(i).catch(() => {}); });

  let weeks = 5;
  const dates = () => {
    $('gap').innerHTML = [4, 5, 6].map((n) => `<button type="button" data-w="${n}" aria-pressed="${n === weeks}">Every ${n} weeks</button>`).join('');
    const d0 = new Date(); d0.setDate(d0.getDate() + 2); if (d0.getDay() === 0) d0.setDate(d0.getDate() + 1);
    $('dates').innerHTML = [0, 1, 2, 3, 4, 5].map((i) => { const d = new Date(d0); d.setDate(d.getDate() + i * weeks * 7); return `<li><span>Session ${i + 1}</span><b>${d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</b></li>`; }).join('');
  };
  $('gap').onclick = (e) => { const b = e.target.closest('[data-w]'); if (b) { weeks = +b.dataset.w; dates(); $('gap').querySelector('[aria-pressed=true]').focus(); } };
  dates();

  /* booking panel, same one as the Aarogyam sample */
  const L = { en: 'English', bn: 'বাংলা', hi: 'हिन्दी' }; let lang = L[P.get('lang')] ? P.get('lang') : 'en';
  const frame = (service) => { const f = document.createElement('iframe'); f.title = 'Booking sample: patient and clinic side by side'; f.src = '../?' + new URLSearchParams({ embed: 1, type: 'skin', name, lang, ...(service ? { service } : {}) }); return f; };
  let inline;
  const panel = () => { inline = frame(); inline.loading = 'lazy'; $('panel').replaceChildren(inline); $('lang').innerHTML = Object.entries(L).map(([k, v]) => `<button type="button" lang="${k}" data-l="${k}" aria-pressed="${k === lang}">${v}</button>`).join(''); };
  $('lang').onclick = (e) => { const b = e.target.closest('[data-l]'); if (b) { lang = b.dataset.l; panel(); $('lang').querySelector('[aria-pressed=true]').focus({ preventScroll: true }); } };
  panel();
  addEventListener('message', (e) => { const h = e.source === inline.contentWindow && e.origin === location.origin && Number(e.data && e.data.clinicPanel); if (h > 300 && h < 4000) inline.style.height = h + 'px'; });
  const pop = document.createElement('dialog'); pop.className = 'pop'; pop.setAttribute('aria-label', 'Booking sample'); pop.innerHTML = '<div class="pbar"><strong></strong><button type="button">Close</button></div>'; document.body.append(pop);
  pop.querySelector('strong').textContent = 'Booking at ' + name; pop.querySelector('button').onclick = () => pop.close();
  pop.addEventListener('close', () => { if (pop.open) return; pop.querySelector('iframe')?.remove(); document.documentElement.style.overflow = ''; });
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-go]'); if (g) { $(g.dataset.go).scrollIntoView(); return; }
    const c = e.target.closest('[data-chat]'); if (!c) return;
    pop.querySelector('iframe')?.remove(); pop.append(frame(c.dataset.chat)); document.documentElement.style.overflow = 'hidden'; pop.showModal();
  });
})();
