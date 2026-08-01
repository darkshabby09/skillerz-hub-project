/* ==========================================================================
   SHABBY'S GYM — v2 · Vanilla JavaScript
   Loader • Cursor • Particles • Typing • Counters • Reveal • Navbar •
   Sliders • Carousel • Booking validation • Calculators • Lightbox •
   FAQ • Back-to-top
   ========================================================================== */
(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     DATA
     ------------------------------------------------------------------ */
  const FACILITIES = [
    { icon: '🏃', title: 'Cardio Area', desc: 'Treadmills, bikes, rowers & stair climbers.', grad: ['#E8C268', '#9C7A1E'], img: 'fac_cardio.png' },
    { icon: '🏋️', title: 'Strength Zone', desc: 'Free weights, racks & machine circuit.', grad: ['#FFD54A', '#C68A3C'], img: 'fac_strength.png' },
    { icon: '🔥', title: 'CrossFit', desc: 'Functional boxes, ropes, sleds & rigs.', grad: ['#FFB300', '#E8C268'], img: 'fac_crossfit.png' },
    { icon: '🏋️‍♀️', title: 'Powerlifting', desc: 'Competition platforms & calibrated plates.', grad: ['#C68A3C', '#FFD54A'], img: 'fac_power.png' },
    { icon: '🧘', title: 'Yoga', desc: 'Calm studio with hot & power yoga.', grad: ['#E8C268', '#FFF3D6'], img: 'fac_yoga.png' },
    { icon: '💃', title: 'Zumba', desc: 'High-energy group dance classes.', grad: ['#FFD54A', '#C68A3C'], img: 'fac_zumba.png' },
    { icon: '🏊', title: 'Swimming Pool', desc: '25m lap pool with seasonal heating.', grad: ['#B8860B', '#E8C268'], img: 'fac_pool.png' },
    { icon: '♨️', title: 'Sauna', desc: 'Finnish sauna for deep recovery.', grad: ['#FFB300', '#C68A3C'], img: 'fac_sauna.png' },
    { icon: '💨', title: 'Steam Bath', desc: 'Eucalyptus steam to open the pores.', grad: ['#E8C268', '#B8860B'], img: 'fac_steam.png' },
    { icon: '🔒', title: 'Locker Room', desc: 'Premium lockers, showers & amenities.', grad: ['#C68A3C', '#FFD54A'], img: 'fac_locker.png' },
    { icon: '☕', title: 'Cafe', desc: 'Protein shakes, coffee & healthy bites.', grad: ['#FFB300', '#E8C268'], img: 'fac_cafe.png' },
    { icon: '🚗', title: 'Parking', desc: 'Free 24/7 secure member parking.', grad: ['#9C7A1E', '#FFD54A'], img: 'fac_parking.png' },
  ];

  const PROGRAMS = [
    { title: 'Weight Loss', diff: 'beginner', duration: '8 Weeks', trainer: 'Sofia A.', desc: 'Burn fat with structured cardio & metabolic circuits.', grad: ['#E8C268', '#9C7A1E'], img: 'gal_1.png' },
    { title: 'Muscle Gain', diff: 'intermediate', duration: '12 Weeks', trainer: 'Marcus R.', desc: 'Hypertrophy-focused blocks to pack on lean mass.', grad: ['#FFD54A', '#C68A3C'], img: 'Marcus Reed.jpg' },
    { title: 'Bodybuilding', diff: 'advanced', duration: '16 Weeks', trainer: 'Jamal C.', desc: 'Split training & contest prep for sculpted physiques.', grad: ['#FFB300', '#E8C268'], img: 'Jamal Carter.jpg' },
    { title: 'CrossFit', diff: 'intermediate', duration: '10 Weeks', trainer: 'Nina O.', desc: 'WODs, olympic lifts & engine building.', grad: ['#C68A3C', '#FFD54A'], img: 'gal_5.png' },
    { title: 'Powerlifting', diff: 'advanced', duration: '12 Weeks', trainer: 'David C.', desc: 'Squat, bench, deadlift — peak your big three.', grad: ['#FFB300', '#E8C268'], img: 'fac_power.png' },
    { title: 'Athletic Training', diff: 'intermediate', duration: '9 Weeks', trainer: 'Elena P.', desc: 'Speed, agility & power for every sport.', grad: ['#FFF3D6', '#9C7A1E'], img: 'Elena Petrova.jpg' },
    { title: "Women's Fitness", diff: 'beginner', duration: '8 Weeks', trainer: 'Sofia A.', desc: 'Tone, strengthen & build confidence together.', grad: ['#FFD54A', '#E8C268'], img: 'gal_4.png' },
    { title: 'Senior Fitness', diff: 'beginner', duration: 'Ongoing', trainer: 'Nina O.', desc: 'Mobility, balance & gentle strength for 60+.', grad: ['#B8860B', '#FFD54A'], img: 'fac_yoga.png' },
    { title: 'HIIT', diff: 'intermediate', duration: '6 Weeks', trainer: 'Marcus R.', desc: 'Short, brutal intervals that torch calories.', grad: ['#FFD54A', '#FFB300'], img: 'gal_3.png' },
    { title: 'Functional Training', diff: 'beginner', duration: '8 Weeks', trainer: 'Elena P.', desc: 'Real-world movement patterns & core strength.', grad: ['#E8C268', '#C68A3C'], img: 'gal_6.png' },
  ];

  const COACHES = [
    { name: 'Marcus Reed', spec: 'Strength & Hypertrophy', exp: '10 yrs', certs: 'NASM, ACE', rating: 5, grad: ['#E8C268', '#9C7A1E'], emoji: '🏋️', img: 'Marcus Reed.jpg' },
    { name: 'Sofia Almeida', spec: 'Fat Loss & Conditioning', exp: '8 yrs', certs: 'ACE, ISSA', rating: 5, grad: ['#FFD54A', '#FFB300'], emoji: '💪', img: 'Sofia Almeida.jpg' },
    { name: 'David Chen', spec: 'Powerlifting', exp: '12 yrs', certs: 'ISSA, USA Powerlifting', rating: 5, grad: ['#FFB300', '#C68A3C'], emoji: '🏆', img: 'David Chen.jpg' },
    { name: 'Elena Petrova', spec: 'Athletic & Functional', exp: '9 yrs', certs: 'NSCA, NASM', rating: 5, grad: ['#B8860B', '#FFD54A'], emoji: '🏃', img: 'Elena Petrova.jpg' },
    { name: 'Jamal Carter', spec: 'Bodybuilding & Nutrition', exp: '11 yrs', certs: 'NASM, PN1', rating: 5, grad: ['#C68A3C', '#E8C268'], emoji: '🥇', img: 'Jamal Carter.jpg' },
    { name: 'Nina Okafor', spec: 'Yoga, Mobility & HIIT', exp: '7 yrs', certs: 'RYT-500, ACE', rating: 5, grad: ['#FFF3D6', '#E8C268'], emoji: '🧘', img: 'Nina Okafor.jpg' },
  ];

  /* Placeholder brands — no real trademarks (spec §5 Phase 3) */
  const PRODUCTS = [
    { name: 'Pro Whey Isolate', brand: 'Apex Nutrition', price: 54.99, rating: 5, desc: '24g protein, 5.5g BCAAs per scoop.', grad: ['#FFD54A', '#C68A3C'], img: 'Pro Whey Isolate.jpg', art: 'tub' },
    { name: 'Hydroclear Protein', brand: 'IronCore', price: 47.50, rating: 5, desc: 'Hydrolyzed isolate — 25g protein.', grad: ['#E8C268', '#B8860B'], img: 'Hydroclear Protein.jpg', art: 'tub' },
    { name: 'Mass Builder', brand: 'PureGain', price: 39.99, rating: 4, desc: 'High-calorie blend, 50g protein.', grad: ['#FFB300', '#FFD54A'], img: 'Mass Builder.jpg', art: 'mass' },
    { name: 'Nitro Pump Pre', brand: 'VoltFuel', price: 32.25, rating: 4, desc: 'Energy, focus & pump in one scoop.', grad: ['#C68A3C', '#FFF3D6'], img: 'Nitro Pump Pre.jpg', art: 'pre' },
    { name: 'Micronized Creatine', brand: 'TitanForm', price: 22.99, rating: 5, desc: 'Pure creatine monohydrate.', grad: ['#FFF3D6', '#E8C268'], img: 'Micronized Creatine.jpg', art: 'tub' },
    { name: 'BCAA Recovery', brand: 'Apex Nutrition', price: 27.40, rating: 4, desc: '2:1:1 ratio recovery support.', grad: ['#B8860B', '#FFD54A'], img: 'BCAA Recovery.jpg', art: 'bcaa' },
    { name: 'Elite Whey', brand: 'IronCore', price: 44.80, rating: 5, desc: 'Fast-absorbing whey, great taste.', grad: ['#FFD54A', '#FFB300'], img: 'Elite Whey.jpg', art: 'tub' },
    { name: 'Nighttime Casein', brand: 'PureGain', price: 29.99, rating: 4, desc: 'Slow-release overnight protein.', grad: ['#E8C268', '#9C7A1E'], img: 'Nighttime Casein.jpg', art: 'tub' },
    { name: 'Surge Pre-Workout', brand: 'VoltFuel', price: 25.95, rating: 5, desc: 'Classic pre-workout, 150mg caffeine.', grad: ['#FFB300', '#E8C268'], img: 'Surge Pre-Workout.jpg', art: 'pre' },
    { name: 'Daily Training Pack', brand: 'TitanForm', price: 31.50, rating: 4, desc: 'Vitamins & minerals for hard training.', grad: ['#C68A3C', '#FFD54A'], img: 'Daily Training Pack.jpg', art: 'pack' },
    { name: 'Pro Shaker Bottle', brand: 'SHABBY’S', price: 12.99, rating: 5, desc: '700ml with leak-proof whisk ball.', grad: ['#FFF3D6', '#FFD54A'], img: 'Pro Shaker Bottle.jpg', art: 'shaker' },
    { name: 'Gym Gloves', brand: 'SHABBY’S', price: 18.99, rating: 4, desc: 'Padded grip, wrist support straps.', grad: ['#FFD54A', '#C68A3C'], img: 'Gym Gloves.jpg', art: 'gloves' },
    { name: 'Lifting Belt', brand: 'SHABBY’S', price: 49.99, rating: 5, desc: '10mm leather, lever buckle.', grad: ['#FFB300', '#B8860B'], img: 'Lifting Belt.jpg', art: 'belt' },
    { name: 'Resistance Bands', brand: 'SHABBY’S', price: 21.99, rating: 5, desc: '5-level set for any workout.', grad: ['#E8C268', '#9C7A1E'], img: 'Resistance Bands.jpg', art: 'bands' },
    { name: 'Knee Sleeves', brand: 'SHABBY’S', price: 26.50, rating: 4, desc: '7mm neoprene joint support.', grad: ['#FFD54A', '#E8C268'], img: 'Knee Sleeves.jpg', art: 'sleeves' },
    { name: 'Wrist Wraps', brand: 'SHABBY’S', price: 14.99, rating: 4, desc: '18" double stitching support.', grad: ['#C68A3C', '#FFD54A'], img: 'Wrist Wraps.jpg', art: 'wraps' },
    { name: 'Foam Roller', brand: 'SHABBY’S', price: 19.99, rating: 5, desc: 'High-density muscle release.', grad: ['#FFD54A', '#FFB300'], img: 'Foam Roller.jpg', art: 'roller' },
    { name: 'Gym Bag', brand: 'SHABBY’S', price: 34.99, rating: 5, desc: 'Ventilated shoe & wet compartments.', grad: ['#E8C268', '#C68A3C'], img: 'Gym Bag.jpg', art: 'bag' },
    { name: 'Water Bottle', brand: 'SHABBY’S', price: 11.99, rating: 4, desc: '1L insulated, stays cold 12h.', grad: ['#FFF3D6', '#E8C268'], img: 'Water Bottle.jpg', art: 'wbottle' },
    { name: 'Yoga Mat', brand: 'SHABBY’S', price: 29.99, rating: 5, desc: '6mm non-slip premium grip.', grad: ['#FFB300', '#E8C268'], img: 'Yoga Mat.jpg', art: 'mat' },
  ];

  const TESTIMONIALS = [
    { name: 'John Carter', role: 'Member • 2 years', text: 'SHABBY’S GYM completely rebuilt my confidence. Lost 18kg in 6 months and I’ve never felt stronger. The coaches genuinely care.', rating: 5 },
    { name: 'Amira Khan', role: 'Elite Member', text: 'The sauna, pool and cafe make it feel like a luxury resort — but the results are 100% serious. Best gym I’ve ever joined.', rating: 5 },
    { name: 'Diego Ramirez', role: 'Online Client', text: 'Training online from Dubai and I’m in the best shape of my life. Weekly check-ins keep me locked in.', rating: 5 },
    { name: 'Sara Mitchell', role: 'Personal Training', text: 'Marcus designed a program around my knee injury and now I’m squatting more than before. Incredible attention to detail.', rating: 5 },
    { name: 'Omar Farouk', role: 'Member • 1 year', text: 'From the golden energy to the equipment quality — everything is top tier. The store prices in USDT make it super easy too.', rating: 5 },
  ];

  const GALLERY = [
    { cat: 'Workout', label: 'Sweat Session', grad: ['#FFD54A', '#C68A3C'], emoji: '🏋️', img: 'gal_1.png' },
    { cat: 'Equipment', label: 'Strength Zone', grad: ['#E8C268', '#9C7A1E'], emoji: '🏋️', img: 'gal_2.png' },
    { cat: 'Events', label: 'Gym Night', grad: ['#FFB300', '#FFD54A'], emoji: '🎉', img: 'gal_3.png' },
    { cat: 'Yoga', label: 'Sunrise Yoga', grad: ['#E8C268', '#FFF3D6'], emoji: '🧘', img: 'gal_4.png' },
    { cat: 'CrossFit', label: 'WOD Time', grad: ['#FFB300', '#E8C268'], emoji: '🔥', img: 'gal_5.png' },
    { cat: 'Workout', label: 'Power Hour', grad: ['#C68A3C', '#FFD54A'], emoji: '💪', img: 'gal_6.png' },
    { cat: 'Equipment', label: 'Free Weights', grad: ['#FFF3D6', '#E8C268'], emoji: '🏋️', img: 'gal_7.png' },
    { cat: 'Events', label: 'Transformation Day', grad: ['#FFD54A', '#E8C268'], emoji: '🏆', img: 'gal_8.png' },
    { cat: 'CrossFit', label: 'Rope Climbs', grad: ['#FFB300', '#B8860B'], emoji: '🧗', img: 'gal_9.png' },
  ];

  /* Real before/after photos supplied by the client.
     Each slider uses a dedicated before + after image. */
  const TRANSFORMATIONS = [
    { before: 'before and after 1 .jpg', after: 'before and after 1 .jpg', grad: ['#E8C268', '#9C7A1E'] },
    { before: 'before and after 2.jpg', after: 'before and after 2.jpg', grad: ['#FFD54A', '#C68A3C'] },
  ];

  /* ------------------------------------------------------------------
     COLOUR HELPER — build an SVG data-URI from a gold gradient
     ------------------------------------------------------------------ */
  // Photo helper: prefers a local image file, falls back to the SVG gradient
  // if the file is missing (keeps the site working fully offline).
  // When `lazy` is true the element gets a real data-lazy attribute holding
  // the photo URL; loadLazyImages() swaps it in on scroll so below-the-fold
  // cards stay lightweight on mobile.
  function photoStyle(img, colors, type, lazy) {
    if (img) {
      const path = 'images/' + img;
      if (lazy) {
        return { style: 'background-image:' + svgGradient(colors, type) + ';background-size:cover;', lazy: 'url(\'' + path + '\'),' + svgGradient(colors, type) };
      }
      return { style: 'background-image:url(\'' + path + '\'),' + svgGradient(colors, type) + ';background-size:cover,cover;' };
    }
    return { style: 'background-image:' + svgGradient(colors, type) + ';background-size:cover;' };
  }

  // Swap lazy background-images in once they near the viewport.
  function loadLazyImages() {
    const lazyEls = $$('[data-lazy]');
    if (!lazyEls.length) return;
    const activate = (el) => {
      const val = el.getAttribute('data-lazy');
      el.style.backgroundImage = decodeURIComponent(val);
      el.style.backgroundSize = 'cover, cover';
      el.removeAttribute('data-lazy');
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activate(entry.target);
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '300px 0px' });
      lazyEls.forEach((el) => io.observe(el));
    } else {
      lazyEls.forEach(activate);
    }
  }

  // Renders a photo (or lazy photo) background on an element.
  // `el` is a template string fragment; we return style + optional data-lazy attrs.
  function photoAttrs(img, colors, type, lazy) {
    const p = photoStyle(img, colors, type, lazy);
    let out = 'style="' + p.style + '"';
    if (p.lazy) out += ' data-lazy="' + encodeURIComponent(p.lazy) + '"';
    return out;
  }

  function svgGradient(colors, type = 'dumbbell') {
    const [a, b] = colors;
    if (type === 'facility') {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><radialGradient id="r" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stop-color="#201a10"/><stop offset="1" stop-color="#070604"/></radialGradient></defs><rect width="800" height="600" fill="url(#r)"/><circle cx="650" cy="120" r="220" fill="url(#g)" opacity="0.35" filter="blur(30px)"/><circle cx="120" cy="480" r="180" fill="url(#g)" opacity="0.25" filter="blur(30px)"/><g transform="translate(300,240)"><rect x="0" y="60" width="200" height="34" rx="17" fill="url(#g)"/><rect x="-30" y="46" width="40" height="62" rx="10" fill="#141009" stroke="${a}" stroke-width="2"/><rect x="18" y="40" width="40" height="74" rx="10" fill="#141009" stroke="${a}" stroke-width="2"/><rect x="66" y="52" width="34" height="50" rx="10" fill="#141009" stroke="${b}" stroke-width="2"/><rect x="150" y="52" width="34" height="50" rx="10" fill="#141009" stroke="${b}" stroke-width="2"/><rect x="190" y="46" width="40" height="62" rx="10" fill="#141009" stroke="${b}" stroke-width="2"/><rect x="238" y="40" width="40" height="74" rx="10" fill="#141009" stroke="${b}" stroke-width="2"/></g></svg>`;
      return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
    }
    if (type === 'bg') {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="600" height="600" fill="#0c0a06"/><circle cx="480" cy="120" r="200" fill="url(#g)" opacity="0.5" filter="blur(40px)"/><circle cx="120" cy="480" r="150" fill="url(#g)" opacity="0.4" filter="blur(40px)"/><g transform="translate(210,210)"><rect x="0" y="60" width="180" height="30" rx="15" fill="url(#g)"/><rect x="-26" y="48" width="36" height="54" rx="9" fill="#121008" stroke="${a}" stroke-width="2"/><rect x="16" y="42" width="36" height="66" rx="9" fill="#121008" stroke="${a}" stroke-width="2"/><rect x="60" y="46" width="30" height="44" rx="9" fill="#121008" stroke="${b}" stroke-width="2"/><rect x="132" y="46" width="30" height="44" rx="9" fill="#121008" stroke="${b}" stroke-width="2"/><rect x="168" y="48" width="36" height="54" rx="9" fill="#121008" stroke="${b}" stroke-width="2"/><rect x="210" y="42" width="36" height="66" rx="9" fill="#121008" stroke="${b}" stroke-width="2"/></g></svg>`;
      return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
    }
    // portrait / generic cover
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="760" viewBox="0 0 600 760"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="600" height="760" fill="#0c0a06"/><circle cx="120" cy="140" r="220" fill="url(#g)" opacity="0.35" filter="blur(50px)"/><circle cx="520" cy="620" r="200" fill="url(#g)" opacity="0.3" filter="blur(50px)"/><text x="300" y="420" font-size="180" text-anchor="middle" dominant-baseline="middle" opacity="0.14">🏋️</text></svg>`;
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  }

  /* ------------------------------------------------------------------
     INITIALISATION — render data-driven sections
     ------------------------------------------------------------------ */

  // Facilities
  const facGrid = $('.facilities-grid');
  if (facGrid) {
    facGrid.innerHTML = FACILITIES.map((f, i) => `
      <article class="facility-card reveal" data-reveal="zoom" style="--i:${i}">
        <div class="facility-img" ${photoAttrs(f.img, f.grad, 'facility', true)}></div>
        <div class="facility-overlay">
          <div class="f-icon">${f.icon}</div>
          <h3>${f.title}</h3>
          <p>${f.desc}</p>
        </div>
      </article>`).join('');
  }

  // Programs
  const progGrid = $('.programs-grid');
  if (progGrid) {
    progGrid.innerHTML = PROGRAMS.map((p, i) => `
      <article class="program-card reveal" data-reveal="zoom" style="--i:${i}">
        <div class="program-media">
          <div class="program-img" ${photoAttrs(p.img, p.grad, 'bg', true)}></div>
          <span class="program-diff" data-lvl="${p.diff}">${p.diff}</span>
        </div>
        <div class="program-body">
          <h3>${p.title}</h3>
          <div class="program-meta">
            <span>🕐 ${p.duration}</span>
            <span>👤 ${p.trainer}</span>
          </div>
          <p>${p.desc}</p>
          <a href="#booking" class="btn btn-outline w-full">Enroll Now</a>
        </div>
      </article>`).join('');
  }

  // Coaches
  const coachGrid = $('.coaches-grid');
  if (coachGrid) {
    coachGrid.innerHTML = COACHES.map((c, i) => `
      <article class="coach-card reveal" data-reveal="zoom" style="--i:${i}">
        <div class="coach-photo">
          <div class="coach-img" ${photoAttrs(c.img, c.grad, 'portrait', true)}></div>
          <div class="coach-socials">
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="Facebook">👍</a>
            <a href="#" aria-label="X">🐦</a>
            <a href="#" aria-label="LinkedIn">💼</a>
          </div>
        </div>
        <div class="coach-info">
          <h3>${c.name}</h3>
          <p class="coach-spec">${c.spec}</p>
          <div class="coach-meta">
            <span>⭐ ${c.exp}</span>
            <span>🏅 ${c.certs}</span>
          </div>
          <div class="coach-rating">${'★'.repeat(c.rating)}</div>
          <a href="#booking" class="btn btn-outline w-full">Book Personal Training</a>
        </div>
      </article>`).join('');
  }

  // Products
  const prodGrid = $('#products-grid');
  if (prodGrid) {
    prodGrid.innerHTML = PRODUCTS.map((p, i) => `
      <article class="product-card reveal" data-reveal="zoom" style="--i:${i}">
        <div class="product-media">
          <div class="product-bg" ${photoAttrs(p.img, p.grad, 'bg', true)}></div>
          <span class="product-brand">${p.brand}</span>
          <button class="product-wish" aria-label="Add to wishlist" data-wish>♡</button>
        </div>
        <div class="product-body">
          <h3>${p.name}</h3>
          <div class="product-rating">${'★'.repeat(p.rating)}${'☆'.repeat(5 - p.rating)}</div>
          <p class="product-desc">${p.desc}</p>
          <div class="product-price">$${p.price.toFixed(2)} <small>USDT</small></div>
          <div class="product-actions">
            <button class="btn btn-primary" data-add>Add to Wishlist</button>
            <button class="btn btn-ghost" data-learn>Learn More</button>
          </div>
        </div>
      </article>`).join('');
  }

  // Transformations — the client supplied side-by-side comparison photos,
  // so each card shows the full comparison image (before + after in one shot).
  const tfsGrid = $('#tfs-grid');
  if (tfsGrid) {
    tfsGrid.innerHTML = TRANSFORMATIONS.map((t, i) => `
      <div class="tf-card reveal" data-reveal="zoom" style="--i:${i}">
        <div class="tf-img tf-compare" ${photoAttrs(t.before, t.grad, 'bg', true)}></div>
        <span class="tf-label before">Before</span>
        <span class="tf-label after">After</span>
        <div class="tf-caption">Real transformation</div>
      </div>`).join('');
  }

  // Testimonials
  const tstTrack = $('#tst-track');
  if (tstTrack) {
    tstTrack.innerHTML = TESTIMONIALS.map(t => `
      <figure class="tst-slide">
        <span class="tst-quote">“</span>
        <blockquote class="tst-text">${t.text}</blockquote>
        <figcaption class="tst-person">
          <span class="tst-avatar" style="background-image:${svgGradient(['#C68A3C', '#FFD54A'], 'portrait')}"></span>
          <span>
            <span class="tst-name">${t.name}</span>
            <span class="tst-role">${t.role}</span>
            <span class="tst-stars">${'★'.repeat(t.rating)}</span>
          </span>
        </figcaption>
      </figure>`).join('');
    initCarousel();
  }

  // Gallery
  const galleryGrid = $('#gallery-grid');
  const lightboxImages = [];
  if (galleryGrid) {
    galleryGrid.innerHTML = GALLERY.map((g, i) => `
      <div class="gallery-item reveal" data-reveal="zoom" data-cat="${g.cat}" data-index="${i}" style="--i:${i}">
        <div class="gallery-img" ${photoAttrs(g.img, g.grad, 'bg', true)}></div>
        <div class="gallery-caption"><span>${g.cat} • ${g.label}</span></div>
      </div>`).join('');
    GALLERY.forEach((g, i) => lightboxImages.push({ cat: g.cat, label: g.label, grad: g.grad, img: g.img }));
    initGallery();
  }

  // Activate lazy photo loading for all below-the-fold cards
  loadLazyImages();

  /* ------------------------------------------------------------------
     1. LOADER — skipped on repeat visits (sessionStorage)
     ------------------------------------------------------------------ */
  const loader = $('#loader');
  const loaderBar = $('#loader-progress');
  const loaderPercent = $('#loader-percent');
  const visitedKey = 'shabbys-gym-seen';
  const seenBefore = sessionStorage.getItem(visitedKey);

  let loadProgress = 0;

  function updateLoader(pct) {
    if (loaderBar) loaderBar.style.width = pct + '%';
    if (loaderPercent) loaderPercent.textContent = Math.floor(pct) + '%';
  }

  // Hero reveal elements are held back until the loader is gone, so the
  // intro fades in smoothly AFTER the loader lifts (never behind it).
  const heroReveals = $$('.hero .reveal');

  function revealHero() {
    heroReveals.forEach((el, i) => {
      // stagger the fade-up gently: 0, 120, 240, 360, 480ms
      el.style.transitionDelay = (i * 120) + 'ms';
      el.classList.add('visible');
      // trigger any counters inside (the hero stats)
      const counters = el.querySelectorAll('[data-count]');
      if (counters.length) counters.forEach(animateCounter);
    });
    // clear delays after the animation so hover/scroll behaves normally
    setTimeout(() => {
      heroReveals.forEach((el) => { el.style.transitionDelay = ''; });
    }, 900 + heroReveals.length * 120);
  }

  // Hide the loader and reveal the page
  function finishLoader() {
    if (loader) loader.classList.add('hide');
    document.body.classList.remove('no-scroll');
    // reveal the hero AFTER the loader starts to dissolve
    setTimeout(revealHero, 150);
    if (typeof startTyping === 'function') setTimeout(startTyping, 700);
  }

  if (!seenBefore) {
    sessionStorage.setItem(visitedKey, '1');
    document.body.classList.add('no-scroll'); // lock scroll during load

    // One continuous requestAnimationFrame loop drives both the bar and the
    // % text, so they move together in perfect sync. No setInterval + CSS
    // transition fighting each other — this is what makes it feel smooth.
    let progressFinished = false;
    let rafId = null;

    // ease progress from 0 to 90% over ~2.4s, then glide 90->100 in 0.45s
    const CRUISE_MS = 2400;
    const FINISH_MS = 450;
    let startTime = null;

    function finishProgress() {
      if (progressFinished) return;
      progressFinished = true;
      startTime = performance.now() - (CRUISE_MS * (loadProgress / 90)); // continue from current %
    }

    function frame(now) {
      if (startTime === null) startTime = now;
      const t = (now - startTime) / CRUISE_MS;
      const cruiseEase = 1 - Math.pow(1 - Math.min(t, 1), 2);

      if (progressFinished) {
        const ft = Math.min((now - (startTime + CRUISE_MS)) / FINISH_MS, 1);
        const finEase = 1 - Math.pow(1 - ft, 3);
        const pct = 90 + (100 - 90) * finEase;
        loadProgress = pct;
        updateLoader(pct);
        if (ft >= 1) { setTimeout(finishLoader, 250); return; }
      } else {
        loadProgress = cruiseEase * 90;
        updateLoader(loadProgress);
      }
      rafId = requestAnimationFrame(frame);
    }
    rafId = requestAnimationFrame(frame);

    window.addEventListener('load', () => setTimeout(finishProgress, 350));
    setTimeout(finishProgress, 5200); // safety net
  } else {
    // Repeat visit: skip loader entirely
    if (loader) loader.classList.add('hide');
    if (typeof startTyping === 'function') startTyping();
  }

  /* ------------------------------------------------------------------
     2. CUSTOM CURSOR (desktop pointer only; respects reduced motion)
     ------------------------------------------------------------------ */
  const dot = $('#cursor-dot');
  const ring = $('#cursor-ring');
  if (dot && ring && window.matchMedia('(pointer: fine)').matches && !reducedMotion) {
    let mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    });
    (function loop() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(loop);
    })();
    const interactive = 'a, button, input, select, textarea, .gallery-item';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactive)) ring.classList.add('grow');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactive)) ring.classList.remove('grow');
    });
    document.body.classList.add('cursor-hidden');
  }

  /* ------------------------------------------------------------------
     3. PARTICLE BACKGROUND — hero-only, capped, pauses off-screen
     ------------------------------------------------------------------ */
  const canvas = $('#particle-canvas');
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    const colors = ['#FFD54A', '#E8C268', '#C68A3C', '#FFB300', '#FFF3D6'];
    let particles = [];
    let w, h;
    let running = false;
    let rafId = null;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      // spec: ~40–60 particles, capped
      const count = Math.min(55, Math.floor(w / 22));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.2 + 0.6,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        c: colors[Math.floor(Math.random() * colors.length)],
        a: Math.random() * 0.45 + 0.18,
      }));
    }
    resize();
    window.addEventListener('resize', resize);

    let mouse = { x: -9999, y: -9999 };
    window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });

    function draw() {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; if (p.y > h + 10) p.y = -10;
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120) {
          const f = (120 - dist) / 120 * 0.6;
          p.x += dx / dist * f; p.y += dy / dist * f;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c;
        ctx.globalAlpha = p.a;
        ctx.shadowColor = p.c;
        ctx.shadowBlur = 10;
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      rafId = requestAnimationFrame(draw);
    }

    // Only run while the hero is on screen (spec: paused off-screen)
    const hero = document.querySelector('.hero');
    if (hero && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            running = true;
            draw();
          } else {
            running = false;
            if (rafId) cancelAnimationFrame(rafId);
          }
        });
      }, { threshold: 0 });
      io.observe(hero);
    } else {
      running = true;
      draw();
    }
  }

  /* ------------------------------------------------------------------
     4. (removed) draggable icons — now static/stable per user request
     ------------------------------------------------------------------ */

  /* ------------------------------------------------------------------
     5. NAVBAR — shrink on scroll + mobile drawer
     ------------------------------------------------------------------ */
  const navbar = $('#navbar');
  const backTop = $('#back-top');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 40);
    backTop.classList.toggle('show', y > 600);
  }, { passive: true });

  const hamburger = $('#hamburger');
  const mobileNav = $('#mobile-nav');
  const navBackdrop = $('#nav-backdrop');
  function toggleMobile(open) {
    if (!hamburger || !mobileNav) return;
    hamburger.classList.toggle('open', open);
    mobileNav.classList.toggle('open', open);
    if (navBackdrop) navBackdrop.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
    document.body.classList.toggle('no-scroll', open);
  }
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => toggleMobile(!mobileNav.classList.contains('open')));
    if (navBackdrop) navBackdrop.addEventListener('click', () => toggleMobile(false));
    mobileNav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggleMobile(false)));
  }

  // Close mobile nav on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggleMobile(false);
  });

  /* ------------------------------------------------------------------
     6. SCROLL PROGRESS BAR
     ------------------------------------------------------------------ */
  const progressBar = $('#scroll-progress');
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    if (progressBar) progressBar.style.width = pct + '%';
  }, { passive: true });

  /* ------------------------------------------------------------------
     7. TYPING ANIMATION
     ------------------------------------------------------------------ */
  const typeTarget = $('#type-target');
  const PHRASES = ['Transform Your Body. Transform Your Life.', 'Train Like A Champion.', 'Push. Lift. Conquer.', 'Every Rep Counts.'];
  function startTyping() {
    if (!typeTarget) return;
    let pIdx = 0, cIdx = 0, deleting = false;
    function typeTick() {
      const current = PHRASES[pIdx];
      if (!deleting) {
        cIdx++;
        if (cIdx === current.length) { deleting = true; setTimeout(typeTick, 1800); return; }
      } else {
        cIdx--;
        if (cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % PHRASES.length; }
      }
      typeTarget.textContent = current.slice(0, cIdx);
      setTimeout(typeTick, deleting ? 32 : 62);
    }
    typeTick();
  }

  /* ------------------------------------------------------------------
     8. COUNTERS (hero stats + about badge)
     ------------------------------------------------------------------ */
  const counterEls = $$('[data-count]');
  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 2400;
    const start = performance.now();

    // Random starting value between 0 and the target.
    // Large numbers (e.g. 5000) start proportionally high, small numbers (6)
    // just jump between 0..target.
    const startValue = Math.floor(Math.random() * target);
    el.textContent = startValue.toLocaleString() + suffix; // show random start immediately

    function step(now) {
      const t = Math.min((now - start) / duration, 1);
      // Smooth ease-out from the random start to the target
      const eased = 1 - Math.pow(1 - t, 3);
      const converged = startValue + (target - startValue) * eased;
      // Gentle rolling-digit wobble — a small fraction of the value that
      // fades out completely at the end. Makes it look like numbers are
      // tumbling smoothly into place, not jumping chaotically.
      const jitter = (1 - eased) * Math.max(1, target * 0.06);
      const display = Math.max(0, Math.round(converged + (Math.random() - 0.5) * jitter));
      el.textContent = Math.min(target, display).toLocaleString() + suffix;
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString() + suffix; // stop at exact number
      }
    }
    requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------
     9. SCROLL REVEAL (IntersectionObserver)
     ------------------------------------------------------------------ */
  const revealEls = $$('.reveal');
  // Hero reveals are animated by revealHero() after the loader, not by the
  // scroll observer — otherwise they'd appear behind the loader.
  const heroRevealSet = new Set(heroReveals);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        const i = entry.target.style.getPropertyValue('--i');
        if (i) entry.target.style.transitionDelay = (i * 60) + 'ms';
        const counters = entry.target.querySelectorAll('[data-count]');
        if (counters.length) counters.forEach(animateCounter);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => { if (!heroRevealSet.has(el)) io.observe(el); });

  // Also animate counters that sit in elements without .reveal
  const aboutBadge = $('.about-badge');
  if (aboutBadge) io.observe(aboutBadge);

  /* ------------------------------------------------------------------
     10. BACK TO TOP
     ------------------------------------------------------------------ */
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ------------------------------------------------------------------
     11. FAQ ACCORDION
     ------------------------------------------------------------------ */
  $$('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const answer = item.querySelector('.faq-a');
      const isOpen = item.classList.contains('open');
      $$('.faq-item.open').forEach((o) => {
        o.classList.remove('open');
        o.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ------------------------------------------------------------------
     12. BOOKING FORM VALIDATION
     ------------------------------------------------------------------ */
  const bookingForm = $('#booking-form');
  const successMsg = $('#success-msg');
  if (bookingForm) {
    const fields = [
      { id: 'bk-name', test: (v) => v.trim().length >= 2, msg: 'Please enter your full name.' },
      { id: 'bk-email', test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Enter a valid email.' },
      { id: 'bk-phone', test: (v) => /^[+\d][\d\s-]{6,}$/.test(v.trim()), msg: 'Enter a valid phone number.' },
      { id: 'bk-age', test: (v) => v >= 12 && v <= 90, msg: 'Age must be 12–90.' },
      { id: 'bk-gender', test: (v) => v, msg: 'Select your gender.' },
      { id: 'bk-goal', test: (v) => v, msg: 'Select a fitness goal.' },
      { id: 'bk-coach', test: (v) => v, msg: 'Select a coach.' },
      { id: 'bk-date', test: (v) => v, msg: 'Pick a date.' },
      { id: 'bk-time', test: (v) => v, msg: 'Pick a time.' },
      { id: 'bk-workout', test: (v) => v, msg: 'Select a workout preference.' },
    ];

    const showErr = (id, msg) => {
      const field = $('#' + id).parentElement;
      field.classList.toggle('invalid', !!msg);
      const err = field.querySelector('.err');
      if (err) err.textContent = msg || '';
    };

    fields.forEach((f) => {
      const el = $('#' + f.id);
      el.addEventListener('input', () => showErr(f.id, f.test(el.value) ? '' : f.msg));
      el.addEventListener('change', () => showErr(f.id, f.test(el.value) ? '' : f.msg));
    });

    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      fields.forEach((f) => {
        const el = $('#' + f.id);
        const ok = f.test(el.value);
        showErr(f.id, ok ? '' : f.msg);
        if (!ok) valid = false;
      });
      const tt = bookingForm.querySelector('input[name="trainType"]:checked');
      const ttField = tt ? tt.closest('.field') : null;
      if (!tt && ttField) { ttField.classList.add('invalid'); valid = false; }

      if (valid) {
        bookingForm.style.display = 'none';
        successMsg.classList.add('show');
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        const firstInvalid = bookingForm.querySelector('.invalid');
        if (firstInvalid) firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });

    const successClose = $('#success-close');
    if (successClose) {
      successClose.addEventListener('click', () => {
        successMsg.classList.remove('show');
        bookingForm.reset();
        bookingForm.style.display = '';
        bookingForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  }

  /* ------------------------------------------------------------------
     13. CONTACT FORM VALIDATION
     ------------------------------------------------------------------ */
  const contactForm = $('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#cf-name').value.trim();
      const email = $('#cf-email').value.trim();
      const msg = $('#cf-message').value.trim();
      let ok = true;
      const rules = [
        ['cf-name', name.length >= 2, 'Enter your name.'],
        ['cf-email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), 'Enter a valid email.'],
        ['cf-message', msg.length >= 10, 'Message must be at least 10 characters.'],
      ];
      rules.forEach(([id, pass, text]) => {
        const field = $('#' + id).parentElement;
        field.classList.toggle('invalid', !pass);
        field.querySelector('.err').textContent = pass ? '' : text;
        if (!pass) ok = false;
      });
      if (ok) {
        const btn = contactForm.querySelector('button[type="submit"]');
        btn.textContent = '✓ Message Sent';
        btn.classList.add('btn-primary');
        contactForm.reset();
        setTimeout(() => { btn.textContent = 'Send Message'; }, 3000);
      }
    });
  }

  /* ------------------------------------------------------------------
     14. NEWSLETTER
     ------------------------------------------------------------------ */
  const newsletter = $('#newsletter-form');
  if (newsletter) {
    newsletter.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletter.querySelector('input');
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        input.value = '';
        input.placeholder = '✓ Subscribed!';
      } else {
        input.style.borderColor = '#e06666';
      }
    });
  }

  /* ------------------------------------------------------------------
     15. BMI CALCULATOR
     ------------------------------------------------------------------ */
  const bmiBtn = $('#bmi-calc');
  const bmiNeedle = $('#bmi-needle');
  const bmiValue = $('#bmi-value');
  const bmiCat = $('#bmi-cat');
  const bmiTips = $('#bmi-tips');
  if (bmiBtn) {
    bmiBtn.addEventListener('click', () => {
      const hCm = parseFloat($('#bmi-height').value);
      const kg = parseFloat($('#bmi-weight').value);
      if (!hCm || !kg || hCm < 50 || hCm > 280 || kg < 20 || kg > 400) {
        bmiValue.textContent = '--';
        bmiCat.textContent = 'Invalid inputs';
        bmiTips.innerHTML = '<p>Enter a valid height (50–280 cm) and weight (20–400 kg).</p>';
        return;
      }
      const hM = hCm / 100;
      const bmi = kg / (hM * hM);
      const rounded = bmi.toFixed(1);
      bmiValue.textContent = rounded;

      let cat, color, tip;
      if (bmi < 18.5) { cat = 'Underweight'; color = '#C68A3C'; tip = 'Focus on nutrient-dense meals and strength training to build healthy mass.'; }
      else if (bmi < 25) { cat = 'Healthy'; color = '#FFD54A'; tip = 'Great zone! Maintain with balanced training and 7–9h of sleep.'; }
      else if (bmi < 30) { cat = 'Overweight'; color = '#FFB300'; tip = 'Add a calorie deficit of ~400 kcal/day and 3–5 training sessions weekly.'; }
      else { cat = 'Obese'; color = '#FF8A50'; tip = 'Consult one of our coaches for a safe, personalised fat-loss program.'; }

      bmiCat.textContent = cat;
      bmiCat.style.color = color;
      bmiValue.style.color = color;
      const angle = Math.min(Math.max(((bmi - 12) / 28) * 180 - 90, -90), 90);
      bmiNeedle.style.transform = `translateX(-50%) rotate(${angle}deg)`;
      bmiTips.innerHTML = `<p><strong>${cat}:</strong> ${tip}</p>`;
    });
  }

  /* ------------------------------------------------------------------
     16. CALORIE CALCULATOR (Mifflin-St Jeor)
     ------------------------------------------------------------------ */
  const calBtn = $('#cal-calc');
  const calValue = $('#cal-value');
  if (calBtn) {
    calBtn.addEventListener('click', () => {
      const age = parseFloat($('#cal-age').value);
      const gender = $('#cal-gender').value;
      const hCm = parseFloat($('#cal-height').value);
      const kg = parseFloat($('#cal-weight').value);
      const activity = parseFloat($('#cal-activity').value);
      const goal = parseFloat($('#cal-goal').value);
      if (!age || !gender || !hCm || !kg || age < 10 || age > 100 || hCm < 50 || hCm > 280 || kg < 20 || kg > 400) {
        calValue.textContent = '--';
        return;
      }
      let bmr = 10 * kg + 6.25 * hCm - 5 * age;
      bmr += gender === 'Male' ? 5 : -161;
      const daily = Math.round(bmr * activity + goal);
      const el = $('#cal-value');
      el.textContent = '0';
      const target = daily;
      const duration = 900;
      const start = performance.now();
      function step(now) {
        const t = Math.min((now - start) / duration, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3))).toLocaleString();
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = target.toLocaleString();
      }
      requestAnimationFrame(step);
    });
  }

  /* ------------------------------------------------------------------
     17. TRANSFORMATION SLIDERS
     ------------------------------------------------------------------ */
  /* ------------------------------------------------------------------
     18. TESTIMONIAL CAROUSEL
     ------------------------------------------------------------------ */
  function initCarousel() {
    const track = $('#tst-track');
    const slides = $$('.tst-slide', track);
    const dotsWrap = $('#tst-dots');
    const total = slides.length;
    let index = 0;
    let timer;

    slides.forEach((s, i) => {
      s.style.transform = `translateX(${i * 100}%)`;
    });
    slides.forEach((_, i) => {
      const d = document.createElement('button');
      d.className = 'tst-dot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', 'Testimonial ' + (i + 1));
      d.addEventListener('click', () => go(i));
      dotsWrap.appendChild(d);
    });
    const dots = $$('.tst-dot');

    function go(i) {
      index = (i + total) % total;
      slides.forEach((s, k) => {
        s.style.transform = `translateX(${(k - index) * 100}%)`;
      });
      dots.forEach((d, k) => d.classList.toggle('active', k === index));
      resetTimer();
    }

    function next() { go(index + 1); }
    function prev() { go(index - 1); }
    function resetTimer() {
      clearInterval(timer);
      if (!reducedMotion) timer = setInterval(next, 5000);
    }
    $('#tst-next').addEventListener('click', next);
    $('#tst-prev').addEventListener('click', prev);
    resetTimer();
    const carousel = $('#tst-carousel');
    carousel.addEventListener('mouseenter', () => clearInterval(timer));
    carousel.addEventListener('mouseleave', resetTimer);

    // Touch swipe (mobile-friendly carousel)
    let startX = null;
    carousel.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });
    carousel.addEventListener('touchend', (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 45) {
        if (dx < 0) next(); else prev();
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------
     19. GALLERY FILTER + LIGHTBOX
     ------------------------------------------------------------------ */
  function initGallery() {
    const items = $$('.gallery-item');
    const filters = $$('.gfilter');
    let currentFilter = 'all';
    let lbIndex = 0;

    filters.forEach((btn) => {
      btn.addEventListener('click', () => {
        filters.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        items.forEach((item) => {
          const show = currentFilter === 'all' || item.dataset.cat === currentFilter;
          item.classList.toggle('hide', !show);
        });
      });
    });

    const lb = $('#lightbox');
    const lbVisual = $('#lb-visual');
    const lbCaption = $('#lb-caption');

    function openLb(i) {
      lbIndex = i;
      const g = lightboxImages[i];
      lbVisual.style.backgroundImage = 'url(\'images/' + g.img + '\'),' + svgGradient(g.grad, 'bg');
      lbVisual.style.backgroundSize = 'cover, cover';
      lbCaption.textContent = g.cat + ' • ' + g.label;
      lb.classList.add('open');
      document.body.classList.add('no-scroll');
    }
    function closeLb() {
      lb.classList.remove('open');
      document.body.classList.remove('no-scroll');
    }
    function navLb(dir) {
      let i = lbIndex + dir;
      if (i < 0) i = lightboxImages.length - 1;
      if (i >= lightboxImages.length) i = 0;
      openLb(i);
    }

    items.forEach((item) => {
      item.addEventListener('click', () => {
        openLb(parseInt(item.dataset.index, 10));
      });
    });
    $('#lb-close').addEventListener('click', closeLb);
    $('#lb-prev').addEventListener('click', () => navLb(-1));
    $('#lb-next').addEventListener('click', () => navLb(1));
    lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') navLb(-1);
      if (e.key === 'ArrowRight') navLb(1);
    });
  }

  /* ------------------------------------------------------------------
     20. PRODUCT WISHLIST + LEARN MORE + MOUSE PARALLAX ON 3D CARD
     ------------------------------------------------------------------ */
  document.addEventListener('click', (e) => {
    const wish = e.target.closest('[data-wish]');
    if (wish) {
      wish.classList.toggle('active');
      wish.textContent = wish.classList.contains('active') ? '♥' : '♡';
    }
    const add = e.target.closest('[data-add]');
    if (add) {
      const btn = add;
      btn.textContent = '✓ Added';
      setTimeout(() => { btn.textContent = 'Add to Wishlist'; }, 1800);
    }
    const learn = e.target.closest('[data-learn]');
    if (learn) {
      const card = learn.closest('.product-card');
      card.style.boxShadow = '0 0 60px rgba(255, 213, 74, 0.4)';
      card.style.borderColor = '#E8C268';
      setTimeout(() => { card.style.boxShadow = ''; card.style.borderColor = ''; }, 1200);
    }
  });

  // About 3D tilt on mouse move
  const about3d = $('#about-3d');
  if (about3d && window.matchMedia('(pointer: fine)').matches) {
    about3d.addEventListener('mousemove', (e) => {
      const rect = about3d.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      about3d.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
    });
    about3d.addEventListener('mouseleave', () => {
      about3d.style.transform = 'rotateY(0) rotateX(0)';
    });
  }

  // Mouse parallax on hero glow circles (hero only per spec)
  const heroCircles = $$('.hero-glow-circle');
  if (heroCircles.length && !reducedMotion) {
    window.addEventListener('mousemove', (e) => {
      const cx = (e.clientX / window.innerWidth - 0.5);
      const cy = (e.clientY / window.innerHeight - 0.5);
      heroCircles.forEach((c, i) => {
        const depth = (i + 1) * 14;
        c.style.transform = `translate(${cx * depth}px, ${cy * depth}px)`;
      });
    });
  }

  // Footer year
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
