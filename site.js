(function () {
  var root = document.body.getAttribute('data-root') || './';

  // Mobile menu
  var menuBtn = document.querySelector('[data-menu]');
  var menu = document.getElementById('hmenu');
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () {
      var open = menu.hidden;
      menu.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // Railing model filter
  var chips = Array.prototype.slice.call(document.querySelectorAll('[data-chip]'));
  if (chips.length) {
    var groups = ['all', 'geo', 'cls', 'flo'];
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-g]'));
    chips.forEach(function (chip, i) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c, j) {
          var on = i === j;
          c.style.background = on ? '#1C1F22' : '#FFFFFF';
          c.style.color = on ? '#FFFFFF' : '#1C1F22';
          c.style.borderColor = on ? '#1C1F22' : '#CFCAC2';
          c.setAttribute('aria-pressed', String(on));
        });
        cards.forEach(function (card) {
          var show = groups[i] === 'all' || card.getAttribute('data-g') === groups[i];
          card.style.display = show ? 'flex' : 'none';
        });
      });
    });
  }

  // Model gallery
  var main = document.getElementById('gmain');
  if (main) {
    var cap = document.getElementById('gcap');
    var thumbs = Array.prototype.slice.call(document.querySelectorAll('[data-thumb]'));
    thumbs.forEach(function (t, i) {
      t.addEventListener('click', function () {
        var label = t.getAttribute('aria-label');
        main.src = t.querySelector('img').src;
        main.alt = label;
        if (cap) cap.textContent = label;
        thumbs.forEach(function (x, j) {
          x.style.borderColor = i === j ? '#C24E14' : 'transparent';
          x.setAttribute('aria-pressed', String(i === j));
        });
      });
    });
  }

  // Cost quiz
  var Q = [
    { q: 'Що потрібно виготовити?', o: ['Металеві сходи', 'Дерев’яні сходи', 'Ковані перила', 'Кований балкон', 'Ворота або паркан', 'Решітки на вікна', 'Коване ліжко', 'Панелі або стеля з дерева'] },
    { q: 'На якому етапі об’єкт?', o: ['Йде будівництво', 'Ремонт', 'Готове житло'] },
    { q: 'Де розташований об’єкт?', o: ['Київ', 'Київська область', 'Інше місто України', 'За кордоном'] },
    { q: 'Додайте фото місця встановлення' },
    { q: 'Як із вами зв’язатися?' }
  ];
  var CH = ['Viber', 'Telegram', 'WhatsApp', 'Дзвінок'];
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function choice(t, on, act) {
    return '<button type="button" data-act="' + act + '" data-v="' + esc(t) + '" aria-pressed="' + on + '" style="display:flex;align-items:center;justify-content:' + (act === 'ch' ? 'center' : 'flex-start') + ';min-height:' + (act === 'ch' ? '48px' : '52px') + ';padding:' + (act === 'ch' ? '0 6px' : '10px 16px') + ';text-align:left;font:inherit;font-size:' + (act === 'ch' ? '15px' : '16px') + ';color:#1C1F22;background:' + (on ? '#FBEDE4' : '#FFFFFF') + ';border:1px solid ' + (on ? '#C24E14' : '#CFCAC2') + ';border-radius:2px;cursor:pointer">' + esc(t) + '</button>';
  }
  function quiz(el) {
    var s = { step: 0, a: [el.getAttribute('data-preset') || '', '', ''], photo: '', name: '', phone: '', channel: 'Viber', tried: false, done: false };
    function phoneOk() { return s.phone.replace(/\D/g, '').length >= 10; }
    function canNext() { return s.step < 3 ? !!s.a[s.step] : (s.step === 3 ? true : phoneOk()); }
    function draw() {
      var h = '';
      if (!s.done) {
        var cur = Q[s.step];
        h += '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:14px;color:#5A5F64"><span>Запитання ' + (s.step + 1) + ' з 5</span><span>' + (s.step === 3 ? 'Можна пропустити' : '') + '</span></div>';
        h += '<div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin-top:12px">';
        for (var i = 0; i < 5; i++) h += '<div style="height:4px;background:' + (i <= s.step ? '#C24E14' : '#E4E0D9') + '"></div>';
        h += '</div><h3 style="margin:26px 0 18px;font-family:Geologica,Inter,sans-serif;font-size:clamp(22px,2vw,26px);line-height:1.2;font-weight:500">' + cur.q + '</h3>';
        if (s.step < 3) {
          h += '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,200px),1fr));gap:10px">';
          cur.o.forEach(function (t) { h += choice(t, s.a[s.step] === t, 'opt'); });
          h += '</div>';
        } else if (s.step === 3) {
          h += '<label style="position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:170px;padding:20px;border:1px dashed #9A9EA2;background:#F7F5F2;text-align:center;cursor:pointer">'
            + '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1C1F22" stroke-width="1.5" aria-hidden="true"><path d="M4 7h3l2-3h6l2 3h3v13H4z"></path><circle cx="12" cy="13" r="4"></circle></svg>'
            + '<span style="font-size:16px;font-weight:500">' + (s.photo ? 'Додано: ' + esc(s.photo) : 'Обрати фото з телефона') + '</span>'
            + '<span style="font-size:14px;color:#5A5F64">За фото прорізу, сходів чи балкона ми точніше назвемо ціну</span>'
            + '<input type="file" accept="image/*" data-act="photo" style="position:absolute;width:1px;height:1px;opacity:0"></label>';
        } else {
          var bad = s.tried && !phoneOk();
          h += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:12px">'
            + '<label style="display:flex;flex-direction:column;gap:6px;font-size:14px;color:#5A5F64">Ім’я<input type="text" autocomplete="given-name" data-act="name" value="' + esc(s.name) + '" style="min-height:50px;padding:0 14px;font:inherit;font-size:16px;color:#1C1F22;border:1px solid #BDB8B0;border-radius:2px;background:#FFFFFF"></label>'
            + '<label style="display:flex;flex-direction:column;gap:6px;font-size:14px;color:#5A5F64">Телефон<input type="tel" autocomplete="tel" inputmode="tel" placeholder="+380" data-act="phone" value="' + esc(s.phone) + '" style="min-height:50px;padding:0 14px;font:inherit;font-size:16px;color:#1C1F22;border:1px solid ' + (bad ? '#A8420F' : '#BDB8B0') + ';border-radius:2px;background:#FFFFFF"></label></div>'
            + '<p style="margin:18px 0 10px;font-size:14px;color:#5A5F64">Куди надіслати прорахунок</p>'
            + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,120px),1fr));gap:8px">';
          CH.forEach(function (t) { h += choice(t, s.channel === t, 'ch'); });
          h += '</div>';
          if (bad) h += '<p role="alert" style="margin:12px 0 0;font-size:14px;color:#A8420F">Перевірте номер: потрібно щонайменше 10 цифр.</p>';
        }
        var label = s.step === 4 ? 'Отримати прорахунок' : (s.step === 3 && !s.photo ? 'Пропустити' : 'Далі');
        h += '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:26px">'
          + '<button type="button" data-act="back" style="min-height:48px;padding:0 4px;font:inherit;font-size:15px;color:' + (s.step === 0 ? '#B5B0A8' : '#1C1F22') + ';background:transparent;border:0;cursor:pointer">← Назад</button>'
          + '<button type="button" data-act="next" style="min-height:52px;padding:0 26px;font:inherit;font-size:16px;font-weight:600;color:#FFFFFF;background:' + (canNext() ? '#C24E14' : '#C9B3A6') + ';border:0;border-radius:2px;cursor:pointer">' + label + '</button></div>';
      } else {
        var who = s.name.trim() ? ', ' + esc(s.name.trim()) : '';
        var title = 'Дякуємо' + who + (s.channel === 'Дзвінок' ? '! Передзвонимо й назвемо орієнтовну ціну.' : '! Прорахунок надішлемо у ' + s.channel + '.');
        var sum = [s.a[0], s.a[1], s.a[2], s.photo ? 'фото додано' : ''].filter(Boolean).map(esc).join(' · ');
        h += '<p style="margin:0;font-size:14px;color:#5A5F64">Заявку прийнято</p>'
          + '<h3 style="margin:10px 0 0;font-family:Geologica,Inter,sans-serif;font-size:clamp(24px,2.2vw,30px);line-height:1.15;font-weight:500">' + title + '</h3>'
          + '<p style="margin:12px 0 0;font-size:15px;line-height:1.5;color:#4A4F54">' + sum + '</p>'
          + '<ol style="margin:22px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:12px;font-size:16px;line-height:1.45">'
          + '<li style="padding-left:16px;border-left:2px solid #C24E14">Рахуємо вартість за погонний метр або за комплект</li>'
          + '<li style="padding-left:16px;border-left:2px solid #1C1F22">Домовляємося про безкоштовний замір</li>'
          + '<li style="padding-left:16px;border-left:2px solid #1C1F22">Фіксуємо ціну й терміни в договорі</li></ol>'
          + '<div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:26px">'
          + '<a href="' + root + '#obiekty" style="display:inline-flex;align-items:center;min-height:48px;padding:0 20px;background:#1C1F22;color:#FFFFFF;font-weight:600;text-decoration:none;border-radius:2px">Подивитися об’єкти</a>'
          + '<button type="button" data-act="reset" style="min-height:48px;padding:0 18px;font:inherit;font-size:15px;color:#1C1F22;background:transparent;border:1px solid #1C1F22;border-radius:2px;cursor:pointer">Нова заявка</button></div>';
      }
      el.innerHTML = h;
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (!b) return;
      var act = b.getAttribute('data-act');
      if (act === 'opt') { s.a[s.step] = b.getAttribute('data-v'); }
      else if (act === 'ch') { s.channel = b.getAttribute('data-v'); }
      else if (act === 'back') { if (s.step > 0) s.step--; }
      else if (act === 'next') {
        if (s.step === 4) { if (phoneOk()) s.done = true; else s.tried = true; }
        else if (canNext()) s.step++;
      }
      else if (act === 'reset') { s = { step: 0, a: ['', '', ''], photo: '', name: '', phone: '', channel: 'Viber', tried: false, done: false }; }
      else return;
      draw();
    });
    el.addEventListener('input', function (e) {
      var act = e.target.getAttribute('data-act');
      if (act === 'name') s.name = e.target.value;
      if (act === 'phone') {
        s.phone = e.target.value;
        var next = el.querySelector('[data-act="next"]');
        if (next) next.style.background = phoneOk() ? '#C24E14' : '#C9B3A6';
      }
    });
    el.addEventListener('change', function (e) {
      if (e.target.getAttribute('data-act') === 'photo') {
        s.photo = (e.target.files && e.target.files[0] && e.target.files[0].name) || '';
        draw();
      }
    });
    draw();
  }
  Array.prototype.forEach.call(document.querySelectorAll('.qz'), quiz);
})();
