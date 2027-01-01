// 랩끼리 서로 알리기: 네 랩이 이 파일 하나를 함께 불러 써요. 새 랩을 공개하면 여기서 open만 true로 바꾸세요.
// 불러오는 법: 각 랩의 index.html과 units 페이지의 </body> 바로 앞에 <script src="(이 파일의 주소)" defer></script>
{
const LABS = [
  {id: 'jeongcheogi-study', n: '정처기랩', t: '정보처리기사 필기', d: '소프트웨어 개발부터 보안까지 4과목', c: ['#6b4729', '#b8793f'], open: true},
  {id: 'adsp-study', n: 'ADsP랩', t: '데이터분석 준전문가', d: '데이터 분석을 처음 배울 때 좋은 시험', c: ['#3f7f4d', '#79bb7e'], open: false},
  {id: 'bigdata-study', n: '빅분기랩', t: '빅데이터분석기사 필기', d: 'ADsP 다음 단계로 이어지는 기사 시험', c: ['#2f6390', '#6fa6d2'], open: false},
  {id: 'linux-study', n: '리눅스랩', t: '리눅스마스터 1급', d: '명령어와 서버 관리를 배우는 시험', c: ['#65509a', '#a48fd8'], open: false}
];
const me = location.pathname.split('/')[1], L = LABS.filter(l => l.open && l.id !== me), foot = document.querySelector('footer');
document.querySelectorAll('.labs').forEach(x => x.remove());
if (L.length && foot) {
  const url = l => `https://huuq1983.github.io/${l.id}/`;
  const icon = ([a, b]) => `<svg viewBox="8 2 164 212" width="30" height="40" aria-hidden="true"><path d="M58 12h64M72 14v62L20 178a22 22 0 0 0 20 32h100a22 22 0 0 0 20-32L108 76V14" fill="none" stroke="${a}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 138h76l24 46a13 13 0 0 1-12 16H40a13 13 0 0 1-12-16z" fill="${b}"/></svg>`;
  document.head.insertAdjacentHTML('beforeend', `<style class="labs">section.labs{margin-top:16px}.labs h2{margin-bottom:4px}.labs ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:12px;list-style:none;margin:16px 0 0;padding:0}.labs li{margin:0;max-width:none}.labs li a{display:flex;gap:14px;align-items:center;height:100%;padding:14px 16px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);text-decoration:none}.labs li a:hover{border-color:var(--main)}.labs svg{flex:none}.labs li b{font-size:18px}.labs li span span{display:block;font-size:14px;color:var(--sub);line-height:1.5}</style>`);
  // 모든 화면의 맨 아래: 이름만 한 줄
  foot.querySelector('.in').insertAdjacentHTML('beforeend', `<p class="labs">다른 시험도 준비하나요? ${L.map(l => `<a href="${url(l)}">${l.n}</a>`).join('')}</p>`);
  // 홈 화면: 소개 카드
  foot.insertAdjacentHTML('beforebegin', `<section class="labs in" aria-labelledby="labsh"><h2 id="labsh">함께 만든 다른 랩</h2><p class="s">같은 방식으로 공부할 수 있는 무료 학습 사이트예요.</p><ul>${L.map(l => `<li><a href="${url(l)}">${icon(l.c)}<span><b>${l.n}</b><span>${l.t}</span><span>${l.d}</span></span></a></li>`).join('')}</ul></section>`);
  const sec = document.querySelector('section.labs'), show = () => { sec.hidden = location.pathname.includes('/units/') || !/^(#home)?$/.test(location.hash); };
  addEventListener('hashchange', show); show();
}
}
