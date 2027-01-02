// 푸터의 "함께 보면 좋은 사이트"를 옆으로 천천히 흐르게 합니다. 이 파일이 없어도 손으로 밀어 볼 수 있어요.
(() => {
  const f = document.querySelector('.flow'), b = document.getElementById('flowb');
  if (!f || !b) return;
  const ul = f.firstElementChild, n = ul.children.length;
  [...ul.children].forEach(li => {
    const c = li.cloneNode(true);
    c.className = 'dup'; c.setAttribute('aria-hidden', 'true'); c.querySelector('a').tabIndex = -1;
    ul.append(c);
  });
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let all = false, seen = false, over = false, wait = 0, pos = 0, last = 0, raf = 0;
  const step = t => {
    raf = 0;
    if (all || !seen || calm.matches) return;
    const dt = Math.min(t - last, 50); last = t;
    const w = ul.children[n].offsetLeft - ul.children[0].offsetLeft;
    // 손으로 민 만큼은 그 자리에서 이어 갑니다
    if (Math.abs(f.scrollLeft - pos) > 2) pos = f.scrollLeft;
    if (!over && t > wait && !f.contains(document.activeElement)) {
      pos += dt * .04;
      if (pos >= w) pos -= w;
      f.scrollLeft = pos;
    }
    raf = requestAnimationFrame(step);
  };
  const go = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); } };
  f.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') over = true; });
  f.addEventListener('pointerleave', () => { over = false; });
  const hold = () => { wait = performance.now() + 2500; };
  for (const k of ['touchstart', 'touchmove', 'touchend', 'wheel']) f.addEventListener(k, hold, {passive: true});
  b.onclick = () => {
    all = !all; f.classList.toggle('all', all);
    b.setAttribute('aria-expanded', all); b.children[0].textContent = all ? '−' : '+'; b.children[1].textContent = all ? '접기' : '펼쳐보기';
    go();
  };
  b.hidden = false;
  calm.addEventListener('change', go);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) go(); }).observe(f);
})();
