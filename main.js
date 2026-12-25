{
  const $ = (selector) => document.querySelector(selector);
  const photo = (name) => `assets/photos/${name}.jpg`;
  const escape = (text) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  function drawVine(box, memories, animate) {
    const width = box.clientWidth;
    if (!width) return;
    const wide = width >= 960;
    const card = wide ? 164 : Math.min(180, width * 0.41);
    const step = card * 1.14;
    const height = wide ? 540 : step * (memories.length - 1) + card * 1.7;
    const points = memories.map((_, i) => wide
      ? { x: ((i + 0.5) / memories.length) * width, y: i % 2 ? 415 : 125 }
      : { x: width * (i % 2 ? 0.755 : 0.245), y: card * 0.85 + i * step });

    const path = points.slice(1).reduce((d, p, i) => {
      const from = points[i];
      const middle = wide ? (from.x + p.x) / 2 : (from.y + p.y) / 2;
      return d + (wide ? `C${middle} ${from.y} ${middle} ${p.y} ${p.x} ${p.y}` : `C${from.x} ${middle} ${p.x} ${middle} ${p.x} ${p.y}`);
    }, wide ? `M-30 330C10 330 20 ${points[0].y} ${points[0].x} ${points[0].y}` : `M${points[0].x} ${points[0].y}`)
      + (wide ? `C${width - 20} ${points.at(-1).y} ${width - 10} 330 ${width + 30} 330` : '');

    box.style.height = `${height}px`;
    box.innerHTML = `<svg aria-hidden="true"><path class="${animate ? 'grow' : ''}" pathLength="1" d="${path}" fill="none" stroke="#5E7C54" stroke-width="5" stroke-linecap="round"/><g fill="#7F9B70"></g></svg>${memories.map((m, i) => `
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
  }

  const groups = {
    partner: { story: 'From a nervous first date to “same time next year?”', find: 'Find a date for you two', can: [
      ['Link up when you’re both ready', 'You each choose which memories to share.'],
      ['Keep one list', 'Save the places you want to try together.'],
      ['Grow one vine', 'Put both your dates in one scrapbook, with notes to each other.'],
    ], memories: [
      { photo: 'forsyth-park', title: 'Our first date', when: 'May' },
      { photo: 'central-library', title: 'Hiding from the rain', when: 'June' },
      { photo: 'aquarium', title: 'You named a penguin', when: 'August' },
      { photo: 'arboretum-autumn', title: 'Leaves everywhere', when: 'October' },
      { photo: 'lights-dinner', title: 'We dressed up', when: 'December' },
    ] },
    friends: { story: 'Same three people, a new place every month.', find: 'Find a day out for your group', can: [
      ['Start a group scrapbook', 'Everyone you invite can add their own dates.'],
      ['See where friends have been', 'Read their tips and scores before you go.'],
      ['Settle the plan', 'Send someone an idea and sort it out in messages.'],
    ], memories: [
      { photo: 'cafe-du-monde', title: 'Beignets, round two', when: 'April' },
      { photo: 'barton-springs', title: 'We stayed until close', when: 'June' },
      { photo: 'lands-end', title: 'We got very lost', when: 'July' },
      { photo: 'millennium-park', title: 'Sam’s birthday', when: 'September' },
      { photo: 'golden-park', title: 'Nobody won the game', when: 'November' },
    ] },
    solo: { story: 'A year of taking yourself out.', find: 'Find something for just you', can: [
      ['Keep it private', 'New journal entries are only for you until you say otherwise.'],
      ['Rank your favorites', 'Rate each place and watch your own list take shape.'],
      ['Look back', 'Play your dates as a short film whenever you like.'],
    ], memories: [
      { photo: 'natural-history', title: 'One whole museum', when: 'March' },
      { photo: 'public-garden', title: 'Lunch by the water', when: 'May' },
      { photo: 'bainbridge-ferry', title: 'Phone off, long ride', when: 'August' },
      { photo: 'japanese-garden', title: 'Coffee and no plans', when: 'October' },
      { photo: 'griffith', title: 'A sunset for one', when: 'November' },
    ] },
  };
  let group = 'partner';
  const vine = $('#vine');
  function showGroup(animate) {
    $('#story').textContent = groups[group].story;
    $('#can').innerHTML = groups[group].can.map(([title, text]) => `<li><b>${title}</b>${text}</li>`).join('');
    $('#for-you').textContent = groups[group].find;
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
