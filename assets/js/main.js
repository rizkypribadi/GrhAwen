/* Grha Awen Sleman v3: bahasa (ID default / EN), menu HP, header, animasi, booking via WhatsApp */
(function () {
  var WA = '6285817394761';
  var EN = {
    "meta.title": "Grha Awen Sleman — Villa & Rooms in Trihanggo, Sleman, Yogyakarta",
    "meta.desc": "Homestay from IDR 300,000 and a villa with a private pool, eight colourful rooms and monthly Premium Living in Trihanggo, Sleman, Yogyakarta. Book direct on WhatsApp.",
    "skip": "Skip to content", "nav.aria": "Main menu", "nav.open": "Open menu", "nav.close": "Close menu",
    "nav.home": "Home", "nav.rooms": "Rooms & Villa", "nav.premium": "Premium Living", "nav.amen": "Amenities",
    "nav.book": "Book Online", "nav.contact": "Contact", "nav.subs": "Subsidiaries",
    "cta.book": "Book Now",
    "hero.h1": "Comfortable villa & rooms<br>in the heart of Sleman",
    "hero.from": "From", "unit.night": "/night", "unit.month": "/month",
    "hero.note": "Weekend IDR 350,000/night",
    "img.gedung": "The white Grha Awen Sleman building with its blue logo sign, seen from the street under a clear sky",
    "search.aria": "Check availability", "search.unit": "Stay", "search.in": "Check-in", "search.out": "Check-out",
    "search.guests": "Guests", "search.minus": "Fewer guests", "search.plus": "More guests", "search.go": "Check on WhatsApp",
    "search.err": "Please choose your check-in date.", "search.errDate": "Check-out must be after check-in.",
    "opt.villa": "Villa (private pool)", "opt.room": "Homestay (nightly)", "opt.premium": "Premium Living (monthly)",
    "fas.eyebrow": "Amenities & Services", "fas.h2": "Everything you need<br>for a comfortable stay",
    "svc.1": "Latex & Memory-Foam Mattress", "svc.2": "Exclusive Linen & Amenities", "svc.3": "18 m² Workspace", "svc.4": "Free Dry Pantry",
    "img.kasur": "A red room with a white bed on a latex mattress", "img.linen": "White towels and toiletries with the Grha Awen logo",
    "img.kerja": "A white work desk by the window", "img.pantry": "A white pantry kitchen with a fridge and a bar counter",
    "about.eyebrow": "Welcome to Grha Awen", "about.h2": "Scandinavian comfort in eight colours",
    "img.v2": "A villa bedroom with a large bed, wood panels and hidden lighting",
    "about.lead": "Discover a comfortable and enjoyable stay with Grha Awen Sleman.",
    "about.text": "Choose between a Homestay and a Villa, each ready to be the perfect place to rest, enjoy your holiday and make precious memories with the people you love.",
    "about.c1": "A comfortable place to rest.", "about.c2": "Great for holidays with family and friends.", "about.c3": "Homestay and villa options to suit your needs.", "about.c4": "Competitive rates.",
    "about.c5": "A place to create lasting memories.", "about.why": "Why Choose Grha Awen Sleman?",
    "hero.kicker": "Fast, Hassle-Free Booking!", "card.from": "From",
    "rates.lead": "Plan your stay with ease. Pick your favourite place to stay, choose your dates and book in a few simple steps.",
    "rate.hs": "Enjoy a comfortable, welcoming stay at an affordable price. Ideal if you want to rest and spend time with family or friends.",
    "rate.villa": "Enjoy a more special stay in a comfortable villa, perfect for quality time with family and the people closest to you.",
    "rate.prem": "A monthly stay for one person on the 2nd floor, with daily room cleaning and a host on call 24 hours.",
    "rate.monthly": "Monthly", "rate.minimum": "Minimum", "rate.pickHs": "Choose Homestay", "rate.pickVilla": "Choose Villa", "rate.pickPrem": "Choose Premium Living",
    "rates.tagline": "Grha Awen Sleman: a comfortable stay starts with easy booking.", "inc.pool": "Private pool (villa)",
    "promo.text": "Make Grha Awen Sleman your next place to stay!",
    "about.btn": "See Rooms & Villa", "img.pool": "The white villa building with its private pool in front",
    "stat.1": "Colourful rooms", "stat.2": "Private-pool villa",
    "rooms.eyebrow": "Rooms & Villa", "rooms.h2": "Choose the stay<br>you'll love",
    "img.kolam2": "The villa's private pool with a stone terrace and green garden", "card.promo": "Save IDR 500k", "card.loc": "Trihanggo, Sleman",
    "spec.beds4": "4 Beds", "spec.bath2": "2 Baths", "spec.pool": "Pool", "card.book": "Book the Villa",
    "img.blue": "The Royal Blue room with a deep-blue wall, a decorative plate and a white bed", "card.monthly": "Monthly", "card.floor2": "2nd floor · single occupant",
    "spec.min3": "3 mo+", "spec.clean": "Daily", "card.details": "See Details",
    "img.rich": "The Rich Gold room with a gold wall, wayang decorations and a white bed", "card.nightly": "Nightly", "card.floor3": "3rd floor · 4 colours",
    "card.rooms": "Colour Rooms", "card.ask": "Ask for rates", "card.viawa": " on WhatsApp", "spec.pantry": "Pantry", "card.ask2": "Book the Homestay",
    "col.eyebrow": "8 rooms, 8 colours", "col.h2": "Pick the colour that fits your mood",
    "col.f2": "2nd floor · monthly", "col.f3": "3rd floor · nightly",
    "img.grey": "The Classy Grey room with a grey wall and dried-leaf decorations", "img.peach": "The Sweet Peach room with a peach wall and a feather painting",
    "img.sky": "The Blue Sky room with a pale-blue wall and a flower painting", "img.gold": "The Rich Gold room with a gold wall and wayang decorations",
    "img.green": "The Forest Green room with a dark-green wall and a decorative plate", "img.red": "The Fiery Red room with a red wall and a decorative plate",
    "img.royal": "The Royal Blue room with a deep-blue wall and a decorative plate", "img.purple": "The Purple Tint room with a lilac wall and a flower painting",
    "lobby.eyebrow": "Lobby & Shared Spaces", "lobby.h2": "A warm welcome<br>from the moment you arrive",
    "lobby.c1": "Reception", "lobby.c2": "Waiting area", "lobby.c3": "Lounge", "lobby.c4": "Open lobby", "lobby.c5": "Garden", "lobby.c6": "Front area",
    "img.resep2": "The Grha Awen reception desk with a blue logo wall and waiting chairs", "img.resep1": "A waiting area with a sofa, a TV and glass doors",
    "img.lobi2": "A lounge with rattan chairs under an open staircase", "img.lobi1": "The open lobby with white pillars and the Grha Awen logo sign",
    "img.lobi3": "A garden with a vine-covered pergola and an outdoor dining table", "img.lobi4": "A covered area with white pillars beneath the building",
    "deal.script": "Villa offer", "deal.big": "Discount<br>every day", "deal.btn": "See Rates",
    "prem.eyebrow": "Premium Living · 2nd floor", "prem.h2": "Monthly stays, with the daily chores taken care of",
    "prem.lead": "Forest Green, Fiery Red, Royal Blue and Purple Tint rooms for one person. IDR 4,000,000 a month, 3-month minimum, renewable.",
    "f1.t": "Safe 24 hours", "f1.d": "Keycard access, CCTV and priority parking.",
    "f2.t": "Cleaned daily", "f2.d": "Daily room cleaning, fresh linen every 2 weeks.",
    "f3.t": "Pantry & The Deck", "f3.d": "Free drinks, visitors welcome until 10 pm.",
    "f4.t": "Entertainment & host", "f4.d": "32\" Android TV with Netflix, host on call 24 hours.",
    "prem.btn": "Get Me My Room!", "img.romantic": "The Fiery Red Premium Living room with a red wall, a decorative plate and a white bed",
    "gallery.aria": "Villa gallery", "img.v1": "The villa dining room with lit wooden shelves", "img.makan": "A villa bedroom with a grey panelled wall and a window onto the garden",
    "img.v3": "The villa's private pool with a green garden", "img.kamar": "A villa bedroom with a large window facing the garden", "img.deck": "The villa building and its private pool",
    "rates.eyebrow": "Book Online", "rates.h2": "Accommodation & Rates",
    "rate.wd": "Villa · Mon–Thu", "rate.we": "Villa · Fri–Sun", "rate.n1": "Nightly & weekly stays", "rate.n2": "Weekend dates fill up fast",
    "rate.n3": "3 months, renewable", "rate.pick": "Choose", "rate.fav": "Favourite",
    "inc.fridge": "Fridge", "inc.kitchen": "Kitchen set", "inc.towel": "Toiletries & towels",
    "rates.fine": "Weekdays: Mon–Thu · Weekend: Fri–Sun. Prices may change; contact us for the latest availability.",
    "promo.script": "Special offer", "promo.h2": "Save up to IDR 500,000<br>every night",
    "foot.h": "Contact us", "foot.about": "A private-pool villa and Scandinavian-style rooms in Trihanggo, Sleman. Our host is here to help 24 hours a day.",
    "foot.map": "Open in Google Maps →", "foot.menu": "Menu", "foot.addr": "Address", "foot.part": "Part of FAB Digital-Creative Management",
    "wa.general": "Hello Grha Awen Sleman, I'd like to ask about a booking.",
    "wa.villa": "Hello Grha Awen Sleman, I'd like to book the villa.",
    "wa.weekday": "Hello Grha Awen Sleman, I'd like to book the villa on weekdays (Mon–Thu).",
    "wa.weekend": "Hello Grha Awen Sleman, I'd like to book the villa on a weekend (Fri–Sun).",
    "wa.premium": "Hello Grha Awen Sleman, I'm interested in a Premium Living room (monthly).",
    "wa.room": "Hello Grha Awen Sleman, I'd like to book the homestay.",
    "wa.form": "Hello Grha Awen Sleman, I'd like to check availability.", "w.stay": "Stay", "w.in": "Check-in", "w.out": "Check-out", "w.guests": "Guests"
  };
  var ID_EXTRA = {
    "nav.open": "Buka menu", "nav.close": "Tutup menu",
    "search.err": "Mohon pilih tanggal check-in.", "search.errDate": "Tanggal check-out harus setelah check-in.",
    "wa.general": "Halo Grha Awen Sleman, saya ingin bertanya tentang reservasi.",
    "wa.villa": "Halo Grha Awen Sleman, saya ingin memesan villa.",
    "wa.weekday": "Halo Grha Awen Sleman, saya ingin memesan villa untuk weekday (Senin–Kamis).",
    "wa.weekend": "Halo Grha Awen Sleman, saya ingin memesan villa untuk weekend (Jumat–Minggu).",
    "wa.premium": "Halo Grha Awen Sleman, saya tertarik dengan kamar Premium Living (bulanan).",
    "wa.room": "Halo Grha Awen Sleman, saya ingin memesan homestay.",
    "wa.form": "Halo Grha Awen Sleman, saya ingin cek ketersediaan.", "w.stay": "Pilihan", "w.in": "Check-in", "w.out": "Check-out", "w.guests": "Tamu"
  };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  // Simpan teks asli (Bahasa Indonesia) supaya bisa kembali tanpa memuat ulang.
  var ID = {};
  $$('[data-i18n]').forEach(function (el) { ID[el.getAttribute('data-i18n')] = el.textContent; });
  $$('[data-i18n-html]').forEach(function (el) { ID[el.getAttribute('data-i18n-html')] = el.innerHTML; });
  $$('[data-i18n-attr]').forEach(function (el) {
    el.getAttribute('data-i18n-attr').split(';').forEach(function (p) { var kv = p.split(':'); ID[kv[1]] = el.getAttribute(kv[0]); });
  });
  for (var k in ID_EXTRA) ID[k] = ID_EXTRA[k];
  var cur = 'id';
  function t(k) { return (cur === 'en' ? EN[k] : ID[k]) || ID[k] || ''; }
  function wa(msg) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg); }

  function apply(lang) {
    cur = lang === 'en' ? 'en' : 'id';
    document.documentElement.lang = cur;
    $$('[data-i18n]').forEach(function (el) { var v = t(el.getAttribute('data-i18n')); if (v) el.textContent = v; });
    $$('[data-i18n-html]').forEach(function (el) { var v = t(el.getAttribute('data-i18n-html')); if (v) el.innerHTML = v; });
    $$('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (p) { var kv = p.split(':'); var v = t(kv[1]); if (v) el.setAttribute(kv[0], v); });
    });
    $$('[data-wa]').forEach(function (a) { a.href = wa(t('wa.' + a.getAttribute('data-wa')) || t('wa.general')); });
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === cur)); });
    var mb = document.querySelector('.menu-btn');
    mb.setAttribute('aria-label', t(mb.getAttribute('aria-expanded') === 'true' ? 'nav.close' : 'nav.open'));
    try { localStorage.setItem('gas-lang', cur); } catch (e) {}
  }
  $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { apply(b.getAttribute('data-lang')); }); });

  // Menu HP
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  function setMenu(o) { nav.classList.toggle('open', o); btn.setAttribute('aria-expanded', String(o)); btn.setAttribute('aria-label', t(o ? 'nav.close' : 'nav.open')); }
  btn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); } });

  // Header berubah warna saat digulir
  var header = document.querySelector('.header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Menu aktif sesuai bagian
  var links = $$('.nav a[href^="#"]');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['kamar', 'premium', 'fasilitas', 'pesan', 'kontak'].forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  // Animasi muncul halus
  var items = $$('.sec-title, .service, .about__copy, .about__side, .card, .colors > *, .lobby__item, .why__inner, .rate, .promo__content');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    items.forEach(function (el, i) { el.classList.add('reveal'); el.style.transitionDelay = ((i % 4) * 80) + 'ms'; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  // Formulir cek ketersediaan -> WhatsApp
  var f = document.getElementById('search'), err = f.querySelector('.search__error');
  var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  var today = d.toISOString().slice(0, 10);
  f.checkin.min = today; f.checkout.min = today;
  f.checkin.addEventListener('change', function () { f.checkout.min = f.checkin.value || today; });
  f.querySelectorAll('[data-step]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = Math.min(20, Math.max(1, (parseInt(f.guests.value, 10) || 1) + parseInt(b.getAttribute('data-step'), 10)));
      f.guests.value = v;
    });
  });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!f.checkin.value) { err.textContent = t('search.err'); err.hidden = false; f.checkin.focus(); return; }
    if (f.checkout.value && f.checkout.value <= f.checkin.value) { err.textContent = t('search.errDate'); err.hidden = false; f.checkout.focus(); return; }
    err.hidden = true;
    var opt = f.unit.options[f.unit.selectedIndex];
    var lines = [t('wa.form'), '', t('w.stay') + ': ' + opt.textContent, t('w.in') + ': ' + f.checkin.value];
    if (f.checkout.value) lines.push(t('w.out') + ': ' + f.checkout.value);
    lines.push(t('w.guests') + ': ' + (f.guests.value || 1));
    window.open(wa(lines.join('\n')), '_blank', 'noopener');
  });

  $$('.year').forEach(function (y) { y.textContent = new Date().getFullYear(); });
  var start = 'id';
  try { var q = new URLSearchParams(location.search).get('lang'); start = (q === 'en' || q === 'id') ? q : (localStorage.getItem('gas-lang') || 'id'); } catch (e) {}
  apply(start);
})();
