{
  const $ = (selector) => document.querySelector(selector);
  const photo = (name) => `assets/photos/${name}.jpg`;
  const escape = (text) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  function drawVine(box, memories, animate) {
    const width = box.clientWidth;
    if (!width) return;
    const wide = width >= 860;
    const card = wide ? Math.min(190, width * 0.165) : Math.min(180, width * 0.41);
    const step = card * 1.14;
    const height = wide ? 520 : step * (memories.length - 1) + card * 1.7;
    const points = memories.map((_, i) => wide
      ? { x: ((i + 0.5) / memories.length) * width, y: i % 2 ? 390 : 130 }
      : { x: width * (i % 2 ? 0.755 : 0.245), y: card * 0.85 + i * step });

    const path = points.slice(1).reduce((d, p, i) => {
      const from = points[i];
      const middle = wide ? (from.x + p.x) / 2 : (from.y + p.y) / 2;
      return d + (wide ? `C${middle} ${from.y} ${middle} ${p.y} ${p.x} ${p.y}` : `C${from.x} ${middle} ${p.x} ${middle} ${p.x} ${p.y}`);
    }, wide ? `M-30 330C10 330 20 ${points[0].y} ${points[0].x} ${points[0].y}` : `M${points[0].x} ${points[0].y}`)
      + (wide ? `C${width - 20} ${points.at(-1).y} ${width - 10} 330 ${width + 30} 330` : '');

    box.style.height = `${height}px`;
    box.innerHTML = `<svg aria-hidden="true"><path class="${animate ? 'grow' : ''}" pathLength="1" d="${path}" fill="none" stroke="#25442C" stroke-width="5" stroke-linecap="round"/><g fill="#3D6145"></g></svg>${memories.map((m, i) => `
      <figure class="memory" style="left:${points[i].x}px;top:${points[i].y}px;width:${card}px;--tilt:${[-3, 2, -1.5, 3, -2][i % 5]}deg;font-size:${wide ? 17 : 15}px">
        <img src="${photo(m.photo)}" alt="" loading="lazy"><b>${escape(m.title)}</b><span>${m.when}</span></figure>`).join('')}`;

    const line = box.querySelector('path');
    const length = line.getTotalLength();
    let leaves = '';
    for (let at = 14, side = 1; at < length; at += 34, side = -side) {
      const a = line.getPointAtLength(at);
      const b = line.getPointAtLength(at + 1);
      const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI + side * 48;
      leaves += `<path d="M0 0C6-9 17-8 23 0C17 8 6 9 0 0Z" transform="translate(${a.x} ${a.y}) rotate(${angle})"/>`;
    }
    box.querySelector('g').innerHTML = leaves;
    window.bunny?.ride(box, points, wide, animate);
  }

  const groups = {
    partner: { story: 'From “nice to meet you” to “remember when?”', find: 'Find a date for you two', can: [
      ['Keep every date', 'Photos, places and scores, from the first one on.'],
      ['Leave each other notes', 'Save the little things you’d both forget.'],
      ['“Remember this day?”', 'Get a reminder a year later, then relive it.'],
    ], memories: [
      { photo: 'quincy-market', title: 'First date, two desserts', when: 'May' },
      { photo: 'aquarium', title: 'You named a penguin', when: 'July' },
      { photo: 'franklin-park-zoo-2', title: 'Found your twin', when: 'August' },
      { photo: 'arboretum-autumn', title: 'Leaf fight. I won.', when: 'October' },
      { photo: 'christopher-columbus-park-2', title: 'OK, this was romantic', when: 'December' },
    ] },
    friends: { story: 'Where the inside jokes live.', find: 'Find a day out for your group', can: [
      ['Start a scrapbook together', 'Up to six people, each adding their own dates.'],
      ['Remember who said what', 'Leave notes for each other to find later.'],
      ['Watch your year back', 'Your dates play like a short film.'],
    ], memories: [
      { photo: 'boston-public-market', title: 'Snack draft, round one', when: 'April' },
      { photo: 'sowa-market', title: 'Six trucks, zero regrets', when: 'June' },
      { photo: 'boston-common', title: 'Nobody can throw', when: 'July' },
      { photo: 'museum-of-science', title: 'Sam touched everything', when: 'September' },
      { photo: 'symphony-hall', title: 'We own nice clothes?', when: 'November' },
    ] },
    solo: { story: 'Look at everything you did.', find: 'Find something for just you', can: [
      ['Track every date', 'See where you went, on a calendar.'],
      ['Keep it to yourself', 'Journal entries start out private.'],
      ['Watch your year back', 'Your busiest month, your favorite spots, all of it.'],
    ], memories: [
      { photo: 'mfa', title: 'Stared at one painting', when: 'March' },
      { photo: 'public-garden', title: 'Lunch with a duck', when: 'May' },
      { photo: 'arboretum-skyline', title: 'Main character walk', when: 'August' },
      { photo: 'gardner-museum', title: 'Would happily live here', when: 'October' },
      { photo: 'central-library', title: 'Read four whole pages', when: 'November' },
    ] },
  };
  let group = 'partner';
  const vine = $('#vine');
  function showGroup(animate) {
    $('#story').textContent = groups[group].story;
    $('#can').innerHTML = groups[group].can.map(([title, text]) => `<li><b>${title}</b>${text}</li>`).join('');
    $('#for-you').textContent = groups[group].find;
    $('#warren').dataset.group = group;
    drawVine(vine, groups[group].memories, animate);
  }
  for (const tab of document.querySelectorAll('#tabs button')) {
    tab.addEventListener('click', () => {
      group = tab.dataset.group;
      for (const other of document.querySelectorAll('#tabs button')) other.setAttribute('aria-pressed', String(other === tab));
      showGroup(true);
    });
  }
  $('#for-you').addEventListener('click', () => { $(`#picker [name=who][value=${group}]`).click(); });
  let lastWidth = 0;
  const vineSize = new ResizeObserver(() => {
    if (vine.clientWidth !== lastWidth) { lastWidth = vine.clientWidth; showGroup(false); }
  });
  vineSize.observe(vine);
}
