const meals = [
  {id:'bibimbap',name:'산채 비빔밥',emoji:'🥗',category:'한식',color:'green',tag:'산뜻하고 든든하게',description:'제철 나물로 가볍게 채우는 한 그릇',time:15,ingredients:['나물','고추장','참기름'],reasons:['산뜻한 한 끼','오늘의 밸런스','가벼운 점심']},
  {id:'sushi',name:'연어 포케',emoji:'🍣',category:'일식',color:'pink',tag:'기분까지 산뜻하게',description:'신선한 연어와 아삭한 채소 한 그릇',time:12,ingredients:['연어','쌀','아보카도'],reasons:['가벼운 산책 날','산뜻한 한 끼','빠른 한 그릇']},
  {id:'sundubu',name:'해물 순두부찌개',emoji:'🍲',category:'한식',color:'red',tag:'속까지 든든한 국물',description:'보글보글 따끈하게, 밥 한 공기 뚝딱',time:18,ingredients:['두부','해물','고추'],reasons:['든든한 국물 한 끼','따뜻하게 충전','오늘의 인기 메뉴']},
  {id:'pasta',name:'새우 오일 파스타',emoji:'🍝',category:'양식',color:'yellow',tag:'오일 향이 솔솔',description:'탱글한 새우와 마늘의 기분 좋은 조합',time:20,ingredients:['새우','밀','마늘'],reasons:['기분 전환 한 접시','마늘 향 가득','여유로운 한 끼']},
  {id:'kimbap',name:'참치 김밥과 어묵국',emoji:'🍙',category:'분식',color:'blue',tag:'빠르고 든든하게',description:'익숙해서 더 좋은 따뜻한 조합',time:10,ingredients:['참치','달걀','밀'],reasons:['10분 내 한 끼','빠르고 든든하게','편안한 한 끼']},
  {id:'curry',name:'버터 치킨 카레',emoji:'🍛',category:'아시안',color:'yellow',tag:'부드럽게 기분 충전',description:'은은한 향신료와 고소한 풍미',time:16,ingredients:['닭고기','우유','향신료'],reasons:['부드러운 풍미','기분 전환 한 끼','오늘의 추천']},
  {id:'pho',name:'양지 쌀국수',emoji:'🍜',category:'아시안',color:'green',tag:'개운하고 따뜻하게',description:'맑은 육수로 부담 없이 즐기는 한 그릇',time:14,ingredients:['소고기','쌀','고수'],reasons:['개운한 국물','가벼운 한 끼','빠른 한 그릇']},
  {id:'bulgogi',name:'불고기 덮밥',emoji:'🍱',category:'한식',color:'pink',tag:'달큰하게 힘나는 한 끼',description:'부드러운 불고기를 밥 위에 넉넉히',time:15,ingredients:['소고기','간장','참깨'],reasons:['든든하게 에너지 충전','밥심이 필요한 날','인기 덮밥']},
  {id:'salad',name:'그릴드 치킨 샐러드',emoji:'🥙',category:'샐러드',color:'green',tag:'가볍고 산뜻하게',description:'담백한 닭가슴살과 신선한 채소',time:10,ingredients:['닭고기','채소','견과류'],reasons:['가볍게 리프레시','산뜻한 한 끼','10분 내 도착']},
  {id:'tteokbokki',name:'로제 떡볶이',emoji:'🍲',category:'분식',color:'red',tag:'매콤달콤한 위로',description:'쫄깃한 떡과 부드러운 로제 소스',time:17,ingredients:['쌀','우유','고추'],reasons:['매콤달콤한 한 끼','스트레스 풀리는 맛','오늘의 인기 메뉴']},
  {id:'donburi',name:'가츠동',emoji:'🍛',category:'일식',color:'yellow',tag:'바삭하게 든든하게',description:'갓 튀긴 돈가스와 부드러운 달걀',time:16,ingredients:['돼지고기','달걀','밀'],reasons:['든든한 한 그릇','바삭한 즐거움','인기 한 끼']},
  {id:'tofu',name:'두부 버섯 덮밥',emoji:'🍚',category:'한식',color:'blue',tag:'속 편한 집밥 한 그릇',description:'담백한 두부와 향긋한 버섯의 조화',time:13,ingredients:['두부','버섯','간장'],reasons:['속 편한 한 끼','담백하게 충전','오늘의 밸런스']},
  {id:'pizza',name:'마르게리타 피자',emoji:'🍕',category:'양식',color:'pink',tag:'기분 좋은 클래식',description:'바질과 토마토, 모짜렐라의 조합',time:22,ingredients:['밀','우유','토마토'],reasons:['기분 전환 한 접시','클래식이 당기는 날','나눠 먹기 좋아요']},
  {id:'jeyuk',name:'제육 쌈밥',emoji:'🥘',category:'한식',color:'red',tag:'매콤하게 활력 충전',description:'불향 가득 제육과 싱싱한 쌈 채소',time:18,ingredients:['돼지고기','고추','채소'],reasons:['매콤하게 기운 충전','밥심이 필요한 날','든든한 한 끼']},
  {id:'udon',name:'붓카케 우동',emoji:'🍜',category:'일식',color:'blue',tag:'쫄깃하고 깔끔하게',description:'쫄깃한 면과 시원한 쯔유 한 그릇',time:12,ingredients:['밀','간장','달걀'],reasons:['깔끔한 한 그릇','빠른 점심','가볍게 든든하게']},
  {id:'sandwich',name:'아보카도 샌드위치',emoji:'🥪',category:'브런치',color:'green',tag:'간단하고 산뜻하게',description:'부드러운 아보카도와 달걀의 만남',time:9,ingredients:['밀','아보카도','달걀'],reasons:['10분 내 한 끼','가벼운 점심','산뜻한 한 끼']}
];

