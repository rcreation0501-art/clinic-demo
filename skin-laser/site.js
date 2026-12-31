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
    ['face', 'Anti-ageing care', 'Fine lines, fillers and face lifting', '1785861485926-93a13556d656', '50% 45%'],
    ['laser', 'Tattoo and mole removal', 'Checked by the doctor first', '1598300195998-364bf445842c', '55% 50%', 1],
    ['face', 'Permanent makeup', 'Brows and lips', '1785860945533-918a531bcdeb', '45% 50%'],
    ['skin', 'Red light care', 'After a session or on its own', '1798437713031-31332f1642c2', '45% 50%', 1],
    ['hair', 'Hair check-up', 'Know the cause before you treat it', '1785860333038-5c6dce348544', '50% 35%'],
  ];
  const kinds = { all: 'All', skin: 'Skin', laser: 'Laser', hair: 'Hair', face: 'Face' }; let kind = 'all';
  const treat = () => {
    $('chips').innerHTML = Object.entries(kinds).map(([k, v]) => `<button type="button" data-k="${k}" aria-pressed="${k === kind}">${v}</button>`).join('');
    $('treat').className = 'treat ' + (kind === 'all' ? 'all' : '');
    $('treat').innerHTML = T.filter((t) => kind === 'all' || t[0] === kind).map((t) => `<button type="button" class="${t[5] ? 'big' : ''}" data-chat="${t[1]}"><img loading="lazy" src="https://images.unsplash.com/photo-${t[3]}?w=${t[5] ? 1000 : 700}&q=78&auto=format" alt="" style="object-position:${t[4]}"><span><b>${t[1]}</b><small>${t[2]}</small><em>Book this</em></span></button>`).join('');
  };
  $('chips').onclick = (e) => { const b = e.target.closest('[data-k]'); if (b) { kind = b.dataset.k; treat(); $('chips').querySelector('[aria-pressed=true]').focus(); } };
  treat();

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
  pop.addEventListener('close', () => { pop.querySelector('iframe')?.remove(); document.documentElement.style.overflow = ''; });
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-go]'); if (g) { $(g.dataset.go).scrollIntoView(); return; }
    const c = e.target.closest('[data-chat]'); if (!c) return;
    pop.querySelector('iframe')?.remove(); pop.append(frame(c.dataset.chat)); document.documentElement.style.overflow = 'hidden'; pop.showModal();
  });
})();
