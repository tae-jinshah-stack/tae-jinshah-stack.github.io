{
  const $ = (selector) => document.querySelector(selector);
  const { who, moods, any, budgetLabel, fits, picture, cities } = lovelu;
  const form = $('#picker');
  const result = $('#idea');
  const said = $('#idea-said');
  const list = $('#ideas');
  const another = $('#another');
  const near = { Outdoors: 'park', Culture: 'museum', Markets: 'food hall or public market', Dining: 'café', Entertainment: 'live show', Aquariums: 'aquarium' };
  const maps = (kind, query) => `https://www.google.com/maps/${kind}/?api=1&${kind === 'dir' ? 'destination' : 'query'}=${encodeURIComponent(query)}`;
  const link = (href, text, style = '') => `<a href="${href}"${style} target="_blank" rel="noopener">${text}</a>`;
  const count = (n) => `${n} ${n === 1 ? 'date' : 'dates'}`;
  const choice = (type, name, value, label, checked) => `<label><input type="${type}" name="${name}" value="${value}"${checked ? ' checked' : ''}><span>${label}</span></label>`;
  $('#who').innerHTML = Object.entries(who).map(([id, name], i) => choice('radio', 'who', id, name, !i)).join('');
  $('#moods').innerHTML = Object.entries(moods).map(([id, name]) => choice('checkbox', 'mood', id, name)).join('');
  $('#cities').innerHTML = cities.map((city, i) => `<label class="city"><input type="radio" name="city" value="${i}"${i ? '' : ' checked'}><span><img src="${picture(city.cover)}" alt="" loading="lazy" width="52" height="52"><b>${city.name}</b><small></small></span></label>`).join('')
    + '<label class="city"><input type="radio" name="city" value="any"><span><i aria-hidden="true">?</i><b>Surprise me</b><small></small></span></label>';
  const budget = form.elements.budget;
  budget.max = any;
  budget.value = any;

  const everywhere = cities.flatMap((city) => city.ideas);
  let matches = [];
  let shuffled = [];
  let turn = 0;
  const answers = () => {
    const data = new FormData(form);
    return { company: data.get('who'), wanted: data.getAll('mood'), stop: Number(data.get('budget')), city: cities[data.get('city')] };
  };
  const cost = (idea) => (idea.price === 0 ? 'Free' : idea.price === null ? 'Price varies' : `About $${idea.price} each`);
  const facts = (idea) => `${idea.where ?? idea.city.label} · ${cost(idea)}`;

  function shuffle() {
    shuffled = everywhere.map((idea) => [Math.random(), idea]).sort((a, b) => a[0] - b[0]).map(([, idea]) => idea);
  }
  function update() {
    const { wanted, stop, city } = answers();
    const fit = (idea) => fits(idea, wanted, stop);
    budget.setAttribute('aria-valuetext', budgetLabel(stop));
    budget.style.setProperty('--filled', `${(stop / any) * 100}%`);
    $('#budget-now').textContent = budgetLabel(stop);
    $('#less').disabled = stop === 0;
    $('#more').disabled = stop === any;
    form.querySelectorAll('.city').forEach((label, i) => {
      const n = (cities[i]?.ideas ?? everywhere).filter(fit).length;
      label.classList.toggle('empty', !n);
      label.querySelector('small').textContent = n ? count(n) : 'None yet';
    });
    matches = (city?.ideas ?? shuffled).filter(fit);
    turn = 0;
    $('#ideas-title').textContent = city ? `Dates in ${city.name}` : 'Dates all over the US';
    $('#ideas-count').textContent = matches.length ? `${count(matches.length)} ${matches.length === 1 ? 'fits' : 'fit'} your answers` : 'Nothing fits yet';
    $('.see').textContent = city ? `See dates in ${city.name}` : 'See your dates';
    draw();
  }
  function draw() {
    const { company, wanted, stop, city } = answers();
    const idea = matches[turn];
    said.textContent = '';
    another.disabled = matches.length < 2;
    $('#send').disabled = !idea;
    const from = turn < 12 ? 0 : turn - 11;
    list.innerHTML = matches.length < 2 ? '' : matches.slice(from, from + 12).map((other, i) => `<li><button type="button" data-turn="${from + i}" aria-pressed="${from + i === turn}"><img src="${picture(other.photo)}" alt="" loading="lazy" width="56" height="56"><span><b>${other.name}</b><small>${city && !other.where ? cost(other) : facts(other)}</small></span></button></li>`).join('');
    if (!idea) {
      result.innerHTML = `<div class="idea-text none"><h3>Nothing in ${city ? city.name : 'our list'} fits that yet</h3><p>We’re still adding places. Try loosening one answer.</p>
        <div class="actions">${stop < any ? '<button type="button" class="button" data-loosen="budget">Try any budget</button>' : ''}${wanted.length ? '<button type="button" class="button outline" data-loosen="mood">Try any mood</button>' : ''}</div></div>`;
      return;
    }
    result.innerHTML = `
      <div class="idea-photo"><img src="${picture(idea.photo)}" alt=""></div>
      <div class="idea-text"><h3>${idea.name}</h3><p class="where">${facts(idea)}</p>
      <p class="plan">${idea.plans[company]}</p>
      <details class="details"><summary>Hours and details</summary>
        <dl>${idea.hours ? `<dt>Hours</dt><dd>${idea.hours}</dd>` : ''}<dt>Cost</dt><dd>${idea.cost}</dd>${idea.book ? `<dt>Booking</dt><dd>${idea.book}</dd>` : ''}</dl>
        ${link(idea.site, 'Visit the official website', ' class="button"')}</details>
      <p class="links">${link(maps('dir', idea.map), 'Get directions')}${link(maps('search', `${idea.near ?? near[idea.kind]} near me`), 'Find one near me')}</p></div>`;
  }
  function step(by) {
    budget.value = Number(budget.value) + by;
    update();
  }
  form.addEventListener('input', ({ target }) => {
    if (target.name === 'city' && target.value === 'any') shuffle();
    if (target.name === 'who') draw(); else update();
  });
  form.addEventListener('submit', (event) => event.preventDefault());
  $('#less').addEventListener('click', () => step(-1));
  $('#more').addEventListener('click', () => step(1));
  another.addEventListener('click', () => { turn = (turn + 1) % matches.length; draw(); });
  list.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    turn = Number(button.dataset.turn);
    draw();
    list.querySelector(`[data-turn="${turn}"]`).focus({ preventScroll: true });
    if (result.getBoundingClientRect().top < 64) result.scrollIntoView({ block: 'start' });
  });
  result.addEventListener('click', ({ target }) => {
    const { loosen } = target.dataset;
    if (!loosen) return;
    if (loosen === 'budget') budget.value = any;
    else for (const box of form.querySelectorAll('[name=mood]')) box.checked = false;
    update();
    result.tabIndex = -1;
    result.focus({ preventScroll: true });
  });
  $('#send').addEventListener('click', async () => {
    const idea = matches[turn];
    const text = `Let’s do this: ${idea.name} in ${idea.where ?? idea.city.label}. ${idea.plans[answers().company]} ${idea.site}`;
    try {
      if (navigator.share) await navigator.share({ text });
      else {
        await navigator.clipboard.writeText(text);
        said.textContent = 'Copied. Paste it into a text.';
      }
    } catch (error) {
      if (error.name !== 'AbortError') said.textContent = 'That didn’t work. You can take a screenshot instead.';
    }
  });
  shuffle();
  update();

  const nav = $('.top nav');
  const links = [...nav.querySelectorAll('a')];
  const sections = links.map((link) => $(link.hash));
  function mark() {
    const line = innerHeight * 0.35;
    const index = sections.findIndex((s) => { const r = s.getBoundingClientRect(); return r.top <= line && r.bottom > line; });
    links.forEach((link, i) => {
      if (i !== index) link.removeAttribute('aria-current');
      else if (!link.hasAttribute('aria-current')) {
        link.setAttribute('aria-current', 'true');
        nav.scrollTo({ left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2 });
      }
    });
  }
  addEventListener('scroll', mark, { passive: true });
  addEventListener('resize', mark);
  mark();
}
