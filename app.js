// 정보처리기사 필기6주완성 정처기랩: 서버 없이 동작해요. 기록은 이 브라우저의 localStorage에만 남아요.
{
// 문의처: 삭제·수정 요청을 받을 이메일이나 주소를 여기에 적으세요. https로 시작하면 링크로, 비워 두면 "준비 중"으로 보여요.
const CONTACT = 'https://docs.google.com/forms/d/e/1FAIpQLSfXEPfFISLDy8AOEBQzgUBv45pSthUQLcS8sQ6rkcjVDrK91Q/viewform';

const U = window.UNITS, SUBJ = ['', '소프트웨어 개발', '데이터베이스 구축', '프로그래밍 언어 활용', '정보시스템 구축관리'];
const FREQ = ['', '가끔', '보통', '자주'];
const cnt = {};
const QS = window.QS.map(([u, t, c, o, e]) => { cnt[u] = (cnt[u] || 0) + 1; const id = u + '.' + cnt[u]; return {id, n: cnt[u], u, s: +u[0], t, c, o, e, w: window.WHY[id]}; });
const Q = Object.fromEntries(QS.map(q => [q.id, q])), UN = Object.fromEntries(U.map(u => [u.id, u]));
const app = document.getElementById('app'), $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const fm = s => String(s).split(/(`[^`]+`)/).map(p => /^`.+`$/.test(p) ? '<code>' + esc(p.slice(1, -1)) + '</code>' : esc(p).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')).join('');
const expl = q => `<p>${fm(q.e)}</p>${q.w ? `<p><b>다른 보기는요?</b> ${fm(q.w)}</p>` : ''}${kw(q)}`;
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };

// 기록
const KEY = 'jcg-marking-1', blank = {done: {}, read: {}, a: {}, exam: '', mock: null, hist: []};
let S = {...blank};
const clean = o => ({done: {...o?.done}, read: {...o?.read}, a: {...o?.a}, exam: /^\d{4}-\d\d-\d\d$/.test(o?.exam) ? o.exam : '', mock: o?.mock?.ids?.every?.(i => Q[i]) ? o.mock : null, hist: Array.isArray(o?.hist) ? o.hist : []});
let canSave = true;
try { S = clean(JSON.parse(localStorage.getItem(KEY)) || {}); } catch { S = clean({}); }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { canSave = false; } };
const rec = (id, r) => { const o = S.a[id] || {n: 0, ok: 0}; S.a[id] = {n: o.n + 1, ok: o.ok + (r === 'no' ? 0 : 1), r}; };
const ask = (t, yes, f) => { $('dlgt').textContent = t; $('dyes').textContent = yes; $('dlg').showModal(); $('dyes').onclick = () => { $('dlg').close(); f(); }; $('dno').onclick = () => $('dlg').close(); };

// 6주 계획: 1~4주는 하루 두 단원, 6일째 과목 문제, 7일째 오답 복습
const DAYS = [];
for (let s = 1; s <= 4; s++) {
  const us = U.filter(u => u.s === s);
  for (let i = 0; i < 5; i++) DAYS.push({w: s, t: us[i * 2].t + ', ' + us[i * 2 + 1].t, d: '이론 두 단원을 읽고 단원 문제 8개를 풀어요. 약 2시간', l: [['#u-' + us[i * 2].id, us[i * 2].t], ['#u-' + us[i * 2 + 1].id, us[i * 2 + 1].t]]});
  DAYS.push({w: s, t: s + '과목 문제 풀기', d: '과목 문제 40개를 섞어서 풀어요. 약 1시간', l: [['#quiz-s' + s, s + '과목 퀴즈']]});
  DAYS.push({w: s, t: '오답 복습하고 쉬기', d: '틀린 문제와 찍은 문제만 다시 보고 쉬어요. 약 30분', l: [['#notes', '오답노트']]});
}
const X = (w, t, d, ...l) => DAYS.push({w, t, d, l});
X(5, '모의고사 1회', '실제 시험처럼 120분을 재고 80문항을 풀어요.', ['#mock', '모의고사']);
X(5, '1회 오답 정리', '틀린 문제의 단원을 다시 읽어요.', ['#notes', '오답노트']);
X(5, '1·2과목 약점 보기', '정답률이 낮은 단원부터 읽어요.', ['#theory', '이론'], ['#quiz-s1', '1과목 퀴즈'], ['#quiz-s2', '2과목 퀴즈']);
X(5, '3·4과목 약점 보기', '코드와 계산 문제는 손으로 따라가요.', ['#quiz-s3', '3과목 퀴즈'], ['#quiz-s4', '4과목 퀴즈']);
X(5, '모의고사 2회', '1회와 겹치지 않는 80문항이에요.', ['#mock', '모의고사']);
X(5, '2회 오답 정리', '1회와 2회에서 모두 약했던 과목을 찾아요.', ['#notes', '오답노트']);
X(5, '쉬는 날', '밀린 날이 있으면 여기서 채워요.', ['#plan', '계획 보기']);
X(6, '무작위 모의고사', '전체 문제에서 과목마다 20문항을 새로 뽑아요.', ['#mock', '모의고사']);
X(6, '1과목 빠른 복습', '단원마다 한 줄 요약과 함정만 읽어요.', ['#cram-1', '1과목 정리']);
X(6, '2과목 빠른 복습', '정규화, 트랜잭션, SQL을 먼저 봐요.', ['#cram-2', '2과목 정리']);
X(6, '3과목 빠른 복습', '코드 문제를 손으로 다시 풀어요.', ['#cram-3', '3과목 정리']);
X(6, '4과목 빠른 복습', '신기술과 공격 이름을 핵심 낱말로 봐요.', ['#cram-4', '4과목 정리']);
X(6, '남은 오답 비우기', '오답노트에 남은 문제를 모두 풀어요.', ['#notes', '오답노트']);
X(6, '시험 직전 정리', '새 문제는 풀지 않고 정리만 읽고 일찍 자요.', ['#cram', '시험 직전 정리']);
const nextDay = () => { const i = DAYS.findIndex((_, i) => !S.done[i + 1]); return i < 0 ? DAYS.length : i + 1; };
const allDone = () => DAYS.every((_, i) => S.done[i + 1]);

const block = ([k, a, ...r], i) => k === 's' ? `<h2 class="sec" id="s${i}">${fm(a)}</h2>` : k === 'q' ? `<details class="chk"><summary>${fm(a)}</summary><p>${fm(r[0])}</p></details>` : k === 'h' ? `<h3>${fm(a)}</h3>` : k === 'p' ? `<p>${fm(a)}</p>` : k === 'c' ? `<pre>${esc(a)}</pre>`
  : k === 'l' ? `<ul>${a.map(x => `<li>${fm(x)}</li>`).join('')}</ul>`
  : k === 'x' ? `<div class="walk"><b>${fm(a)}</b><ol>${r[0].map(x => `<li>${fm(x)}</li>`).join('')}</ol></div>`
  : `<div class="scroll"><table><tr>${a.map(x => `<th>${fm(x)}</th>`).join('')}</tr>${r.map(w => `<tr>${w.map((x, i) => `<td>${i ? fm(x) : '<b>' + fm(x) + '</b>'}</td>`).join('')}</tr>`).join('')}</table></div>`;
const trap = u => `<div class="trap"><b class="h">시험에서 헷갈리는 점</b><ul>${u.x.map(x => `<li>${fm(x)}</li>`).join('')}</ul></div>`;
const body = u => {
  if (!u.m) return u.b.map(block).join('');
  const k = u.m.findIndex(b => b[0] === 'q'), main = k < 0 ? u.m : u.m.slice(0, k), qs = k < 0 ? [] : u.m.slice(k);
  return `<nav class="toc" aria-label="이 단원의 차례"><b>이 단원의 차례</b><ol>${main.map((b, i) => b[0] === 's' ? `<li><a href="#u-${u.id}" data-to="s${i}">${fm(b[1])}</a></li>` : '').join('')}<li><a href="#u-${u.id}" data-to="key">핵심 정리</a></li>${abs(UT(u), u.id).length ? `<li><a href="#u-${u.id}" data-to="abl">영어 약어 풀이</a></li>` : ''}</ol></nav>${main.map(block).join('')}
${qs.length ? `<h2 class="sec">스스로 확인해 보기</h2><p class="s">답을 먼저 말해 본 다음 눌러서 확인하세요.</p>${qs.map(block).join('')}` : ''}<section class="key" id="key"><h2>핵심 정리</h2><p class="s">위에서 읽은 내용을 시험 직전에 다시 볼 수 있게 모았어요.</p>${u.b.map(b => block(b)).join('')}</section>`;
};
const UT = u => JSON.stringify([u.t, u.sum, u.e, u.m, u.b, u.x]);
const refs = u => u.r?.length ? `<div class="refs"><b>더 읽을 곳</b><ul>${u.r.map(([t, h]) => `<li><a href="${esc(h)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul></div>` : '';
const freq = u => `<span class="f f${u.f}">출제 ${FREQ[u.f]}</span>`;
const stem = (q, no) => `<p class="t">${no ? `<em>${no}</em>` : ''}${fm(q.t)}</p>${q.c ? `<pre>${esc(q.c)}</pre>` : ''}`;
const opts = (q, perm, sel, show) => perm.map((o, i) => `<button class="o${show ? o === 0 ? ' ok' : i === sel ? ' no' : '' : ''}" data-i="${i}" aria-pressed="${i === sel}"${show ? ' disabled' : ''}><i>${i + 1}</i><span>${fm(q.o[o])}</span></button>`).join('');
const bars = f => [1, 2, 3, 4].map(s => { const [a, b] = f(s), p = b ? Math.round(a / b * 100) : 0; return `<div class="bar"><span>${s}과목 ${SUBJ[s].split(' ')[0]}</span><i style="--w:${p}%"></i><span>${b ? p + '%' : '없음'}</span></div>`; }).join('');

// 용어 풀이: 단원 본문에 나온 낱말만 골라 보여 줘요
const WORDS = window.WORDS.map(([w, d, r]) => ({w, d, r: new RegExp('(^|[^가-힣A-Za-z])(' + (r || w) + ')')}));
const wl = L => `<dl class="wl">${L.map(x => `<div><dt>${esc(x.w)}</dt><dd>${esc(x.d)}</dd></div>`).join('')}</dl>`;
const words = u => { const t = JSON.stringify([u.sum, u.e, u.m, u.b, u.x]), L = WORDS.filter(x => x.r.test(t)); return `<details class="words"><summary>이 단원에 나오는 기본 용어 ${L.length}개 풀이</summary><p class="s">모르는 낱말이 있으면 여기서 먼저 확인하세요. 단원에서 새로 배우는 말은 본문에서 설명해요. <a href="#words">전체 용어 보기</a></p>${wl(L)}</details>`; };

// 문제에 나온 약어와 용어: 문제마다 따로 나오므로 그 문제만 보고도 뜻을 알 수 있게 모두 풀어 줘요
const inU = (p, u) => !p || p.split(' ').some(x => x.endsWith('-') ? u.startsWith(x) : x === u);
const AB = window.ABBR.map(([k, f, d, u]) => ({k, f, d, u, r: new RegExp('(?<![A-Za-z0-9])' + k.replace(/[/]/g, '\\/') + '(?![A-Za-z0-9])')}));
const TM = window.TERMS.map(([w, d, r, u]) => ({w, d, u, r: new RegExp(/^[가-힣A-Z]/.test(r || w) ? '(^|[^가-힣A-Za-z])(' + (r || w.replace(/\(.*/, '')) + ')' : r || w)}));
const EASY = new Set(['프로그램', '소프트웨어', '시스템', '데이터', '코드']);
const abs = (t, u) => AB.filter(a => inU(a.u, u) && a.r.test(t)).map(a => ({w: a.k, d: a.f + '. ' + a.d + (/[요.]$/.test(a.d) ? '' : (a.d.charCodeAt(a.d.length - 1) - 44032) % 28 ? '이에요.' : '예요.')}));
const terms = (t, u) => {
  const L = [...abs(t, u), ...TM.filter(x => inU(x.u, u) && x.r.test(t))], has = new Set(L.map(x => x.w.replace(/\(.*/, '')));
  return [...L, ...WORDS.filter(x => !EASY.has(x.w) && !has.has(x.w) && x.r.test(t))];
};
const kw = q => { const L = terms([q.t, q.c, ...q.o, q.e, q.w].join('"'), q.u); return L.length ? `<div class="kw"><b>이 문제에 나온 말</b>${wl(L)}</div>` : ''; };
const hint = q => { const L = terms(q.t + '"' + q.c, q.u); return L.length ? `<details class="words"><summary>문제에 나온 말 뜻 먼저 보기 <span class="s">(힌트가 될 수 있어요)</span></summary>${wl(L)}</details>` : ''; };
// 이론: 약어가 처음 나온 자리에 풀네임을 붙이고, 끝에 모아서 한 번 더 보여 줘요
const abl = L => L.length ? `<section class="abl" id="abl"><h2 class="sec">영어 약어 풀이 ${L.length}개</h2>${wl(L)}</section>` : '';
const letters = t => t.toLowerCase().replace(/[^a-z0-9]/g, '');
const expand = (root, us) => {
  const w = document.createTreeWalker(root, 4, n => n.parentElement.closest('h1,h2,h3,pre,code,.toc,.words,.refs,.abl,.ab,#uq,button,a.b') ? 2 : 1), N = [];
  while (w.nextNode()) N.push(w.currentNode);
  AB.filter(a => us.some(u => inU(a.u, u))).sort((a, b) => b.k.length - a.k.length).forEach(a => {
    const re = new RegExp('(?<![A-Za-z0-9/가-힣-])' + a.k.replace(/[/]/g, '\\/') + '(?![A-Za-z0-9/])');
    for (let i = 0; i < N.length; i++) {
      const m = re.exec(N[i].data); if (!m) continue;
      const near = letters(N[i].parentElement.closest('tr,li,p,summary,div').textContent);
      if (near.includes(letters(a.f.split(/[ ,]+/).slice(0, 2).join('')))) return;
      const end = m.index + m[0].length, tail = N[i].splitText(end), s = document.createElement('small');
      s.className = 'ab'; s.textContent = /\($/.test(N[i].data.slice(0, m.index)) || /^\)/.test(tail.data) ? ', ' + a.f : '(' + a.f + ')';
      tail.before(s); N.splice(i + 1, 0, tail); return;
    }
  });
};

let timer = 0;
const V = {};
V.home = () => {
  const n = nextDay(), d = DAYS[n - 1], A = Object.values(S.a), tn = A.reduce((x, a) => x + a.n, 0), tk = A.reduce((x, a) => x + a.ok, 0), dc = Object.keys(S.done).length;
  const left = S.exam ? Math.round((pd(S.exam) - today()) / 864e5) : null;
  app.innerHTML = `<section class="hero"><div class="in"><div>
<h1><img src="logo.svg" alt="정처기랩, 정보처리기사 필기6주완성" width="460" height="140"></h1>
<p>하루에 한 칸씩 채워요. 컴퓨터를 전공하지 않아도 따라올 수 있게 쉬운 비유부터 시작해요. 2027년 출제기준 4과목을 6주에 끝내는 무료 학습 사이트예요.</p>
<div class="row"><a class="b p" href="${d.l[0][0]}">${allDone() ? '시험 직전 정리 보기' : n + '일차 시작하기'}</a><a class="b" href="#plan">계획 보기</a></div>
<div class="dday"><b>${left === null ? '시험일을 정해 볼까요?' : left > 0 ? 'D-' + left : left === 0 ? 'D-Day' : '시험이 끝났어요'}</b>
<div class="row"><label for="exam">내 시험일</label><input type="date" id="exam" value="${S.exam}"></div></div></div>
<div class="omr"><header>6주 공부 답안지<span>${dc} / 42일</span></header><div class="weeks">${[1, 2, 3, 4, 5, 6].map(w => `<div><b>${w}주</b>${DAYS.map((x, i) => x.w === w ? `<a class="bub${S.done[i + 1] ? ' on' : ''}${i + 1 === n && !allDone() ? ' now' : ''}" href="#plan-${w}" aria-label="${i + 1}일차 ${esc(x.t)}${S.done[i + 1] ? ', 완료' : ''}" title="${esc(x.t)}">${i + 1}</a>` : '').join('')}</div>`).join('')}</div>
<p class="s">${allDone() ? '모두 채웠어요. 남은 기간에는 오답만 다시 보세요.' : `오늘은 <b>${n}일차</b>, ${esc(d.t)}`}</p></div>
</div></section>
<div class="in"><div class="modes">
<a href="#theory"><b>이론 40단원</b>용어를 처음부터 풀어 설명하고, 예제와 풀이 과정을 함께 보여 줘요.</a>
<a href="#quiz"><b>랜덤 퀴즈</b>한 문제씩 풀고 바로 자세한 해설을 봐요.</a>
<a href="#mock"><b>모의고사</b>80문항 120분. 과락까지 따져 합격 여부를 알려 줘요.</a></div>
<div class="two"><section><h2>내 학습 현황</h2><dl class="st"><div><dt>읽은 단원</dt><dd>${Object.keys(S.read).length}<small> / 40</small></dd></div><div><dt>푼 횟수</dt><dd>${tn}</dd></div><div><dt>정답률</dt><dd>${tn ? Math.round(tk / tn * 100) + '<small>%</small>' : '-'}</dd></div></dl>
${bars(s => QS.filter(q => q.s === s && S.a[q.id]).reduce(([a, b], q) => [a + S.a[q.id].ok, b + S.a[q.id].n], [0, 0]))}
<p class="s">막대는 과목별 정답률이에요.${canSave ? ' 기록은 이 브라우저에만 저장돼요.' : ' 이 브라우저에서는 기록을 저장할 수 없어요.'}</p></section>
<section><h2>시험 정보</h2><table><tr><th>문제</th><td>4과목 80문항, 네 개 중 하나 고르기</td></tr><tr><th>시간</th><td>120분</td></tr><tr><th>합격</th><td>평균 60점 이상(48문항)</td></tr><tr><th>과락</th><td>한 과목이라도 40점 미만(20문항 중 7개 이하)</td></tr></table>
<table><tr><th>2027년</th><th>필기 접수</th><th>필기 시험</th></tr><tr><td>1회</td><td>1.18 ~ 1.21</td><td>2.12 ~ 3.2</td></tr><tr><td>2회</td><td>4.12 ~ 4.15</td><td>5.7 ~ 5.26</td></tr><tr><td>3회</td><td>7.20 ~ 7.23</td><td>8.13 ~ 9.1</td></tr></table><p class="s">일정은 바뀔 수 있어요. 접수하기 전에 <a href="https://www.q-net.or.kr">큐넷</a>에서 확인하세요.</p></section></div></div>`;
  $('exam').onchange = e => { S.exam = e.target.value; save(); V.home(); };
};
V.plan = w => {
  w = +w || DAYS[nextDay() - 1].w;
  const W = ['', '1과목 소프트웨어 개발', '2과목 데이터베이스 구축', '3과목 프로그래밍 언어 활용', '4과목 정보시스템 구축관리', '모의고사와 약점', '마무리'];
  app.innerHTML = `<div class="in page"><h1>6주 공부 계획</h1><p>하루를 마치면 번호를 눌러 칸을 채우세요. 4주 동안 이론을 읽고, 5주에 모의고사로 약점을 찾고, 6주에 정리해요. 이론을 읽는 날은 2시간쯤, 나머지 날은 1시간쯤으로 잡았어요.</p>
<div class="wk">${[1, 2, 3, 4, 5, 6].map(i => `<button class="chip" data-w="${i}" aria-pressed="${i === w}">${i}주 (${DAYS.filter((d, k) => d.w === i && S.done[k + 1]).length}/7)</button>`).join('')}</div><h2>${w}주: ${W[w]}</h2>
${DAYS.map((d, i) => d.w !== w ? '' : `<div class="day"><button class="bub${S.done[i + 1] ? ' on' : ''}" data-d="${i + 1}" aria-pressed="${!!S.done[i + 1]}" aria-label="${i + 1}일차 완료 표시">${i + 1}</button><div><h3>${esc(d.t)}</h3><p class="s">${esc(d.d)}</p><div class="row">${d.l.map(l => `<a href="${l[0]}">${esc(l[1])}</a>`).join('')}</div></div></div>`).join('')}
<details><summary>다른 기기로 기록 옮기기</summary><p>기록은 이 브라우저에만 저장돼요. 아래 코드를 복사해 다른 기기의 같은 칸에 붙여 넣고 불러오세요.</p><textarea id="bk" aria-label="기록 코드"></textarea><div class="row"><button class="b" id="mk">내 기록 코드 만들기</button><button class="b" id="ld">붙여 넣은 기록 불러오기</button></div><p class="s" id="bm" role="status"></p></details></div>`;
  app.querySelectorAll('[data-w]').forEach(b => b.onclick = () => V.plan(b.dataset.w));
  app.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const k = b.dataset.d; S.done[k] ? delete S.done[k] : S.done[k] = 1; save(); V.plan(w); app.querySelector(`[data-d="${k}"]`).focus(); });
  $('mk').onclick = async () => { $('bk').value = JSON.stringify({...S, mock: null}); $('bk').select(); try { await navigator.clipboard.writeText($('bk').value); $('bm').textContent = '코드를 복사했어요.'; } catch { $('bm').textContent = '코드를 만들었어요. 직접 복사하세요.'; } };
  $('ld').onclick = () => { let o; try { o = JSON.parse($('bk').value); if (!o || !o.done || !o.a) throw 0; } catch { $('bm').textContent = '기록 코드가 아니에요. 처음부터 끝까지 복사했는지 확인하세요.'; return; } ask('지금 기록을 지우고 붙여 넣은 기록으로 바꿀까요?', '바꾸기', () => { S = clean(o); save(); V.plan(); $('bm').textContent = '기록을 불러왔어요.'; }); };
};
V.theory = () => {
  app.innerHTML = `<div class="in page"><h1>이론</h1><p>다 읽은 단원은 칸이 채워져요. "출제 자주"는 2023~2026년 기출 11회분에 나온 주요 낱말의 수를 참고해 나눈 표시예요. 낱말이 낯설면 <a href="#words">기본 용어 풀이</a>를 먼저 보세요.</p><p><input type="search" id="find" class="b" style="width:100%;max-width:420px;font-weight:400;color:inherit;justify-content:start;text-align:left" placeholder="낱말로 찾기 (예: 정규화, 스택)" aria-label="낱말로 단원 찾기"></p><div id="ul"></div></div>`;
  const text = Object.fromEntries(U.map(u => [u.id, JSON.stringify([u.t, u.sum, u.e, u.m, u.b, u.x]).toLowerCase()]));
  const draw = k => { const L = U.filter(u => !k || text[u.id].includes(k)); $('ul').innerHTML = L.length ? [1, 2, 3, 4].map(s => { const x = L.filter(u => u.s === s); return x.length ? `<h2>${s}과목. ${SUBJ[s]}</h2><div class="units">${x.map(u => `<a href="#u-${u.id}"><span class="bub${S.read[u.id] ? ' on' : ''}" aria-label="${S.read[u.id] ? '읽음' : '안 읽음'}"></span><span><b>${u.id} ${esc(u.t)}</b><span class="s">${fm(u.sum)}</span></span>${freq(u)}</a>`).join('')}</div>` : ''; }).join('') : '<p>찾는 낱말이 들어 있는 단원이 없어요. 더 짧은 낱말로 찾아보세요.</p>'; };
  draw(''); $('find').oninput = e => draw(e.target.value.trim().toLowerCase());
};
V.words = () => {
  app.innerHTML = `<div class="in page read" style="margin-left:auto;margin-right:auto"><h1>기본 용어 풀이</h1><p>자주 만나는 낱말 ${WORDS.length}개, 시험 용어 ${TM.length}개, 영어 약어 ${AB.length}개를 쉬운 말로 풀었어요. 시험에 나오는 자세한 내용은 단원 본문에 있어요.</p><p><input type="search" id="fw" class="b" style="width:100%;max-width:420px;font-weight:400;color:inherit;justify-content:start;text-align:left" placeholder="낱말로 찾기 (예: 서버, 해시)" aria-label="용어 찾기"></p><div id="wd"></div></div>`;
  const G = [['기본 낱말', WORDS], ['시험 용어', TM], ['영어 약어', abs(AB.map(a => a.k).join(' '), '').concat(AB.filter(a => a.u).map(a => ({w: a.k, d: a.f + '. ' + a.d})))]];
  const draw = k => { const H = G.map(([t, A]) => { const L = A.filter(x => (x.w + ' ' + x.d).toLowerCase().includes(k)).sort((a, b) => a.w.localeCompare(b.w, 'ko')); return L.length ? `<h2>${t} ${L.length}개</h2>${wl(L)}` : ''; }).join(''); $('wd').innerHTML = H || ( '<p>찾는 낱말이 없어요. <a href="#theory">이론</a>에서도 찾아보세요.</p>'); };
  draw(''); $('fw').oninput = e => draw(e.target.value.trim().toLowerCase());
};
V.u = id => {
  const u = UN[id]; if (!u) return V.theory();
  const i = U.indexOf(u), qs = QS.filter(q => q.u === id), pv = U[i - 1], nx = U[i + 1];
  app.innerHTML = `<div class="in page"><article class="read"><p class="s"><a href="#theory">이론</a> / ${u.s}과목 ${SUBJ[u.s]} / ${freq(u)}</p><h1>${u.id} ${esc(u.t)}</h1><p style="font-size:19px">${fm(u.sum)}</p>
<div class="easy"><b>쉽게 말하면</b><p>${fm(u.e)}</p></div>${words(u)}${body(u)}${trap(u)}${refs(u)}${abl(abs(UT(u), id))}
<div class="row"><button class="b p" id="rd" aria-pressed="${!!S.read[id]}">${S.read[id] ? '읽음 표시 지우기' : '다 읽었어요'}</button></div>
<h2 style="margin-top:44px">단원 문제 4개</h2><div id="uq"></div>
<div class="row" style="justify-content:space-between;margin-top:28px">${pv ? `<a class="b" href="#u-${pv.id}">이전: ${esc(pv.t)}</a>` : '<span></span>'}${nx ? `<a class="b" href="#u-${nx.id}">다음: ${esc(nx.t)}</a>` : ''}</div></article></div>`;
  expand(app.querySelector('article'), [id]);
  $('rd').onclick = () => { S.read[id] ? delete S.read[id] : S.read[id] = 1; save(); $('rd').textContent = S.read[id] ? '읽음 표시 지우기' : '다 읽었어요'; $('rd').setAttribute('aria-pressed', !!S.read[id]); };
  app.querySelectorAll('[data-to]').forEach(a => a.onclick = e => { e.preventDefault(); $(a.dataset.to).scrollIntoView(); });
  qs.forEach((q, k) => { const el = document.createElement('div'); el.className = 'q'; $('uq').append(el); card(el, q, k + 1 + '번'); });
};
// 한 문제: 고르면 바로 채점하고, 맞혔을 때는 얼마나 알고 풀었는지 남겨요
function card(el, q, no, after) {
  const perm = shuf([0, 1, 2, 3]);
  el.innerHTML = stem(q, no) + hint(q) + opts(q, perm, -1, false);
  el.querySelectorAll('.o').forEach(b => b.onclick = () => {
    const i = +b.dataset.i, ok = perm[i] === 0; rec(q.id, ok ? 'ok' : 'no'); save();
    el.innerHTML = stem(q, no) + opts(q, perm, i, true) + `<div class="ex"><p class="v ${ok ? 'ok' : 'no'}" role="status">${ok ? '맞았어요' : '정답은 ' + (perm.indexOf(0) + 1) + '번이에요'}</p>${expl(q)}${ok ? `<div class="row"><span class="s">어떻게 맞혔나요?</span>${[['ok', '알고 풀었어요'], ['hm', '헷갈렸어요'], ['gs', '찍었어요']].map(([r, t]) => `<button class="chip" data-r="${r}" aria-pressed="${r === 'ok'}">${t}</button>`).join('')}</div>` : '<p class="s">오답노트에 담았어요.</p>'}<p style="margin-top:10px"><a href="#u-${q.u}">${q.u} ${esc(UN[q.u].t)} 이론 보기</a></p></div>`;
    el.querySelectorAll('[data-r]').forEach(c => c.onclick = () => { S.a[q.id].r = c.dataset.r; save(); el.querySelectorAll('[data-r]').forEach(d => d.setAttribute('aria-pressed', d === c)); });
    after?.(ok);
  });
}
V.quiz = f => {
  const pool = f === 'notes' ? QS.filter(q => /no|hm|gs/.test(S.a[q.id]?.r)) : /^s[1-4]$/.test(f) ? QS.filter(q => q.s === +f[1]) : QS;
  const list = f === 'notes' ? shuf(pool) : [...shuf(pool.filter(q => !S.a[q.id])), ...shuf(pool.filter(q => S.a[q.id]))];
  let i = 0, ok = 0;
  app.innerHTML = `<div class="in page quiz"><h1>${f === 'notes' ? '오답 다시 풀기' : '랜덤 퀴즈'}</h1><div class="wk">${[['', '전체'], ['s1', '1과목'], ['s2', '2과목'], ['s3', '3과목'], ['s4', '4과목'], ['notes', '오답만']].map(([k, t]) => `<a class="chip" style="text-decoration:none;line-height:30px${(f || '') === k ? '' : ';color:inherit'}" href="#quiz${k && '-' + k}" ${(f || '') === k ? 'aria-current="true"' : ''}>${t}</a>`).join('')}</div><p class="s" id="qs"></p><div class="q" id="qc"></div><button class="b p" id="nx" hidden>다음 문제</button></div>`;
  app.querySelector('.chip[aria-current]')?.setAttribute('aria-pressed', 'true');
  if (!list.length) { $('qc').innerHTML = '<p>오답노트가 비어 있어요. 퀴즈나 모의고사를 먼저 풀어 보세요.</p><a class="b p" href="#quiz">랜덤 퀴즈 풀기</a>'; return; }
  const go = () => {
    if (i >= list.length) { $('qs').textContent = ''; $('nx').hidden = true; $('qc').innerHTML = `<h2>${list.length}문제를 모두 풀었어요</h2><p>${ok}문제를 맞혔어요. 틀린 문제는 오답노트에 있어요.</p><div class="row"><a class="b p" href="#notes">오답노트 보기</a><button class="b" id="ag">다시 섞어서 풀기</button></div>`; $('ag').onclick = () => V.quiz(f); return; }
    $('qs').textContent = `${i + 1} / ${list.length}번째 문제, 지금까지 ${ok}개 정답`; $('nx').hidden = true;
    card($('qc'), list[i], list[i].s + '과목', r => { ok += r; $('nx').hidden = false; $('nx').textContent = i + 1 < list.length ? '다음 문제' : '결과 보기'; });
  };
  $('nx').onclick = () => { i++; go(); scrollTo(0, 0); }; go();
};
// 모의고사
const SETS = {1: '모의고사 1회', 2: '모의고사 2회', r: '무작위 모의고사'};
const start = k => {
  const ids = [1, 2, 3, 4].flatMap(s => { const p = QS.filter(q => q.s === s); return (k === 'r' ? shuf(p).slice(0, 20) : p.filter(q => k === '1' ? q.n < 3 : q.n > 2)).sort((a, b) => QS.indexOf(a) - QS.indexOf(b)); }).map(q => q.id);
  S.mock = {k, ids, perm: ids.map(() => shuf([0, 1, 2, 3])), ans: {}, left: 7200, end: false}; save(); V.mock();
};
const mm = s => `${s / 60 | 0}:${String(s % 60).padStart(2, '0')}`;
V.mock = () => {
  const M = S.mock;
  if (!M) {
    app.innerHTML = `<div class="in page"><h1>모의고사</h1><p>과목마다 20문항, 모두 80문항이에요. 시간은 실제 시험처럼 120분이고, 중간에 나가면 그 자리에서 멈췄다가 이어서 풀 수 있어요. 1회와 2회에는 겹치는 문제가 없어요.</p><div class="modes">${[['1', '첫 실력을 확인해요.'], ['2', '1회 오답을 정리한 다음 풀어요.'], ['r', '160문항에서 매번 새로 뽑아요.']].map(([k, t]) => `<a href="#mock" data-k="${k}" role="button"><b>${SETS[k]}</b>${t}</a>`).join('')}</div>
${S.hist.length ? `<h2>지난 결과</h2><div class="scroll"><table><tr><th>날짜</th><th>시험</th><th>점수</th><th>결과</th></tr>${[...S.hist].reverse().map(h => `<tr><td>${esc(h.d)}</td><td>${esc(SETS[h.k] || '')}</td><td>${+h.p}점</td><td>${h.pass ? '합격' : '불합격'}</td></tr>`).join('')}</table></div>` : ''}</div>`;
    app.querySelectorAll('[data-k]').forEach(a => a.onclick = e => { e.preventDefault(); start(a.dataset.k); scrollTo(0, 0); }); return;
  }
  const done = M.end, right = i => M.perm[i][M.ans[i]] === 0, sc = s => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].filter(i => right((s - 1) * 20 + i)).length;
  const T = [1, 2, 3, 4].map(sc), tot = T.reduce((a, b) => a + b), low = T.map((x, i) => x < 8 ? i + 1 + '과목' : '').filter(Boolean), pass = tot >= 48 && !low.length;
  app.innerHTML = `<div class="in page"><h1>${SETS[M.k]}${done ? ' 결과' : ''}</h1>${done ? `<div class="two"><div><p class="score">${tot * 1.25}점</p><p class="v ${pass ? 'ok' : 'no'}" style="font-size:20px;font-weight:700">${pass ? '합격이에요' : low.length ? low.join(', ') + ' 과락으로 불합격이에요' : '불합격이에요. 합격까지 ' + (48 - tot) + '문항 남았어요'}</p><p>80문항 중 ${tot}개를 맞혔어요. 아래에서 문제마다 해설을 볼 수 있어요.</p><div class="row"><a class="b p" href="#quiz-notes">오답 다시 풀기</a><button class="b" id="cl">다른 시험 풀기</button></div></div><div>${bars(s => [T[s - 1], 20])}<p class="s">과목마다 8문항(40점) 이상 맞혀야 과락이 아니에요.</p></div></div>` : ''}
<div class="exam"><div>${M.ids.map((id, i) => (i % 20 ? '' : `<h2 style="margin-top:${i ? 40 : 0}px">${i / 20 + 1}과목. ${SUBJ[i / 20 + 1]}</h2>`) + `<div class="q" id="q${i}">${stem(Q[id], i + 1 + '.')}<div data-q="${i}">${opts(Q[id], M.perm[i], M.ans[i] ?? -1, done)}</div>${done ? `<div class="ex"><p class="v ${right(i) ? 'ok' : 'no'}">${right(i) ? '맞았어요' : (M.ans[i] === undefined ? '답을 고르지 않았어요. ' : '') + '정답은 ' + (M.perm[i].indexOf(0) + 1) + '번이에요'}</p>${expl(Q[id])}<p><a href="#u-${Q[id].u}">${esc(UN[Q[id].u].t)} 이론 보기</a></p></div>` : ''}</div>`).join('')}</div>
<aside class="omr sheet" id="sheet"><header>답안지<span id="clk" role="timer">${done ? tot + ' / 80' : mm(M.left)}</span></header>${done ? '' : '<button class="b p" id="sb" style="width:100%">제출하고 채점하기</button>'}<p class="s" id="lf"></p>
${[0, 1, 2, 3].map(s => `<h3>${s + 1}과목</h3>` + Array.from({length: 20}, (_, j) => { const i = s * 20 + j; return `<div class="ln${done ? right(i) ? ' ok' : ' no' : ''}" data-l="${i}"><a href="#mock" data-go="${i}">${i + 1}</a>${[0, 1, 2, 3].map(k => `<button data-m="${k}" class="${M.ans[i] === k ? 'on' : ''}" aria-label="${i + 1}번 답 ${k + 1}"${done ? ' disabled' : ''}><i>${k + 1}</i></button>`).join('')}</div>`; }).join('')).join('')}</aside></div><button class="b p" id="osheet">답안지</button></div>`;
  $('osheet').onclick = () => { const o = $('sheet').classList.toggle('open'); $('osheet').textContent = o ? '닫기' : '답안지'; };
  app.querySelectorAll('[data-go]').forEach(a => a.onclick = e => { e.preventDefault(); if ($('sheet').classList.contains('open')) $('osheet').click(); $('q' + a.dataset.go).scrollIntoView(); });
  if (done) { $('cl').onclick = () => { S.mock = null; save(); V.mock(); scrollTo(0, 0); }; return; }
  const lf = () => { const n = 80 - Object.keys(M.ans).length; $('lf').textContent = n ? `남은 문제 ${n}개` : '모두 답했어요'; return n; };
  const mark = (i, k) => { M.ans[i] = k; save(); app.querySelectorAll(`[data-q="${i}"] .o`).forEach((b, j) => b.setAttribute('aria-pressed', j === k)); app.querySelectorAll(`[data-l="${i}"] button`).forEach((b, j) => b.classList.toggle('on', j === k)); lf(); };
  app.querySelectorAll('[data-q]').forEach(d => d.onclick = e => { const b = e.target.closest('.o'); if (b) mark(+d.dataset.q, +b.dataset.i); });
  app.querySelectorAll('[data-l]').forEach(d => d.onclick = e => { const b = e.target.closest('button'); if (b) mark(+d.dataset.l, +b.dataset.m); });
  const fin = () => {
    clearInterval(timer); $('dlg').close(); M.end = true;
    M.ids.forEach((id, i) => rec(id, right(i) ? 'ok' : 'no'));
    const R = [1, 2, 3, 4].map(sc), n = R.reduce((a, b) => a + b), d = new Date();
    S.hist.push({d: `${d.getFullYear()}.${d.getMonth() + 1}.${d.getDate()}`, k: M.k, p: n * 1.25, pass: n >= 48 && R.every(x => x > 7)}); save(); V.mock(); scrollTo(0, 0);
  };
  lf(); $('sb').onclick = () => { const n = lf(); ask(n ? `아직 답하지 않은 문제가 ${n}개 있어요. 그래도 제출할까요?` : '제출하고 채점할까요?', '제출', fin); };
  let last = Date.now();
  timer = setInterval(() => { const g = Math.floor((Date.now() - last) / 1000); if (g < 1) return; last += g * 1000; M.left = Math.max(0, M.left - g); $('clk').textContent = mm(M.left); if (M.left % 5 === 0 || g > 1) save(); if (!M.left) fin(); }, 500);
};
V.notes = f => {
  const N = {no: '틀렸어요', gs: '찍었어요', hm: '헷갈렸어요'}, all = QS.filter(q => N[S.a[q.id]?.r]), L = all.filter(q => !f || S.a[q.id].r === f);
  app.innerHTML = `<div class="in page quiz"><h1>오답노트</h1><p>틀린 문제뿐 아니라 찍어서 맞힌 문제와 헷갈린 문제도 모아요. 다시 풀어 맞히고 "알고 풀었어요"로 남기면 여기서 빠져요.</p>
<div class="wk">${[['', '전체'], ...Object.entries(N)].map(([k, t]) => `<button class="chip" data-f="${k}" aria-pressed="${(f || '') === k}">${t} ${k ? all.filter(q => S.a[q.id].r === k).length : all.length}</button>`).join('')}</div>
${all.length ? '<a class="b p" href="#quiz-notes">오답만 섞어서 다시 풀기</a>' : ''}<div style="margin-top:20px">${L.length ? L.map(q => `<div class="q">${stem(q, N[S.a[q.id].r])}<details><summary>정답과 해설 보기</summary><div class="ex"><p class="v ok">${fm(q.o[0])}</p>${expl(q)}<a href="#u-${q.u}">${q.u} ${esc(UN[q.u].t)} 이론 보기</a></div></details></div>`).join('') : `<p>${all.length ? '이 분류에는 문제가 없어요.' : '아직 모인 문제가 없어요. 퀴즈를 풀면 여기에 쌓여요.'}</p>${all.length ? '' : '<a class="b p" href="#quiz">랜덤 퀴즈 풀기</a>'}`}</div></div>`;
  app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => V.notes(b.dataset.f));
};
V.cram = s => {
  const L = U.filter(u => !+s || u.s === +s), seen = new Set(), CL = L.flatMap(u => abs(JSON.stringify([u.sum, u.x]), u.id)).filter(x => !seen.has(x.w + x.d) && seen.add(x.w + x.d)).sort((a, b) => a.w.localeCompare(b.w));
  app.innerHTML = `<div class="in page read" style="margin-left:auto;margin-right:auto"><h1>시험 직전 정리</h1><p>단원마다 한 줄 요약과 자주 틀리는 점만 모았어요.</p><div class="wk">${['전체', '1과목', '2과목', '3과목', '4과목'].map((t, i) => `<a class="chip" style="text-decoration:none;line-height:30px${(+s || 0) === i ? '' : ';color:inherit'}" href="#cram${i ? '-' + i : ''}" aria-pressed="${(+s || 0) === i}">${t}</a>`).join('')}</div>${U.filter(u => !+s || u.s === +s).map(u => `<h3><a href="#u-${u.id}">${u.id} ${esc(u.t)}</a></h3><p>${fm(u.sum)}</p><ul>${u.x.map(x => `<li>${fm(x)}</li>`).join('')}</ul>`).join('')}${abl(CL)}</div>`;
  expand(app, L.map(u => u.id));
};
V.about = () => {
  app.innerHTML = `<div class="in page"><article class="read"><h1>출처와 이용 안내</h1>
<h3>무엇을 바탕으로 만들었나요</h3><ul><li><b>범위</b>: 한국산업인력공단이 <a href="https://www.q-net.or.kr">큐넷</a>에 공개한 정보처리기사 필기 출제기준(2027.1.1 ~ 2029.12.31)</li><li><b>출제 경향</b>: 2023~2026년 필기 기출 11회분에서 어떤 개념이 자주 나왔는지만 세어 참고했어요. 기출문제의 원문은 싣지 않았어요.</li><li><b>이론과 문제</b>: 널리 알려진 컴퓨터 지식을 바탕으로 AI(Claude)의 도움을 받아 새로 썼어요. 특정 교재나 사이트의 글을 옮기지 않았어요. 사실을 확인할 때 본 공식 문서와 공개 자료는 단원마다 "더 읽을 곳"에 적었어요.</li><li><b>화면 구성</b>: <a href="https://sqldyangpa.com/">SQLD양파</a>의 학습 흐름(계획, 이론, 퀴즈, 모의고사)을 참고했어요. 글, 그림, 문제는 가져오지 않았어요.</li><li><b>글꼴</b>: IBM Plex Sans KR, 로고는 Jua(모두 SIL Open Font License)</li></ul>
<h3>학습용으로만 운영해요</h3><p>개인의 공부를 돕기 위한 무료 사이트예요. 광고, 판매, 후원, 유료 회원제 같은 수익 활동을 하지 않아요. 한국산업인력공단과 출판사, 위에 적은 사이트와는 관련이 없어요.</p>
<h3>이 사이트의 내용을 써도 되나요</h3><p>네, 아래 두 가지를 지키면 허락을 따로 받지 않아도 복사하고, 나누고, 고쳐 쓸 수 있어요. 이 조건의 이름은 <a rel="license" href="https://creativecommons.org/licenses/by-nc/4.0/deed.ko">CC BY-NC 4.0</a>(저작자 표시-비영리)이에요.</p><ul><li><b>출처를 밝혀 주세요</b>: "정처기랩"이라는 이름, 이 사이트 주소, CC BY-NC 4.0 링크를 적고, 고친 곳이 있으면 고쳤다고 알려 주세요.</li><li><b>돈을 버는 데 쓰지 마세요</b>: 유료 강의, 판매용 책, 광고 수익을 얻는 글에는 쓸 수 없어요.</li></ul><p>이 조건은 정처기랩이 새로 만든 이론, 문제, 해설, 화면에만 적용돼요. 큐넷의 출제기준, 글꼴, "더 읽을 곳"에 연결한 자료는 각 권리자의 조건을 따라야 해요.</p>
<h3>삭제·수정 요청</h3><p>권리를 침해했다고 생각되는 내용이나 틀린 내용을 알려 주시면, 확인하는 동안 해당 내용을 먼저 내리고 고치거나 삭제할게요. 어느 화면의 어떤 내용인지와 그 까닭을 함께 적어 주세요.</p><p><b>문의처</b>: ${/^https:/.test(CONTACT) ? `<a href="${esc(CONTACT)}" target="_blank" rel="noopener">문의하기 설문지 열기</a> (로그인하지 않아도 되고, 남긴 글은 공개되지 않아요.)` : CONTACT ? esc(CONTACT) : '준비 중이에요.'}</p>
<h3>개인정보</h3><p>회원 가입이 없고 서버로 보내는 학습 기록도 없어요. 학습 기록은 지금 쓰는 브라우저에만 저장돼요. 글꼴은 Google Fonts에서 불러와요. 문의하기에 적은 내용은 Google 설문지에 저장되고, 운영자가 AI의 요약 도움을 받아 확인해요. 이메일은 답장을 원할 때만 적으면 되고, 답장에만 써요.</p><div class="row"><button class="b" id="rs">내 학습 기록 지우기</button><span class="s" id="rm" role="status"></span></div>
<h3>틀린 내용이 있을 수 있어요</h3><p>합격을 보장하지 않아요. 시험 일정과 출제기준은 반드시 큐넷에서 확인하세요.</p></article></div>`;
  $('rs').onclick = () => ask('이 브라우저의 학습 기록을 모두 지울까요? 되돌릴 수 없어요.', '지우기', () => { S = clean({}); save(); $('rm').textContent = '기록을 지웠어요.'; });
};
const TT = {home: '', plan: '6주 계획', theory: '이론', quiz: '랜덤 퀴즈', mock: '모의고사', notes: '오답노트', cram: '시험 직전 정리', about: '출처와 이용 안내', words: '기본 용어 풀이'};
function route(first) {
  clearInterval(timer);
  const m = /^#([a-z]+)(?:-(.+))?$/.exec(location.hash) || [], v = Object.hasOwn(V, m[1] || '') ? m[1] : 'home';
  V[v](m[2]);
  document.querySelectorAll('#nav a').forEach(a => { const on = a.hash === '#' + (v === 'u' ? 'theory' : v); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); if (on) a.parentNode.scrollLeft = a.offsetLeft - 60; });
  document.title = (v === 'u' ? (UN[m[2]]?.t || '이론') + ' | ' : TT[v] ? TT[v] + ' | ' : '') + (v === 'home' ? '정보처리기사 필기6주완성 정처기랩' : '정처기랩');
  scrollTo(0, 0); if (first !== true) app.focus({preventScroll: true});
}
addEventListener('hashchange', route); route(true);
}
