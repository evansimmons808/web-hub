'use strict';
const get = id => document.getElementById(id);
const number = n => n.toLocaleString('ar-SA');
document.querySelector('time').textContent = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
  weekday:'long', day:'numeric', month:'long', year:'numeric', timeZone:'Asia/Riyadh'
}).format(new Date());

if (get('city')) {
  const conditions = [[26,'مشمس'],[30,'رطب'],[24,'غائم جزئيًا'],[17,'ممطر'],[20,'غائم'],[25,'صافٍ'],[15,'بارد'],[23,'معتدل']];
  get('city').onchange = event => {
    const [degrees, sky] = conditions[event.target.selectedIndex];
    get('temp').textContent = degrees + '°C';
    get('sky').textContent = sky;
  };
}

function choices(id, update) {
  const buttons = [...get(id).querySelectorAll('button')];
  buttons.forEach((button, index) => {
    button.onclick = () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      update(index, button.textContent);
    };
  });
  update(0, buttons[0].textContent);
}

if (get('layers')) {
  const dialog = document.querySelector('dialog');
  get('open').onclick = () => dialog.showModal();
  const legends = [
    'شدة المطر من الأخف إلى الأغزر — أزرق، أخضر، أصفر، أحمر.',
    'تشير الأسهم إلى اتجاه حركة الهواء، ويمثّل السهم الأطول سرعة أعلى.',
    'يمثل الأزرق المناطق الأبرد، والبرتقالي المناطق الأكثر دفئًا بالدرجة المئوية.'
  ];
  choices('layers', layer => {
    const svg = get('overlay');
    svg.dataset.layer = layer;
    get('legend').textContent = legends[layer];
    svg.innerHTML = layer === 0 ? '' : Array.from({length:18}, (_, i) => {
      const x = 50 + i % 6 * 100, y = 40 + Math.floor(i / 6) * 80;
      const t = 14 + i;
      const symbol = layer === 1
        ? `<path transform="rotate(${i * 13 - 140})" stroke="#8affda" stroke-width="4" fill="none" d="M-${16 + i} 0H19L9 -10M19 0L9 10"/>`
        : `<circle r="34" fill="hsl(${210-i*12},90%,72%)"/><text y="8" text-anchor="middle" fill="#102535" font-size="24" font-weight="bold">${t}°</text>`;
      return `<g transform="translate(${x} ${y})">${symbol}</g>`;
    }).join('');
  });
}

const activities = [
  ['الرياض','صباح','مشي في وادي حنيفة','ابدأ من ممر قريب من الماء، واختر نقطتين واضحتين لبداية الجولة ونهايتها.'],
  ['جدة','عصر','تصوير الغروب على الكورنيش','اجعل أحد المجسّمات في مقدمة الصورة وانتظر انعكاس الضوء على الموج.'],
  ['أبها','صباح','جولة في حديقة أبو خيال','خذ دفترًا صغيرًا وارسم حدود الجبال كلما انقشع الضباب عن الوادي.'],
  ['العلا','مساء','تأمل النجوم','اختر مكان رصد متاحًا بعيدًا عن الأضواء وحدد نجمًا لتتبّع حركته خلال ساعة.'],
  ['الخبر','مساء','مشي على الواجهة البحرية','ابدأ بعد الغروب واجعل توقفك للقهوة في منتصف المسار.'],
  ['الطائف','عصر','نزهة بين الورد','في موسم الورد، اختر مزرعة تستقبل الزوار واسأل عن موعد تقطير الورد.'],
  ['الدمام','صباح','مراقبة الطيور','جرّب عدّ أنواع الطيور على امتداد الشاطئ من نقطة واحدة بمنظار صغير.'],
  ['تبوك','عصر','تصوير العمارة','تتبّع الظلال على جدران البلدة القديمة وصوّر التفاصيل من الشوارع العامة.'],
  ['الرياض','مساء','جولة في حي الطريف','اختر مسارًا قصيرًا يطل على المباني الطينية وتحقق من أوقات الزيارة قبل الوصول.'],
  ['جدة','صباح','جولة في البلد','ابحث عن الرواشين الخشبية الملونة وسجّل اختلاف زخارفها من بيت إلى آخر.']
];
if (get('filters')) {
  const search = document.querySelector('input[type=search]');
  const normalize = s => s.trim().replace(/[أإآ]/g,'ا').replace(/[ً-ْـ]/g,'').replace(/ة/g,'ه');
  let period;
  function show() {
    const matches = activities.filter(row => (!period || row[1] === period) &&
      normalize(row.join(' ')).includes(normalize(search.value)));
    get('count').textContent = matches.length ? 'عدد الأنشطة المتاحة — ' + number(matches.length) : 'لا توجد نتائج. جرّب مدينة أخرى أو اختر الكل.';
    get('results').innerHTML = matches.map(([city,time,name,detail]) =>
      `<div><small>${city} · ${time}</small><h3>${name}</h3><p>${detail}</p></div>`).join('');
  }
  choices('filters', (index, label) => { period = index ? label : ''; show(); });
  search.oninput = show;
  const km = get('km'), pace = get('pace');
  function estimate() {
    document.querySelector('output').value = km.value && km.validity.valid
      ? number(Math.round(km.value * 60 / pace.value)) + ' دقيقة تقريبًا'
      : 'أدخل مسافة بين ٠٫١ و١٠٠ كم بخطوة ٠٫١';
  }
  km.oninput = pace.onchange = estimate;
  estimate();
}

const questions = document.querySelectorAll('.panel details');
questions.forEach(question => question.addEventListener('toggle', () => {
  if (question.open) questions.forEach(other => {
    if (other !== question) other.open = false;
  });
}));
