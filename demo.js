{
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const photo = lovelu.picture;
  const escape = (text) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const make = (html) => { const box = document.createElement('template'); box.innerHTML = html.trim(); return box.content.firstElementChild; };
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
  const glideEase = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
  const soft = 'cubic-bezier(.22, .75, .25, 1)';

  const frames = (ms, step, clock) => new Promise((done, halt) => {
    let past = 0;
    let last;
    const tick = (now) => {
      if (clock?.stopped()) { halt(new Error('stopped')); return; }
      if (last !== undefined && !clock?.paused()) past += Math.min(now - last, 64);
      last = now;
      const t = ms > 0 ? Math.min(1, past / ms) : 1;
      step?.(t);
      if (t < 1) requestAnimationFrame(tick); else done();
    };
    requestAnimationFrame(tick);
  });

  const shapes = {
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
    people: '<circle cx="15" cy="8.5" r="3.5"/><path d="M8.5 19c.4-3.6 3-5.5 6.5-5.5s6.1 1.9 6.5 5.5Z"/><circle cx="6" cy="10" r="2.5"/><path d="M6.5 14.8C4 14.8 2.3 16 2 18.5h3.5"/>',
    add: '<path d="M12 5.5v13M5.5 12h13"/>',
    book: '<path d="M12 6.5C10 5 7 4.5 2.8 4.5v13.2c4.2 0 7.2.5 9.2 1.9 2-1.4 5-1.9 9.2-1.9V4.5C17 4.5 14 5 12 6.5Z"/><path d="M12 6.5v13"/>',
    person: '<circle cx="12" cy="7.8" r="4"/><path d="M4 20c.4-4 3.7-6 8-6s7.6 2 8 6Z"/>',
    heart: '<path d="M12 20C5.5 15 3 11.8 3 8.5A4.7 4.7 0 0 1 12 6.7 4.7 4.7 0 0 1 21 8.5C21 11.8 18.5 15 12 20Z"/>',
    bubble: '<path d="M12 4c5 0 8.8 3.3 8.8 7.6S17 19.2 12 19.2c-1.3 0-2.5-.2-3.6-.6L4 20l1-3.7a7 7 0 0 1-1.8-4.7C3.2 7.3 7 4 12 4Z"/>',
    save: '<path d="M6.5 3.5h11v17L12 16l-5.5 4.5Z"/>',
    next: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
    down: '<path d="m5.5 9.5 6.5 6.5 6.5-6.5"/>',
    back: '<path d="m10.5 5-7 7 7 7M4 12h17"/>',
    lock: '<rect x="5.5" y="10" width="13" height="10.5" rx="2.5"/><path d="M8.5 10V7a3.5 3.5 0 0 1 7 0v3"/>',
    leaf: '<path d="M4 5c1 9 3 14 10 14 4 0 6-3 5.5-6C18.5 7 12 8 4 5ZM8.5 9.5c2 4 5 6.5 11.5 10.5"/>',
    drop: '<path d="M12 3c4 5 6 8 6 11.2a6 6 0 0 1-12 0C6 11 8 8 12 3Z"/>',
    palette: '<path d="M12 3.5c-5 0-9 3.6-9 8.3 0 5 4 8.7 8.5 8.7 2 0 2.3-1.5 1.6-2.8-.8-1.7.2-3 2-3h2.4c2 0 3.5-1.3 3.5-3.3C21 6.8 17 3.5 12 3.5Z"/><path d="M7.5 12h.01M9.5 8h.01M14.5 7.5h.01" stroke-width="2.6"/>',
    fork: '<path d="M4.5 3.5V7a2.5 2.5 0 0 0 5 0V3.5M7 3.5v17M17 13V3.5c-2.5 1-3.5 4-3.5 7.5 0 1.5 1 2 3.5 2Zm0 0v7.5"/>',
    photos: '<rect x="3" y="7" width="15" height="12.5" rx="2.5"/><path d="M6.5 4H18a3 3 0 0 1 3 3v8.5M3.5 16l4-3.5 3.5 3 2.5-2 4 3.5"/>',
    trophy: '<path d="M7.5 4h9v5.5a4.5 4.5 0 0 1-9 0ZM7.5 5.5H4c0 3 1.2 5 3.8 5.3M16.5 5.5H20c0 3-1.2 5-3.8 5.3M12 14v4M8.5 20h7"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    news: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2ZM17 9h3v8a2 2 0 0 1-2 2M7.5 9h6M7.5 12.5h6M7.5 16h4"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7.5 7.5 6 7.5-6"/>',
    list: '<path d="M8.5 6.5H20M8.5 12H20M8.5 17.5H20M4.2 6.5h.01M4.2 12h.01M4.2 17.5h.01"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c-5 5-5 12 0 17M12 3.5c5 5 5 12 0 17"/>',
    star: '<path d="m12 3 2.7 5.9 6.3.7-4.7 4.3 1.3 6.3L12 17l-5.6 3.2 1.3-6.3L3 9.6l6.3-.7Z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
    log: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>',
  };
  const icon = (name, size = 21, solid = false) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" fill="${solid ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${solid ? 1 : 1.7}" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
  const badge = (score, suffix = '') => (score === undefined ? '<span class="badge">New</span>' : `<span class="badge${score >= 8.5 ? ' high' : ''}">${score >= 8.5 ? icon('star', 12, true) : ''}${score.toFixed(1)}${suffix}</span>`);
  const face = (name) => `<span class="face-dot${name === 'Sam' ? ' sam' : ''}" aria-hidden="true">${name === 'You' ? 'Me' : name[0]}</span>`;

  const questions = [
    ['who', 'Who’s coming?', lovelu.who],
    ['mood', 'What are you in the mood for?', lovelu.moods],
  ];
  const kinds = { Outdoors: 'leaf', Aquariums: 'drop', Culture: 'palette', Dining: 'fork', Markets: 'fork', Entertainment: 'star' };
  const samples = [
    { photo: 'public-garden', name: 'Boston Public Garden', kind: 'Outdoors', area: 'Beacon Hill', score: 9.1,
      memory: 'Missed the first boat', tip: 'Go early, take the long way.', comments: [['Mira', 9.5, 'Bring a blanket. You’ll stay longer than you think.'], ['Noah', 8.5, 'Best on a weekday morning.']] },
    { photo: 'boston-common', name: 'Boston Common', kind: 'Outdoors', area: 'Beacon Hill', score: 8.4,
      memory: 'Frisbee, badly', comments: [['Jordan', 8.5, 'Big group, no real plan? Start here.'], ['Priya', 8, 'Great people watching.']] },
    { photo: 'central-library', name: 'Boston Public Library', kind: 'Culture', area: 'Back Bay', score: 8.9,
      memory: 'A book for each other', comments: [['Dana', 9, 'The big reading room makes any book feel important.'], ['Mira', 8.5, 'Trade books in the courtyard. Trust me.']] },
    { photo: 'aquarium', name: 'New England Aquarium', kind: 'Aquariums', area: 'Downtown', score: 8.7,
      memory: 'You named a penguin', comments: [['Jordan', 9, 'Go straight to the penguins. Trust me.'], ['Rosa', 8, 'Packed on Saturdays. I’d still go back.']] },
    { photo: 'arboretum-autumn', name: 'Arnold Arboretum', kind: 'Outdoors', area: 'Jamaica Plain', score: 9.2,
      memory: 'We got very lost', comments: [['Dana', 9.5, 'Every season looks like a different park.'], ['Noah', 9, 'Wear real shoes.']] },
    { photo: 'jamaica-pond', name: 'Jamaica Pond', kind: 'Outdoors', area: 'Jamaica Plain', score: 8.8,
      memory: 'One lap turned into three', comments: [['Priya', 9, 'We did one lap and then did it again.'], ['Dana', 8.5, 'Perfect for a first date. Easy to keep walking.']] },
    { photo: 'quincy-market', name: 'Quincy Market', kind: 'Dining', area: 'Downtown', score: 8.2,
      memory: 'Five snacks, no regrets', comments: [['Priya', 8.5, 'Split everything so you can try more.'], ['Noah', 7.5, 'Loud and fun. Not one for a deep talk.']] },
    { photo: 'gardner-museum', name: 'Gardner Museum', kind: 'Culture', area: 'Longwood', score: 9.3,
      memory: 'The quiet courtyard', comments: [['Rosa', 9.5, 'I gasped when I saw the courtyard.'], ['Jordan', 9, 'Go alone. Linger as long as you like.']] },
  ];
  const { ideas } = lovelu.cities.find(({ name }) => name === 'Boston');
  const places = [
    ...samples.map((place) => ({ ...place, idea: ideas.find((idea) => idea.photo === place.photo) })),
    ...ideas.filter((idea) => !samples.some((place) => place.photo === idea.photo)).map((idea) => ({
      photo: idea.photo, name: idea.name, kind: idea.kind, area: idea.where ?? idea.city.label, memory: `${idea.name}, finally`, comments: [], idea,
    })),
  ];
  const plansFor = { partner: 'An idea for you two', friends: 'An idea for your group', solo: 'An idea for just you' };
  const feed = [
    { from: 'Friends', who: 'Mira', with: 'With Theo · Saturday', place: 0, score: 9.5, text: 'Got there early and had the swan boats to ourselves.', likes: 12, comments: [['Noah', 'You two!!']] },
    { from: 'Friends', who: 'Priya', with: 'With 3 friends · Last week', place: 6, score: 8.5, text: 'Snack draft champion. I won’t be taking questions.', likes: 21, comments: [['Jordan', 'I was robbed.']] },
    { from: 'Community', who: 'Rosa', with: 'On her own · Sunday', place: 7, score: 9.5, text: 'Took myself out for the afternoon. Ten out of ten company.', likes: 48, comments: [['Dana', 'Solo dates are underrated.']] },
    { from: 'Community', who: 'Dana', with: 'With Lee · Last week', place: 5, score: 9, text: 'First date. We walked until it got dark.', likes: 63, comments: [['Rosa', 'So is there a second one?']] },
  ];
  const enjoyed = { 'Loved it': 1, 'Liked it': 0.78, 'It was okay': 0.53, 'Didn’t enjoy it': 0.25 };
  const again = { Definitely: 1, Probably: 0.76, Maybe: 0.52, No: 0.2 };
  const estimate = ({ enjoy, again: back, compare, settled }) => {
    if (settled !== undefined) return settled;
    const answers = 0.4 * enjoyed[enjoy] + 0.35 * again[back];
    return compare === undefined ? answers / 0.75 : answers + 0.25 * compare;
  };
  function rank(ratings) {
    const n = ratings.length;
    return [...ratings].reverse().sort((a, b) => (a.compare === undefined) - (b.compare === undefined) || estimate(b) - estimate(a)).map((rating, i) => ({
      ...rating, position: i + 1, score: rating.compare === undefined ? undefined : clamp(10 * (estimate(rating) * 0.88 + ((n - i + 1.5) / (n + 4)) * 0.12), 0.1, 9.9),
    }));
  }

  const spots = [[0.25, 0.17], [0.75, 0.2], [0.25, 0.5], [0.75, 0.53], [0.25, 0.83], [0.75, 0.84]];
  let made = 0;
  const memory = (image, title, when, spot, more) => ({ id: (made += 1), photo: image, title, when, x: spots[spot][0], y: spots[spot][1], liked: false, ...more });
  const boardRows = (list, more = 0) => Math.max(3, Math.ceil((list.length + (list.waiting ?? 0) + more) / 2));
  const boardHeight = (list, more) => 476 + (boardRows(list, more) - 3) * 157;
  const spotAt = (i, height) => [i % 2 ? 0.75 : 0.25, (i < 6 ? spots[i][1] * 476 : 81 + Math.floor(i / 2) * 157 + (i % 2) * 5) / height];
  function openSpot(list, height, rows, taken = 0) {
    let best = [-1];
    for (let i = taken; i < rows * 2; i += 1) {
      const [x, y] = spotAt(i, height);
      const room = Math.min(...list.map((m) => Math.hypot(m.x - x, ((m.y - y) * height) / 340)));
      if (room > best[0]) best = [room, [x, y]];
    }
    return best[1];
  }
  function addMemory(list, image, title, when, more) {
    const height = boardHeight(list, 1);
    for (const m of list) m.y *= boardHeight(list) / height;
    const m = memory(image, title, when, 0, more);
    [m.x, m.y] = openSpot(list, height, boardRows(list, 1), list.waiting);
    list.push(m);
  }
  const fresh = () => ({
    route: 'explore', from: 'explore', place: 0, finding: false, who: null, mood: [], budget: lovelu.any, layout: 'photos', feed: 'Friends', back: null, saved: new Set([1]),
    posts: feed.map((post) => ({ ...post, liked: false, comments: [...post.comments] })), tips: {}, asked: {}, request: true, chat: [['Mira', 'Public Garden on Sunday? Bring Theo.']],
    ratings: [{ name: 'Boston Common', enjoy: 'Liked it', again: 'Definitely', compare: 0.3 }, { name: 'Arnold Arboretum', enjoy: 'Loved it', again: 'Definitely', compare: 0.8 }, { name: 'Symphony Hall', enjoy: 'Loved it', again: 'Probably', compare: 0.5 }],
    draft: {}, counted: false, joined: false, scroll: {}, seen: new Set(), hidden: new Set(),
    mine: [memory('boston-common', 'A slow Saturday', 'Sep 12', 0, { where: 'Boston Common', liked: true }), memory('arboretum-autumn', 'Peak leaves', 'Oct 17', 1, { where: 'Arnold Arboretum' }), memory('symphony-hall', 'Our fancy night', 'Nov 27', 2, { where: 'Symphony Hall', liked: true })],
    ours: Object.assign([memory('arboretum-autumn', 'Peak leaves', 'Oct 17', 2, { by: 'You' }), memory('symphony-hall', 'Our fancy night', 'Nov 27', 3, { by: 'You', liked: true })], { waiting: 2 }),
    notes: [['Sam', 'I still think about that pink sky.']],
  });

  let photos;
  const preload = () => (photos ??= Promise.race([
    Promise.all([...samples.map((p) => p.photo), 'symphony-hall', 'arboretum-skyline'].map((name) => {
      const image = new Image();
      image.src = photo(name);
      return image.decode().catch(() => {}).then(() => image);
    })),
    new Promise((next) => { setTimeout(next, 5000); }),
  ]));

  const leafShape = 'M0 0Q5-7 13 0Q5 7 0 0';
  const heartShape = 'M0 3.5C-7.5-2-4-7.5 0-3.5C4-7.5 7.5-2 0 3.5';
  function bend(a, b, first, second) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = Math.hypot(dx, dy) || 1;
    const off = (t, bow) => ({ x: a.x + dx * t - (dy / length) * bow, y: a.y + dy * t + (dx / length) * bow });
    const c = off(1 / 3, first);
    const d = off(2 / 3, second);
    const mix = (t, k) => (1 - t) ** 3 * a[k] + 3 * (1 - t) ** 2 * t * c[k] + 3 * (1 - t) * t * t * d[k] + t ** 3 * b[k];
    const slope = (t, k) => (1 - t) ** 2 * (c[k] - a[k]) + 2 * (1 - t) * t * (d[k] - c[k]) + t * t * (b[k] - d[k]);
    return { d: `M${a.x} ${a.y}C${c.x} ${c.y} ${d.x} ${d.y} ${b.x} ${b.y}`,
      at: (t) => ({ x: mix(t, 'x'), y: mix(t, 'y'), angle: (Math.atan2(slope(t, 'y'), slope(t, 'x')) * 180) / Math.PI }) };
  }
  function createBoard(list, { hidden, moved }) {
    const el = make('<div class="board"><svg aria-hidden="true"><g data-vine="gold"></g><g data-vine="time"></g></svg></div>');
    const layers = { gold: el.querySelector('[data-vine=gold]'), time: el.querySelector('[data-vine=time]') };
    const cards = new Map();
    const links = new Map();
    let running = false;
    let height;

    function draw() {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w) return;
      for (const card of cards.values()) card.el.style.translate = `calc(${card.x * w}px - 50%) calc(${card.y * h}px - 50%)`;
      for (const link of links.values()) {
        const [a, b] = [link.a, link.b].map((id) => ({ x: cards.get(id).x * w, y: cards.get(id).y * h }));
        const curve = link.kind === 'gold' ? bend(a, b, -34, -34) : bend(a, b, 24, -24);
        link.stem.setAttribute('d', curve.d);
        link.marks.forEach((mark, i) => {
          const { x, y, angle } = curve.at(link.kind === 'gold' ? 0.43 + i * 0.14 : 0.32 + i * 0.09);
          mark.setAttribute('transform', link.kind === 'gold' ? `translate(${x} ${y})` : `translate(${x} ${y}) rotate(${angle + (i % 2 ? 48 : -48)})`);
        });
      }
    }
    function settle() {
      if (running) return;
      running = true;
      let last;
      const tick = (now) => {
        const pull = calm.matches ? 1 : 1 - Math.exp(-Math.min(now - (last ?? now - 16), 64) / 55);
        last = now;
        let busy = false;
        for (const card of cards.values()) {
          for (const k of ['x', 'y']) {
            const left = card.m[k] - card[k];
            card[k] = Math.abs(left) < 0.0008 ? card.m[k] : card[k] + left * pull;
            if (card[k] !== card.m[k]) busy = true;
          }
        }
        draw();
        running = busy && el.isConnected;
        if (running) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    function moveTo(m, x, y, now) {
      m.x = clamp(x, 0.17, 0.83);
      m.y = clamp(y, 71 / height, 1 - 71 / height);
      if (now) { Object.assign(cards.get(m.id), { x: m.x, y: m.y }); draw(); } else settle();
    }
    const hold = (m) => { for (const card of cards.values()) card.el.classList.toggle('held', card.m === m); };

    function addCard(m) {
      const by = m.by ? `, added by ${m.by === 'You' ? 'you' : m.by}` : '';
      const card = make(`<figure class="card${m.fresh ? ' new' : ''}" tabindex="0" role="group" aria-label="${escape(m.title)}, ${m.when}${by}. Use the arrow keys to move it.">
        <div class="card-in"><img src="${photo(m.photo)}" alt="" draggable="false" decoding="sync"><small>${m.when}</small><b>${escape(m.title)}</b></div>${m.by ? face(m.by) : ''}
        <button type="button" class="heart" data-act="love" data-id="${m.id}" aria-pressed="${m.liked}" aria-label="Favorite ${escape(m.title)}">${icon('heart', 17)}</button></figure>`);
      let grab;
      card.addEventListener('pointerdown', (event) => {
        if (event.target.closest('.heart') || event.button) return;
        grab = { x: event.clientX - m.x * el.clientWidth, y: event.clientY - m.y * el.clientHeight, startX: event.clientX, startY: event.clientY };
        card.setPointerCapture(event.pointerId);
        hold(m);
      });
      card.addEventListener('pointermove', (event) => {
        if (!grab) return;
        moveTo(m, (event.clientX - grab.x) / el.clientWidth, (event.clientY - grab.y) / el.clientHeight);
        if (Math.hypot(event.clientX - grab.startX, event.clientY - grab.startY) > 12) grab.far = true;
      });
      for (const end of ['pointerup', 'pointercancel', 'lostpointercapture']) {
        card.addEventListener(end, () => {
          if (!grab) return;
          const { far } = grab;
          grab = undefined;
          hold();
          if (far) moved();
        });
      }
      card.addEventListener('keydown', (event) => {
        const step = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, -0.04], ArrowDown: [0, 0.04] }[event.key];
        if (!step || event.target !== card) return;
        event.preventDefault();
        moveTo(m, m.x + step[0], m.y + step[1]);
        moved();
      });
      cards.set(m.id, { el: card, m, x: m.x, y: m.y });
      el.append(card);
    }
    function sync(grow) {
      const tall = boardHeight(list);
      if (tall !== height) {
        for (const card of cards.values()) card.y *= height / tall;
        height = tall;
        el.style.height = `${tall}px`;
      }
      const added = list.filter((m) => !cards.has(m.id));
      added.forEach((m, i) => {
        addCard(m);
        if (grow && !calm.matches) {
          cards.get(m.id).el.animate([{ opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1 }], { duration: 480, delay: 160 + i * 220, easing: soft, fill: 'backwards' });
        }
      });
      const wanted = new Map();
      const join = (kind, items) => items.slice(1).forEach((m, i) => wanted.set(`${kind}-${items[i].id}-${m.id}`, { kind, a: items[i].id, b: m.id }));
      join('time', list);
      join('gold', list.filter((m) => m.liked));
      for (const [key, link] of links) {
        if (wanted.has(key)) continue;
        links.delete(key);
        const gone = () => link.el.remove();
        if (calm.matches || !grow) gone();
        else link.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' }).finished.then(gone, gone);
      }
      let order = 0;
      for (const [key, want] of wanted) {
        if (links.has(key)) continue;
        const gold = want.kind === 'gold';
        const wait = (added.length ? 0.35 : 0) + (gold ? 0.25 : order * 0.22);
        if (!gold) order += 1;
        layers[want.kind].insertAdjacentHTML('beforeend', `<g class="${gold ? 'gold' : 'vine'}${grow ? ' growing' : ''}"><path class="stem" pathLength="1" style="animation-delay:${wait}s"/>${Array.from({ length: gold ? 2 : 5 }, (_, i) =>
          `<path class="leaf${i % 2 ? ' light' : ''}" d="${gold ? heartShape : leafShape}" style="animation-delay:${wait + 0.25 + i * 0.09}s"/>`).join('')}</g>`);
        const group = layers[want.kind].lastElementChild;
        links.set(key, { ...want, el: group, stem: group.firstElementChild, marks: [...group.children].slice(1) });
        if (grow) setTimeout(() => group.classList.remove('growing'), (wait + 1.6) * 1000);
      }
      for (const kind of ['time', 'gold']) layers[kind].classList.toggle('off', hidden.has(kind));
      draw();
    }
    new ResizeObserver(draw).observe(el);
    return { el, sync, settle, moveTo, hold, card: (m) => cards.get(m.id) };
  }

  function createPhone(root, { start = 'explore', did = () => {}, routed = () => {} } = {}) {
    let state = fresh();
    let board;
    let page;
    let changed = -1000;
    const stage = make('<div class="view"></div>');
    const tabs = [['explore', 'Explore', 'search'], ['friends', 'Friends', 'people'], ['log', 'Log', 'add'], ['journal', 'Journal', 'book'], ['profile', 'Profile', 'person']];
    const bar = make(`<div class="tabs-bar" role="group" aria-label="App sections">${tabs.map(([id, name, sign]) => `<button type="button" data-act="tab" data-id="${id}"><span class="glyph${id === 'log' ? ' log' : ''}">${
      id === 'log' ? icon('add', 22) : `<span class="off">${icon(sign, 22)}</span><span class="on">${icon(sign, 22, true)}</span>`}</span>${name}</button>`).join('')}</div>`);
    const touch = make('<div class="touch" aria-hidden="true"></div>');
    root.replaceChildren(make('<div class="status" aria-hidden="true"><span>9:41</span><i></i></div>'), stage, bar, touch);

    const logo = '<div class="mark"><img src="assets/icon.png" alt="" width="34" height="34">lovelu</div>';
    const chips = (label, act, options, chosen, small) => `<div class="chips${small ? ' small' : ''}" role="group" aria-label="${label}">${options.map(([id, name]) =>
      `<button type="button" data-act="${act}" data-id="${id}" aria-pressed="${picked(id, chosen)}">${small ? '' : icon('check', 16)}<span>${name}</span></button>`).join('')}</div>`;
    const row = (act, id, sign, title, detail) => `<button type="button" class="go-row" data-act="${act}" data-id="${id}"><span class="tile" aria-hidden="true">${icon(sign, 19)}</span><span><b>${title}</b><small>${detail}</small></span>${icon('next', 17)}</button>`;
    const press = (el, on) => el.setAttribute('aria-pressed', String(on));
    const picked = (id, chosen) => (Array.isArray(chosen) ? chosen.includes(id) : id === String(chosen));
    const choose = (act, chosen) => { for (const el of page.querySelectorAll(`[data-act="${act}"]`)) press(el, picked(el.dataset.id, chosen)); };
    const about = (p) => `${p.kind} · ${p.area}`;
    const tipFor = (index) => state.tips[places[index].name];
    const ratingFor = (name) => rank(state.ratings).find((rating) => rating.name === name);
    const isAdded = (index) => state.mine.some((m) => m.where === places[index].name && m.fromRating);
    const line = ([who, text]) => `<li><b>${who}</b> · ${escape(text)}</li>`;
    const answersFor = (score) => (score >= 9 ? ['Loved it', 'Definitely'] : score >= 8.5 ? ['Liked it', 'Definitely'] : ['Liked it', 'Probably']);
    const tipLine = ([[enjoy, back], text, yours]) => `<li><div>${yours ? '<span class="eyebrow">Yours, posted without your name</span>' : ''}<b>${enjoy}</b><span class="quiet"> · Would do it again: ${back}</span>${text ? `<br>${escape(text)}` : ''}</div></li>`;
    const dates = (n) => `${n} ${n === 1 ? 'date' : 'dates'}`;
    const pairText = () => (state.joined ? 'Sam accepted (sample). Now you can both add dates and leave notes.' : 'Invite your partner or a friend to build one with you.');
    const plan = () => state.who ?? 'partner';
    const rival = () => {
      const name = places[state.place].name;
      const mine = state.ratings.find((rating) => rating.name === name);
      const others = state.ratings.filter((rating) => rating !== mine);
      const ranked = others.filter((rating) => rating.compare !== undefined);
      return (ranked.length ? ranked : others).sort((a, b) => Math.abs(estimate(a) - estimate(mine)) - Math.abs(estimate(b) - estimate(mine)))[0];
    };
    const place = (rating) => (rating.score === undefined ? 'Not ranked yet' : `#${rating.position}`);
    const placeNamed = (name) => places.find((p) => p.name === name);

    const segments = (label, act, options, chosen) => `<div class="segment edge three" role="group" aria-label="${label}" style="--at:${options.findIndex(([id]) => id === chosen)}">${options.map(([id, name, sign]) => `<button type="button" data-act="${act}" data-id="${id}" aria-pressed="${id === chosen}">${icon(sign, 15)}${name}</button>`).join('')}</div>`;
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const today = new Date();
    const dayOf = (when) => {
      if (when === 'Today') return today;
      const [name, day] = when.split(' ');
      const month = months.findIndex((one) => one.startsWith(name));
      const date = new Date(today.getFullYear(), month, Number(day));
      return date > today ? new Date(today.getFullYear() - 1, month, Number(day)) : date;
    };
    const monthsAgo = (date) => (today.getFullYear() - date.getFullYear()) * 12 + today.getMonth() - date.getMonth();
    const calendar = () => {
      state.back ??= Math.min(...state.mine.map((m) => monthsAgo(dayOf(m.when))));
      const first = new Date(today.getFullYear(), today.getMonth() - state.back, 1);
      const mine = state.mine.map((m) => ({ ...m, date: dayOf(m.when) })).filter((m) => monthsAgo(m.date) === state.back);
      const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
      return `<div class="calendar"><div class="row"><button type="button" class="turn" data-act="month" data-id="1" aria-label="Previous month">${icon('back', 18)}</button><h4 class="grow-1" aria-live="polite">${months[first.getMonth()]} ${first.getFullYear()}</h4><button type="button" class="turn" data-act="month" data-id="-1" aria-label="Next month"${state.back ? '' : ' aria-disabled="true"'}>${icon('next', 18)}</button></div>
        <div class="days" aria-hidden="true">${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d) => `<span class="quiet">${d}</span>`).join('')}${'<span></span>'.repeat(first.getDay())}${Array.from({ length: days }, (_, i) => `<span${mine.some((m) => m.date.getDate() === i + 1) ? ' class="had"' : ''}>${i + 1}</span>`).join('')}</div></div>
        ${mine.map((m) => `<div class="memory-row rank-row"><img src="${photo(m.photo)}" alt="" decoding="sync"><div><b>${escape(m.title)}</b><span class="quiet">${escape(m.when)}</span></div></div>`).join('') || '<p class="quiet none-yet">No memories this month.</p>'}`;
    };
    const journalTop = (route) => `<div class="stack"><div class="row"><h3 class="serif grow-1">Journal</h3><span class="badge lock">${icon('lock', 14)}<span>${route === 'shared' && state.joined ? 'Just you two' : 'Private'}</span></span></div>
      ${segments('Journal view', 'go', [['journal', 'Rankings', 'trophy'], ['book', 'Scrapbook', 'leaf'], ['calendar', 'Calendar', 'calendar']], route === 'shared' ? 'book' : route)}
      ${route === 'journal' || route === 'calendar' ? '' : chips('Whose scrapbook', 'go', [['book', 'Just mine'], ['shared', 'With Sam']], route)}</div>`;
    const keys = () => `<div class="keys">${[['time', 'Green vine: time', ''], ['gold', 'Gold vine: likes', ' class="gold-key"']].map(([id, name, look]) =>
      `<button type="button" role="switch" data-act="vine" data-id="${id}" aria-checked="${!state.hidden.has(id)}"><i${look}></i>${name}</button>`).join('')}</div>`;
    const asking = { sent: 'Request sent', friends: 'You’re friends (sample)' };
    const addButton = (who) => `<button type="button" class="fill line add" data-act="add" data-id="${who}"${state.asked[who] ? ' aria-disabled="true"' : ''}>${icon(state.asked[who] === 'friends' ? 'check' : 'people', 17)}<span>${asking[state.asked[who]] ?? `Add ${who} as a friend`}</span></button>`;
    const inbox = () => `<div class="section"><h4>Requests</h4>${state.request ? `<div class="row">${face('Jordan')}<p class="grow-1 strong">Jordan</p></div><div class="row"><button type="button" class="fill grow-1" data-act="answer" data-id="yes">Accept</button><button type="button" class="fill line grow-1" data-act="answer" data-id="no">Decline</button></div>` : '<p class="quiet">No incoming requests.</p>'}</div>
      <div class="section"><h4>Messages</h4><div class="row">${face('Mira')}<p class="strong">Mira</p></div><ul class="lines">${state.chat.map(line).join('')}</ul>
      <form class="reply" data-form="chat"><label class="field">Message Mira<input maxlength="90" autocomplete="off"></label><button type="submit" class="fill line">Send</button></form></div>`;
    const postList = () => (state.feed === 'Inbox' ? inbox() : posts());
    const posts = () => state.posts.map((post, i) => {
      if (post.from !== state.feed) return '';
      const p = places[post.place];
      return `<article class="post" data-post="${i}"><div class="row">${face(post.who)}<div class="grow-1"><p class="strong">${post.who}</p><p class="quiet">${post.with}</p></div>${badge(post.score)}</div>${post.from === 'Community' ? addButton(post.who) : ''}<p>${post.text}</p>
        <button type="button" class="open" data-act="place" data-id="${post.place}"><img src="${photo(p.photo)}" alt="" decoding="sync"><span><span><b>${p.name}</b>${about(p)}</span>${icon('next', 17)}</span></button>
        <div class="acts"><button type="button" class="act" data-act="like" data-id="${i}" aria-pressed="${post.liked}" aria-label="Like ${post.who}’s date">${icon('heart')}<span>${post.likes + (post.liked ? 1 : 0)}</span></button>
        <button type="button" class="act" data-act="comment" data-id="${i}" aria-expanded="false" aria-label="Comment on ${post.who}’s date">${icon('bubble')}<span>${post.comments.length}</span></button>
        <button type="button" class="act" data-act="save" data-id="${post.place}" aria-pressed="${state.saved.has(post.place)}" aria-label="Save ${p.name} to wishlist">${icon('save')}</button></div>
        <ul class="lines">${post.comments.map(line).join('')}</ul>
        <div class="fold"><div><form class="reply" data-form="comment" data-id="${i}"><label class="field">Write a comment<input maxlength="90" autocomplete="off"></label><button type="submit" class="fill line">Post comment</button></form></div></div></article>`;
    }).join('');

    const cards = () => places.map((p, i) => `<div class="spot" data-place="${i}"><button type="button" class="open" data-act="place" data-id="${i}"><img src="${photo(p.photo)}" alt="" ${photos ? 'decoding="sync"' : 'loading="lazy"'}><b>${p.name}</b><small>${about(p)}</small>${badge(p.score)}</button>
          <button type="button" class="square" data-act="save" data-id="${i}" aria-pressed="${state.saved.has(i)}" aria-label="Save ${p.name} to wishlist">${icon('save', 19)}</button></div>`).join('');

    const screens = {
      explore: () => `<div class="row"><h3 class="grow-1">Explore</h3><span class="strong quiet">Boston</span></div>
        <button type="button" class="fill wide find-date" data-act="finder" aria-expanded="${state.finding}"><span>Find a date</span>${icon('down', 18)}</button>
        <div class="fold finder${state.finding ? ' open' : ''}"><div><div class="asks">${questions.map(([key, ask, options]) => `<div><p>${ask}</p>${chips(ask, key, Object.entries(options), state[key], true)}</div>`).join('')}
          <div class="spend"><div class="row"><p class="grow-1">How much do you want to spend?</p><output>${lovelu.budgetLabel(state.budget)}</output></div>
          <input type="range" min="0" max="${lovelu.any}" step="1" value="${state.budget}" aria-label="Budget per person" aria-valuetext="${lovelu.budgetLabel(state.budget)}">
          <div class="row ends"><button type="button" data-act="budget" data-id="0">Free</button><button type="button" data-act="budget" data-id="${lovelu.any}">Any budget</button></div></div></div></div></div>
        <div class="segment${state.layout === 'list' ? ' second' : ''}" role="group" aria-label="Show places as">${[['photos', 'Photos'], ['list', 'List']].map(([id, name]) =>
          `<button type="button" data-act="layout" data-id="${id}" aria-pressed="${state.layout === id}">${icon(id, 17)}${name}</button>`).join('')}</div>
        <p class="results quiet"></p>
        <div class="cards" data-layout="${state.layout}">${cards()}</div>
        <div class="panel none" hidden><h4>Nothing here fits that yet</h4><p class="quiet">Change an answer or start fresh.</p><button type="button" class="fill line" data-act="clear">Clear my answers</button></div>`,

      friends: () => `${logo}<h3>Friends</h3><p class="quiet">Sample people and posts</p><div class="whose">${segments('Friends sections', 'feed', [['Friends', 'Feed', 'news'], ['Community', 'Community', 'globe'], ['Inbox', 'Inbox', 'mail']], state.feed)}</div>
        <div class="posts">${postList()}</div>`,

      place: () => {
        const p = places[state.place];
        const tip = tipFor(state.place);
        const mine = tip === undefined ? undefined : ratingFor(p.name);
        return `<button type="button" class="back" data-act="back">${icon('back', 22)}<span>${{ friends: 'Back to Friends', score: 'Back to my score', profile: 'Back to Profile' }[state.from] ?? 'Place details'}</span></button>
          <img class="cover" src="${photo(p.photo)}" alt="${p.name}" decoding="sync"><h3>${p.name}</h3><p class="quiet where-it-is">${about(p)}${p.score === undefined ? '' : ', Boston'}</p>
          <div class="row"><button type="button" class="fill grow-1" data-act="${mine ? 'scrap' : 'visit'}" data-id="${state.place}">${mine ? `${icon('book', 19)}${isAdded(state.place) ? 'See it in my scrapbook' : 'Add to my scrapbook'}` : `${icon('log', 19)}Log visit`}</button>
          <button type="button" class="square" data-act="save" data-id="${state.place}" aria-pressed="${state.saved.has(state.place)}" aria-label="Save ${p.name} to wishlist">${icon('save', 19)}</button></div>
          ${mine ? `<button type="button" class="fill text wide" data-act="visit" data-id="${state.place}">${mine.score === undefined ? 'You logged this. Change it' : `Your score is ${mine.score.toFixed(1)}. Change it`}</button>` : ''}
          <div class="section"><h4>${state.who ? plansFor[plan()] : 'An idea to try'}</h4><p>${p.idea.plans[plan()]}</p></div>
          ${p.comments.length ? `<div class="section"><div class="row"><span class="eyebrow grow-1">Sample community score</span>${badge(p.score, ' / 10')}</div></div>` : ''}
          <div class="section"><h4>Anonymous reviews</h4>${p.comments.length ? '<p class="quiet">Sample reviews</p>' : ''}<ul class="tips">${mine ? tipLine([[mine.enjoy, mine.again], tip, true]) : ''}${p.comments.map(([, score, text]) => tipLine([answersFor(score), text])).join('')}</ul>${mine || p.comments.length ? '' : '<p class="quiet">No reviews yet. Log a visit and leave the first one.</p>'}</div>
          <div class="section"><h4>Before you go</h4><dl class="facts">${[['Hours', p.idea.hours], ['Cost', p.idea.cost], ['Booking', p.idea.book]].map(([name, text]) => (text ? `<dt>${name}</dt><dd>${text}</dd>` : '')).join('')}</dl></div>
          ${p.idea.site ? `<a class="fill text" href="${p.idea.site}" target="_blank" rel="noopener">${icon('globe', 19)}Official website<span class="unseen"> (opens in a new tab)</span></a>` : ''}`;
      },

      log: () => {
        const { place, enjoy, again: back, tip } = state.draft;
        if (place === undefined) {
          return `${logo}<div class="stack"><h3>Quick log</h3><p class="quiet">Pick a place you’ve been, then answer two quick questions.</p>
            <label class="field">Find a place<input class="find" placeholder="Search Boston" maxlength="40" autocomplete="off"></label>
            <div><p class="strong found">Boston places</p>${places.map((p, i) => row('pick', i, kinds[p.kind], p.name, about(p))).join('')}<p class="quiet nothing" hidden>No matching places. Try a shorter name.</p></div></div>`;
        }
        const p = places[place];
        const names = (options) => Object.keys(options).map((name) => [name, name]);
        return `${logo}<div class="stack"><h3>Quick log</h3><div class="panel chosen"><div class="row"><img src="${photo(p.photo)}" alt="" decoding="sync"><p class="strong grow-1">${p.name}</p></div>
          <button type="button" class="fill text" data-act="unpick">Change place</button></div>
          <p class="strong">How was your experience?</p>${chips('How was your experience?', 'enjoy', names(enjoyed), enjoy)}
          <div class="fold again${enjoy ? ' open' : ''}"><div class="stack"><p class="strong">Would you do it again?</p>${chips('Would you do it again?', 'again', names(again), back)}</div></div>
          <div class="fold finish${enjoy && back ? ' open' : ''}"><div class="stack"><label class="field tip">Add a note (optional)<textarea rows="2" maxlength="90" placeholder="What should the next person know?">${escape(tip ?? '')}</textarea></label>
          <button type="button" class="fill" data-act="finish">Next</button><p class="quiet">In the app you choose who sees it. Here, it posts without your name.</p></div></div></div>`;
      },

      compare: () => {
        const other = placeNamed(rival().name);
        const side = (id, p) => `<button type="button" class="versus" data-act="prefer" data-id="${id}"><img src="${photo(p.photo)}" alt="" decoding="sync"><b>${p.name}</b></button>`;
        return `${logo}<div class="stack"><h3>Which would you rather do again?</h3><p class="quiet">Comparing places is how your list gets its order.</p>
          <div class="pairing">${side('new', places[state.place])}${side('old', other)}</div>
          <div class="row"><button type="button" class="fill line grow-1" data-act="prefer" data-id="both">Both equally</button><button type="button" class="fill text grow-1" data-act="prefer" data-id="skip">Skip</button></div></div>`;
      },

      score: () => {
        const p = places[state.place];
        const mine = ratingFor(p.name);
        return `${logo}<div class="stack"><div class="panel outcome"><p class="quiet">${about(p)}</p><h3>${p.name}</h3>
          <div class="row"><div class="grow-1"><div class="your-score">${mine.score === undefined ? 'Saved<strong class="logged">Logged</strong>' : `Your score<strong>${mine.score.toFixed(1)}</strong>`}</div><p class="strong">${mine.score === undefined ? 'Compare it next time to get a score.' : `#${mine.position} of your ${state.ratings.length} experiences`}</p></div><img src="${photo(p.photo)}" alt="" decoding="sync"></div></div>
          <button type="button" class="fill" data-act="scrap" data-id="${state.place}">${icon('book', 19)}${isAdded(state.place) ? 'See it in my scrapbook' : 'Add to my scrapbook'}</button>
          <button type="button" class="fill line" data-act="place" data-id="${state.place}">${tipFor(state.place) ? 'See my note on the place page' : 'See the place page'}</button>
          <button type="button" class="fill text" data-act="visit" data-id="${state.place}">Change my rating</button></div>`;
      },

      journal: () => `${journalTop('journal')}<div>${rank(state.ratings).map((rating) => `<div class="memory-row rank-row"><span class="rank">${rating.score === undefined ? '–' : `#${rating.position}`}</span><img src="${photo(placeNamed(rating.name).photo)}" alt="" decoding="sync"><div><b>${rating.name}</b><span class="quiet">${placeNamed(rating.name).kind} · ${placeNamed(rating.name).area} · 1 visit</span></div>${rating.score === undefined ? '<span class="badge">Logged</span>' : badge(rating.score)}</div>`).join('')}</div>
        <button type="button" class="fill line wide more" data-act="tab" data-id="log">Rate another place</button>`,

      calendar: () => `${journalTop('calendar')}<div class="month">${calendar()}</div>`,

      book: () => `${journalTop('book')}<p class="quiet how">Drag a date to move it. Tap its heart to add it to the gold vine.</p><div class="here"></div>${keys()}<button type="button" class="fill line wide" data-act="tidy">Tidy up</button>`,

      shared: () => `${journalTop('shared')}<div class="row pair-row"><span class="row pair">${face('You')}${state.joined ? face('Sam') : '<span class="face-dot empty" aria-hidden="true">+</span>'}</span><p class="grow-1 pair-text quiet">${pairText()}</p></div>
        <div class="fold ask${state.joined ? '' : ' open'}"><div><button type="button" class="fill wide" data-act="invite">Invite Sam</button></div></div>
        <div class="here"></div>${keys()}<button type="button" class="fill line wide offer" data-act="offer"></button>
        <div class="fold notes${state.joined ? ' open' : ''}"><div><div class="section"><h4>Notes to each other</h4><ul class="lines">${state.notes.map(line).join('')}</ul>
        <form class="reply" data-form="note"><label class="field">Write a note to Sam<input maxlength="90" autocomplete="off"></label><button type="submit" class="fill line">Post note</button></form></div></div></div>`,

      profile: () => `${logo}<div class="row"><span class="face-dot big" aria-hidden="true">Me</span><div><h4>You</h4><p class="quiet">Sample profile · Boston</p></div></div>
        <div class="section">${row('go', 'book', 'leaf', 'Scrapbook', `${dates(state.mine.length)} on your vine`)}${row('go', 'shared', 'people', state.joined ? 'Our scrapbook' : 'Share a scrapbook', state.joined ? `You and Sam, ${dates(state.ours.length)}` : 'With your partner or a friend')}</div>
        <div class="section"><h4>Your top places</h4>${rank(state.ratings).slice(0, 4).map((rating) => `<div class="row"><span class="quiet">${place(rating)}</span><b class="grow-1">${rating.name}</b>${rating.score === undefined ? '<span class="badge">Logged</span>' : badge(rating.score)}</div>`).join('')}</div>
        <div class="section"><h4>Wishlist</h4>${[...state.saved].map((i) => row('place', i, kinds[places[i].kind], places[i].name, about(places[i]))).join('') || '<p class="quiet">Save a place in Explore and it will wait for you here.</p>'}</div>`,
    };

    const fade = (el, from, to, ms) => (calm.matches ? Promise.resolve() : el.animate([{ opacity: from }, { opacity: to }], { duration: ms, fill: to ? 'none' : 'forwards' }).finished.catch(() => {}));
    function pop(el) { if (!calm.matches) el.animate([{ scale: 1 }, { scale: 1.32 }, { scale: 1 }], { duration: 380, easing: 'ease-out' }); }
    function appear(el) {
      if (calm.matches) return;
      el.style.overflow = 'hidden';
      el.animate([{ height: 0, paddingBlock: 0, opacity: 0 }, { height: `${el.offsetHeight}px`, opacity: 1 }], { duration: 360, easing: soft }).finished.then(() => { el.style.overflow = ''; }, () => {});
    }
    async function swap(el, change) {
      const away = calm.matches ? undefined : el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' });
      await away?.finished;
      change();
      away?.cancel();
      fade(el, 0, 1, 280);
    }
    function open(fold, on) { fold.classList.toggle('open', on); fold.firstElementChild.inert = !on; }

    const fits = (p) => lovelu.fits(p.idea, state.mood, state.budget);
    let sifting = 0;
    async function sift(still) {
      const turn = (sifting += 1);
      const from = page;
      const list = [...from.querySelectorAll('.spot')];
      const show = list.map((el) => fits(places[el.dataset.place]));
      const count = show.filter(Boolean).length;
      const quiet = still || calm.matches;
      from.querySelector('.results').textContent = `${count} ${count === 1 ? 'place' : 'places'} · Sample scores`;
      if (!quiet) {
        const leaving = list.filter((el, i) => !show[i] && !el.hidden).map((el) => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 170, fill: 'forwards' }));
        await Promise.all(leaving.map((a) => a.finished.catch(() => {})));
        if (turn !== sifting || page !== from) { for (const a of leaving) a.cancel(); return; }
        requestAnimationFrame(() => { for (const a of leaving) a.cancel(); });
      }
      const before = list.map((el) => (el.hidden ? null : el.getBoundingClientRect()));
      list.forEach((el, i) => { el.hidden = !show[i]; });
      from.querySelector('.none').hidden = count > 0;
      if (quiet) return;
      if (!count) fade(from.querySelector('.none'), 0, 1, 300);
      list.forEach((el, i) => {
        if (!show[i]) return;
        const now = el.getBoundingClientRect();
        const was = before[i];
        if (!was) el.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 340, easing: soft });
        else if (was.left !== now.left || was.top !== now.top) el.animate([{ transform: `translate(${was.left - now.left}px, ${was.top - now.top}px)` }, { transform: 'none' }], { duration: 400, easing: soft });
      });
    }

    const tabOf = (route) => ({ place: { friends: 'friends', score: 'log', profile: 'profile' }[state.from] ?? 'explore', score: 'log', compare: 'log', book: 'journal', shared: 'journal', calendar: 'journal' }[route] ?? route);
    function show(route, how) {
      const old = page;
      if (old) state.scroll[state.route] = old.scrollTop;
      state.route = route;
      changed = performance.now();
      const next = make(`<div class="page" tabindex="-1" data-route="${route}">${screens[route]()}</div>`);
      for (const fold of next.querySelectorAll('.fold')) fold.firstElementChild.inert = !fold.classList.contains('open');
      page = next;
      board = undefined;
      if (how === 'pop') old.before(next); else stage.append(next);
      if (route === 'book' || route === 'shared') {
        board = createBoard(route === 'book' ? state.mine : state.ours, { hidden: state.hidden, moved: () => did('move') });
        next.querySelector('.here').replaceWith(board.el);
        if (route === 'shared') { waitForSam(); offer(); }
        board.sync(!state.seen.has(route));
        state.seen.add(route);
      }
      if (route === 'explore') sift(true);
      if (how === 'pop') next.scrollTop = state.scroll[route] ?? 0;
      for (const button of bar.children) {
        if (button.dataset.id === tabOf(route)) button.setAttribute('aria-current', 'page'); else button.removeAttribute('aria-current');
      }
      routed(route, state);
      if (!old) return;
      old.inert = true;
      old.setAttribute('aria-hidden', 'true');
      if (calm.matches) { for (const other of [...stage.children]) if (other !== next) other.remove(); return; }
      const time = { duration: 400, easing: soft, fill: 'both' };
      const gone = () => old.remove();
      if (how === 'pop') {
        next.animate([{ transform: 'translateX(-7%)' }, { transform: 'none' }], { ...time, fill: 'none' });
        old.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(16%)' }], time).finished.then(gone, gone);
      } else {
        const [enter, leave] = { push: ['16%', '-7%'], right: ['5%', '-4%'], left: ['-5%', '4%'], fade: ['0', '0'] }[how];
        next.animate([{ opacity: 0, transform: `translateX(${enter})` }, { opacity: 1, transform: 'none' }], { ...time, fill: 'none' });
        old.animate([{ transform: 'none' }, { transform: `translateX(${leave})` }], time).finished.then(gone, gone);
      }
    }
    function go(route) {
      if (route === state.route) {
        const still = page;
        const start = still.scrollTop;
        if (start) frames(calm.matches ? 0 : 420, (t) => { still.scrollTop = start * (1 - glideEase(t)); });
        return;
      }
      const order = tabs.map(([id]) => id);
      const by = order.indexOf(tabOf(route)) - order.indexOf(tabOf(state.route));
      show(route, by === 0 ? 'fade' : by > 0 ? 'right' : 'left');
    }

    function waitForSam() {
      if (!state.joined) for (const [x, y] of [0, 1].map((i) => spotAt(i, boardHeight(state.ours)))) board.el.append(make(`<div class="waiting" style="left:${x * 100}%;top:${y * 100}%">Sam’s dates go here</div>`));
    }
    const unshared = () => state.mine.filter((m) => !state.ours.some((other) => other.title === m.title)).at(-1);
    function offer() {
      const m = unshared();
      const button = page.querySelector('.offer');
      button.hidden = !m;
      if (m) button.textContent = `Add “${m.title}” here`;
    }
    function countUp() {
      const strong = page.querySelector('.your-score strong');
      const { score } = ratingFor(places[state.place].name);
      if (score !== undefined && !calm.matches) frames(1000, (t) => { strong.textContent = (score * (1 - (1 - t) ** 3)).toFixed(1); });
    }

    const actions = {
      tab: (id) => { if (id === 'log' && state.route === 'log' && state.draft.place !== undefined) actions.unpick(); else go(id); },
      go,
      place: (id) => {
        state.from = ['friends', 'score', 'profile'].includes(state.route) ? state.route : 'explore';
        state.place = Number(id);
        show('place', 'push');
      },
      back: () => show(state.from, 'pop'),
      layout: (id, el) => {
        if (state.layout === id) return;
        state.layout = id;
        choose('layout', id);
        el.parentElement.classList.toggle('second', id === 'list');
        const cards = page.querySelector('.cards');
        swap(cards, () => { cards.dataset.layout = state.layout; });
      },
      save: (id, el) => {
        const i = Number(id);
        if (state.saved.has(i)) state.saved.delete(i); else state.saved.add(i);
        for (const other of page.querySelectorAll(`[data-act=save][data-id="${i}"]`)) press(other, state.saved.has(i));
        pop(el.querySelector('svg'));
      },
      clear: () => {
        if (page.querySelector('.none').contains(document.activeElement)) page.querySelector('[data-act=who]').focus({ preventScroll: true });
        state.who = null;
        state.mood = [];
        choose('who', null);
        choose('mood', []);
        spend(lovelu.any);
      },
      month: (id) => { state.back = Math.max(0, state.back + Number(id)); page.querySelector('.month').innerHTML = calendar(); page.querySelector(`[data-act=month][data-id="${id}"]`).focus({ preventScroll: true }); },
      feed: (id) => {
        if (state.feed === id) return;
        state.feed = id;
        choose('feed', id);
        page.querySelector('.segment.three').style.setProperty('--at', ['Friends', 'Community', 'Inbox'].indexOf(id));
        const list = page.querySelector('.posts');
        swap(list, () => { list.innerHTML = postList(); for (const fold of list.querySelectorAll('.fold')) open(fold, false); });
      },
      like: (id, el) => {
        const post = state.posts[id];
        post.liked = !post.liked;
        press(el, post.liked);
        el.querySelector('span').textContent = post.likes + (post.liked ? 1 : 0);
        pop(el.querySelector('svg'));
        if (post.liked) did('like');
      },
      comment: (id, el) => {
        const fold = page.querySelector(`[data-post="${id}"] .fold`);
        const on = !fold.classList.contains('open');
        open(fold, on);
        el.setAttribute('aria-expanded', String(on));
        if (!on) return;
        const here = page;
        const start = here.scrollTop;
        const by = fold.getBoundingClientRect().top + fold.firstElementChild.scrollHeight + 20 - here.getBoundingClientRect().bottom;
        if (by > 0) frames(calm.matches ? 0 : 460, (t) => { here.scrollTop = start + by * glideEase(t); });
      },
      visit: (id) => {
        const rated = tipFor(id) !== undefined && ratingFor(places[id].name);
        state.draft = { place: Number(id), ...(rated && { enjoy: rated.enjoy, again: rated.again, tip: tipFor(id) }) };
        show('log', 'push');
      },
      pick: (id) => { state.draft = { place: Number(id) }; show('log', 'push'); },
      unpick: () => { state.draft = {}; show('log', 'fade'); },
      enjoy: (id) => { state.draft.enjoy = id; choose('enjoy', id); open(page.querySelector('.fold.again'), true); },
      again: (id) => { state.draft.again = id; choose('again', id); open(page.querySelector('.fold.finish'), true); },
      finish: () => {
        const { place, enjoy, again: back, tip } = state.draft;
        const { name } = places[place];
        const before = state.ratings.find((rating) => rating.name === name)?.compare;
        state.ratings = [...state.ratings.filter((rating) => rating.name !== name), { name, enjoy, again: back, before }];
        state.tips[name] = (tip ?? '').trim();
        state.place = place;
        state.draft = {};
        show('compare', 'push');
      },
      prefer: (id) => {
        const mine = state.ratings.find((rating) => rating.name === places[state.place].name);
        const other = estimate(rival());
        mine.compare = { new: 1, both: 0.5, old: 0, skip: mine.before }[id];
        if (id === 'new') mine.settled = Math.max(estimate(mine), other + 0.001);
        if (id === 'old') mine.settled = Math.min(estimate(mine), other - 0.001);
        show('score', 'push');
        countUp();
        did('rate');
      },
      add: (who, el) => {
        if (state.asked[who]) return;
        const mine = state;
        const paint = (step) => {
          mine.asked[who] = step;
          if (mine !== state) return;
          for (const button of page.querySelectorAll(`[data-act=add][data-id="${who}"]`)) {
            button.setAttribute('aria-disabled', 'true');
            button.querySelector('span').textContent = asking[step];
          }
        };
        paint('sent');
        pop(el.querySelector('svg'));
        setTimeout(() => paint('friends'), 1500);
        did('add');
      },
      answer: (id) => {
        state.request = false;
        const list = page.querySelector('.posts');
        list.innerHTML = postList();
        if (id === 'yes') list.querySelector('.quiet').textContent = 'You and Jordan are friends now.';
        page.focus({ preventScroll: true });
      },
      finder: (id, el) => {
        state.finding = !state.finding;
        el.setAttribute('aria-expanded', String(state.finding));
        open(page.querySelector('.finder'), state.finding);
      },
      scrap: (id) => {
        const p = places[id];
        if (!isAdded(id)) {
          for (const m of state.mine) m.fresh = false;
          addMemory(state.mine, p.photo, p.memory, 'Today', { where: p.name, fromRating: true, fresh: true });
          state.seen.delete('book');
        }
        go('book');
      },
      love: (id, el) => {
        const m = [...state.mine, ...state.ours].find((item) => item.id === Number(id));
        m.liked = !m.liked;
        press(el, m.liked);
        pop(el.querySelector('svg'));
        board?.sync(true);
      },
      vine: (id, el) => {
        if (state.hidden.has(id)) state.hidden.delete(id); else state.hidden.add(id);
        el.setAttribute('aria-checked', String(!state.hidden.has(id)));
        board.sync(true);
      },
      tidy: () => { state.mine.forEach((m, i) => { [m.x, m.y] = spotAt(i, boardHeight(state.mine)); }); board.settle(); },
      invite: () => {
        if (state.joined) return;
        state.joined = true;
        page.querySelector('.lock span').textContent = 'Just you two';
        const { ours } = state;
        ours.waiting = 0;
        ours.unshift(memory('arboretum-skyline', 'That pink sunset', 'Mar 8', 0, { by: 'Sam', liked: true }), memory('jamaica-pond', 'The long way home', 'Jun 14', 1, { by: 'Sam' }));
        const height = boardHeight(ours);
        const taken = [0, 1].map((i) => spotAt(i, height));
        taken.forEach((spot, i) => { [ours[i].x, ours[i].y] = spot; });
        for (const m of ours.slice(2)) {
          if (taken.some(([x, y]) => Math.hypot(m.x - x, ((m.y - y) * height) / 476) < 0.25)) [m.x, m.y] = openSpot(ours.filter((other) => other !== m), height, boardRows(ours));
        }
        const focused = page.querySelector('.ask').contains(document.activeElement);
        open(page.querySelector('.ask'), false);
        open(page.querySelector('.notes'), true);
        for (const el of page.querySelectorAll('.waiting')) fade(el, 1, 0, 260).then(() => el.remove());
        page.querySelector('.pair').lastElementChild.replaceWith(make(face('Sam')));
        pop(page.querySelector('.pair').lastElementChild);
        const text = page.querySelector('.pair-text');
        text.textContent = pairText();
        if (focused) { text.tabIndex = -1; text.focus({ preventScroll: true }); }
        fade(text, 0, 1, 400);
        board.sync(true);
        board.settle();
        did('invite');
      },
      offer: () => {
        const m = unshared();
        if (!m) return;
        addMemory(state.ours, m.photo, m.title, m.when, { by: 'You', liked: m.liked });
        board.sync(true);
        offer();
      },
    };
    function spend(stop) {
      state.budget = stop;
      const label = lovelu.budgetLabel(stop);
      const slider = page.querySelector('.spend input');
      slider.value = stop;
      slider.setAttribute('aria-valuetext', label);
      page.querySelector('.spend output').textContent = label;
      sift();
    }
    actions.who = (id) => { state.who = state.who === id ? null : id; choose('who', state.who); };
    actions.mood = (id) => {
      state.mood = state.mood.includes(id) ? state.mood.filter((mood) => mood !== id) : [...state.mood, id];
      choose('mood', state.mood);
      sift();
    };
    actions.budget = (id) => spend(Number(id));

    function say(form) {
      const input = form.querySelector('input');
      const text = input.value.trim();
      if (!text) return;
      const kind = form.dataset.form;
      const note = kind !== 'comment';
      const list = { note: state.notes, chat: state.chat }[kind] ?? state.posts[form.dataset.id].comments;
      list.push(['You', text]);
      const lines = (note ? page : form.closest('.post')).querySelector('.lines');
      lines.append(make(line(['You', text])));
      appear(lines.lastElementChild);
      input.value = '';
      if (!note) {
        page.querySelector(`[data-act=comment][data-id="${form.dataset.id}"] span`).textContent = list.length;
        did('comment');
      }
    }
    root.addEventListener('click', (event) => {
      const el = event.target.closest('[data-act]');
      if (!el) return;
      if (event.detail && stage.contains(el) && performance.now() - changed < 400) return;
      const was = page;
      actions[el.dataset.act](el.dataset.id, el);
      if (page !== was) page.focus({ preventScroll: true });
    });
    root.addEventListener('submit', (event) => { event.preventDefault(); say(event.target); });
    root.addEventListener('input', ({ target }) => {
      if (target.matches('.tip textarea')) state.draft.tip = target.value;
      if (target.matches('.spend input')) spend(Number(target.value));
      if (!target.matches('.find')) return;
      const words = target.value.trim().toLowerCase();
      let count = 0;
      for (const button of page.querySelectorAll('[data-act=pick]')) {
        const p = places[button.dataset.id];
        const hit = `${p.name} ${about(p)}`.toLowerCase().includes(words);
        button.hidden = !hit;
        count += hit;
      }
      page.querySelector('.found').textContent = words ? 'Matching places' : 'Boston places';
      page.querySelector('.nothing').hidden = count > 0;
    });
    show(start);

    return {
      touch, go, say,
      find: (selector) => page.querySelector(selector) ?? bar.querySelector(selector),
      act: (el) => actions[el.dataset.act](el.dataset.id, el),
      get page() { return page; },
      get board() { return board; },
      get state() { return state; },
      openFeed(id) { if (state.feed !== id) { state.feed = id; show('friends', 'fade'); } },
      openComment() { const el = page.querySelector('[data-act=comment]'); if (el.getAttribute('aria-expanded') === 'false') actions.comment(el.dataset.id, el); },
      reset(route = 'explore', prepare = () => {}) {
        state = fresh();
        prepare(state);
        show(route, 'fade');
      },
    };
  }
  const bring = (el) => el.scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' });

  const watch = document.querySelector('#screen');
  const play = document.querySelector('#play');
  const steps = [...document.querySelectorAll('#steps button')];
  if (watch && play) {
    const partOf = { friends: 0, explore: 1, place: 1, log: 2, compare: 2, score: 2, journal: 3, book: 3, calendar: 3, shared: 4 };
    let run = 0;
    let touring = false;
    let started = false;
    let part = 0;
    let shown = 0;
    let at = { x: 180, y: 560 };
    const highlight = (now) => steps.forEach((button, i) => { if (i === now) button.setAttribute('aria-current', 'step'); else button.removeAttribute('aria-current'); });
    const phone = createPhone(watch, { start: 'friends', routed: (route, state) => {
      if (touring) return;
      const now = route === 'place' && state.from === 'friends' ? 0 : partOf[route];
      if (now !== undefined) part = now;
      highlight(now);
      if (started) play.textContent = part ? 'Continue the tour' : 'Play the tour';
    } });
    const { touch } = phone;

    function stop(label = 'Continue the tour') {
      run += 1;
      touring = false;
      watch.classList.remove('touring');
      touch.style.opacity = 0;
      phone.board?.hold();
      for (const el of watch.querySelectorAll('.pressed, .typing')) el.classList.remove('pressed', 'typing');
      play.textContent = label;
    }

    async function tour(first, jump) {
      const id = (run += 1);
      const clock = { stopped: () => run !== id, paused: () => shown < 0.3 || document.hidden };
      const wait = (ms) => frames(ms, null, clock);
      const rest = (ms) => { touch.style.opacity = 0; return wait(ms); };
      const put = (x, y) => { at = { x, y }; touch.style.translate = `${x}px ${y}px`; };
      const center = (el) => {
        const box = el.getBoundingClientRect();
        const frame = watch.getBoundingClientRect();
        return { x: box.left - frame.left + box.width / 2, y: box.top - frame.top + box.height / 2 };
      };
      async function scrollTo(top, ms = 650) {
        const { page } = phone;
        const start = page.scrollTop;
        const by = clamp(top, 0, page.scrollHeight - page.clientHeight) - start;
        if (Math.abs(by) < 4) return;
        await frames(calm.matches ? 0 : ms, (t) => { page.scrollTop = start + by * glideEase(t); }, clock);
      }
      async function reveal(el, place = 0.5) {
        const { page } = phone;
        if (!page.contains(el)) return;
        const box = el.getBoundingClientRect();
        const frame = page.getBoundingClientRect();
        if (box.top > frame.top + 40 && box.bottom < frame.bottom - 24) return;
        await scrollTo(page.scrollTop + box.top - frame.top - (page.clientHeight - box.height) * place);
      }
      async function glide(el) {
        const from = { ...at };
        const goal = center(el);
        touch.style.opacity = 1;
        await frames(calm.matches ? 0 : clamp(320 + Math.hypot(goal.x - from.x, goal.y - from.y) * 0.55, 400, 640), (t) => {
          const to = center(el);
          const k = glideEase(t);
          put(from.x + (to.x - from.x) * k, from.y + (to.y - from.y) * k);
        }, clock);
      }
      async function tap(selector, then = phone.act) {
        const el = phone.find(selector);
        await reveal(el);
        await glide(el);
        await wait(60);
        touch.classList.remove('press');
        void touch.offsetWidth;
        touch.classList.add('press');
        el.classList.add('pressed');
        await frames(150, (t) => { touch.style.scale = calm.matches ? 1 : 1 - Math.sin(t * Math.PI) * 0.2; }, clock);
        el.classList.remove('pressed');
        then(el);
      }
      async function type(field, text) {
        const box = field.closest('.field');
        touch.style.opacity = 0;
        box.classList.add('typing');
        for (let i = 1; i < text.length && !calm.matches; i += 1) {
          field.value = text.slice(0, i);
          field.dispatchEvent(new Event('input', { bubbles: true }));
          await wait(26 + ((i * 37) % 5) * 8 + (text[i - 1] === ' ' ? 40 : 0));
        }
        field.value = text;
        field.dispatchEvent(new Event('input', { bubbles: true }));
        await wait(200);
        box.classList.remove('typing');
      }

      const parts = [
        async () => {
          await rest(1000);
          await tap('[data-act=feed][data-id=Community]'); await rest(1300);
          const form = phone.find('.reply');
          await scrollTo(phone.page.scrollTop + center(phone.find('[data-act=like]')).y - watch.clientHeight * 0.45);
          await tap('[data-act=like]'); await wait(400);
          await tap('[data-act=comment]'); await wait(400);
          await type(form.querySelector('input'), 'Adding this to my list!');
          await tap('.reply button', () => phone.say(form)); await rest(1000);
          await tap('[data-act=add]'); await rest(2200);
        },
        async (jumped) => {
          if (!jumped) await tap('[data-act=tab][data-id=explore]');
          await rest(900);
          await tap('[data-act=finder]'); await rest(600);
          await tap('[data-act=who][data-id=partner]'); await wait(360);
          await tap('[data-act=mood][data-id=slow]'); await wait(360);
          await tap('[data-act=budget][data-id="0"]'); await rest(900);
          await tap('[data-act=place][data-id="0"]'); await rest(1400);
          await reveal(phone.find('.tips').lastElementChild, 0.9); await rest(1500);
        },
        async (jumped) => {
          if (!jumped) await tap('[data-act=tab][data-id=log]');
          await rest(850);
          await tap('[data-act=pick][data-id="0"]'); await rest(800);
          await tap('[data-id="Loved it"]'); await wait(400);
          await tap('[data-id="Definitely"]'); await wait(380);
          await reveal(phone.find('[data-act=finish]'), 0.8);
          await type(phone.find('.tip textarea'), places[0].tip);
          await tap('[data-act=finish]'); await rest(1300);
          await tap('[data-act=prefer][data-id=new]'); await rest(2000);
        },
        async (jumped) => {
          if (!jumped) await tap('[data-act=scrap]');
          await rest(500);
          await scrollTo(phone.page.scrollHeight, 700);
          await wait(700);
          const { mine } = phone.state;
          await tap(`[data-act=love][data-id="${mine.at(-1).id}"]`); await wait(950);
          const [, m] = mine;
          const card = phone.board.card(m).el;
          await glide(card);
          phone.board.hold(m);
          await wait(150);
          const from = { x: m.x, y: m.y };
          await frames(calm.matches ? 0 : 1200, (t) => {
            const k = glideEase(t);
            phone.board.moveTo(m, from.x - 0.09 * Math.sin(k * Math.PI), from.y + 0.29 * k, true);
            const { x, y } = center(card);
            put(x, y);
          }, clock);
          phone.board.hold();
          await rest(950);
        },
        async (jumped) => {
          if (!jumped) await tap('[data-act=go][data-id=shared]');
          await rest(900);
          await tap('[data-act=invite]'); await rest(1900);
          const form = phone.find('[data-form=note]');
          await scrollTo(phone.page.scrollHeight, 750);
          await wait(250);
          await type(form.querySelector('input'), 'Same time next year?');
          await tap('[data-form=note] button', () => phone.say(form)); await wait(420);
          await scrollTo(phone.page.scrollHeight, 400);
          await rest(700);
          await scrollTo(0, 900);
          await rest(1300);
        },
      ];
      const prepare = (state) => {
        const p = places[0];
        if (first > 0) { state.posts[2].liked = true; state.posts[2].comments.push(['You', 'Adding this to my list!']); state.asked.Rosa = 'friends'; }
        if (first > 2) {
          state.ratings.push({ name: p.name, enjoy: 'Loved it', again: 'Definitely', compare: 1 });
          state.tips[p.name] = p.tip;
          addMemory(state.mine, p.photo, p.memory, 'Today', { where: p.name, fromRating: true, fresh: true, liked: first > 3 });
        }
      };

      touring = true;
      started = true;
      part = first;
      play.textContent = 'Stop the tour';
      highlight(first);
      try {
        await Promise.race([preload(), wait(5200)]);
        if (clock.stopped()) return;
        watch.classList.add('touring');
        put(at.x, at.y);
        if (jump) phone.reset(['friends', 'explore', 'log', 'book', 'shared'][first], prepare);
        for (part = first; part < parts.length; part += 1) {
          highlight(part);
          await parts[part](part === first);
        }
        part = 0;
        stop('Play it again');
      } catch (error) {
        if (error.message !== 'stopped') { stop(); throw error; }
      }
    }

    const begin = (first) => {
      const box = watch.getBoundingClientRect();
      if (innerWidth <= 960 && (box.top < 0 || box.bottom > innerHeight)) bring(watch.parentElement);
      if (touring) stop();
      tour(first, true);
    };
    play.addEventListener('click', () => { if (touring) stop(); else begin(part); });
    steps.forEach((button, i) => button.addEventListener('click', () => begin(i)));

    const take = () => { started = true; if (touring) stop(); };
    watch.addEventListener('pointerdown', (event) => { if (event.pointerType === 'mouse' || event.target.closest('.card')) take(); }, true);
    watch.addEventListener('click', take, true);
    watch.addEventListener('focusin', take);

    new IntersectionObserver((entries) => {
      const { boundingClientRect: box, intersectionRect: seen, rootBounds } = entries.at(-1);
      shown = seen.height / Math.min(box.height, rootBounds?.height ?? innerHeight);
      if (shown > 0.7 && !started && !calm.matches) setTimeout(() => { if (shown > 0.7 && !started && !document.hidden) tour(0, false); }, 500);
    }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20) }).observe(watch);
  }

  const own = document.querySelector('#try-screen');
  const missions = document.querySelector('#missions');
  if (own && missions) {
    const list = [
      ['rate', 'Rate a place you’ve been', 'log', '[data-act=pick], [data-act=enjoy], [data-act=prefer]'],
      ['like', 'Like someone’s date', 'friends', '[data-act=like]'],
      ['comment', 'Leave a comment', 'friends', '.reply .field'],
      ['add', 'Add a friend from Community', 'friends', '[data-act=add]'],
      ['move', 'Move a photo on your scrapbook', 'book', '.card'],
      ['invite', 'Share a scrapbook with Sam', 'shared', '[data-act=invite]'],
    ];
    const done = new Set();
    const message = document.querySelector('#missions-done');
    missions.innerHTML = list.map(([id, text]) => `<li><button type="button" data-mission="${id}"><span class="tick" aria-hidden="true">${icon('check', 18)}</span><span>${text}<span class="unseen state"></span></span></button></li>`).join('');
    const update = () => {
      for (const button of missions.querySelectorAll('button')) {
        const yes = done.has(button.dataset.mission);
        button.classList.toggle('done', yes);
        button.querySelector('.state').textContent = yes ? ', done' : '';
      }
      message.textContent = done.size === list.length ? 'You did all six. Now picture it with your own people and places.' : '';
    };
    const phone = createPhone(own, { did: (what) => { if (!done.has(what)) { done.add(what); update(); } } });
    const reveal = () => {
      const box = own.getBoundingClientRect();
      if (innerWidth <= 960 && (box.top < 0 || box.bottom > innerHeight)) bring(own.parentElement);
    };
    missions.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      const [id, , route, target] = list.find((item) => item[0] === button.dataset.mission);
      phone.go(route);
      if (id === 'add') phone.openFeed('Community');
      else if (route === 'friends' && phone.state.feed === 'Inbox') phone.openFeed('Friends');
      if (id === 'comment') phone.openComment();
      const hint = phone.find(target);
      if (hint) {
        const spot = hint.getBoundingClientRect();
        const view = phone.page.getBoundingClientRect();
        if (spot.top < view.top || spot.bottom > view.bottom - 76) phone.page.scrollTop += spot.top - view.top - view.height * 0.4;
        hint.classList.add('hint');
      }
      setTimeout(() => hint?.classList.remove('hint'), 2700);
      reveal();
    });
    document.querySelector('#start-over').addEventListener('click', () => { done.clear(); update(); phone.reset(); reveal(); });
  }

  const near = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) { preload(); near.disconnect(); }
  }, { rootMargin: '400px' });
  const root = document.documentElement;
  const look = () => { for (const el of [watch, own]) if (el) near.observe(el); };
  if (!root.classList.contains('opening')) look();
  else new MutationObserver((_, once) => {
    if (root.classList.contains('opening')) return;
    once.disconnect();
    look();
  }).observe(root, { attributes: true, attributeFilter: ['class'] });
}