const key = 'one-meal-curator-v1';
const blankState = {history:[],excluded:[],includeRecent:false,session:{},rejected:[]};
let state;
try { state = {...blankState,...JSON.parse(localStorage.getItem(key) || '{}')}; } catch { state = {...blankState}; }
state.history = Array.isArray(state.history) ? state.history : [];
state.excluded = Array.isArray(state.excluded) ? state.excluded : [];
state.session = state.session && typeof state.session === 'object' ? state.session : {};
state.rejected = Array.isArray(state.rejected) ? state.rejected : [];
let selectedMeal = null;
let activeSlot = 0;
let toastTimer;
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const persist = () => localStorage.setItem(key, JSON.stringify(state));
const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const recentHistory = () => state.history.filter(entry => Date.now() - new Date(entry.at).getTime() < 3*86400000);
function timeLabel(){const h=new Date().getHours();return h<11?'아침시간':h<15?'점심시간':h<18?'오후 간식 시간':'저녁시간'}
function startPool(){
  const eaten = new Set(recentHistory().map(x=>x.id));
  return meals.filter(m=>!state.excluded.includes(m.category) && !m.ingredients.some(i=>state.excluded.some(x=>ingredientMatches(x,i))) && !state.rejected.includes(m.id) && (state.includeRecent || !eaten.has(m.id)));
}
function ingredientMatches(userValue, ingredient){
  const value=userValue.trim().replace(/\s/g,'').toLowerCase();
  const name=ingredient.replace(/\s/g,'').toLowerCase();
  const aliases={땅콩:['견과류'],견과:['견과류'],땅콩버터:['견과류'],밀가루:['밀'],글루텐:['밀'],조개:['해물'],게:['해물'],계란:['달걀'],유제품:['우유'],유당:['우유'],콩:['두부','간장'],대두:['두부','간장'],깨:['참깨']};
  return value===name || name.includes(value) || (aliases[value]||[]).includes(ingredient);
}
function chooseThree(){
  const pool=startPool();
  const prior=Object.values(state.session).map(m=>m?.id).filter(Boolean);
  const unseen=pool.filter(m=>!prior.includes(m.id));
  const picks=shuffle(unseen.length>=3?unseen:pool).slice(0,3);
  state.session={};picks.forEach((m,i)=>state.session[i]=m);persist();renderMeals();
}
function shuffle(items){const copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy}
function renderMeals(){
  $('#mealGrid').innerHTML=[0,1,2].map((slot)=>{
    const m=state.session[slot] || startPool().find(item=>![0,1,2].some(i=>state.session[i]?.id===item.id));
    if(!m)return `<article class="meal-card empty-card"><div class="meal-title">새 메뉴를 준비 중이에요</div></article>`;
    state.session[slot]=m;
    const reason=m.reasons[(new Date().getDay()+slot)%m.reasons.length];
    return `<article class="meal-card" data-color="${m.color}"><div class="meal-image"><span class="image-label">${m.category}</span><span class="meal-emoji" aria-hidden="true">${m.emoji}</span><span class="image-time">◷ ${m.time}분</span></div><div class="card-content"><span class="reason-tag">✳ ${reason}</span><h3 class="meal-title">${m.name}</h3><p class="meal-description">${m.description}</p></div><div class="card-actions"><button class="choose-button" data-choose="${slot}">이걸로 먹기 <span>→</span></button><button class="swap-button" data-swap="${slot}">다른 메뉴</button></div></article>`;
  }).join('');
  persist();
  $('#mealTime').textContent=timeLabel();
  $('#includeRecent').checked=state.includeRecent;
  $('#recentNote').innerHTML=state.includeRecent?'<span>↻</span> 최근 드신 메뉴도 함께 추천해요.':'<span>✓</span> 최근 3일 동안 드신 메뉴는 잠시 쉬어가요.';
  $('#historyCount').textContent=state.history.length;
}
function openSheet(id){$('#overlay').hidden=false;$(id).hidden=false;document.body.style.overflow='hidden'}
function closeSheets(){ $$('.sheet').forEach(s=>s.hidden=true);$('#overlay').hidden=true;document.body.style.overflow=''; }
function showToast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400)}
function renderIngredients(){ $('#ingredientTags').innerHTML=state.excluded.length?state.excluded.map(item=>`<button class="ingredient-chip" data-remove-ingredient="${escapeHtml(item)}">${escapeHtml(item)} <span>×</span></button>`).join(''):'<span class="empty-label">아직 등록한 재료가 없어요.</span>'; }
function renderHistory(){const items=recentHistory().slice().reverse();$('#historyList').innerHTML=items.length?items.map(entry=>{const m=meals.find(x=>x.id===entry.id);return `<div class="history-item"><span class="history-emoji">${m?.emoji||'🍽️'}</span><div><b>${escapeHtml(entry.name)}</b><small>${new Date(entry.at).toLocaleString('ko-KR',{month:'long',day:'numeric',hour:'numeric',minute:'2-digit'})}</small></div></div>`}).join(''):'<div class="history-empty">아직 기록된 식사가 없어요.<br>마음에 드는 메뉴를 골라보세요!</div>';}

