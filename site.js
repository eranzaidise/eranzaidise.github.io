// Shared behavior for eranzaidise.com. Nothing a visitor marks is saved or sent.
(() => {
  const X = '<span class="bx"><svg viewBox="0 0 50 48" aria-hidden="true"><path d="M8 11C17 19 27 28 39 40"/><path d="M41 5C31 15 20 29 10 42"/></svg></span>';
  const all = (s, el = document) => [...el.querySelectorAll(s)];
  const mark = (b, group) => { for (const o of group) o.setAttribute('aria-pressed', o === b); };
  for (const b of all('.o button')) b.insertAdjacentHTML('afterbegin', X);

  // Questions that get a handwritten answer (Home)
  const asked = all('[data-ask]');
  for (const q of asked) {
    const out = q.querySelector('.a'), group = all('button', q);
    for (const b of group) b.addEventListener('click', () => {
      mark(b, group);
      out.innerHTML = b.dataset.a || out.dataset.a;
      if (asked.every(e => e.querySelector('[aria-pressed=true]'))) document.getElementById('thanks').hidden = false;
    });
  }

  // Semesters (Teaching)
  const sem = all('[data-sem]');
  for (const b of sem) b.addEventListener('click', () => pick(b));
  const pick = b => {
    mark(b, sem);
    for (const p of all('[data-panel]')) { p.hidden = p.dataset.panel !== b.dataset.sem; p.classList.add('new'); }
  };
  if (sem.length) pick(sem[0]);

  // Publications (Research)
  const find = document.getElementById('find');
  if (find) {
    const items = all('[data-topic]'), count = document.getElementById('count');
    const groups = ['topic', 'kind'].map(k => [k, all(`[data-pick-${k}]`)]);
    const run = () => {
      const q = find.value.trim().toLowerCase();
      const want = groups.map(([k, bs]) => [k, bs.find(b => b.getAttribute('aria-pressed') === 'true').getAttribute('data-pick-' + k)]);
      let n = 0;
      for (const it of items) {
        it.hidden = !(want.every(([k, v]) => v === 'all' || it.dataset[k].split(' ').includes(v)) && it.textContent.toLowerCase().includes(q));
        if (!it.hidden) n++;
      }
      count.textContent = n === items.length ? `All ${n} publications` : n ? `${n} publication${n === 1 ? '' : 's'} for you` : 'Nothing matches. Try another answer.';
    };
    for (const [, bs] of groups) for (const b of bs) b.addEventListener('click', () => { mark(b, bs); run(); });
    find.addEventListener('input', run);
    run();
  }

  // Contact: the address is put together only when someone asks for it
  const copy = document.getElementById('copy');
  if (copy) copy.addEventListener('click', async () => {
    const mail = ['eranz', 'wgalil.ac.il'].join('@');
    try { await navigator.clipboard.writeText(mail); copy.textContent = 'Copied'; }
    catch { copy.textContent = mail; }
    setTimeout(() => { copy.textContent = 'Copy my email'; }, 4000);
  });
})();
