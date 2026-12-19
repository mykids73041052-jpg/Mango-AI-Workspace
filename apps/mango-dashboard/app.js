'use strict';

const ICONS = {
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  columns:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16M5.5 8h1M11.5 8h1M17.5 8h1"/>',
  checkcircle:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  circle:'<circle cx="12" cy="12" r="9"/>',
  history:'<path d="M3 11a9 9 0 1 1 2.6 7M3 4v7h7M12 7v5l3 2"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  settings:'<path d="m9 3-.6 2.4-2 1.2L4 6l-2 3.5 1.7 1.8v2.4L2 15.5 4 19l2.4-.6 2 1.2L9 22h4l.6-2.4 2-1.2L18 19l2-3.5-1.7-1.8v-2.4L20 9.5 18 6l-2.4.6-2-1.2L13 3Z"/><circle cx="11" cy="12.5" r="3"/>',
  plug:'<path d="m8 3 4 4M4 7l4 4m1-5 6 6-4 4a4.2 4.2 0 0 1-6-6Zm6 10 4 4M18 3l-2 3M21 7l-3 1"/>',
  sparkles:'<path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3ZM20 2v4M18 4h4"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  files:'<path d="M8 3h9l4 4v13a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM17 3v5h4M3 6v13M10 12h8M10 16h5"/>',
  file:'<path d="M6 3h8l5 5v12a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM14 3v5h5M8 12h8M8 16h6"/>',
  figma:'<path d="M8 2h4v7H8a3.5 3.5 0 1 1 0-7ZM12 2h4a3.5 3.5 0 1 1 0 7h-4ZM8 9h4v7H8a3.5 3.5 0 1 1 0-7ZM12 16v3.5a3.5 3.5 0 1 1-3.5-3.5Z"/><circle cx="15.5" cy="12.5" r="3.5"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 11h18M7 15h2M13 15h2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  reply:'<path d="M9 5 3 11l6 6M3 11h11a6 6 0 0 1 6 6v3"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  download:'<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
  message:'<path d="M21 14a3 3 0 0 1-3 3H9l-6 4V5a2 2 0 0 1 2-2h13a3 3 0 0 1 3 3Z"/><path d="M7 8h10M7 12h6"/>',
  brain:'<path d="M12 5a4 4 0 0 0-7-2 4 4 0 0 0-2 7 5 5 0 0 0 2 8 4 4 0 0 0 7 2V5Zm0 0a4 4 0 0 1 7-2 4 4 0 0 1 2 7 5 5 0 0 1-2 8 4 4 0 0 1-7 2M5 8a4 4 0 0 1 3 3m11-3a4 4 0 0 0-3 3M5 18a4 4 0 0 0 3-3m11 3a4 4 0 0 1-3-3"/>',
  play:'<path d="m9 5 11 7-11 7Z"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
  filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v2"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
  refresh:'<path d="M20 8a8 8 0 0 0-14-3L3 8m0-5v5h5M4 16a8 8 0 0 0 14 3l3-3m0 5v-5h-5"/>'
};
const NAV = [
  {id:'dashboard',name:'대시보드',icon:'grid'},
  {id:'board',name:'업무 보드',icon:'columns'},
  {id:'reviews',name:'검수함',icon:'checkcircle'},
  {id:'memory',name:'업무 기록',icon:'history'},
  {id:'workflow',name:'사용 흐름',icon:'sparkles'}
];
const STATUS = {todo:'할 일',working:'작업 중',review:'검수 요청',waiting:'대기',done:'완료'};
const STORAGE_KEY = 'mango-ai-workspace:mango-preview:v1';
const seed = window.MANGO_SEED;
const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon = name => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[name]||ICONS.file)+'</svg>';
const clone = value => JSON.parse(JSON.stringify(value));
let saved = null;
let storageAvailable = true;
try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem('mango-ai-workspace:chief-preview:v1')); } catch (_) { storageAvailable = false; }
if (!saved || saved.schema !== 1 || !Array.isArray(saved.tasks)) saved = {schema:1,tasks:clone(seed.tasks),activity:clone(seed.activity),memories:clone(seed.memories)};
const state = Object.assign(saved,{view:NAV.some(n=>n.id===location.hash.slice(1))?location.hash.slice(1):'dashboard',project:'all',filter:'all',search:'',memorySearch:'',memoryFilter:'all',selected:null,detailTab:'artifacts',docIndex:0,requestMode:null});
const project = id => seed.projects.find(p=>p.id===id)||seed.projects[0];
const task = id => state.tasks.find(t=>t.id===id);
const count = status => state.tasks.filter(t=>t.status===status).length;
const projectTag = id => '<span class="project-tag"><i class="project-square" style="background:'+project(id).color+'"></i>'+esc(project(id).name)+'</span>';
const pill = status => '<span class="pill '+esc(status)+'">'+esc(STATUS[status]||status)+'</span>';
const owner = t => '<span class="owner"><span class="owner-avatar">'+esc(t.owner.slice(0,1))+'</span>'+esc(t.owner)+'</span>';
function paintIcons(root=document) {root.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));}
function persist() {
  try {
    localStorage.setItem(STORAGE_KEY,JSON.stringify({schema:1,tasks:state.tasks,activity:state.activity,memories:state.memories}));
    storageAvailable=true;
  } catch (_) {storageAvailable=false;}
  document.getElementById('save-state').textContent=storageAvailable?'이 브라우저에 시안 저장 · 한국 시간':'브라우저 저장 불가 · 이 화면에서만 유지';
}
let toastTimer;
function toast(message) {
  clearTimeout(toastTimer); const el=document.getElementById('toast');el.textContent=message;el.classList.add('show');
  toastTimer=setTimeout(()=>el.classList.remove('show'),4500);
}
function now() {
  const d=new Date(), parts=new Intl.DateTimeFormat('ko-KR',{timeZone:'Asia/Seoul',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(d);
  const pick=type=>parts.find(p=>p.type===type).value;
  return {time:pick('hour')+':'+pick('minute'),full:pick('month')+'.'+pick('day')+' '+pick('hour')+':'+pick('minute')};
}
function logActivity(t,title,detail) {state.activity.unshift({time:now().time,title,detail:'시안 · '+detail,taskId:t.id});state.activity=state.activity.slice(0,50);}
function navigate(view,projectId) {
  state.view=view;state.search='';state.filter='all';
  state.project=projectId||'all';
  history.replaceState(null,'','#'+view);render();
  window.scrollTo({top:0,behavior:'instant'});
}
function renderNav() {
  document.getElementById('main-nav').innerHTML=NAV.map(n=>'<button class="nav-button '+(state.view===n.id?'active':'')+'" data-view="'+n.id+'" '+(state.view===n.id?'aria-current="page"':'')+'>'+icon(n.icon)+'<span>'+n.name+'</span>'+(n.id==='reviews'&&count('review')?'<span class="nav-count">'+count('review')+'</span>':'')+'</button>').join('');
  document.getElementById('mobile-nav').innerHTML=NAV.map(n=>'<button class="'+(state.view===n.id?'active':'')+'" data-view="'+n.id+'" '+(state.view===n.id?'aria-current="page"':'')+'>'+icon(n.icon)+n.name+'</button>').join('');
  document.getElementById('project-nav').innerHTML=seed.projects.map(p=>'<button class="project-link '+(state.project===p.id?'active':'')+'" data-project="'+p.id+'"><i class="project-square" style="background:'+p.color+'"></i>'+p.name+'</button>').join('');
  document.getElementById('breadcrumb-current').textContent=NAV.find(n=>n.id===state.view).name;
}
function heading(title,description,action) {
  return '<div class="page-heading"><div><div class="eyebrow">MANGO AI WORKSPACE</div><h1>'+title+'</h1><p>'+description+'</p></div>'+(action||'<span class="heading-side">'+icon('calendar')+'2026.12.19 · 예시 데이터</span>')+'</div>';
}
function projectOptions(selected='travel',all=false) {
  return (all?'<option value="all">모든 프로젝트</option>':'')+seed.projects.map(p=>'<option value="'+p.id+'" '+(p.id===selected?'selected':'')+'>'+p.name+'</option>').join('');
}
function composer() {
  return '<form id="mango-form" class="composer"><div class="composer-top"><span class="mango-mark">'+icon('sparkles')+'</span><div><h2>Mango, 오늘은 무엇을 할까요?</h2><p>목표를 알려주세요. 관련 이력부터 기획 산출물까지 이어지는 업무를 만듭니다.</p></div></div><label class="sr-only" for="mango-instruction">Mango에게 업무 지시</label><textarea id="mango-instruction" name="instruction" rows="2" maxlength="1500" required placeholder="예: 알림톡 인터뷰를 분석하고, 개선 요구사항과 스토리보드 초안을 준비해줘."></textarea><div class="composer-bottom"><div class="composer-tools"><select name="project" aria-label="지시할 프로젝트">'+projectOptions()+'</select><span class="composer-hint">시안에서는 ‘할 일’ 카드가 생성돼요.</span></div><button type="submit" class="btn btn-primary">'+icon('sparkles')+'업무 지시</button></div><button type="button" class="example-button" data-action="example">'+icon('plus')+'예시 지시문 넣어보기</button></form>';
}
function metric(label,status,type,unit) {
  return '<button class="metric" data-metric="'+status+'"><div><span class="metric-label">'+label+'</span><div class="metric-num"><strong>'+String(count(status)).padStart(2,'0')+'</strong><span>'+unit+'</span></div></div><span class="metric-icon '+(type||'')+'">'+icon(status==='review'?'checkcircle':status==='waiting'?'message':status==='working'?'columns':'check')+'</span></button>';
}
function reviewCard(t) {
  return '<article class="review-card"><div class="card-top">'+projectTag(t.project)+pill('review')+'</div><h3><button class="plain-title" data-task="'+t.id+'">'+esc(t.title)+'</button></h3><p class="card-desc">'+esc(t.next)+'</p><div class="artifact-chips"><span class="artifact-chip">'+icon('file')+'MD '+t.docs.length+'개</span>'+(t.figma?'<span class="artifact-chip">'+icon('figma')+'스토리보드 '+esc(t.figma.version)+'</span>':'')+'<span class="artifact-chip">'+icon('history')+'변경점 '+t.changes.length+'개</span></div><div class="card-bottom">'+owner(t)+'<button class="btn btn-soft btn-small" data-task="'+t.id+'" data-open-tab="artifacts">검수하기</button></div></article>';
}
function emptyState(title,description) {return '<div class="empty-state">'+icon('checkcircle')+'<h3>'+title+'</h3><p>'+description+'</p></div>';}
function dashboard() {
  const reviews=state.tasks.filter(t=>t.status==='review'), waiting=state.tasks.find(t=>t.status==='waiting');
  return heading('오늘의 기획 업무','검수할 산출물 <strong>'+reviews.length+'건</strong>과 답변이 필요한 업무 <strong>'+count('waiting')+'건</strong>이 있어요.')+composer()+
    '<div class="metrics">'+metric('내 검수 요청','review','','건')+metric('내 답변 필요','waiting','amber','건')+metric('진행 중인 업무','working','blue','건')+metric('기획 완료','done','green','건')+'</div>'+
    '<section><div class="section-heading"><div><h2>내 확인을 기다리고 있어요 <span class="count-text">'+reviews.length+'</span></h2><p>기획안과 스토리보드를 확인하고 다음 단계를 결정하세요.</p></div><button class="section-link" data-view="reviews">검수함 전체 보기</button></div><div class="review-grid">'+(reviews.length?reviews.slice(0,2).map(reviewCard).join(''):emptyState('검수를 모두 마쳤어요','완료한 기획안은 업무 보드에서 다시 확인할 수 있어요.'))+'</div></section>'+
    (waiting?'<div class="awaiting-panel"><div><h3>'+icon('message')+'Mango가 정책 방향을 물어봤어요</h3><p>'+esc(waiting.waitingQuestion||waiting.next)+'</p></div><button class="btn btn-secondary btn-small" data-task="'+waiting.id+'" data-open-tab="summary">답변하기</button></div>':'')+
    '<div class="bottom-grid"><section class="panel"><div class="section-heading"><h2>진행 중인 업무</h2><button class="section-link" data-view="board">보드에서 보기</button></div>'+state.tasks.filter(t=>t.status==='working').slice(0,3).map(t=>'<button class="progress-row" data-task="'+t.id+'" data-open-tab="summary"><span class="role-icon">'+icon(t.owner==='스토리보드 담당'?'figma':t.owner==='분석 담당'?'search':'file')+'</span><div><strong>'+esc(t.title)+'</strong><small>'+esc(t.owner)+' · '+esc(project(t.project).name)+'</small></div><span class="progress-state">초안 작업</span></button>').join('')+'</section><section class="panel"><div class="section-heading"><h2>Mango의 업무 소식</h2><span class="compact-badge">예시 이력</span></div>'+activityRows(state.activity.slice(0,3))+'</section></div>';
}
function activityRows(items) {
  return items.map(a=>'<div class="activity-row"><span class="activity-time">'+esc(a.time)+'</span><div class="activity-content"><button data-task="'+a.taskId+'" data-open-tab="history"><strong>'+esc(a.title)+'</strong><p>'+esc(a.detail)+'</p></button></div></div>').join('');
}
function filterTasks() {
  return state.tasks.filter(t=>(state.project==='all'||t.project===state.project)&&
    (state.filter==='all'||(state.filter==='attention'?['review','waiting'].includes(t.status):t.status===state.filter))&&
    (!state.search||(t.title+' '+project(t.project).name+' '+t.owner).toLowerCase().includes(state.search.toLowerCase())));
}
function taskCard(t) {
  return '<button class="task-card" data-task="'+t.id+'" data-open-tab="'+(t.status==='review'?'artifacts':'summary')+'">'+projectTag(t.project)+'<h3>'+esc(t.title)+'</h3>'+
    (t.priority==='높음'?'<span class="pill high">높음</span>':'<span class="compact-badge">우선순위 · 보통</span>')+
    '<p class="task-next">'+esc(t.next)+'</p>'+
    '<div class="card-file-line">'+(t.docs.length?'<span>'+icon('file')+t.docs.length+'</span>':'<span>'+icon('file')+'산출물 준비 전</span>')+(t.figma?'<span>'+icon('figma')+'Figma</span>':'')+(t.status==='done'?'<span>'+icon('check')+'기획 승인</span>':'')+'</div>'+
    '<div class="card-bottom">'+owner(t)+'<span class="due">'+esc(t.due)+'</span></div></button>';
}
function boardColumns() {
  const filtered=filterTasks();
  return '<div class="kanban">'+Object.keys(STATUS).map(s=>'<section class="kanban-column '+s+'"><div class="kanban-head"><h2 class="kanban-title"><i class="status-line"></i>'+STATUS[s]+'<span class="column-count">'+filtered.filter(t=>t.status===s).length+'</span></h2>'+icon(s==='done'?'check':s==='review'?'checkcircle':s==='waiting'?'clock':'columns')+'</div>'+filtered.filter(t=>t.status===s).map(taskCard).join('')+(filtered.some(t=>t.status===s)?'':'<div class="empty-column">표시할 업무가 없어요</div>')+'</section>').join('')+'</div>';
}
function board() {
  return heading(state.project==='all'?'업무 보드':esc(project(state.project).name),'담당 AI의 작업과 내 검수를 하나의 흐름으로 확인하세요.','<button class="btn btn-primary" data-action="open-command">'+icon('plus')+'새 업무 지시</button>')+
    '<div class="filter-toolbar"><div class="filter-tabs" aria-label="업무 상태 필터">'+[['all','전체 업무'],['attention','내 확인 필요'],['working','작업 중'],['done','완료']].map(f=>'<button class="filter-tab '+(state.filter===f[0]?'active':'')+'" data-filter="'+f[0]+'" aria-pressed="'+(state.filter===f[0])+'">'+f[1]+'</button>').join('')+'</div><div class="toolbar-end"><select id="project-filter" aria-label="프로젝트 필터">'+projectOptions(state.project,true)+'</select><label class="input-search">'+icon('search')+'<input id="board-search" type="search" placeholder="업무 검색" value="'+esc(state.search)+'" aria-label="업무 검색"></label></div></div>'+
    '<div id="board-content" class="board-scroll">'+boardColumns()+'</div><p class="board-legend">'+icon('info')+'완료는 기획 산출물 승인과 개발 전달 준비 완료를 뜻합니다. 모든 진행 상태는 예시입니다.</p>';
}
function reviews() {
  const items=state.tasks.filter(t=>t.status==='review');
  return '<div class="review-page">'+heading('검수함','지금 확인할 기획안 <strong>'+items.length+'건</strong> · 문서와 화면을 한 묶음으로 검수합니다.')+
    '<div class="memory-intro"><span class="memory-icon">'+icon('checkcircle')+'</span><div><h2>결과가 준비되면, 내 차례가 됩니다.</h2><p>변경점과 검토 의견을 확인하세요. 승인한 문서·화면 버전은 업무 이력에 남습니다.</p></div></div><div class="review-grid">'+(items.length?items.map(reviewCard).join(''):emptyState('지금 검수할 기획안이 없어요','업무 보드에서 진행 중인 작업과 승인한 기획안을 확인하세요.'))+'</div></div>';
}
function memoryEntries() {
  let items=[];
  if(state.memoryFilter!=='docs') items=items.concat(state.memories.map(m=>({...m,type:'memory'})));
  if(state.memoryFilter!=='decisions') items=items.concat(state.tasks.flatMap(t=>t.docs.map((d,i)=>({id:t.id+'-'+i,type:'doc',title:d.name,project:t.project,kind:t.status==='done'?'승인된 산출물':t.status==='review'?'검수 중인 산출물':'작업 중인 산출물',summary:t.title+' · '+d.version,source:'projects/'+t.project+'/tasks/'+t.id+'/'+d.name,taskId:t.id,docIndex:i}))));
  const q=state.memorySearch.trim().toLowerCase();
  return items.filter(m=>(state.project==='all'||m.project===state.project)&&(!q||(m.title+' '+m.summary+' '+m.source+' '+project(m.project).name).toLowerCase().includes(q)));
}
function memoryResults() {
  const items=memoryEntries();
  return items.length?items.map(m=>'<button class="memory-item" data-task="'+m.taskId+'" data-open-tab="'+(m.type==='doc'?'artifacts':'history')+'" '+(m.type==='doc'?'data-doc-index="'+m.docIndex+'"':'')+'><span class="memory-file-icon">'+(m.type==='doc'?'MD':icon(m.kind==='반려된 안'?'history':'brain'))+'</span><div class="memory-body"><div class="memory-meta">'+projectTag(m.project)+'<span class="decision-badge '+(m.kind==='반려된 안'?'rejected':'')+'">'+esc(m.kind)+'</span></div><h3>'+esc(m.title)+'</h3><p>'+esc(m.summary)+'</p><div class="memory-source">'+esc(m.source)+'</div></div></button>').join(''):'<div class="search-empty">검색 결과가 없어요. 다른 단어나 프로젝트로 찾아보세요.</div>';
}
function memory() {
  return heading('업무 기록','이전에 무엇을 정했고, 왜 바꿨는지. 다음 기획의 맥락이 여기에 쌓입니다.','<button class="btn btn-secondary" data-action="export">'+icon('download')+'기록 MD 내려받기</button>')+
    '<div class="memory-intro"><span class="memory-icon">'+icon('brain')+'</span><div><h2>기억을 찾아 쓰는 기획 워크스페이스</h2><p>승인한 결정, 반려된 안, 이전 문서를 출처와 함께 확인합니다. 아래 검색은 시안의 예시 기록을 대상으로 해요.</p></div></div>'+
    '<label class="large-search" style="display:block">'+icon('search')+'<input id="memory-search" class="memory-search" type="search" aria-label="업무 기록 검색" placeholder="예: 통계, 중복 요청, 검수 승인" value="'+esc(state.memorySearch)+'"></label>'+
    '<div class="filter-toolbar"><div class="filter-tabs">'+[['all','전체 기록'],['decisions','결정과 이유'],['docs','MD 산출물']].map(f=>'<button class="filter-tab '+(state.memoryFilter===f[0]?'active':'')+'" data-memory-filter="'+f[0]+'" aria-pressed="'+(state.memoryFilter===f[0])+'">'+f[1]+'</button>').join('')+'</div><select id="memory-project" aria-label="기록 프로젝트 필터">'+projectOptions(state.project,true)+'</select></div>'+
    '<div class="memory-list" id="memory-results">'+memoryResults()+'</div>';
}
function workflow() {
  const steps = [
    {number:'01',title:'요청과 이전 맥락 확인',role:'Mango',tool:'service-planning-mango',body:'목표, 범위, 완료 조건을 정리하고 이전 결정과 관련 문서를 찾아 읽습니다. 기존 프로젝트가 있으면 같은 업무 맥락을 이어갑니다.',output:'업무 카드 · 작업 지시서 · 참고 자료 목록'},
    {number:'02',title:'자료 분석과 기획안 작성',role:'분석 담당 · 기획 담당',tool:'Mango + 필요할 때 into',body:'자료의 사실과 미확인 사항을 구분한 뒤 요구사항, 정책, 예외와 화면 동작을 MD로 작성합니다. into는 자료를 이해하기 쉽게 설명하는 단계에 사용합니다.',output:'분석.md · 요구사항.md · 정책과 예외.md'},
    {number:'03',title:'기존 Figma에 화면 반영',role:'스토리보드 담당',tool:'이미 설치된 Figma 스킬',body:'대상 파일과 프레임, 수정 범위를 확인합니다. 기존 양식과 컴포넌트를 활용하고 화면 ID를 요구사항에 연결합니다.',output:'편집 가능한 화면 · Figma 링크와 검수 시점 기록'},
    {number:'04',title:'문서와 화면의 정합성 검토',role:'검토 담당 → Mango',tool:'service-planning-mango',body:'정책 충돌, 빠진 상태, 안내 문구와 권한·예외를 점검합니다. 제출할 문서와 Figma 버전을 한 검수 묶음으로 정리합니다.',output:'검토 의견.md · 검수 묶음.md · 변경 요약'},
    {number:'05',title:'사용자가 승인하거나 수정 요청',role:'나 → Mango',tool:'검수 요청 → 완료 / 작업 중',body:'정책 판단이 필요한 질문에 답하고 산출물을 확인합니다. 수정은 같은 업무에서 이어가고, 승인은 확인한 문서와 화면 버전에만 적용합니다.',output:'승인 기록 또는 수정 요청 · 다음 행동'},
    {number:'06',title:'결정과 산출물을 다음 업무에 연결',role:'Mango',tool:'업무 폴더 · MD 이력',body:'초안, 수정본, 승인본과 결정 이유를 남깁니다. 프로젝트의 최신 맥락을 갱신하고 다음 업무를 시작할 때 관련 기록을 다시 찾습니다.',output:'최신 맥락 · 업무 이력 · 개발 전달 준비 자료'}
  ];
  return heading('Mango와 일하는 순서','나는 목표와 판단을 전달하고, Mango가 기획 산출물과 검수까지의 흐름을 관리합니다.', '<button class="btn btn-primary" data-action="workflow-example">'+icon('play')+'지시 흐름 체험</button>')+
    '<div class="workflow-callout"><span class="mango-mark">'+icon('sparkles')+'</span><div><span class="workflow-kicker">이렇게 요청해 보세요</span><p>“고객 안내 인터뷰를 분석하고 요구사항과 예외 정책을 정리해줘. 기존 Figma 스토리보드에 반영한 뒤 검수 요청으로 올려줘.”</p><small>실제 사용은 설치된 Mango 스킬에 지시합니다. 이 시안에서는 카드 생성과 검수 화면을 체험합니다.</small></div></div>'+
    '<div class="workflow-layout"><section class="workflow-steps" aria-label="기획 업무 처리 순서">'+steps.map(s=>'<article class="workflow-step"><div class="step-number">'+s.number+'</div><div class="step-content"><div class="step-meta"><span>'+s.role+'</span><span class="step-tool">'+s.tool+'</span></div><h2>'+s.title+'</h2><p>'+s.body+'</p><div class="step-output">'+icon('file')+'<span>'+s.output+'</span></div></div></article>').join('')+'</section>'+
    '<aside class="workflow-aside"><section class="workflow-note"><h2>'+icon('users')+'내가 확인하는 순간</h2><ul><li><strong>방향 정하기</strong><span>목표, 범위, 우선순위와 완료 조건</span></li><li><strong>판단하기</strong><span>자료로 확정할 수 없는 정책과 선택</span></li><li><strong>검수하기</strong><span>결과물 승인 또는 수정 요청</span></li></ul><p>작은 업무에는 필요한 역할만 사용합니다. 새 담당자마다 지시를 반복하지 않습니다.</p></section>'+
    '<section class="workflow-note"><h2>'+icon('checkcircle')+'기획 업무의 완료</h2><p><strong>산출물 검수 승인 + 개발 전달 준비 완료</strong></p><p>AI 실행 종료와 보고 확인은 사용자 승인을 대신하지 않습니다.</p><button class="btn btn-soft" data-view="reviews">검수함에서 체험하기</button></section>'+
    '<section class="workflow-note"><h2>'+icon('files')+'스킬 추가 원칙</h2><p>사용 시점, 입력 자료, 처리 순서, 산출물·저장 위치, 검수 시점과 완료 기준을 함께 정합니다.</p><div class="workflow-source"><strong>Superpowers · ECC</strong><span>현재는 출처를 보관하고 기획에 필요한 항목만 선택 검토합니다. 이 시안에서 실행하지 않습니다.</span></div></section></aside></div>'+
    '<p class="board-legend">'+icon('info')+'이 흐름은 목표 사용 방식입니다. 실제 담당 AI 실행, Figma 편집과 폴더 저장은 사용할 환경의 도구와 권한을 확인한 뒤 수행합니다.</p>';
}
function render() {
  renderNav();const main=document.getElementById('main');
  main.innerHTML='<div class="view-enter">'+({dashboard,board,reviews,memory,workflow}[state.view])()+'</div>';
  paintIcons();document.getElementById('save-state').textContent=storageAvailable?'이 브라우저에 시안 저장 · 한국 시간':'브라우저 저장 불가 · 이 화면에서만 유지';
}
function formatInline(text) {
  return esc(text).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>');
}
function markdown(text) {
  const lines=String(text).split('\n');let result='',list=false;
  function closeList(){if(list){result+='</ul>';list=false;}}
  for(let i=0;i<lines.length;i++){
    const line=lines[i].trim();
    if(/^[-*] /.test(line)){if(!list){result+='<ul>';list=true;}result+='<li>'+formatInline(line.slice(2))+'</li>';continue;}
    closeList();
    if(!line)continue;
    const h=line.match(/^(#{1,3})\s+(.*)/);
    if(h){result+='<h'+h[1].length+'>'+formatInline(h[2])+'</h'+h[1].length+'>';continue;}
    if(line.startsWith('> ')){result+='<blockquote>'+formatInline(line.slice(2))+'</blockquote>';continue;}
    if(line.startsWith('|')){
      const rows=[];while(i<lines.length&&lines[i].trim().startsWith('|')){rows.push(lines[i].trim());i++;}i--;
      result+='<table>';let head=true;
      for(const row of rows){if(/^[\s|:\-]+$/.test(row))continue;const cells=row.replace(/^\||\|$/g,'').split('|');result+='<tr>'+cells.map(c=>'<'+(head?'th':'td')+'>'+formatInline(c.trim())+'</'+(head?'th':'td')+'>').join('')+'</tr>';head=false;}
      result+='</table>';continue;
    }
    result+='<p>'+formatInline(line)+'</p>';
  }closeList();return result;
}
function openTask(id,tab,index) {
  const t=task(id);if(!t)return;
  state.selected=id;state.detailTab=tab||(t.status==='review'?'artifacts':'summary');state.docIndex=Number(index)||0;state.requestMode=null;
  renderTask();
  const dlg=document.getElementById('task-dialog');if(!dlg.open)dlg.showModal();
}
function bundle(t) {return t.docs.map(d=>d.name+' '+d.version).concat(t.figma?[t.figma.name+' '+t.figma.version]:[]).join(' · ');}
function taskSummary(t) {
  return '<div class="summary-pane"><h3>이번 업무의 목적</h3><p>'+esc(t.summary)+'</p><div class="summary-next"><small>다음 행동</small><p>'+esc(t.next)+'</p></div><h3>기획 검토 항목</h3><ul class="checklist">'+t.checklist.map(c=>'<li class="'+(!c.done?'unchecked':'')+'">'+icon(c.done?'checkcircle':'circle')+esc(c.text)+'</li>').join('')+'</ul><h3>예시 AI 실행 상태</h3><p>'+esc(t.run)+' <small>· 실제 에이전트는 연결되지 않았습니다.</small></p>'+
    (t.status==='waiting'?'<form id="answer-form" class="question-box"><h3>내 답변이 필요한 질문</h3><p>'+esc(t.waitingQuestion||t.next)+'</p><textarea name="answer" required maxlength="1500" placeholder="선택한 방향과 이유를 알려주세요." aria-label="Mango에게 정책 방향 답변"></textarea><button class="btn btn-secondary" type="submit">답변 남기기</button></form>':'')+'</div>';
}
function artifactView(t) {
  if(!t.docs.length&&!t.figma)return '<div class="summary-pane">'+emptyState('아직 산출물이 없어요','실제 시스템에서는 Mango가 업무를 배정하고 작성된 MD와 Figma를 여기에 연결합니다.')+'</div>';
  const d=t.docs[state.docIndex],isFigma=state.docIndex>=t.docs.length&&t.figma;
  return '<div class="artifact-layout"><aside class="artifact-list" aria-label="산출물 목록"><div class="artifact-label">이번 검수 묶음 · '+(t.docs.length+(t.figma?1:0))+'</div>'+
    t.docs.map((a,i)=>'<button class="artifact-item '+(state.docIndex===i?'active':'')+'" data-document="'+i+'">'+icon('file')+'<span><strong>'+esc(a.name)+'</strong><small>'+esc(a.version)+' · Markdown</small></span></button>').join('')+
    (t.figma?'<button class="artifact-item '+(isFigma?'active':'')+'" data-document="'+t.docs.length+'">'+icon('figma')+'<span><strong>'+esc(t.figma.name)+'</strong><small>'+esc(t.figma.version)+' · 스토리보드 예시</small></span></button>':'')+
    '<div class="artifact-path"><strong>자동 분류될 위치 · 예시</strong>projects / '+esc(t.project)+' / tasks / '+esc(t.id)+'<br><br>이 HTML은 실제 업무 폴더에 접근하지 않습니다.</div></aside><div class="document-pane">'+
    (isFigma?figmaView(t):'<div class="doc-toolbar"><span>'+icon('file')+esc(d.name)+' <span class="pill '+(t.status==='done'?'done':'review')+'">'+esc(d.version)+'</span></span><button class="text-button" data-action="download-doc">MD 내려받기</button></div><article class="doc-content">'+markdown(d.body)+'</article>')+'</div></div>';
}
function figmaView(t) {
  const f=t.figma;
  return '<div class="doc-toolbar"><span>'+icon('figma')+'스토리보드 예시 · '+esc(f.version)+'</span><span class="pill todo">Figma 미연결</span></div><div class="figma-preview-title">'+esc(f.name)+'</div>'+
    '<div class="storyboard"><div class="mini-screen"><div class="mini-top"><i></i><i></i><i></i></div><div class="mini-content"><div class="mini-kicker">'+esc(project(t.project).name)+' · 화면 구성 예시</div><h3>'+esc(f.name)+'</h3>'+f.screens.map((s,i)=>'<div class="mini-card"><strong>'+esc(s)+'</strong><p>'+['주요 정보와 사용자 행동을 보여줍니다.','정책과 화면 동작을 함께 정의합니다.','비어 있는 값과 예외 상황을 구분합니다.'][i%3]+'</p>'+(i===0?'<span class="mini-pill">확인 가능한 정보</span>':'')+'</div>').join('')+'<div class="mini-cta">확인</div></div></div><div class="annotations"><div class="annotation"><strong>화면 설명</strong>요구사항과 연결되는 화면 ID, 구성 요소, 동작을 함께 관리합니다.</div><div class="annotation"><strong>정책과 예외</strong>권한 차이, 빈 화면, 오류 상황을 필요한 범위에서 정의합니다.</div><div class="annotation"><strong>변경 버전</strong>승인 시 확인한 문서와 화면 버전을 한 묶음으로 기록합니다.</div></div></div><p class="storyboard-note">인터페이스 설명을 위해 만든 화면입니다. 실제 Figma 파일이나 프레임을 불러온 결과가 아닙니다.</p>';
}
function requestForm() {
  const revision=state.requestMode==='revision';
  return '<form class="request-form" id="revision-form"><label for="revision-text">'+(revision?'어떤 부분을 수정할까요?':'Mango에게 추가로 전달할 내용을 적어주세요.')+'</label><textarea name="message" id="revision-text" required maxlength="2000" placeholder="'+(revision?'예: 발송 실패 시 안내 문구와 재시도 조건을 추가해줘.':'업무에 참고할 조건이나 우선순위를 알려주세요.')+'"></textarea><div class="form-bottom"><p>'+(revision?'같은 업무 카드에 요청과 이전 산출물을 남깁니다.':'추가 지시는 현재 업무의 이력에 기록됩니다.')+'</p><div class="dialog-actions"><button class="btn btn-quiet btn-small" type="button" data-action="cancel-request">취소</button><button class="btn btn-primary btn-small" type="submit">'+(revision?'수정 요청 보내기':'지시 기록하기')+'</button></div></div></form>';
}
function renderTask() {
  const t=task(state.selected);if(!t)return;
  if(state.docIndex>t.docs.length||(!t.figma&&state.docIndex>=t.docs.length))state.docIndex=0;
  const content=state.detailTab==='summary'?taskSummary(t):state.detailTab==='artifacts'?artifactView(t):state.detailTab==='changes'?'<div class="diff-pane"><p class="diff-intro">이번 버전에서 달라진 내용입니다. 이 시안에서는 변경 요약을 제공하며, 실제 파일 간 자동 diff는 이 HTML에 연결되어 있지 않습니다.</p>'+t.changes.map(c=>'<div class="diff-row">'+icon('plus')+'<span>'+esc(c)+'</span></div>').join('')+'</div>':'<div class="history-pane">'+t.history.map(h=>'<div class="history-item"><time>'+esc(h.time)+'</time><div>'+esc(h.text)+'</div></div>').join('')+'</div>';
  document.getElementById('task-dialog').innerHTML='<div class="task-dialog-head"><div class="dialog-topline"><div>'+projectTag(t.project)+'<span class="task-id">'+esc(t.id)+'</span></div><button class="dialog-close" data-action="close-task" aria-label="업무 상세 닫기">'+icon('close')+'</button></div><div class="task-title-row"><h2 id="task-heading">'+esc(t.title)+'</h2>'+pill(t.status)+'</div><div class="task-meta"><span>'+icon('users')+esc(t.owner)+'</span><span>'+icon('calendar')+'기한 '+esc(t.due)+'</span><span>우선순위 '+esc(t.priority)+'</span><span>예시 데이터</span></div></div>'+
    '<div class="dialog-tabs" role="tablist" aria-label="업무 상세">'+[['summary','업무 요약'],['artifacts','산출물'],['changes','변경점'],['history','이력']].map(tab=>'<button class="dialog-tab '+(state.detailTab===tab[0]?'active':'')+'" data-tab="'+tab[0]+'" role="tab" aria-selected="'+(state.detailTab===tab[0])+'">'+tab[1]+'</button>').join('')+'</div>'+
    '<div class="dialog-body" role="tabpanel">'+content+'</div>'+(state.requestMode?requestForm():'')+
    '<div class="dialog-footer"><div class="approval-note"><strong>'+(t.status==='review'?'이번 승인 대상':t.status==='done'?'기획 검수 승인 · 개발 전달 준비 완료':'현재 산출물')+'</strong>'+esc(bundle(t)||'아직 제출된 산출물이 없습니다.')+'</div><div class="dialog-actions">'+
    (t.status==='review'&&!state.requestMode?'<button class="btn btn-secondary" data-action="request">'+icon('reply')+'수정 요청</button><button class="btn btn-primary" data-action="approve">'+icon('check')+'기획 승인</button>':
    !state.requestMode?'<button class="btn btn-secondary" data-action="instruction">'+icon('message')+'추가 지시</button><button class="btn btn-primary" data-action="close-task">확인</button>':'')+'</div></div>';
}
function approveTask() {
  const t=task(state.selected);if(!t||t.status!=='review')return;
  const approvedBundle=bundle(t);t.status='done';t.run='종료';t.next='기획 검수 승인 · 개발 전달 준비 완료';t.progress=100;
  t.history.unshift({time:now().full,text:'시안에서 기획 승인: '+approvedBundle+'. 개발 전달 준비 완료.',kind:'decision'});
  t.approvals=t.approvals||[];t.approvals.push({time:now().full,bundle:approvedBundle});
  state.memories.unshift({id:'MEM-'+Date.now(),title:'기획 승인: '+t.title,project:t.project,kind:'승인된 결정',summary:'시안에서 선택한 산출물 버전을 승인했습니다. 실제 기획 정책이나 업무 승인이 아닙니다.',source:approvedBundle,taskId:t.id});
  logActivity(t,'기획 산출물을 승인했습니다',t.title+' · 완료로 이동');persist();
  document.getElementById('task-dialog').close();render();toast('시안에서 기획 승인했습니다. 완료 열에서 확인할 수 있어요.');
}
function submitRequest(form) {
  const t=task(state.selected),message=new FormData(form).get('message').trim();if(!t||!message)return;
  const revision=state.requestMode==='revision';
  if(revision){t.status='working';t.run='보완 대기 · 예시';t.progress=60;t.next='수정 요청을 반영한 새 버전을 준비할 차례입니다.';}
  t.history.unshift({time:now().full,text:(revision?'시안 수정 요청: ':'시안 추가 지시: ')+message,kind:'decision'});
  logActivity(t,revision?'수정 요청을 기록했습니다':'추가 지시를 기록했습니다',t.title);
  persist();state.requestMode=null;document.getElementById('task-dialog').close();render();
  toast(revision?'같은 카드가 작업 중으로 이동했습니다. 이전 문서와 요청 이력은 유지됩니다.':'추가 지시가 시안의 업무 이력에 기록됐습니다.');
}
function submitAnswer(form) {
  const t=task(state.selected),answer=new FormData(form).get('answer').trim();if(!t||!answer)return;
  t.history.unshift({time:now().full,text:'시안 정책 방향 답변: '+answer,kind:'decision'});
  t.status='todo';t.run='실행 전';t.next='답변을 바탕으로 정책을 보완할 차례입니다.';
  logActivity(t,'정책 방향에 대한 답변 도착',t.title+' · 할 일로 이동');
  persist();document.getElementById('task-dialog').close();render();toast('답변을 기록하고 할 일로 옮겼어요. 실제 에이전트는 실행되지 않습니다.');
}
function addTask(form) {
  const data=new FormData(form),instruction=String(data.get('instruction')||'').trim();if(!instruction)return;
  const p=String(data.get('project')||'travel'),max=state.tasks.reduce((m,t)=>Math.max(m,parseInt(t.id.replace('PLN-',''),10)||0),0);
  const t={id:'PLN-'+String(max+1).padStart(3,'0'),project:p,title:instruction.length>38?instruction.slice(0,38)+'…':instruction,status:'todo',owner:'Mango',priority:'보통',due:'미정',progress:0,run:'실행 전',next:'Mango 연결 후 업무를 나누고 배정할 차례입니다.',summary:instruction,docs:[],figma:null,changes:[],checklist:[{text:'목적과 완료 기준 확인',done:false},{text:'관련 기록 조회와 담당 배정',done:false}],history:[{time:now().full,text:'시안에 새 지시를 기록했습니다. 실제 AI는 실행되지 않았습니다.',kind:'work'}]};
  state.tasks.unshift(t);logActivity(t,'새 업무 지시를 기록했습니다',t.title);persist();
  document.getElementById('command-dialog').close();navigate('board',p);toast(storageAvailable?'시안에 할 일 카드를 만들었어요. 이 브라우저에 저장됩니다.':'할 일 카드를 만들었어요. 브라우저 저장이 불가해 이 화면에서만 유지됩니다.');
}
function openCommand() {
  const d=document.getElementById('command-dialog');
  d.innerHTML='<div class="modal-heading"><h2 id="command-heading">Mango에게 새 업무 지시</h2><button class="dialog-close" data-action="close-command" aria-label="새 업무 지시 닫기">'+icon('close')+'</button></div><p>이 시안에서는 입력한 내용을 업무 카드로 만듭니다. 실제 에이전트 호출과 파일 생성은 실행되지 않습니다.</p><form id="command-form"><textarea name="instruction" required maxlength="1500" placeholder="무엇을 해결하고 싶은지, 어떤 결과물이 필요한지 알려주세요." aria-label="새 업무 지시"></textarea><select name="project" aria-label="새 업무 프로젝트">'+projectOptions(state.project==='all'?'travel':state.project)+'</select><div class="command-submit"><small>요청 내용은 이 브라우저의 시안에만 기록됩니다.</small><button type="submit" class="btn btn-primary">'+icon('sparkles')+'업무 지시</button></div></form>';d.showModal();
}
function settings() {
  const d=document.getElementById('settings-dialog');
  d.innerHTML='<div class="modal-heading"><h2 id="settings-heading">워크스페이스 연결</h2><button class="dialog-close" data-action="close-settings" aria-label="연결 설정 닫기">'+icon('close')+'</button></div><p>이 화면은 구성과 사용 흐름을 확인하는 HTML 시안입니다. 현재 연결 상태를 실제 실행 환경과 구분해 표시합니다.</p>'+
    [['Mango · 업무 총괄','미연결'],['Orca / Claude Code · 담당 AI 실행','미연결'],['기존 Figma 스킬 · 스토리보드','미연결'],['업무 폴더 · MD / 이력 자동 저장','미연결'],['시안 변경사항 · 현재 브라우저',storageAvailable?'저장 가능':'임시 화면']].map(r=>'<div class="connection-row"><strong>'+r[0]+'</strong><span>'+r[1]+'</span></div>').join('')+
    '<div class="setting-foot"><strong>Mango와 함께하는 역할</strong><br>분석 담당 · 기획 담당 · 스토리보드 담당 · 검토 담당<br><br>진행 범위: 업무 분석, 정책과 요구사항, 화면 설계, 기획 검토, 개발 전달 자료 준비.<br>완료 기준: 기획 산출물 검수 승인 및 개발 전달 준비 완료.</div>'+
    '<div class="setting-actions"><button class="btn btn-quiet" data-action="reset">'+icon('refresh')+'시안 초기화</button><button class="btn btn-primary" data-action="close-settings">확인</button></div>';d.showModal();
}
function download(content,name) {
  const url=URL.createObjectURL(new Blob([content],{type:'text/markdown;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function exportRecords() {
  let md='# Mango AI Workspace — Mango 화면 시안 업무 기록\n\n> 예시 데이터와 이 브라우저에서 입력한 시안 변경사항입니다. 실제 AI 실행·Figma 연동·업무 승인 기록이 아닙니다.\n\n';
  for(const t of state.tasks){md+='## '+t.id+' · '+t.title+'\n\n- 프로젝트: '+project(t.project).name+'\n- 상태: '+STATUS[t.status]+'\n- 담당: '+t.owner+'\n- 다음 행동: '+t.next+'\n\n### 요청과 업무 목적\n\n'+t.summary+'\n\n### 산출물\n\n'+(bundle(t)||'아직 없음')+'\n\n### 이력\n\n'+t.history.map(h=>'- '+h.time+' — '+h.text).join('\n')+'\n\n';}
  download(md,'Mango_화면시안_업무기록.md');toast('현재 시안의 업무 기록을 Markdown으로 내려받습니다.');
}
document.addEventListener('click',e=>{
  const target=e.target.closest('button,a[data-view]');if(!target)return;
  if(target.dataset.view){e.preventDefault();navigate(target.dataset.view);return;}
  if(target.dataset.project){navigate('board',target.dataset.project);return;}
  if(target.dataset.task){openTask(target.dataset.task,target.dataset.openTab,target.dataset.docIndex);return;}
  if(target.dataset.metric){
    if(target.dataset.metric==='review'){navigate('reviews');return;}
    navigate('board');state.filter=target.dataset.metric;render();return;
  }
  if(target.dataset.filter){state.filter=target.dataset.filter;render();return;}
  if(target.dataset.memoryFilter){state.memoryFilter=target.dataset.memoryFilter;render();document.getElementById('memory-search').value=state.memorySearch;return;}
  if(target.dataset.tab){state.detailTab=target.dataset.tab;state.requestMode=null;renderTask();return;}
  if(target.dataset.document!==undefined){state.docIndex=Number(target.dataset.document);renderTask();return;}
  const action=target.dataset.action;
  if(action==='workflow-example'){openCommand();const field=document.querySelector('#command-form textarea');field.value='고객 안내 인터뷰를 분석하고 요구사항과 예외 정책을 정리해줘. 기존 Figma 스토리보드에 반영한 뒤 검수 요청으로 올려줘.';field.focus();}
  else if(action==='settings')settings();
  else if(action==='close-settings')document.getElementById('settings-dialog').close();
  else if(action==='open-command')openCommand();
  else if(action==='close-command')document.getElementById('command-dialog').close();
  else if(action==='close-task')document.getElementById('task-dialog').close();
  else if(action==='approve')approveTask();
  else if(action==='request'||action==='instruction'){state.requestMode=action==='request'?'revision':'instruction';renderTask();document.getElementById('revision-text').focus();}
  else if(action==='cancel-request'){state.requestMode=null;renderTask();}
  else if(action==='example'){
    const field=document.getElementById('mango-instruction');field.value='여행준비 알림톡의 인터뷰 내용을 분석하고 개선 요구사항과 예외 정책을 정리해줘. 기존 Figma 스토리보드에 반영할 초안도 준비해줘.';field.focus();
  }
  else if(action==='download-doc'){
    const t=task(state.selected),d=t&&t.docs[state.docIndex];if(d)download(d.body+'\n',d.name);
  }
  else if(action==='export')exportRecords();
  else if(action==='search'){navigate('memory');document.getElementById('memory-search').focus();}
  else if(action==='reset'){
    state.tasks=clone(seed.tasks);state.activity=clone(seed.activity);state.memories=clone(seed.memories);persist();document.getElementById('settings-dialog').close();navigate('dashboard');toast('예시 데이터로 시안을 초기화했습니다.');
  }
});
document.addEventListener('submit',e=>{
  if(['mango-form','command-form','revision-form','answer-form'].includes(e.target.id))e.preventDefault();
  if(e.target.id==='mango-form'||e.target.id==='command-form')addTask(e.target);
  else if(e.target.id==='revision-form')submitRequest(e.target);
  else if(e.target.id==='answer-form')submitAnswer(e.target);
});
document.addEventListener('input',e=>{
  if(e.target.id==='board-search'){state.search=e.target.value;document.getElementById('board-content').innerHTML=boardColumns();}
  if(e.target.id==='memory-search'){state.memorySearch=e.target.value;document.getElementById('memory-results').innerHTML=memoryResults();}
});
document.addEventListener('change',e=>{
  if(e.target.id==='project-filter'){state.project=e.target.value;document.getElementById('board-content').innerHTML=boardColumns();renderNav();}
  if(e.target.id==='memory-project'){state.project=e.target.value;document.getElementById('memory-results').innerHTML=memoryResults();renderNav();}
});
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)&&!document.querySelector('dialog[open]')){e.preventDefault();navigate('memory');document.getElementById('memory-search').focus();}
});
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}}));
window.addEventListener('hashchange',()=>{const v=location.hash.slice(1);if(NAV.some(n=>n.id===v)){state.view=v;render();}});
persist();render();
