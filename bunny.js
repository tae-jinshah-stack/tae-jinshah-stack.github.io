{
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const heart = 'M256 458C232 458 60 344 48 208C40 118 98 64 160 64C206 64 238 90 256 124C274 90 306 64 352 64C414 64 472 118 464 208C452 344 280 458 256 458Z';
  const heartAt = (x, y, size, color) => `<path fill="${color}" transform="translate(${x} ${y}) scale(${size / 512})" d="${heart}"/>`;
  const ink = '#4f3340';
  const fur = '#fffaf3';
  const pink = '#ffb3c1';
  const rose = '#e5737b';
  const blush = '#f6b9b4';
  const shine = `<path d="M112 206C108 160 132 128 168 124" fill="none" stroke="${fur}" stroke-width="34" stroke-linecap="round"/>`;
  const outlined = (color, line = 44) => `fill="${color}" stroke="${ink}" stroke-width="${line * 2}" stroke-linejoin="round" paint-order="stroke"`;
  const plump = (x, y, size, color = rose, line) => `<g class="plump" transform="translate(${x} ${y}) scale(${size / 512})"><path ${outlined(color, line)} d="${heart}"/>${shine}</g>`;

  const straight = 'M-9 6C-15-14-14-60 0-60C14-60 15-14 9 6Z';
  const floppy = 'M-9 6C-15-12-15-44-3-52C8-59 29-50 32-34C34-24 23-20 16-28C12-18 11-6 9 6Z';
  const lines = (d, width = 4) => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ear = (name, x, y, turn, d) => ({ name, place: `translate(${x} ${y}) rotate(${turn})`, d });
  const blob = (x, y, rx, ry, name = '') => ({ name, d: `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0Z` });
  const tail = (x, y, turn) => ({ name: 'tail', place: `translate(${x} ${y}) rotate(${turn}) scale(.066) translate(-256 -300)`, d: heart, thin: true });
  const shape = ({ name, place, d, thin }, look) => `<g class="${name ?? ''}"${place ? ` transform="${place}"` : ''}><path d="${d}" ${look(thin)}/></g>`;
  const solid = (parts) => parts.map((part) => shape(part, (thin) => `fill="${ink}" stroke="${ink}" stroke-width="${thin ? 8 / 0.066 : 8}" stroke-linejoin="round"`)).join('') + parts.map((part) => shape(part, () => `fill="${fur}"`)).join('');
  const lining = (name, place, bent) => `<g class="${name}" transform="${place}"><path fill="${pink}" d="${bent ? 'M-4-5C-8-16-8-38-1-42C4-44 9-42 11-37C8-27 6-14 4-5Z' : 'M-4-5C-8-18-8-49 0-49C8-49 8-18 4-5Z'}"/>${bent ? lines('M16-28C15-33 13-36 9-38', 3) : ''}</g>`;
  const sprig = (x, y, turn) => `<g transform="translate(${x} ${y}) rotate(${turn})" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"><path fill="#7fa05f" d="M0 0C-3-9-12-13-19-10C-17-2-9 3 0 0Z"/><path fill="#9dbb78" d="M0 0C-1-9 6-16 14-16C15-8 9 0 0 0Z"/></g>`;
  const face = (left, right, y, middle) => `<ellipse cx="${left - 8}" cy="${y + 11}" rx="8" ry="6" fill="${pink}"/><ellipse cx="${right + 8 - (right === 96 ? 3 : 0)}" cy="${y + 11}" rx="${right === 96 ? 6 : 8}" ry="6" fill="${pink}"/>
    <g class="eyes" fill="${ink}">${[left, right].map((x) => `<ellipse cx="${x}" cy="${y}" rx="5.8" ry="7.2"/><circle cx="${x + 1.9}" cy="${y - 2.8}" r="2.3" fill="#fff"/><circle cx="${x - 1.9}" cy="${y + 2.9}" r="1.2" fill="#fff"/>`).join('')}</g>
    <g class="heart-eyes">${heartAt(left - 9, y - 9, 18, '#d9586a')}${heartAt(right - 9, y - 9, 18, '#d9586a')}</g>
    ${heartAt(middle - 5, y + 2, 10, '#d9586a')}${lines(`M${middle - 7} ${y + 12}Q${middle - 3} ${y + 17} ${middle} ${y + 12}Q${middle + 3} ${y + 17} ${middle + 7} ${y + 12}`, 2.6)}`;

  const head = { d: 'M53 47C80 47 95 61 96 80C97 100 79 111 53 111C27 111 9 100 10 80C11 61 26 47 53 47Z' };
  const ears = [ear('ear left', 36, 55, -11, straight), ear('ear right', 69, 55, 9, floppy)];
  const linings = lining('ear left', ears[0].place) + lining('ear right', ears[1].place, true);
  const looks = `${linings}${sprig(56, 50, 4)}${face(35, 71, 81, 53)}`;
  const body = { d: 'M53 94C74 94 88 110 88 128C88 143 76 149 53 149C30 149 18 143 18 128C18 110 32 94 53 94Z' };
  const neck = blob(53, 105, 34, 9);
  const feet = [blob(36, 144, 14, 7), blob(70, 144, 14, 7)];
  const toes = lines('M25 137Q36 130 47 137M59 137Q70 130 81 137', 3.4);

  const poses = {
    peek: ['0 -8 106 130', () => solid([...ears, head]) + looks + solid([blob(28, 113, 10, 7), blob(78, 113, 10, 7)])],
    sit: ['0 -8 112 162', () => solid([tail(92, 132, 62), ...ears, body, ...feet, head, neck]) + toes + looks + plump(32, 95, 42) + solid([blob(32, 119, 8, 7), blob(74, 119, 8, 7)])],
    loaf: ['-14 38 128 126', () => loaf],
  };
  const loafEars = [ear('ear left', 66, 102, -62, straight), ear('ear right', 78, 98, -34, straight)];
  const loaf = `<g class="rig"><g class="fur">${solid([tail(-1, 128, -70), loafEars[1], blob(44, 130, 42, 27, 'rump'), blob(80, 120, 30, 26, 'head'), loafEars[0], blob(28, 152, 18, 6, 'hind'), blob(82, 152, 13, 6, 'fore')])}</g>
    <g class="rump">${lines('M18 137Q32 122 46 137', 3.4)}</g><g class="fore">${lines('M70 146Q82 139 93 146', 3.4)}</g><g class="head mug">${lining('ear left', loafEars[0].place)}${sprig(75, 98, 0)}${face(76, 96, 117, 86)}</g></g>`;

  // One hop runs from 0 to 3: crouch until 1, in the air until 2, landing until 3.
  const moves = {
    tall: [[0, 1], [0.6, 0.83], [1, 1.05], [1.5, 1.02], [2, 1], [2.3, 0.83], [2.68, 1.04], [3, 1]],
    long: [[0, 1], [0.6, 1.09], [1, 1.07], [1.5, 0.98], [2, 1.05], [2.3, 1.1], [2.68, 0.98], [3, 1]],
    tilt: [[0, 0], [0.6, 4], [1, -21], [1.5, -3], [2, 15], [2.3, 3], [2.68, -2], [3, 0]],
    pivot: [[0, 34], [1, 28], [1.5, 55], [2, 82], [2.3, 74], [3, 34]],
    rumpX: [[0, 0], [0.6, 3], [1, -6], [1.5, 2], [2, 0], [2.3, 5], [3, 0]],
    rumpY: [[0, 0], [0.6, 2], [1, 1], [1.5, -2], [2, -6], [2.3, 0], [3, 0]],
    headX: [[0, 0], [0.6, -5], [1, 8], [1.5, 4], [2, 5], [2.3, 2], [3, 0]],
    headY: [[0, 0], [0.6, 5], [1, -6], [1.5, -3], [2, 2], [2.3, 7], [2.68, -2], [3, 0]],
    hindX: [[0, 0], [0.6, 2], [1, -14], [1.25, -22], [1.65, 2], [2, 20], [2.3, 14], [3, 0]],
    hindY: [[0, 0], [0.6, 0], [1, 5], [1.25, 0], [1.65, -8], [2, -7], [2.3, 0], [3, 0]],
    hindTurn: [[0, 0], [0.6, 0], [1, -34], [1.25, -38], [1.65, -6], [2, -18], [2.3, 0], [3, 0]],
    foreX: [[0, 0], [0.6, 0], [1, 7], [1.4, -2], [2, 15], [2.3, 7], [3, 0]],
    foreY: [[0, 0], [0.6, 0], [1, -9], [1.4, -9], [2, 1], [2.3, 0], [3, 0]],
    foreTurn: [[0, 0], [0.6, 0], [1, -24], [1.4, 26], [2, 24], [2.3, 0], [3, 0]],
    ears: [[0, 0], [0.6, 14], [1, -12], [1.25, -24], [1.6, 4], [2, 26], [2.35, 34], [2.72, -12], [3, 0]],
  };
  const slope = (keys, i) => i === 0 || i === keys.length - 1 ? 0 : (keys[i + 1][1] - keys[i - 1][1]) / (keys[i + 1][0] - keys[i - 1][0]);
  const at = (keys, when) => {
    const i = Math.max(0, keys.findLastIndex(([key], n) => key <= when && n < keys.length - 1));
    const [[from, a], [to, b]] = [keys[i], keys[i + 1]];
    const span = to - from;
    const k = Math.min(1, Math.max(0, (when - from) / span));
    return a * (1 + 2 * k) * (1 - k) ** 2 + slope(keys, i) * span * k * (1 - k) ** 2 + b * k * k * (3 - 2 * k) + slope(keys, i + 1) * span * k * k * (k - 1);
  };
  const gait = (when) => ({ ...Object.fromEntries(Object.entries(moves).map(([name, keys]) => [name, at(keys, when)])), lag: at(moves.ears, Math.max(0, when - 0.09)) });
  const blend = (a, b, k) => Object.fromEntries(Object.keys(a).map((name) => [name, a[name] + (b[name] - a[name]) * k]));
  function rig(node) {
    const all = (selector) => [...node.querySelectorAll(selector)];
    const [body, head, rump, hind, fore, left, right, inner, tails] = ['.rig', '.head', '.rump', '.hind', '.fore', '.fur .left', '.fur .right', '.mug .left', '.fur .tail'].map(all);
    const set = (nodes, transform) => { for (const one of nodes) one.setAttribute('transform', transform); };
    return (g) => {
      const shift = `translate(${g.headX} ${g.headY})`;
      const hips = `translate(${g.rumpX} ${g.rumpY})`;
      set(body, `rotate(${g.tilt} ${g.pivot} 152) translate(50 158) scale(${g.long} ${g.tall}) translate(-50 -158)`);
      set(head, shift);
      set(rump, hips);
      set(hind, `translate(${g.hindX} ${g.hindY}) rotate(${g.hindTurn} 28 152)`);
      set(fore, `translate(${g.foreX} ${g.foreY}) rotate(${g.foreTurn} 82 152)`);
      set(left, `${shift} ${loafEars[0].place} rotate(${g.ears})`);
      set(inner, `${loafEars[0].place} rotate(${g.ears})`);
      set(right, `${shift} ${loafEars[1].place} rotate(${g.lag})`);
      set(tails, `${hips} ${tail(-1, 128, -70 - g.ears * 0.4).place}`);
    };
  }

  const draw = (pose) => `<svg viewBox="${poses[pose][0]}" aria-hidden="true"><g class="love">${[0, 1, 2, 3, 4].map((i) => plump(44, 40, 17 + (i % 3) * 4, i % 2 ? blush : rose, 60)).join('')}</g><g class="whole">${poses[pose][1]()}</g></svg>`;

  const plane = `<svg viewBox="0 -14 224 150" aria-hidden="true"><g class="hull" stroke="${ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
      <path class="scarf" fill="${rose}" d="M100 62C84 54 72 66 56 56C58 66 54 70 60 76C76 82 88 70 102 74Z"/>
      <g stroke="none" transform="translate(54 -48) scale(.82)">${solid([loafEars[1], blob(80, 120, 30, 26), loafEars[0]])}${lining('ear left', loafEars[0].place)}${sprig(75, 98, 0)}${face(76, 96, 117, 86)}</g>
      <path fill="${rose}" d="M12 28C24 22 40 32 50 62L24 68Z"/>
      <path fill="#c8bdf7" d="M16 62C44 64 66 68 92 70L152 68C180 68 198 78 198 92C198 108 178 118 150 118L96 118C62 114 28 92 16 62Z"/>
      <path fill="none" stroke="${fur}" stroke-width="6" d="M44 82C70 94 100 98 188 94"/>
      <path fill="${rose}" d="M88 98H146C158 98 158 114 146 114H74C64 114 70 98 88 98Z"/>
      <path fill="#fffcf5" fill-opacity=".75" d="M144 68C146 56 154 50 162 48C164 56 164 62 162 68Z"/>
      <path fill="none" d="M126 118L122 124M154 117L158 124"/><circle cx="121" cy="127" r="7" fill="${fur}"/><circle cx="159" cy="127" r="7" fill="${fur}"/>
      <circle cx="201" cy="92" r="7" fill="${rose}"/><g class="blades"><ellipse cx="209" cy="92" rx="4" ry="32" fill="${fur}"/></g></g></svg>`;

  let endRide = () => {};
  function ride(box, points, wide, fresh) {
    const line = box.querySelector('path');
    const length = line.getTotalLength();
    const cards = [...box.querySelectorAll('.memory')];
    const axis = wide ? 'x' : 'y';
    const stops = points.map((point) => {
      let low = 0;
      let high = length;
      while (high - low > 0.5) {
        const middle = (low + high) / 2;
        if (line.getPointAtLength(middle)[axis] < point[axis]) low = middle; else high = middle;
      }
      return high;
    });
    const perches = cards.map((card, i) => ({ x: points[i].x, y: points[i].y - card.offsetHeight / 2 + 5 }));
    const start = { x: -110, y: perches[0].y + 70 };

    line.insertAdjacentHTML('afterend', `<path class="link" d="${line.getAttribute('d')}"/>`);
    const link = box.querySelector('.link');
    link.style.strokeDasharray = `${length} ${length}`;
    const buds = stops.slice(1).map((stop, i) => (stops[i] + stop) / 2).map((at) => ({ at, place: line.getPointAtLength(at) }));
    box.querySelector('svg').insertAdjacentHTML('beforeend', buds.map(({ place }) => `<g transform="translate(${place.x} ${place.y})"><g class="bud">${plump(-21, -20, 42, rose, 34)}<g transform="translate(0 -10) scale(.66)">${sprig(0, 0, 0)}</g></g></g>`).join(''));
    const flowers = box.querySelectorAll('.bud');

    const rider = document.createElement('button');
    rider.type = 'button';
    rider.className = 'bunny rider awake';
    rider.setAttribute('aria-label', 'Send the bunny along the vine');
    rider.innerHTML = draw('loaf');
    box.append(rider);
    const move = rig(rider);

    const last = perches.length - 1;
    const inView = new Set();
    if (fresh) { delete box.dataset.landed; delete box.dataset.at; }
    const flying = !calm.matches && !box.dataset.landed;
    let landed = flying ? 0 : cards.length;
    let here = flying ? 0 : Number(box.dataset.at ?? -1);
    let goal = last;
    let reached = 0;
    let frame = 0;
    let rest = 0;

    const put = ({ x, y }) => { rider.style.translate = `${x}px ${y}px`; };
    const bloom = (to) => {
      reached = Math.max(reached, to);
      link.style.strokeDashoffset = length - reached;
      buds.forEach((bud, i) => flowers[i].classList.toggle('open', bud.at <= reached));
    };
    const settle = () => {
      box.dataset.at = here;
      rider.classList.toggle('happy', here === goal);
    };
    const hop = () => {
      const ahead = Math.sign(goal - here);
      const next = here + ahead;
      if (frame || rest || !ahead || landed < (wide ? cards.length : next + 1) || ![...inView].some((i) => (i - next) * ahead >= 0)) return;
      const from = perches[here] ?? start;
      const to = perches[next];
      const top = Math.min(from.y, to.y) - 26;
      const [up, down] = [Math.sqrt(from.y - top), Math.sqrt(to.y - top)];
      const [push, flight, land] = [here < 0 ? 0 : 230, (up + down) * 27, 340];
      const behind = stops[here] ?? 0;
      const leaving = cards[here];
      let begun;
      let touched = false;
      rider.classList.remove('happy');
      rider.style.scale = `${to.x < from.x ? -1 : 1} 1`;
      const step = (now) => {
        begun ??= now;
        const time = now - begun;
        const k = Math.min(1, Math.max(0, (time - push) / flight));
        const after = Math.min(1, Math.max(0, (time - push - flight) / land));
        put({ x: from.x + (to.x - from.x) * k, y: top + (k * (up + down) - up) ** 2 });
        move(gait(time < push ? time / push : 1 + k + after));
        if (ahead > 0) bloom(behind + (stops[next] - behind) * k);
        if (k > 0 && leaving && !leaving.dataset.pushed) { leaving.dataset.pushed = true; dip(leaving, 5); }
        if (k === 1 && !touched) {
          touched = true;
          here = next;
          for (const card of cards) delete card.dataset.pushed;
          dip(cards[here], 10);
          settle();
        }
        if (after < 1) { frame = requestAnimationFrame(step); return; }
        frame = 0;
        rest = setTimeout(() => { rest = 0; hop(); }, 90);
      };
      frame = requestAnimationFrame(step);
    };
    const dip = (card, depth) => card.animate([{ translate: '0 0' }, { translate: `0 ${depth}px`, offset: 0.22 }, { translate: `0 ${depth * -0.3}px`, offset: 0.55 }, { translate: `0 ${depth * 0.1}px`, offset: 0.8 }, { translate: '0 0' }], { duration: 520, easing: 'ease-out' });

    let sky = 0;
    let trip = 0;
    const leaves = [...box.querySelector('g').children].map((leaf, i) => ({ leaf, at: 14 + i * 34 }));
    const reveal = (to) => {
      line.style.strokeDasharray = `${to / length} 2`;
      line.style.opacity = to ? 1 : 0;
      for (const one of leaves) one.leaf.style.opacity = one.at < to ? 1 : 0;
    };
    const trips = wide ? [cards.map((_, i) => i)] : cards.map((_, i) => i).filter((i) => i % 2 === 0).map((i) => [i, i + 1].filter((n) => n < cards.length));
    const loose = [];
    let flyer;
    let rope;

    if (flying) {
      line.classList.remove('grow');
      reveal(0);
      for (const card of cards) card.style.opacity = 0;
      rider.style.opacity = 0;
      line.insertAdjacentHTML('afterend', '<path class="rope"/>');
      rope = box.querySelector('.rope');
      flyer = document.createElement('div');
      flyer.className = 'plane';
      flyer.setAttribute('aria-hidden', 'true');
      flyer.innerHTML = plane;
      flyer.style.opacity = 0;
      box.append(flyer);
      const pieces = Math.ceil(length / 9);
      for (let i = 0; i <= pieces; i += 1) {
        const along = (i / pieces) * length;
        const { x, y } = line.getPointAtLength(along);
        loose.push({ along, x, y });
      }
    }
    const hang = (i) => {
      const style = cards[i].style;
      style.opacity = style.translate = style.scale = style.rotate = '';
      if (i === 0) { rider.style.opacity = ''; rider.style.scale = ''; put(perches[0]); move(gait(0)); box.dataset.at = 0; }
    };
    const endTrip = (group) => {
      group.forEach(hang);
      landed = group.at(-1) + 1;
      rope.setAttribute('d', '');
      trip += 1;
      sky = 0;
      const all = trip === trips.length;
      reveal(all ? length : stops[group.at(-1)]);
      if (!all) { fly(); hop(); return; }
      flyer.remove();
      rope.remove();
      line.style.strokeDasharray = '';
      box.dataset.landed = true;
      bloom(stops[0]);
      hop();
    };
    const fly = () => {
      if (sky || trip >= trips.length || !flyer) return;
      const group = trips[trip];
      const furthest = Math.max(-1, ...inView);
      if (wide ? inView.size < 2 : furthest < group[0]) return;
      if (!wide && furthest > group.at(-1) + 1) { endTrip(group); return; }
      const reach = wide ? 150 : 110;
      const speed = (box.clientWidth + reach * 2) / (wide ? 3300 : 1900);
      const level = wide ? -46 : perches[group[0]].y - 44;
      const planeAt = (t) => ({ x: -reach + speed * t, y: level + Math.sin(t / 260) * 5 - Math.max(0, t * speed - reach - box.clientWidth * 0.86) * 0.08 });
      const over = (x) => (x + reach) / speed;
      const from = trip ? stops[group[0] - 1] : 0;
      const until = trip === trips.length - 1 ? length : stops[group.at(-1)];
      const marks = [[from, over(-20)], ...group.map((i) => [stops[i], over(points[i].x)])];
      if (until > marks.at(-1)[0]) marks.push([until, over(box.clientWidth + 30)]);
      const release = (along) => {
        const i = Math.max(1, marks.findIndex(([mark]) => mark >= along));
        const [[a, ta], [b, tb]] = [marks[i - 1], marks[i]];
        return b === a ? tb : ta + ((along - a) / (b - a)) * (tb - ta);
      };
      const falling = (target, when) => {
        const start = planeAt(when);
        start.y += 26;
        const time = 27 * Math.sqrt(Math.max(70, target.y - start.y));
        return (t) => {
          const p = (t - when) / time;
          const fall = p < 1 ? p * p : 1 + 0.07 * Math.sin((p - 1) * Math.PI * 2) * Math.exp((1 - p) * 2.6);
          const slide = 1 - (1 - Math.min(1, p)) ** 2;
          return { p, x: start.x + (target.x - start.x) * slide, y: start.y + (target.y - start.y) * fall };
        };
      };
      const vine = loose.filter(({ along }) => along >= from && along <= until).map((bit) => ({ when: release(bit.along), drop: falling(bit, release(bit.along)) }));
      const drops = group.map((i) => ({ i, when: over(points[i].x), drop: falling(points[i], over(points[i].x)) }));
      const finish = Math.max(over(box.clientWidth + reach), ...drops.map(({ i, when }) => when + 27 * Math.sqrt(points[i].y - level) * 2.4));
      let begun;
      const step = (now) => {
        begun ??= now;
        const t = now - begun;
        const spot = planeAt(t);
        flyer.style.opacity = 1;
        flyer.style.translate = `${spot.x}px ${spot.y}px`;
        flyer.style.rotate = `${Math.cos(t / 260) * 2.5 - 3}deg`;
        const hung = vine.filter(({ when }) => when <= t).map(({ drop }) => drop(t));
        if (hung.length) {
          const ends = hung.length < vine.length ? `L${spot.x - 10} ${spot.y + 24}` : '';
          rope.setAttribute('d', `M${hung.map(({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}${ends}`);
        }
        for (const { i, when, drop } of drops) {
          if (t < when) continue;
          const { p, x, y } = drop(t);
          const size = 0.25 + 0.75 * (1 - (1 - Math.min(1, p)) ** 2);
          const { style } = cards[i];
          style.opacity = 1;
          style.translate = `${x - points[i].x}px ${y - points[i].y}px`;
          style.scale = size;
          style.rotate = `${Math.sin(p * 5.2) * 11 * Math.max(0, 1 - p / 2.4)}deg`;
          if (i === 0) {
            rider.style.opacity = 1;
            rider.style.scale = size;
            put({ x, y: y - (points[0].y - perches[0].y) * size });
            move(gait(p < 1 ? 1.8 : Math.min(3, 1 + p * 1.0 + (p - 1) * 0.6)));
          }
        }
        if (t < finish) { sky = requestAnimationFrame(step); return; }
        endTrip(group);
      };
      sky = requestAnimationFrame(step);
    };

    endRide();
    const eyes = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) inView[isIntersecting ? 'add' : 'delete'](cards.indexOf(target));
      fly();
      hop();
    }, { threshold: 0.6 });
    endRide = () => { eyes.disconnect(); cancelAnimationFrame(sky); cancelAnimationFrame(frame); clearTimeout(rest); };

    if (calm.matches) here = Math.max(here, 0);
    put(perches[here] ?? start);
    bloom(calm.matches ? stops[last] : flying ? 0 : stops[here] ?? 0);
    if (!calm.matches) for (const card of cards) eyes.observe(card);
    rider.addEventListener('click', () => {
      if (calm.matches) { here = (here + 1) % perches.length; put(perches[here]); settle(); return; }
      if (frame || !landed) return;
      goal = here === last || (goal === 0 && here !== 0) ? 0 : last;
      hop();
    });
  }

  window.bunny = { ride, draw, plump, sprig, rig, gait };

  for (const spot of document.querySelectorAll('.bunny')) {
    spot.innerHTML = draw(spot.dataset.bunny);
    spot.addEventListener('click', () => {
      spot.classList.toggle('happy');
      if (calm.matches) return;
      spot.querySelector('.whole').animate([
        { translate: '0 0', scale: '1 1', easing: 'ease-in-out' },
        { translate: '0 0', scale: '1.09 .85', offset: 0.17, easing: 'cubic-bezier(.3, .1, .4, 1)' },
        { translate: '0 -26px', scale: '.97 1.05', offset: 0.42, easing: 'cubic-bezier(.6, 0, .75, .6)' },
        { translate: '0 0', scale: '.98 1.04', offset: 0.64, easing: 'ease-out' },
        { translate: '0 0', scale: '1.08 .87', offset: 0.74, easing: 'ease-in-out' },
        { translate: '0 0', scale: '.985 1.03', offset: 0.88, easing: 'ease-in-out' },
        { translate: '0 0', scale: '1 1' },
      ], { duration: 950 });
      [...spot.querySelectorAll('.love .plump')].forEach((one, i) => one.animate([
        { opacity: 0, translate: '0 0' }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.65 },
        { opacity: 0, translate: `${(i - 2) * 32}px ${-96 + Math.abs(i - 2) * 19}px` },
      ], { duration: 900, easing: 'ease-out' }));
    });
  }
  const seen = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) target.classList.toggle('awake', isIntersecting);
  }, { threshold: 0.4 });
  for (const spot of document.querySelectorAll('.bunny')) seen.observe(spot);

  function opening() {
    const main = document.querySelector('main');
    const words = document.createRange();
    words.selectNodeContents(main.querySelector('h1'));
    const title = words.getBoundingClientRect();
    const box = main.getBoundingClientRect();
    const width = root.clientWidth;
    const height = innerHeight;
    const size = Math.min((height * 0.68) / 160, (width * 0.88) / 128, 4.2);
    const left = width / 2 - 53 * size;
    const top = height / 2 - 66 * size;

    const cover = document.createElement('div');
    cover.className = 'opening-cover';
    cover.innerHTML = `<svg aria-hidden="true" width="${width}" height="${height}">
        <defs><clipPath id="left-half"><path d="M-40 0H257V512H-40Z"/></clipPath><clipPath id="right-half"><path d="M255 0H552V512H255Z"/></clipPath><clipPath id="around"><path clip-rule="evenodd"/></clipPath></defs>
        <path class="wall" fill-rule="evenodd"/><g class="carried"><path ${outlined(rose)} d="${heart}"/>${shine}</g>
        <g class="around"><g class="actor"><ellipse class="shadow" cx="53" cy="151" rx="42" ry="5"/>
          <g class="lean"><g class="loaf" transform="translate(0 -9)">${loaf}</g><g class="sit">${solid([tail(92, 132, 62), ...ears, body, ...feet, head, neck])}${toes}${looks}</g></g></g></g>
        <g class="rim"><path stroke="${ink}" stroke-width="62" d="${heart}"/><path stroke="${rose}" stroke-width="26" d="${heart}"/></g>
        <g class="doors"><g class="door"><g clip-path="url(#left-half)"><path ${outlined(rose, 26)} d="${heart}"/>${shine}</g></g><g class="door"><g clip-path="url(#right-half)"><path ${outlined(rose, 26)} d="${heart}"/></g></g></g>
        <g class="mitts">${[ink, fur].map((color) => `<g stroke="${color}" stroke-width="${color === ink ? 23 : 15}"><path/><path/></g>`).join('')}</g>
        <g class="sparks">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="${heart}" ${outlined(i % 2 ? blush : rose, 56)}/>`).join('')}</g>
      </svg><button type="button">Skip</button>`;
    const $ = (selector) => cover.querySelector(selector);
    const all = (selector) => [...cover.querySelectorAll(selector)];
    const parts = { wall: $('.wall'), carried: $('.carried'), around: $('.around'), gap: $('#around path'), rim: $('.rim'), edges: all('.rim path'), actor: $('.actor'), shadow: $('.shadow'), lean: $('.lean'), loaf: $('.loaf'), sit: $('.sit'), left: all('.sit .left'), right: all('.sit .right'), eyes: $('.sit .eyes'), happy: $('.sit .heart-eyes'), doors: $('.doors'), halves: all('.door'), mitts: $('.mitts'), arms: all('.mitts path'), sparks: all('.sparks path') };

    const part = (t, from, to) => Math.min(1, Math.max(0, (t - from) / (to - from)));
    const smooth = (x) => x * x * (3 - 2 * x);
    const spring = (x) => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2;
    const mix = (a, b, x) => a + (b - a) * x;
    const place = (x, y, scale) => `translate(${x} ${y}) scale(${scale})`;

    const target = { x: width / 2, y: top + 120 * size };
    const focus = { x: title.x + title.width / 2, y: title.y + title.height / 2 };
    const small = Math.min(0.9, (0.54 * 70 * size) / title.width);
    const wide = Math.max(width, height) / 80;

    const [flight, cycle] = [400, 550];
    const wait = cycle * 2 + flight - 1290;
    const move = rig(parts.loaf);
    const leap = (now) => {
      const count = Math.min(2, Math.max(0, Math.floor(now / cycle)));
      return { count, k: Math.min(1, Math.max(0, (now - count * cycle) / flight)) };
    };
    const lift = (now) => { const { k } = leap(now); return 4 * k * (1 - k); };

    function paint(now) {
      const t = now - wait;
      const { count, k } = leap(now);
      const air = lift(now);
      const landed = t >= 1290;
      const crouch = Math.sin(part(t, 1290, 1530) * Math.PI);
      const sitting = t >= 1420;
      const stretch = sitting ? Math.sin(part(t, 1420, 1760) * Math.PI) : 0;
      const up = smooth(part(t, 1440, 1620));
      const hug = spring(part(t, 1900, 2120));
      const toss = part(t, 1400, 2060);
      const caught = Math.sin(part(t, 2040, 2300) * Math.PI);
      const swing = smooth(part(t, 2320, 2960));
      const grow = part(t, 3120, 4120);
      const x = left - (1 - (count + k) / 3) * (width / 2 + 80 * size);

      parts.actor.setAttribute('transform', place(x, top, size));
      parts.shadow.setAttribute('transform', `translate(53 151) scale(${1 - air * 0.45}) translate(-53 -151)`);
      const tall = 1 - crouch * 0.2 + stretch * 0.1 - caught * 0.09;
      parts.lean.setAttribute('transform', `translate(53 ${148 - air * 40}) scale(${sitting ? `${2 - tall} ${tall}` : 1}) translate(-53 -148)`);
      const ground = part(now, count * cycle + flight, (count + 1) * cycle);
      if (!sitting) move(landed ? gait(2 + part(t, 1290, 1420) * 0.3) : ground > 0 ? blend(gait(2 + ground), gait(ground), smooth(ground)) : gait(1 + k));
      parts.loaf.style.display = sitting ? 'none' : '';
      parts.sit.style.display = sitting ? '' : 'none';
      const flick = Math.sin(t / 130) * 5 * part(t, 2100, 2300) * (1 - part(t, 2900, 3200)) - stretch * 8 + caught * 14;
      for (const one of parts.left) one.setAttribute('transform', `translate(36 55) rotate(${-11 - flick})`);
      for (const one of parts.right) one.setAttribute('transform', `translate(69 55) rotate(${9 + flick})`);
      const look = up * (1 - hug);
      parts.eyes.setAttribute('transform', `translate(0 ${-5 * look})`);
      parts.eyes.style.opacity = t < 2100 ? 1 : 0;
      parts.happy.style.opacity = t < 2100 ? 0 : 1;

      const curve = (a, b, c, k) => (1 - k) ** 2 * a + 2 * (1 - k) * k * b + k * k * c;
      const center = {
        x: mix(x + 18 * size, left + 53 * size, smooth(toss)),
        y: top + (landed ? curve(75 + crouch * 10 * (1 - toss), -190, 124, toss) + caught * 5 : 75 - lift(now - 45) * 44) * size,
      };
      const base = 70 / 416;
      const unit = mix(46 / 512, base, smooth(toss)) * size * (1 + caught * 0.06) * (wide / (base * size)) ** (grow ** 1.5);
      const spin = landed ? Math.sin(toss * Math.PI) * -22 : air * -8;
      const heartPlace = `translate(${center.x} ${center.y}) rotate(${spin}) scale(${unit}) translate(-256 -256)`;
      const front = toss > 0.5;
      const open = swing > 0;
      const surround = `M-40000 -40000H40000V40000H-40000Z${open ? heart : ''}`;
      parts.wall.setAttribute('transform', heartPlace);
      parts.wall.setAttribute('d', surround);
      parts.gap.setAttribute('transform', heartPlace);
      parts.gap.setAttribute('d', surround);
      if (open) parts.around.setAttribute('clip-path', 'url(#around)');
      parts.carried.setAttribute('transform', heartPlace);
      parts.carried.style.display = front ? 'none' : '';
      parts.rim.setAttribute('transform', heartPlace);
      parts.rim.style.display = open ? '' : 'none';
      parts.doors.setAttribute('transform', heartPlace);
      parts.doors.style.display = front ? '' : 'none';
      parts.doors.style.opacity = 1 - part(grow, 0, 0.18);
      const turn = swing * 2.1;
      parts.halves.forEach((half, i) => {
        const hinge = i ? 464 : 48;
        half.setAttribute('transform', `translate(${hinge} 0) skewY(${(i ? 1 : -1) * Math.sin(turn) * 6}) scale(${Math.cos(turn)} 1) translate(${-hinge} 0)`);
        half.querySelector('path').style.fill = Math.cos(turn) > 0 ? rose : blush;
      });

      const spread = unit / (base * size);
      parts.edges.forEach((edge, i) => edge.setAttribute('stroke-width', (i ? 26 : 62) * spread ** -0.7));
      parts.mitts.setAttribute('transform', place(x, top + caught * 5 * size, size));
      parts.mitts.style.display = sitting ? '' : 'none';
      parts.mitts.style.opacity = 1 - part(grow, 0.04, 0.2);
      [-1, 1].forEach((side, i) => {
        const hand = { x: 53 + side * (mix(mix(24, 46, up), 32, hug) + (spread - 1) * 38), y: mix(mix(116, 92, up), 125, hug) };
        const arm = `M${53 + side * mix(31, 38, hug)} ${mix(111, 116, hug)}L${hand.x} ${hand.y}`;
        parts.arms[i].setAttribute('d', arm);
        parts.arms[i + 2].setAttribute('d', arm);
      });
      parts.sparks.forEach((spark, i) => {
        const burst = part(t, 2320 + i * 25, 3240 + i * 25);
        const angle = Math.PI * (i % 2 ? 1.02 + i * 0.05 : 1.98 - (i + 1) * 0.05);
        const far = (40 + (22 + (i % 3) * 9) * (1 - (1 - burst) ** 2.4)) * size;
        spark.setAttribute('transform', `${place(center.x + Math.cos(angle) * far * 1.1, center.y + Math.sin(angle) * far, (0.022 + (i % 3) * 0.008) * size)} translate(-256 -256)`);
        spark.style.opacity = Math.min(1, burst * 8, (1 - burst) * 2.5);
      });

      const near = small ** (1 - smooth(part(grow, 0, 0.82)));
      const share = small < 1 ? (near - small) / (1 - small) : 1;
      const spot = { x: mix(target.x, focus.x, share), y: mix(target.y, focus.y, share) };
      main.style.transform = `translate(${spot.x - box.x - (focus.x - box.x) * near}px, ${spot.y - box.y - (focus.y - box.y) * near}px) scale(${near})`;
    }

    let time = 0;
    let last;
    let over = false;
    const stops = new AbortController();
    function finish(fast) {
      if (over) return;
      over = true;
      stops.abort();
      main.style.transform = '';
      main.style.transformOrigin = '';
      root.classList.remove('opening', 'playing');
      root.classList.add('opened');
      if (fast) cover.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' });
      setTimeout(() => cover.remove(), fast ? 220 : 0);
    }
    function frame(now) {
      if (over) return;
      time += Math.min(now - (last ?? now), 100);
      last = now;
      if (time >= 4120 + wait) { finish(false); return; }
      paint(time);
      requestAnimationFrame(frame);
    }
    main.style.transformOrigin = '0 0';
    paint(0);
    document.body.append(cover);
    root.classList.add('playing');
    setTimeout(() => { if (!document.hidden) finish(true); }, 7000);
    for (const kind of ['wheel', 'touchmove', 'keydown', 'click', 'scroll']) addEventListener(kind, () => finish(true), { signal: stops.signal, passive: true });
    addEventListener('resize', () => { if (root.clientWidth !== width) finish(true); }, { signal: stops.signal });
    requestAnimationFrame(frame);
  }

  if (root.classList.contains('opening')) {
    if (scrollY > 0) root.classList.remove('opening');
    else opening();
  }
}