$('#mealGrid').addEventListener('click',e=>{
  const choose=e.target.closest('[data-choose]');
  if(choose){const slot=Number(choose.dataset.choose);selectedMeal=state.session[slot];if(!selectedMeal)return;state.history.push({id:selectedMeal.id,name:selectedMeal.name,at:new Date().toISOString()});state.history=recentHistory();state.rejected=[];persist();$('#chosenMeal').textContent=selectedMeal.name;renderMeals();openSheet('#choiceSheet');return;}
  const swap=e.target.closest('[data-swap]');if(swap){activeSlot=Number(swap.dataset.swap);openSheet('#feedbackSheet');}
});
$('#includeRecent').addEventListener('change',e=>{state.includeRecent=e.target.checked;state.rejected=[];state.session={};persist();chooseThree()});
$('#refreshAll').addEventListener('click',()=>{state.rejected=[];state.session={};chooseThree();showToast('새로운 메뉴 세 가지를 골랐어요')});
$$('[data-reason]').forEach(button=>button.addEventListener('click',()=>{
  const reason=button.dataset.reason;
  if(reason==='어제 먹음'){const current=state.session[activeSlot];if(current){state.history.push({id:current.id,name:current.name,at:new Date().toISOString()});state.history=recentHistory();}}
  const rejected=state.session[activeSlot];if(rejected)state.rejected.push(rejected.id);
  const pool=startPool().filter(item=>![0,1,2].some(i=>i!==activeSlot&&state.session[i]?.id===item.id));
  let candidates=pool;
  if(reason==='기름짐')candidates=pool.filter(m=>['salad','bibimbap','pho','tofu','poke','sandwich','kimbap'].includes(m.id));
  if(reason==='매운 게 당겨요')candidates=pool.filter(m=>['tteokbokki','jeyuk','sundubu'].includes(m.id));
  if(reason==='더 빨리 나오는 메뉴')candidates=pool.filter(m=>m.time<=12);
  if(!candidates.length)candidates=pool;
  if(!candidates.length){state.rejected=[];candidates=startPool().filter(item=>![0,1,2].some(i=>i!==activeSlot&&state.session[i]?.id===item.id));}
  if(candidates.length)state.session[activeSlot]=shuffle(candidates)[0];
  persist();renderMeals();closeSheets();showToast('취향을 반영해 메뉴를 바꿨어요');
}));
$('#settingsOpen').addEventListener('click',()=>{renderIngredients();openSheet('#settingsSheet')});
$('#allergyFromFeedback').addEventListener('click',()=>{closeSheets();renderIngredients();openSheet('#settingsSheet')});
$('#addIngredient').addEventListener('click',()=>{const input=$('#ingredientInput');const value=input.value.trim();if(!value)return;const matched=meals.some(m=>m.category===value||m.ingredients.some(i=>ingredientMatches(value,i)));state.excluded=[...new Set([...state.excluded,value])];input.value='';state.session={};persist();renderIngredients();chooseThree();showToast(matched?'해당 재료와 카테고리를 추천에서 제외했어요':'취향 목록에 저장했어요')});
$('#ingredientInput').addEventListener('keydown',e=>{if(e.key==='Enter')$('#addIngredient').click()});
$('#ingredientTags').addEventListener('click',e=>{const button=e.target.closest('[data-remove-ingredient]');if(!button)return;state.excluded=state.excluded.filter(x=>x!==button.dataset.removeIngredient);persist();renderIngredients();chooseThree()});
$('#historyOpen').addEventListener('click',()=>{renderHistory();openSheet('#historySheet')});
$('#deliveryRoute').addEventListener('click',()=>{if(!selectedMeal)return;const q=encodeURIComponent(selectedMeal.name);window.open(`https://www.baemin.com/search?query=${q}`,'_blank','noopener');showToast('배달앱 검색을 새 창에서 열었어요')});
$('#mapRoute').addEventListener('click',()=>{if(!selectedMeal)return;window.open(`https://map.naver.com/p/search/${encodeURIComponent(selectedMeal.name)}`,'_blank','noopener');showToast('네이버 지도 검색을 새 창에서 열었어요')});
$('#overlay').addEventListener('click',closeSheets);$$('[data-close]').forEach(b=>b.addEventListener('click',closeSheets));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheets()});
if(!state.session || Object.keys(state.session).length<3){state.session={};chooseThree()}else{renderMeals()}
