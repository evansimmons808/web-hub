const stories = [
  [
    "Travel",
    "coast",
    "The art of a slow weekend on the Italian coast",
    "Choose a single harbor as home base. Look for a room within a short walk of both the water and a bakery. The first morning, leave the map folded and follow the smell of warm bread.",
    "Give Saturday to the waterfront. Walk out along the quay before the day boats leave, then pick a patch of shade for lunch. Save the hill streets for late afternoon, when the buildings throw long shadows across the steps.",
    "On Sunday, take the same walk in reverse. A different view of a familiar street often stays with you longer than another town squeezed in before the train."
  ],
  [
    "Food",
    "coffee",
    "A better morning starts with a slower cup of coffee",
    "Start with a mug you love and a paper filter. Rinse the filter with hot water, then tip the rinse water out of the mug.",
    "Try 15 grams of medium-ground coffee and 240 grams of water. Wet the grounds with the first 45 grams, pause for half a minute, then pour the rest in two slow circles.",
    "Taste the cup twice, once hot and once warm. If the finish feels dry, go a touch coarser tomorrow. Change just one thing each morning."
  ],
  [
    "Living",
    "room",
    "How to make a reading corner in the room you already have",
    "Start with the seat where you naturally land. Move it a few inches from the wall and angle it toward the best light in the room.",
    "At dusk, hold a book open and watch where your shadow falls. Place a lamp just behind the opposite shoulder. A low stool can hold a drink and the one book you are actually reading.",
    "Leave the chair clear overnight. If clothes keep landing there, give them a hook closer to the door."
  ],
  [
    "Food",
    "pasta",
    "Cherry tomato pasta for the nights you nearly order in",
    "For two, gather 180 g spaghetti, a generous handful of basil, two garlic cloves and 300 g cherry tomatoes. Halve the tomatoes while the water heats.",
    "Soften sliced garlic in olive oil over low heat. Add the tomatoes and a pinch of salt. Let them slump for ten minutes, pressing a few against the pan with a spoon.",
    "Move the spaghetti straight into the sauce a minute early. Toss with a splash of cooking water until glossy. Tear the basil over the bowls at the table."
  ],
  [
    "Wellness",
    "coast",
    "A lunchtime walk with just one rule: turn left",
    "Pick a familiar block and turn left at each safe crossing until you come back to the start. Give yourself ten minutes before the next meeting.",
    "Choose one detail to follow, like painted doors or the sound of birds. Let that small assignment take the place of checking your phone.",
    "Back at your desk, jot down one thing that surprised you. Tomorrow try the same block clockwise."
  ],
  [
    "Living",
    "room",
    "Three small changes that make a rental feel like home",
    "Start with the first view through the door. A shallow dish for keys and a small print leaning against the wall can make an empty hallway feel settled.",
    "Move a lamp from the bedroom into the darkest living room corner. Swap the overhead light for that lower pool of light after dinner.",
    "Finally, put one familiar textile where you will touch it every day. A favorite blanket over the sofa arm works beautifully."
  ],
  [
    "Travel",
    "coast",
    "What to pack for two nights with a single tote",
    "Lay out a second top, underwear, socks, sleepwear and a light layer. Wear the bulkier shoes and pick clothes that work with that pair.",
    "Roll the soft pieces around a small wash bag. Put chargers and keys in a bright pouch so they are easy to find on a dark train.",
    "Keep the top quarter empty for a snack and the layer you take off on arrival. Walk around the block with the bag before committing."
  ],
  [
    "Culture",
    "coffee",
    "The quiet pleasure of keeping a café notebook",
    "Choose a pocket notebook that opens flat. On your next coffee break, write the date, your order and the first sound you notice after sitting down.",
    "Sketch the shape of the table or describe the light on the wall. A few lines are enough to bring the place back months later.",
    "Return to the same seat in a different season. Give the facing page to everything that changed."
  ],
  [
    "Food",
    "pasta",
    "A market basket that turns into three easy lunches",
    "Bring home ripe tomatoes, a bunch of herbs, a lemon and a loaf of bread. Add white beans and small pasta from the cupboard.",
    "On day one, rub toast with a cut tomato and finish with salt and oil. The second day, fold chopped tomatoes and herbs through drained beans with lemon juice.",
    "For the last lunch, soften the remaining tomatoes in a pan and stir through hot pasta. Toast the heel of bread into crumbs for crunch."
  ],
  [
    "Wellness",
    "room",
    "A five-minute reset between work and dinner",
    "Close the laptop and write the first task for tomorrow on a slip of paper. Tuck it inside the cover so there is no need to reopen anything tonight.",
    "Take two minutes to clear cups and papers. Then put on a favorite song and open a window while you decide what to cook.",
    "Let the last minute be empty. Stand at the window and notice the shift in light before heading to the kitchen."
  ],
  [
    "Culture",
    "room",
    "Host a book night without assigning a book",
    "Invite three friends to bring a book they already own. Ask each person to mark one passage that takes less than two minutes to read.",
    "Start with the story of where the book came from. After each reading, give everyone a chance to say which image stayed with them.",
    "Finish by making a shared reading list. If books change hands, photograph the stack so everyone remembers what went where."
  ],
  [
    "Travel",
    "coast",
    "A field guide to finding the best bench in town",
    "Begin at a square where two pedestrian streets meet. Walk the perimeter and look for seats with a view across the flow of people.",
    "Try three benches for five minutes each. Consider the shade, the noise and whether there is somewhere nearby to pick up lunch.",
    "Mark the winner on your map with the time of day. A perfect morning seat might face directly into the afternoon sun."
  ]
];
const icons = {"menu": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M3 5h18M3 12h12M3 19h18\"/></svg>", "moon": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M10 3A9 9 0 1 0 21 14 9 9 0 0 1 10 3Z\"/></svg>", "search": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6\"/></svg>", "next": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M4 12h16m-7-7 7 7-7 7\"/></svg>", "back": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M20 12H4m7-7-7 7 7 7\"/></svg>", "close": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M5 5l14 14M19 5 5 19\"/></svg>", "sun": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2\"/></svg>", "cup": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M3 7h14v6a7 7 0 0 1-14 0ZM17 8q9 0 1 7M7 1v2m5-2v2\"/></svg>", "home": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M2 11l10-9 10 9M5 9v12h14V9M10 21v-7h4v7\"/></svg>", "leaf": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M3 21 16 8M6 18Q0 5 21 3q0 20-15 15Z\"/></svg>", "book": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M12 6Q7 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15\"/></svg>", "plane": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M2 15 21 3l-5 19-5-7-9 0Zm9 0L21 3\"/></svg>", "clock": "<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\"><path d=\"M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2\"/></svg>"};
const $ = selector => document.querySelector(selector);
const params = new URLSearchParams(location.search);
const menu = $('#menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open);
  $('#nav').classList.toggle('open', open);
}
toggleMenu(false);
menu.onclick = () => toggleMenu(!$('#nav').classList.contains('open'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') toggleMenu(false);
});
function theme(dark) {
  document.body.classList.toggle('dark', dark);
  $('#moon').innerHTML = dark ? icons.sun : icons.moon;
  $('#moon').setAttribute('aria-pressed', dark);
}
try { theme(localStorage.getItem('theme') === 'dark'); } catch { theme(false); }
$('#moon').onclick = () => {
  const dark = !document.body.classList.contains('dark');
  theme(dark);
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
};
const finder = $('#finder');
const input = $('input');
function search() {
  const query = input.value.toLowerCase().trim();
  $('.results').innerHTML = stories.map(([category, image, title, ...body], i) =>
    [category,title,...body].join(' ').toLowerCase().includes(query)
      ? `<a href="explore.html?story=${i+1}"><small>${category}</small>${title}</a>` : ''
  ).join('') || '<p>No stories found. Try coffee or travel.</p>';
}
input.oninput = search;
$('#search').onclick = () => {
  toggleMenu(false);
  input.value = '';
  search();
  finder.showModal();
  input.focus();
};
function switcher(selector, active, change) {
  const buttons = Array.from($(selector).children);
  function select(index) {
    buttons.forEach((button,i) => button.setAttribute('aria-pressed', i === index));
    change(index);
  }
  buttons.forEach((button,i) => button.onclick = () => select(i));
  select(Math.max(0, buttons.findIndex(b => b.textContent === active)));
}
if ($('.hero')) {
  let index = 0;
  function rotate(step) {
    index = (index + step + 3) % 3;
    const i = [0,3,2][index];
    const [category,image,title] = stories[i];
    $('#count').textContent = '0' + (index+1) + ' / 03';
    $('.hero').href = 'explore.html?story='+(i+1);
    $('.hero img').src = './_assets/'+image+'.svg';
    $('.hero b').textContent = category;
    $('.hero small').textContent = ['Weekend guide','Kitchen notes','At home'][index]+' · '+(2+i%4)+' min read';
    $('.hero h2').textContent = title;
  }
  $('#back').onclick = () => rotate(-1);
  $('#next').onclick = () => rotate(1);
  const routines = [
    ['Sunlight','Coffee','Stretch','Reading','Walk','Tidy up','Journal','Plan day'],
    ['Fresh air','Lunch','Garden','Read','Explore','Declutter','Sketch','Pause'],
    ['Watch sunset','Tea','Water plants','Read','Stroll','Reset room','Write','Unwind']
  ];
  const minutes = [[5,10,10,15,20,5,10,5],[10,25,15,10,30,10,15,5],[15,10,5,30,20,10,15,10]];
  const selected = [new Set([0,1,3]),new Set(),new Set()];
  const symbols = ['sun','cup','leaf','book','plane','home','book','clock'];
  switcher('#times','Morning', period => {
    const set = selected[period];
    const update = () => {
      [...$('#choices').children].forEach((el,i) => el.setAttribute('aria-pressed',set.has(i)));
      $('output').textContent = [...set].reduce((sum,i) => sum + minutes[period][i],0)+' min';
      $('#reset').disabled = !set.size;
    };
    $('#choices').innerHTML = routines[period].map((name,i) =>
      `<button>${icons[symbols[i]]}<strong>${name}</strong>${minutes[period][i]} min</button>`).join('');
    [...$('#choices').children].forEach((button,i) => button.onclick = () => {
      if (set.has(i)) set.delete(i); else set.add(i);
      update();
    });
    $('#reset').onclick = () => { set.clear(); update(); };
    update();
  });
  document.querySelectorAll('details').forEach(item => item.ontoggle = () => {
    if (item.open) document.querySelectorAll('details').forEach(other => {
      if (other !== item) other.open = false;
    });
  });
}
if ($('.library')) {
  const story = stories[Number(params.get('story'))-1];
  if (story) {
    const [category,image,title,lead,...paragraphs] = story;
    $('.library').hidden = true;
    $('article').hidden = false;
    document.title = title+' | Joracore';
    $('article').innerHTML = `<a href="explore.html?topic=${category}">← ${category}</a><h1>${title}</h1><p>${lead}</p><img src="./_assets/${image}.svg" alt="">${paragraphs.map(p=>'<p>'+p+'</p>').join('')}<a href="explore.html">Explore all stories →</a>`;
  } else {
    switcher('.switch',params.get('topic'),index => {
      const topic = $('.switch').children[index].textContent;
      document.querySelectorAll('.card').forEach((card,i) => card.hidden = !!index && stories[i][0] !== topic);
    });
  }
}
