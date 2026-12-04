(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('yr').textContent = new Date().getFullYear();

  /* typing roles: edit this list */
  var roles = ['AI / ML researcher','Explainable AI enthusiast','Software developer','CSE student at AIUB'];
  var el = document.getElementById('typed');
  if (reduce) { el.textContent = roles[0]; }
  else {
    var r = 0, c = 0, del = false;
    (function tick(){
      var w = roles[r];
      el.textContent = w.slice(0, c);
      if (!del && c < w.length) { c++; setTimeout(tick, 70); }
      else if (!del) { del = true; setTimeout(tick, 1400); }
      else if (c > 0) { c--; setTimeout(tick, 35); }
      else { del = false; r = (r + 1) % roles.length; setTimeout(tick, 300); }
    })();
  }

  /* scroll progress bar */
  var bar = document.getElementById('bar');
  function prog(){ var h = document.documentElement; bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%'; }
  addEventListener('scroll', prog, { passive: true }); prog();

  /* reveal on scroll */
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
    }, { threshold: .12 });
    rv.forEach(function(x){ io.observe(x); });
  } else { rv.forEach(function(x){ x.classList.add('show'); }); }

  /* count-up numbers */
  function count(n){
    var to = parseFloat(n.dataset.to), dec = +n.dataset.dec || 0, suf = n.dataset.suf || '', t0 = null;
    if (reduce) { n.textContent = to.toFixed(dec) + suf; return; }
    function step(t){
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1400, 1), e = 1 - Math.pow(1 - p, 3);
      n.textContent = (to * e).toFixed(dec) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var st = document.getElementById('stats');
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function(es){
      if (es[0].isIntersecting) { st.querySelectorAll('b').forEach(count); so.disconnect(); }
    }, { threshold: .4 });
    so.observe(st);
  } else { st.querySelectorAll('b').forEach(count); }

  /* project filter */
  var chips = document.querySelectorAll('.chip'), cards = document.querySelectorAll('.card');
  chips.forEach(function(ch){
    ch.addEventListener('click', function(){
      chips.forEach(function(x){ x.classList.remove('on'); });
      ch.classList.add('on');
      var f = ch.dataset.f, i = 0;
      cards.forEach(function(cd){
        var show = f === 'all' || cd.dataset.c === f;
        cd.classList.toggle('hide', !show);
        if (show) { cd.style.animation = 'none'; cd.offsetWidth; cd.style.animation = 'pop .4s ' + (i++ * .06) + 's both'; }
      });
    });
  });

  /* active nav link */
  var links = [].slice.call(document.querySelectorAll('nav a')), map = {};
  links.forEach(function(a){ map[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var no = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if (e.isIntersecting) { links.forEach(function(a){ a.classList.remove('on'); }); if (map[e.target.id]) map[e.target.id].classList.add('on'); }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('section').forEach(function(s){ no.observe(s); });
  }

  /* theme toggle */
  var root = document.documentElement;
  document.getElementById('theme').addEventListener('click', function(){
    var dark = root.getAttribute('data-theme') === 'dark' || (!root.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
    root.setAttribute('data-theme', dark ? 'light' : 'dark');
  });
})();
// Mobile navigation menu
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");

  const isOpen = navMenu.classList.contains("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after clicking a navigation link
navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});