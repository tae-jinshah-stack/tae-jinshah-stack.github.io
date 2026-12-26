{
  const $ = (selector) => document.querySelector(selector);
  const { who, moods, any, budgetLabel, fits, picture } = lovelu;
  const [home, ...others] = lovelu.cities;
  const cities = [home, ...others.sort((a, b) => a.name.localeCompare(b.name))];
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
  const cityButton = $('#city-now');
  const cityList = $('#cities');
  cityList.innerHTML = [...cities.map((city) => city.name), 'Surprise me'].map((name, i) => `<li role="option" id="city-${i}" data-city="${i}" tabindex="-1"><span>${name}</span><small></small></li>`).join('');
  const options = [...cityList.children];
  let chosen = 0;
  const budget = form.elements.budget;
  budget.max = any;
  budget.value = any;

  const everywhere = cities.flatMap((city) => city.ideas);
  const shown = 15;
  let matches = [];
  let shuffled = [];
  let turn = 0;
  const answers = () => {
    const data = new FormData(form);
    return { company: data.get('who'), wanted: data.getAll('mood'), stop: Number(data.get('budget')), city: cities[chosen] };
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
    $('#less').setAttribute('aria-disabled', stop === 0);
    $('#more').setAttribute('aria-disabled', stop === any);
    options.forEach((option, i) => {
      const n = (cities[i]?.ideas ?? everywhere).filter(fit).length;
      option.querySelector('small').textContent = n ? count(n) : 'None yet';
      option.setAttribute('aria-selected', String(i === chosen));
    });
    matches = (city?.ideas ?? shuffled).filter(fit);
    turn = 0;
    $('#city-name').textContent = city?.name ?? 'Surprise me';
    $('#city-count').textContent = matches.length ? `${count(matches.length)} ${matches.length === 1 ? 'fits' : 'fit'}` : 'None yet';
    const note = city === home ? '' : 'Just ideas for now. In the app, you can only rate places in Boston so far.';
    if ($('#city-note').textContent !== note) $('#city-note').textContent = note;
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
    const from = Math.max(0, turn - shown + 1);
    list.innerHTML = matches.length < 2 ? '' : matches.slice(from, from + shown).map((other, i) => `<li><button type="button" data-turn="${from + i}" aria-pressed="${from + i === turn}"><img src="${picture(other.photo)}" alt="" loading="lazy" width="56" height="56"><span><b>${other.name}</b><small>${city && !other.where ? cost(other) : facts(other)}</small></span></button></li>`).join('');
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
    if (target.name === 'who') draw(); else update();
  });
  function openCities() {
    cityList.hidden = false;
    cityButton.setAttribute('aria-expanded', 'true');
    options[chosen].focus({ preventScroll: true });
    cityList.scrollTop = options[chosen].offsetTop - cityList.clientHeight / 2 + options[chosen].offsetHeight / 2;
  }
  function closeCities(refocus) {
    cityList.hidden = true;
    cityButton.setAttribute('aria-expanded', 'false');
    if (refocus) cityButton.focus({ preventScroll: true });
  }
  function chooseCity(index) {
    chosen = index;
    if (!cities[chosen]) shuffle();
    update();
    closeCities(true);
  }
  let typed = '';
  let typedAt = 0;
  function findCity(key, now, at) {
    typed = now - typedAt > 700 ? key : typed + key;
    typedAt = now;
    const start = typed.length === 1 ? at + 1 : at;
    return options.map((_, i) => (start + i) % options.length).find((i) => options[i].firstElementChild.textContent.toLowerCase().startsWith(typed.toLowerCase()));
  }
  cityButton.addEventListener('click', () => { if (cityList.hidden) openCities(); else closeCities(true); });
  cityButton.addEventListener('keydown', (event) => {
    if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    openCities();
  });
  cityList.addEventListener('click', ({ target }) => {
    const option = target.closest('[data-city]');
    if (option) chooseCity(Number(option.dataset.city));
  });
  cityList.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const at = options.indexOf(document.activeElement);
    const last = options.length - 1;
    const to = { ArrowDown: Math.min(at + 1, last), ArrowUp: Math.max(at - 1, 0), Home: 0, End: last }[event.key];
    if (event.key === 'Tab') { closeCities(true); return; }
    if (event.key === 'Escape') closeCities(true);
    else if (event.key === 'Enter' || (event.key === ' ' && (!typed || event.timeStamp - typedAt > 700))) chooseCity(at);
    else if (to !== undefined) options[to].focus();
    else if (event.key.length === 1) options[findCity(event.key, event.timeStamp, at)]?.focus();
    else return;
    event.preventDefault();
  });
  document.addEventListener('pointerdown', ({ target }) => {
    if (!cityList.hidden && !target.closest('.city')) closeCities(false);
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
