// The scrapbook album in the demo phones. It matches the album in the app: a cover, one paper page per date, month tabs and an All pages vine.
const loveluAlbum = (() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const soft = 'cubic-bezier(.4, .1, .25, 1)';
  const escape = (text) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const make = (html) => { const box = document.createElement('template'); box.innerHTML = html.trim(); return box.content.firstElementChild; };
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const papers = [
    ['#FCF8F0', '#C8BDF7'], ['#F3E2D9', '#D98A6C'], ['#F6EBD2', '#96A68A'], ['#E2EBCF', '#C8BDF7'], ['#E9E3F6', '#96A68A'], ['#FCF8F0', '#D98A6C'],
    ['#25442C', '#C8BDF7'], ['#F3E2D9', '#C8BDF7'], ['#E2EBCF', '#D98A6C'], ['#F6EBD2', '#D98A6C'], ['#F5EEE1', '#C8BDF7'], ['#25442C', '#D98A6C'],
  ];
  const tabs = { 0: '#C8BDF7', 1: '#EED9CE', 4: '#C8BDF7', 5: '#FFFCF5', 7: '#EED9CE', 9: '#E3BD6C' };
  const isDark = (month) => month === 6 || month === 11;
  const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20C5.5 15 3 11.8 3 8.5A4.7 4.7 0 0 1 12 6.7 4.7 4.7 0 0 1 21 8.5C21 11.8 18.5 15 12 20Z"/></svg>';
  const layouts = [
    { title: [7, 5], photo: [9, 27, 82, 62, -2.5], tag: [50, 80, 3], card: [16, 76] },
    { title: [7, 66], photo: [20, 9, 70, 54, 2.5], tag: [5, 43, -4], card: [10, 78] },
    { title: [7, 5], photo: [14, 24, 78, 60, 2], tag: [5, 76, -3], card: [18, 74] },
  ];

  /** The book in order: a cover, a page for each date and a page with room for the next one. */
  function pagesOf(list, dayOf) {
    const dated = [...list].map((m) => ({ m, id: String(m.id), day: dayOf(m.when) })).sort((a, b) => a.day - b.day);
    dated.forEach((page, i) => {
      const before = dated[i - 1]?.day;
      page.opens = !before || before.getMonth() !== page.day.getMonth() || before.getFullYear() !== page.day.getFullYear();
      page.number = i + 1;
    });
    return [{ id: 'cover', dates: dated }, ...dated, { id: 'end' }];
  }

  function cutTitle(text, year, accent) {
    const looks = [['#FFFBF0', '#182B1D'], ['#22301F', '#FBF3E1'], [accent, accent === '#25442C' ? '#FCF8F0' : '#182B1D'], ['#D3B791', '#182B1D']];
    let n = text.length;
    const word = (letters) => `<span class="cut-word">${[...letters].map((letter) => {
      n += 1;
      const [paper, ink] = looks[(n * 7 + letter.charCodeAt(0)) % 4];
      const cased = (n * 5 + letter.charCodeAt(0)) % 3 ? letter.toUpperCase() : letter.toLowerCase();
      return `<i class="${(n + letter.charCodeAt(0)) % 5 < 2 ? 'old' : ''}" style="background:${paper};color:${ink};rotate:${((n * 37) % 9) - 4}deg">${cased}</i>`;
    }).join('')}</span>`;
    return `${text.split(' ').map(word).join('')}${year ? `<em>${year}</em>` : ''}`;
  }

  function sheet(page, { photo, title, note, mini, moving }) {
    if (page.id === 'cover') {
      const { dates } = page;
      const years = [...new Set(dates.map(({ day }) => day.getFullYear()))];
      return `<div class="sheet cover-sheet"><div class="cloth"><i class="spine"></i><i class="corner"></i><i class="corner low"></i>
        <div class="well"><span class="peeker">${window.bunny.draw('peek')}</span>${dates.length ? `<img src="${photo(dates[0].m.photo)}" alt="" decoding="sync" draggable="false">` : ''}</div>
        <div class="cover-words"><b>${title}</b><span>${dates.length} ${dates.length === 1 ? 'date' : 'dates'}<br>${years.length > 1 ? `${years[0]} to ${years.at(-1)}` : years[0] ?? ''}</span>
        ${mini ? '' : '<button type="button" data-act="turn" data-id="next">Open the album</button>'}</div></div></div>`;
    }
    if (page.id === 'end') {
      return `<div class="sheet end-sheet" style="--paper:#FCF8F0"><div class="next-one"><span>${window.bunny.draw('sit')}</span></div><p class="hand">${note}</p></div>`;
    }
    const { m, day, opens, number } = page;
    const month = day.getMonth();
    const [paper, accent] = papers[month];
    const at = layouts[number % layouts.length];
    const spot = (piece) => { const [x, y] = m.moved?.[piece] ?? [0, 0]; return `--x:${x};--y:${y}`; };
    const grip = (piece, name) => (mini ? '' : ` data-piece="${piece}"${moving ? ` tabindex="0" role="group" aria-label="${name}. Use the arrow keys to move it."` : ''}`);
    const heading = number === 1 ? 'Where it started' : months[month];
    return `<div class="sheet date-sheet${isDark(month) ? ' dark' : ''}${moving && !mini ? ' moving' : ''}" style="--paper:${paper};--accent:${accent}">
      <i class="scrap one"></i><i class="scrap two"></i>
      ${opens ? `<h4 class="cut" style="left:${at.title[0]}cqw;top:${at.title[1]}cqw">${mini ? '' : `<span class="unseen">${heading}, ${months[month]} ${day.getFullYear()}</span>`}<span aria-hidden="true">${cutTitle(heading, number === 1 ? '' : day.getFullYear(), accent)}</span></h4>` : ''}
      <figure class="print piece"${grip('photo', 'Photo')} style="left:${at.photo[0]}cqw;top:${at.photo[1]}cqw;width:${at.photo[2]}cqw;height:${at.photo[3]}cqw;rotate:${at.photo[4]}deg;${spot('photo')}"><img src="${photo(m.photo)}" alt="" decoding="sync" draggable="false"></figure>
      <div class="place-tag piece"${grip('tag', 'Place tag')} style="left:${at.tag[0]}cqw;top:${at.tag[1]}cqw;rotate:${at.tag[2]}deg;${spot('tag')}"><b>${escape(m.where)}</b>${m.by ? `<small>added by ${m.by === 'You' ? 'you' : m.by}</small>` : ''}<span class="hand">${escape(m.when)}</span></div>
      <div class="note-card piece"${grip('card', 'Note')} style="left:${at.card[0]}cqw;width:${at.card[1]}cqw;${spot('card')}"><b>${escape(m.title)}</b>${m.note ? `<p class="hand">${escape(m.note)}</p>` : ''}
        ${mini ? (m.liked ? `<span class="love-it on">${heart}</span>` : '') : `<button type="button" class="love-it" data-act="love" data-id="${m.id}" aria-pressed="${m.liked}" aria-label="Favorite ${escape(m.title)}">${heart}</button>`}</div>
      <small class="foot">${months[month]} ${day.getFullYear()} · Sample photo</small><small class="foot number">${number}</small></div>`;
  }

  function create({ pages, at, label, look, moved, turned }) {
    const el = make(`<section class="album" role="region" aria-label="${label}"><div class="desk"><div class="leaves"></div><div class="month-tabs" role="group" aria-label="Months"></div></div>
      <div class="turns"><button type="button" data-act="turn" data-id="first">Start</button><button type="button" class="arrow" data-act="turn" data-id="prev" aria-label="Previous page">‹</button>
      <button type="button" class="all-pages" data-act="vine"><b>All pages</b><small role="status"></small></button><button type="button" class="arrow" data-act="turn" data-id="next" aria-label="Next page">›</button><button type="button" data-act="turn" data-id="last">Newest</button></div></section>`);
    const leaves = el.querySelector('.leaves');
    const line = el.querySelector('.month-tabs');
    let id = at;
    let moving = false;
    let settle = () => {};
    const index = () => Math.max(0, pages().findIndex((page) => page.id === id));
    const leaf = () => make(`<div class="leaf">${sheet(pages()[index()], { ...look(), moving })}</div>`);

    function controls() {
      const all = pages();
      const now = index();
      const month = all[now].day;
      line.innerHTML = all.filter((page) => page.opens).map(({ id: first, day }) => {
        const on = month && month.getMonth() === day.getMonth() && month.getFullYear() === day.getFullYear();
        const color = tabs[day.getMonth()] ?? papers[day.getMonth()][0];
        return `<button type="button" data-act="turn" data-id="${first}" aria-pressed="${on}" aria-label="Go to ${months[day.getMonth()]} ${day.getFullYear()}" style="background:${color}${isDark(day.getMonth()) ? ';color:#FCF8F0' : ''}">${months[day.getMonth()].slice(0, 3)}</button>`;
      }).join('');
      const newest = all.at(-2);
      const stop = { first: now === 0, prev: now === 0, next: now === all.length - 1, last: all[now] === newest };
      for (const [name, off] of Object.entries(stop)) el.querySelector(`.turns [data-id=${name}]`).setAttribute('aria-disabled', String(off));
      el.querySelector('[role=status]').textContent = now === 0 ? 'Cover' : now === all.length - 1 ? 'Last page' : `${now} of ${all.length - 2}`;
    }
    function paint() {
      settle();
      leaves.replaceChildren(leaf());
      controls();
    }
    function turn(to) {
      const all = pages();
      const now = index();
      const next = clamp({ first: 0, prev: now - 1, next: now + 1, last: all.length - 2 }[to] ?? all.findIndex((page) => page.id === to), 0, all.length - 1);
      if (next === now) return;
      settle();
      moving = false;
      const deep = leaves.clientWidth * 8;
      const old = leaves.firstElementChild;
      id = all[next].id;
      const fresh = leaf();
      leaves.append(fresh);
      controls();
      turned(id);
      old.inert = true;
      if (calm.matches) { old.remove(); return; }
      const ahead = next > now;
      const lifted = ahead ? old : fresh;
      lifted.classList.add('lifted');
      const flat = `perspective(${deep}px) rotateY(0deg)`;
      // At a right angle the page is edge-on over the spine, so nothing of it is left to see when it goes.
      const gone = `perspective(${deep}px) rotateY(-90deg)`;
      const time = { duration: 560, easing: soft, fill: 'both' };
      const motion = lifted.animate([{ transform: ahead ? flat : gone }, { transform: ahead ? gone : flat }], time);
      const shades = [[lifted, 0, 0.28], [ahead ? fresh : old, 0.18, 0]].map(([page, start, end]) => page.animate([{ opacity: ahead ? start : end }, { opacity: ahead ? end : start }], { ...time, pseudoElement: '::after' }));
      settle = () => { settle = () => {}; old.remove(); fresh.classList.remove('lifted'); for (const one of [motion, ...shades]) one.cancel(); };
      motion.finished.then(() => settle(), () => {});
    }

    const pieceOf = (name) => leaves.lastElementChild.querySelector(`[data-piece=${name}]`);
    function shift(name, x, y) {
      const { m } = pages()[index()];
      m.moved = { ...m.moved, [name]: [clamp(x, -45, 45), clamp(y, -60, 60)] };
      const piece = pieceOf(name);
      piece.style.setProperty('--x', m.moved[name][0]);
      piece.style.setProperty('--y', m.moved[name][1]);
    }
    const spotOf = (name) => pages()[index()].m.moved?.[name] ?? [0, 0];
    let grab;
    let swiped = false;
    leaves.addEventListener('pointerdown', (event) => {
      if (event.button) return;
      swiped = false;
      const piece = moving && !event.target.closest('button') && event.target.closest('[data-piece]');
      grab = { piece: piece ? piece.dataset.piece : undefined, x: event.clientX, y: event.clientY, from: piece ? spotOf(piece.dataset.piece) : undefined };
      if (piece) { piece.setPointerCapture(event.pointerId); piece.classList.add('held'); }
    });
    leaves.addEventListener('pointermove', (event) => {
      if (!grab?.piece) return;
      const unit = 100 / leaves.clientWidth;
      shift(grab.piece, grab.from[0] + (event.clientX - grab.x) * unit, grab.from[1] + (event.clientY - grab.y) * unit);
      if (Math.hypot(event.clientX - grab.x, event.clientY - grab.y) > 12) grab.far = true;
    });
    const drop = (event) => {
      if (!grab) return;
      const { piece, far, x, y } = grab;
      grab = undefined;
      if (piece) { pieceOf(piece)?.classList.remove('held'); if (far) moved(); return; }
      const across = event.clientX - x;
      if (event.type !== 'pointerup' || moving || Math.abs(across) < 36 || Math.abs(across) < Math.abs(event.clientY - y) * 1.4) return;
      swiped = true;
      turn(across < 0 ? 'next' : 'prev');
    };
    el.addEventListener('pointerup', drop);
    el.addEventListener('pointercancel', drop);
    leaves.addEventListener('pointerleave', (event) => { if (!grab?.piece) drop(event); });
    leaves.addEventListener('click', (event) => { if (swiped) { swiped = false; event.stopPropagation(); } }, true);
    el.addEventListener('keydown', (event) => {
      const piece = event.target.closest('[data-piece]');
      const step = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[event.key];
      if (!step) return;
      if (moving && piece && event.target === piece) {
        const [x, y] = spotOf(piece.dataset.piece);
        shift(piece.dataset.piece, x + step[0], y + step[1]);
        moved();
      } else if (step[0] && !moving) turn(step[0] > 0 ? 'next' : 'prev');
      else return;
      event.preventDefault();
    });
    paint();
    return {
      el, turn, paint, shift, spotOf, pieceOf,
      hold: (name) => { for (const piece of leaves.querySelectorAll('[data-piece]')) piece.classList.toggle('held', piece.dataset.piece === name); },
      arrange: (on) => { moving = on; paint(); },
      get page() { return pages()[index()]; },
      get moving() { return moving; },
    };
  }

  /** All pages, small, left and right of a vine in date order, with a heart between each one. */
  function vine(all, at, look, width) {
    const edge = 2, gap = 50, year = 40, caption = 60;
    const each = Math.floor((width - 2 * edge - gap) / 2), tall = Math.round(each * 1.44), step = Math.ceil((tall + caption + 18) / 2);
    const middle = (i) => ({ x: edge + (i % 2) * (each + gap) + each / 2, y: spots[i] + tall / 2 });
    const spots = [];
    const years = [];
    let shown = all.find(({ day }) => day)?.day.getFullYear();
    if (shown) years.push([shown, 0]);
    all.forEach(({ day }, i) => {
      if (!i) { spots.push(shown ? year : 0); return; }
      if (day && day.getFullYear() !== shown) {
        shown = day.getFullYear();
        years.push([shown, spots[i - 1] + tall + caption + 14]);
        spots.push(years.at(-1)[1] + year);
      } else spots.push(spots[i - 1] + step);
    });
    const height = spots.at(-1) + tall + caption;
    let stems = '', leaves = '', hearts = '';
    for (let i = 1; i < all.length; i += 1) {
      const a = middle(i - 1), b = middle(i), half = (a.x + b.x) / 2;
      stems += `<path d="M${a.x} ${a.y}C${half} ${a.y} ${half} ${b.y} ${b.x} ${b.y}"/>`;
      const on = (t) => ({ x: (1 - t) ** 3 * a.x + 3 * t * (1 - t) * half + t ** 3 * b.x, y: ((1 - t) ** 3 + 3 * t * (1 - t) ** 2) * a.y + (3 * t * t * (1 - t) + t ** 3) * b.y });
      const count = Math.round(Math.hypot(b.x - a.x, b.y - a.y) / 17);
      for (let n = 1; n < count; n += 1) {
        const t = n / count;
        if (Math.abs(t - 0.5) < 0.1) continue;
        const here = on(t), ahead = on(t + 0.01), side = n % 2 ? 1 : -1;
        leaves += `<path fill="${side > 0 ? '#25442C' : '#96A68A'}" d="M0 0C5-7 13-6 18 0C13 6 5 7 0 0Z" transform="translate(${here.x} ${here.y}) rotate(${Math.atan2(ahead.y - here.y, ahead.x - here.x) * 180 / Math.PI + side * 48})"/>`;
      }
      const mid = on(0.5);
      hearts += `${window.bunny.plump(mid.x - 14, mid.y - 12, 28)}<g transform="translate(${mid.x} ${mid.y - 9})" stroke="#4f3340" stroke-width="1.5" stroke-linejoin="round"><path fill="#7fa05f" d="M0 0C-2-6-8-9-13-7C-11-1-6 2 0 0Z"/><path fill="#9dbb78" d="M0 0C-1-6 4-11 10-11C10-5 6 0 0 0Z"/></g>`;
    }
    const first = all.findIndex(({ day }) => day);
    const names = (page) => (page.day ? [page.m.title, page.m.when] : [page.id === 'cover' ? 'Cover' : 'Room for the next one', '']);
    return `<div class="hanging" style="height:${height}px"><svg aria-hidden="true" width="${width}" height="${height}"><g fill="none" stroke="#25442C" stroke-width="4.5" stroke-linecap="round">${stems}</g>${leaves}${hearts}</svg>
      ${years.map(([text, y]) => `<h4 style="top:${y}px">${text}</h4>`).join('')}
      ${all.map((page, i) => { const [name, when] = names(page); return `<button type="button" class="hung" data-act="leaf" data-id="${page.id}"${page.id === at ? ' aria-current="page"' : ''} aria-label="Go to ${escape(name)}${when ? `, ${escape(when)}` : ''}" style="left:${edge + (i % 2) * (each + gap)}px;top:${spots[i]}px;width:${each}px">
        <span class="small-page" aria-hidden="true" style="height:${tall}px;rotate:${[-2, 1.6, -1.2, 2, -1.6, 1.4][i % 6]}deg">${sheet(page, { ...look, mini: true })}</span><b>${escape(name)}</b>${when ? `<small>${escape(when)}</small>` : ''}</button>`; }).join('')}
      ${first < 0 ? '' : `<span class="vine-bunny" aria-hidden="true" style="left:${edge + (first % 2) * (each + gap) + each - 68}px;top:${spots[first] - 53}px">${window.bunny.draw('loaf')}</span>`}</div>`;
  }

  return { create, vine, pagesOf };
})();
