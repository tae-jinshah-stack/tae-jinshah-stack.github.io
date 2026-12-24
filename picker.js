/* Date picker and header tabs. Hours, prices and links were checked on official sites in December 2026: recheck them before launch.
   Budgets: free, under $20 each, or $20 and up. */
{
  const $ = (selector) => document.querySelector(selector);

  const ideas = [
    { place: 'Boston Public Garden', city: 'Boston, MA', region: 'Northeast', budget: 'free', moods: ['slow', 'outside'], photo: 'public-garden', near: 'botanical garden or park',
      site: 'https://www.boston.gov/parks/public-garden', map: 'Boston Public Garden, Boston, MA',
      hours: 'Daily, 6:30 am to 11 pm. Swan Boats run spring to early September.', cost: 'Free (Swan Boats cost extra)', book: 'No booking needed',
      partner: 'Walk one slow loop around the lagoon, phones away. Each of you picks a favorite tree and has to defend it.',
      friends: 'Everyone brings one snack and one question nobody’s allowed to dodge. Find a bench and stay a while.',
      solo: 'One podcast, one loop around the lagoon, then ten minutes on a bench with nothing in your ears.' },
    { place: 'Forsyth Park', city: 'Savannah, GA', region: 'South', budget: 'free', moods: ['slow', 'outside'], photo: 'forsyth-park', near: 'park with a fountain',
      site: 'https://www.savannahga.gov/351/Parks-Playgrounds', map: 'Forsyth Park, Drayton St and Gaston St, Savannah, GA 31401',
      hours: 'Daily 7 am to 11 pm', cost: 'Free', book: 'No booking needed',
      partner: 'Meet at the fountain like it’s your first date. Then take the longest path under the oaks.',
      friends: 'Bring a blanket and a very loose idea of dinner. Stay until the light goes gold.',
      solo: 'Sit by the fountain with a book you’ve been meaning to start. Read one chapter, minimum.' },
    { place: 'Minnehaha Falls', city: 'Minneapolis, MN', region: 'Midwest', budget: 'free', moods: ['slow', 'outside'], photo: 'minnehaha-falls', near: 'waterfall or scenic walk',
      site: 'https://www.minneapolisparks.org/parks-destinations/parks-lakes/minnehaha_regional_park/', map: 'Minnehaha Regional Park, 4801 S Minnehaha Drive, Minneapolis, MN 55417',
      hours: 'Daily, 6 am to midnight.', cost: 'Free. Some parking is paid.', book: 'No booking needed',
      partner: 'Find the falls, get quiet for a minute, then follow the creek until one of you gets hungry.',
      friends: 'Take the group photo you keep saying you’ll take. The waterfall does most of the work.',
      solo: 'Follow the sound of the water, then keep walking along the creek until your head clears.' },
    { place: 'Lands End', city: 'San Francisco, CA', region: 'West', budget: 'free', moods: ['slow', 'outside'], photo: 'lands-end', near: 'coastal or scenic trail',
      site: 'https://www.nps.gov/goga/planyourvisit/landsend.htm', map: 'Lands End Lookout, San Francisco, CA',
      hours: 'Daily 6 am until one hour after sunset', cost: 'Free', book: 'No booking needed',
      partner: 'Walk the coast and count how many times the bridge sneaks back into view.',
      friends: 'Whoever spots the bridge first picks the snacks. Pack layers for everyone.',
      solo: 'Walk until all you can hear is the ocean. Then stay a little longer.' },
    { place: 'The High Line', city: 'New York, NY', region: 'Northeast', budget: 'free', moods: ['curious', 'fun', 'outside'], photo: 'high-line', near: 'public art walk',
      site: 'https://www.thehighline.org/visit/', map: 'The High Line, New York, NY',
      hours: 'Daily from 7 am. Closes at 8 pm December to March, 10 pm the rest of the year.', cost: 'Free', book: 'No booking needed',
      partner: 'Make up a backstory for every apartment you pass. Best one picks dinner.',
      friends: 'Start at one end and give every artwork a new title. The artists will never know.',
      solo: 'Wander from one end to the other and photograph the five strangest things you see.' },
    { place: 'National Museum of Natural History', city: 'Washington, DC', region: 'South', budget: 'free', moods: ['curious', 'fun'], photo: 'natural-history', near: 'free museum',
      site: 'https://naturalhistory.si.edu/visit', map: 'Smithsonian National Museum of Natural History, Washington, DC',
      hours: 'Daily 10 am to 5:30 pm; closed Christmas Day', cost: 'Free', book: 'No tickets needed',
      partner: 'Find each other’s spirit animal. No take-backs once it’s chosen.',
      friends: 'Split into teams and find the oldest thing in the building. Losers buy lunch.',
      solo: 'Pick one room, read every single label, and leave knowing something odd.' },
    { place: 'Millennium Park', city: 'Chicago, IL', region: 'Midwest', budget: 'free', moods: ['curious', 'fun', 'outside'], photo: 'millennium-park', near: 'sculpture park',
      site: 'https://www.chicago.gov/city/en/depts/dca/supp_info/millennium_park.html', map: 'Millennium Park, 201 E. Randolph St, Chicago, IL',
      hours: 'Daily 6 am to 11 pm', cost: 'Free', book: 'No booking needed',
      partner: 'Find yourselves in the Bean and take the worst photo of the two of you. That’s the one you keep.',
      friends: 'Everyone gets one go at the best Bean photo. The group votes, harshly.',
      solo: 'Watch the city bend in the Bean, then sit in the garden and watch the real one.' },
    { place: 'Griffith Observatory', city: 'Los Angeles, CA', region: 'West', budget: 'free', moods: ['curious', 'fun', 'outside'], photo: 'griffith', near: 'observatory or planetarium',
      site: 'https://griffithobservatory.lacity.gov/visit/', map: 'Griffith Observatory, 2800 East Observatory Road, Los Angeles, CA 90027',
      hours: 'Tuesday to Friday noon to 10 pm, weekends from 10 am. Closed Mondays and some holidays.', cost: 'Free. Planetarium shows and parking cost extra.', book: 'Only for planetarium shows, on the day.',
      partner: 'Get there before sunset. Pick a light in the city and decide who lives there.',
      friends: 'Learn one space fact each and deliver it with far too much confidence.',
      solo: 'Go up for the sunset and stay for the stars. It’s hard to feel busy up there.' },
    { place: 'Roosevelt Island Tram', city: 'New York, NY', region: 'Northeast', budget: 'little', moods: ['slow', 'outside'], photo: 'roosevelt-tram', near: 'scenic tram or ferry',
      site: 'https://www.rioc.ny.gov/community/transportation/tram', map: 'Roosevelt Island Tramway, E 60th St and 2nd Ave, New York, NY',
      hours: 'Sunday to Thursday 6 am to 2 am; Friday and Saturday 6 am to 3:30 am', cost: '$3 each way. Tap to pay.', book: 'No booking; tap and ride',
      partner: 'Ride over at golden hour and walk along the water before you ride back.',
      friends: 'Cram into the front window for the ride, then do a lap of the island.',
      solo: 'A few minutes in the sky, then a quiet walk with the skyline across the water.' },
    { place: 'Barton Springs Pool', city: 'Austin, TX', region: 'South', budget: 'little', moods: ['slow', 'outside'], photo: 'barton-springs', near: 'swimming hole',
      site: 'https://www.austintexas.gov/services/visit-barton-springs-pool', map: 'Barton Springs Pool, Zilker Park, Austin, TX',
      hours: '5 am to 10 pm. Closed Thursdays 9 am to 7 pm for cleaning, and Christmas Day.', cost: 'Free in winter. From mid-March, $9 for visitors.', book: 'No booking needed',
      partner: 'Count to three and jump in together. It’s cold. That’s the point.',
      friends: 'Last one in brings the towels next time. Stay all afternoon.',
      solo: 'One cold swim, one warm patch of grass, no plans after.' },
    { place: 'Missouri Botanical Garden', city: 'St. Louis, MO', region: 'Midwest', budget: 'little', moods: ['slow', 'outside'], photo: 'missouri-garden', near: 'botanical garden',
      site: 'https://www.missouribotanicalgarden.org/plan-your-visit', map: 'Missouri Botanical Garden, 4344 Shaw Blvd, St. Louis, MO 63110',
      hours: 'Daily, 9 am to 5 pm. Closes at 4 pm for part of the winter.', cost: '$16, or $6 for St. Louis residents.',
      partner: 'Find the wooden bridge in the Japanese garden and stand on it longer than you need to.',
      friends: 'Name a plant after each person in the group. Explain yourselves.',
      solo: 'Walk it slowly and pick one plant to look up when you get home.' },
    { place: 'Seattle to Bainbridge ferry', city: 'Seattle, WA', region: 'West', budget: 'little', moods: ['slow', 'outside'], photo: 'bainbridge-ferry', near: 'ferry ride',
      site: 'https://wsdot.com/ferries/schedule/scheduledetailbyroute.aspx?route=sea-bi', map: 'Seattle Ferry Terminal, 801 Alaskan Way, Pier 52, Seattle, WA',
      hours: 'Daily, early morning to after midnight. About 35 minutes each way.', cost: 'About $11 round trip on foot.', book: 'No reservations. Just walk on.',
      partner: 'Stand outside for the whole crossing, even if it’s windy. Especially if it’s windy.',
      friends: 'Race for the best window seats, then find ice cream on the other side.',
      solo: 'Take the boat over, get a coffee, take the boat back. That’s the whole plan, and it’s enough.' },
    { place: 'Reading Terminal Market', city: 'Philadelphia, PA', region: 'Northeast', budget: 'little', moods: ['curious', 'fun'], photo: 'reading-terminal', near: 'food hall or public market',
      site: 'https://readingterminalmarket.org/', map: 'Reading Terminal Market, 1136 Arch Street, Philadelphia, PA',
      hours: 'Daily 8 am to 6 pm; Pennsylvania Dutch stalls closed Sundays; market closed on some holidays', cost: 'Pay for what you eat or buy', book: 'No booking needed',
      partner: 'Order for each other without asking. You have to try it before you say anything.',
      friends: 'Hold a snack draft. Everyone picks one, everyone shares, and somebody gets booed.',
      solo: 'Ask one vendor what they’d eat for lunch. Get exactly that.' },
    { place: 'Café du Monde', city: 'New Orleans, LA', region: 'South', budget: 'little', moods: ['curious', 'fun'], photo: 'cafe-du-monde', near: 'famous bakery or café',
      site: 'https://shop.cafedumonde.com/locations/', map: 'Cafe du Monde, 800 Decatur Street, New Orleans, LA 70116',
      hours: 'Daily from 7 am. Closes at 11 pm, or midnight on Friday and Saturday.', cost: 'About $5 for three beignets and $4 for a coffee.', book: 'No booking. Bring cash.',
      partner: 'Share one plate of beignets. Whoever wears the most powdered sugar has to dance to the next street band.',
      friends: 'Everyone takes a bite at the same time. Nobody is allowed to breathe in.',
      solo: 'Coffee, beignets and the best people-watching in the city, all from one little table.' },
    { place: 'Findlay Market', city: 'Cincinnati, OH', region: 'Midwest', budget: 'little', moods: ['curious', 'fun'], photo: 'findlay-market', near: 'public market',
      site: 'https://www.findlaymarket.org/', map: 'Findlay Market, 1801 Race Street, Cincinnati, OH 45202',
      hours: 'Tuesday to Friday 9 am to 6 pm, Saturday 8 am to 6 pm, Sunday 10 am to 4 pm. Closed Mondays and some holidays.', cost: 'Pay for what you eat or buy', book: 'No booking needed',
      partner: 'Build a picnic together from three different stalls. No vetoes.',
      friends: 'Everyone buys one thing they can’t explain. Share it all outside.',
      solo: 'Try something you can’t pronounce and ask the person selling it for the story.' },
    { place: 'Pike Place Market', city: 'Seattle, WA', region: 'West', budget: 'little', moods: ['curious', 'fun'], photo: 'pike-place', near: 'public market',
      site: 'https://www.pikeplacemarket.org/', map: 'Pike Place Market, 85 Pike Street, Seattle, WA 98101',
      hours: 'Daily, busiest from 10 am to 5 pm. Closed Thanksgiving and Christmas Day.', cost: 'Free to enter; pay for what you eat or buy', book: 'No booking needed',
      partner: 'Give yourselves ten dollars each and twenty minutes to find the other one a present.',
      friends: 'Split up, find the strangest snack you can, and meet back to compare.',
      solo: 'Follow your nose through every level, then eat your winner looking at the water.' },
    { place: 'Longwood Gardens', city: 'Kennett Square, PA', region: 'Northeast', budget: 'treat', moods: ['slow', 'outside'], photo: 'longwood-gardens', near: 'botanical garden',
      site: 'https://longwoodgardens.org/visit', map: 'Longwood Gardens, 1001 Longwood Road, Kennett Square, PA 19348',
      hours: 'Opens at 10 am. Closing times change by season, and it closes on Tuesdays for part of the year.', cost: 'About $35 to $52, depending on the date.', book: 'You’ll need a timed ticket.',
      partner: 'Dress up a little and pretend you own the place. Choose which fountain you’d keep.',
      friends: 'Pick a fountain, pick a pose, and recreate the same photo in every garden.',
      solo: 'Go on a weekday, walk every path once, and leave your phone in your pocket.' },
    { place: 'Vizcaya Museum and Gardens', city: 'Miami, FL', region: 'South', budget: 'treat', moods: ['slow', 'outside', 'curious'], photo: 'vizcaya', near: 'historic house and garden',
      site: 'https://vizcaya.org/welcome/', map: 'Vizcaya Museum and Gardens, 3251 South Miami Avenue, Miami, FL 33129',
      hours: '9:30 am to 4:30 pm. Closed Tuesdays, Thanksgiving and Christmas Day.', cost: '$25 on most days, more around the holidays. Parts may be closed for restoration.', book: 'Book online ahead.',
      partner: 'Each pick the room you’d live in, then meet by the water to compare.',
      friends: 'Give each other a very serious house tour. Accents encouraged.',
      solo: 'Wander the house first, then find a shady corner of the garden and stay there.' },
    { place: 'Minnesota Landscape Arboretum', city: 'Chaska, MN', region: 'Midwest', budget: 'treat', moods: ['slow', 'outside'], photo: 'minnesota-arboretum', near: 'arboretum or botanical garden',
      site: 'https://arb.umn.edu/Tickets', map: 'Minnesota Landscape Arboretum, 3675 Arboretum Drive, Chaska, MN 55318',
      hours: 'Open from 8 am. Closing times change by season. Closed Thanksgiving and Christmas Day.', cost: '$20 in advance, or $25 at the gate.', book: 'Book ahead. Gate tickets depend on parking.',
      partner: 'Take the longest trail, find the waterfall, and plan the next one before you’re back at the car.',
      friends: 'Everyone picks a trail at a fork at least once. No complaining allowed.',
      solo: 'Follow the quietest path you can find and stop at the water.' },
    { place: 'Portland Japanese Garden', city: 'Portland, OR', region: 'West', budget: 'treat', moods: ['slow', 'outside'], photo: 'japanese-garden', near: 'Japanese garden',
      site: 'https://japanesegarden.org/hours-admission/', map: 'Portland Japanese Garden, 611 SW Kingston Avenue, Portland, OR 97205',
      hours: 'Opens at 10 am. Closing times change by season. Closed Tuesdays and Christmas Day.', cost: '$22.50', book: 'Book ahead. Entry times can sell out.',
      partner: 'Walk it without talking for ten minutes. Then tell each other what you noticed.',
      friends: 'Go slowly, whisper, and see who can last the longest without a joke.',
      solo: 'Find the bridge, find a bench, and let the afternoon take its time.' },
    { place: 'New England Aquarium', city: 'Boston, MA', region: 'Northeast', budget: 'treat', moods: ['curious', 'fun'], photo: 'aquarium', near: 'aquarium',
      site: 'https://www.neaq.org/visit/', map: 'New England Aquarium, 1 Central Wharf, Boston, MA 02110',
      hours: 'Weekdays 9 am to 5 pm, weekends until 6 pm. Closed Christmas Day.', cost: '$39.95', book: 'Book ahead. Weekends often sell out.',
      partner: 'Pick the two penguins who are obviously you. Compare notes afterward.',
      friends: 'Everyone finds the fish that looks most like someone in the group. Be brave.',
      solo: 'Start at the top of the giant tank and follow one turtle all the way down.' },
    { place: 'Ryman Auditorium', city: 'Nashville, TN', region: 'South', budget: 'treat', moods: ['curious', 'fun'], photo: 'ryman', near: 'live music venue',
      site: 'https://www.ryman.com/tours', map: 'Ryman Auditorium, 116 Rep. John Lewis Way North, Nashville, TN 37219',
      hours: 'Tours usually run 9 am to 4 pm, and end early on some show days. Closed Christmas Day.', cost: '$29 for a self-guided tour. Show prices vary.', book: 'Book ahead.',
      partner: 'Tour the stage where your favorite old songs were sung. Hum one badly on the way out.',
      friends: 'Get everyone to a show by someone only one of you has heard of.',
      solo: 'One ticket, one wooden pew, and a room that makes everything sound better.' },
    { place: 'City Museum', city: 'St. Louis, MO', region: 'Midwest', budget: 'treat', moods: ['curious', 'fun', 'outside'], photo: 'city-museum', near: 'interactive museum',
      site: 'https://citymuseum.org/', map: 'City Museum, 750 North 16th Street, St. Louis, MO 63103',
      hours: 'Opens at 10 am. Closing times vary, and it closes early in the week for part of the winter.', cost: 'From $21 online.', book: 'Buying online costs less.',
      partner: 'Go down the biggest slide you can find, holding hands if they’ll let you.',
      friends: 'Wear knee-friendly pants and forget how old you all are.',
      solo: 'Climb through something you’re definitely too tall for. Nobody’s watching.' },
    { place: 'Monterey Bay Aquarium', city: 'Monterey, CA', region: 'West', budget: 'treat', moods: ['curious', 'fun'], photo: 'monterey-aquarium', near: 'aquarium',
      site: 'https://www.montereybayaquarium.org/visit/admission-tickets', map: 'Monterey Bay Aquarium, 886 Cannery Row, Monterey, CA 93940',
      hours: 'Usually 10 am to 5 pm. Closed Christmas Day.', cost: '$65', book: 'Book ahead.',
      partner: 'Stand in front of the jellyfish and don’t say anything until one of you has to.',
      friends: 'Pick an animal each and narrate its day in your best documentary voice.',
      solo: 'Find the kelp forest, sit down, and let the fish do the talking.' },
  ];
  const prices = { free: 'Free to visit', little: 'Under $20 each', treat: '$20 or more each' };
  const form = $('#picker');
  const result = $('#idea');
  const said = $('#idea-said');
  const maps = (kind, query) => `https://www.google.com/maps/${kind}/?api=1&${kind === 'dir' ? 'destination' : 'query'}=${encodeURIComponent(query)}`;
  const link = (href, text, style = '') => `<a href="${href}"${style} target="_blank" rel="noopener">${text}</a>`;
  let turn = 0;
  let current;

  function pick() {
    const { who, mood, budget, region } = Object.fromEntries(new FormData(form));
    const all = ideas.filter((idea) => idea.budget === budget && idea.moods.includes(mood));
    const near = all.filter((idea) => region === 'any' || idea.region === region);
    const matches = [...near, ...all.filter((idea) => !near.includes(idea))];
    const idea = matches[turn % matches.length];
    current = { idea, plan: idea[who] };
    said.textContent = turn % matches.length === near.length && region !== 'any' ? `That’s all we have in the ${region} for this mood so far. Here’s one worth a trip.` : '';
    result.innerHTML = `
      <div class="idea-photo"><img src="assets/photos/${idea.photo}.jpg" alt=""></div>
      <div class="idea-text"><h3>${idea.place}</h3><p class="where">${idea.city} · ${prices[budget]}${near.includes(idea) ? '' : ` · ${idea.region}`}</p>
      <p class="plan">${idea[who]}</p>
      <details class="details"><summary>Hours and details</summary>
        <dl><dt>Hours</dt><dd>${idea.hours}</dd><dt>Cost</dt><dd>${idea.cost}</dd>${idea.book ? `<dt>Booking</dt><dd>${idea.book}</dd>` : ''}</dl>
        ${link(idea.site, 'Visit the official website', ' class="button"')}</details>
      <p class="links">${link(maps('dir', idea.map), 'Get directions')}${link(maps('search', `${idea.near} near me`), 'Find one near me')}</p></div>`;
    new Image().src = `assets/photos/${matches[(turn + 1) % matches.length].photo}.jpg`;
  }
  form.addEventListener('change', () => { turn = 0; pick(); });
  form.addEventListener('submit', (event) => event.preventDefault());
  $('#another').addEventListener('click', () => { turn += 1; pick(); });
  $('#send').addEventListener('click', async () => {
    const text = `Let’s do this: ${current.idea.place} in ${current.idea.city}. ${current.plan} ${current.idea.site}`;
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
  pick();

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
