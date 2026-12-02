// 控えめな演出：フェードイン、マーカー、読み進めバー、スマホの固定予約ボタン
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const els = document.querySelectorAll('.reveal, .mk');
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(e => e.classList.add('in', 'on'));
  } else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in', 'on'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(e => io.observe(e));
  }
  const bar = document.querySelector('.progress span');
  const sticky = document.querySelector('.sticky');
  const fv = document.querySelector('.fv');
  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    if (bar) bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    if (sticky && fv) sticky.classList.toggle('on', fv.getBoundingClientRect().bottom < 0);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
