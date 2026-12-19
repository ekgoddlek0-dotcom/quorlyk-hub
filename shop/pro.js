// 12-19 신사업 3종 시연 무대 — 전후 슬라이더·숫자 세기·체크 순환·쇼츠 분기 순환. 움직임 줄이기 설정이면 멈춘 완성 상태.
(function(){
var still=matchMedia("(prefers-reduced-motion: reduce)").matches;
// 숫자 세기
document.querySelectorAll("[data-count]").forEach(function(el){var n=+el.dataset.count;if(still){el.textContent=n;return}
  var t0=null;function f(t){t0=t0||t;var p=Math.min(1,(t-t0)/900);el.textContent=Math.round(n*p);if(p<1)requestAnimationFrame(f)}setTimeout(function(){requestAnimationFrame(f)},500)});
// 1. 상세 전후 비교
var shot=document.getElementById("dshot");
if(shot){var r=shot.querySelector(".d-range"),set=function(v){shot.style.setProperty("--cut",v+"%");r.value=v;
    document.querySelectorAll("[data-cut]").forEach(function(b){b.setAttribute("aria-pressed",String(+b.dataset.cut===+v))})};
  r.addEventListener("input",function(){set(r.value)});
  document.querySelectorAll("[data-cut]").forEach(function(b){b.addEventListener("click",function(){set(b.dataset.cut)})});
  var rep=document.getElementById("drep");setTimeout(function(){rep&&rep.classList.add("go")},still?0:700);
  if(!still){var seq=[38,15,85,38],i=0,touched=false;r.addEventListener("pointerdown",function(){touched=true});
    var tick=function(){if(touched)return;i=(i+1)%seq.length;shot.style.transition="none";anim(+r.value,seq[i])};
    var anim=function(a,b){var t0=null;function f(t){t0=t0||t;var p=Math.min(1,(t-t0)/900),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;set(Math.round(a+(b-a)*e));if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)};
    setInterval(tick,3200)}}
// 2. 플레이스 체크리스트
var chk=document.querySelectorAll(".l-check li");
if(chk.length){var k=0;if(still){chk.forEach(function(li){li.classList.add("on")})}else{setInterval(function(){
  if(k>=chk.length){chk.forEach(function(li){li.classList.remove("on")});k=0;return}chk[k++].classList.add("on")},650)}}
// 3. 쇼츠 분기
var phs=document.querySelectorAll(".s-ph"),segs=document.querySelectorAll(".s-long .tl b"),wires=document.querySelectorAll(".s-wires path"),lines=document.querySelectorAll(".s-tr .cue");
if(phs.length){var j=0,show=function(n){[phs,segs,wires,lines].forEach(function(L){L.forEach(function(x,i){x.classList.toggle("on",i===n)})})};
  show(0);if(!still)setInterval(function(){j=(j+1)%phs.length;show(j)},3000);
  phs.forEach(function(p,i){p.addEventListener("mouseenter",function(){show(i);j=i})})}
// 가격 칩 → 주문서 구성 미리 고르기 (12-19 kits·report)
document.querySelectorAll("[data-plan]").forEach(function(a){a.addEventListener("click",function(){
  var r=document.querySelector('input[name=plan][value="'+a.dataset.plan+'"]');if(r)r.checked=true})});
var won=function(n){return Math.round(n).toLocaleString("ko-KR")},R=function(x){return x>=0?Math.floor(x+.5):-Math.floor(-x+.5)},id=function(i){return document.getElementById(i)};
// 4. 키트: 엑셀 상품계산 L열과 같은 식 (매입 7,800 · 택배 3,000 · 포장 300, 일반과세)
var kp=id("kp");
if(kp){var ka=id("ka"),rate=.055;
  var calc=function(){var p=+kp.value,ad=+ka.value,fee=R(p*rate),tax=R((p-7800-3000-300)/11),pro=p-fee-tax-7800-3000-300-ad;
    id("kpv").textContent=won(p);id("kav").textContent=won(ad);id("kfee").textContent=won(fee);id("ktax").textContent=won(tax);
    id("kpro").textContent=won(pro);id("kpro").classList.toggle("neg",pro<0);id("kmr").textContent=(pro/p*100).toFixed(1)+"%";id("klim").textContent=won(pro+ad);
    id("krt").textContent=(rate*100).toFixed(1)+"%"};
  [kp,ka].forEach(function(x){x.addEventListener("input",calc)});
  document.querySelectorAll("[data-rate]").forEach(function(b){b.addEventListener("click",function(){rate=+b.dataset.rate;
    document.querySelectorAll("[data-rate]").forEach(function(c){c.setAttribute("aria-pressed",String(c===b))});calc()})});
  calc();
  if(!still){var seq=[19900,24900,15900,19900],q=0,hand=false;[kp,ka].forEach(function(x){x.addEventListener("pointerdown",function(){hand=true})});
    setInterval(function(){if(hand)return;q=(q+1)%seq.length;kp.value=seq[q];calc()},2600)}}
// 5. 리포트: 견본 조건 3개 — 진단리포트.py demo 가 심은 엔진 실제 결과
var rd=id("rdata"),list=id("rlist");
if(rd&&list){var D=JSON.parse(rd.textContent||"[]"),cur=0,wi=0,hand2=false,cls={"가능성 높음":"h","조건 확인 필요":"m"};
  var why=function(i){var it=D[cur].items[i];if(!it)return;wi=i;id("rwn").textContent=it.name;id("rwt").textContent=it.why;id("rww").textContent="신청 · "+it.when;
    list.querySelectorAll("li").forEach(function(li,k){li.classList.toggle("on",k===i)})};
  var show=function(n){cur=n;var d=D[n];if(!d)return;id("rprof").textContent=d.prof;
    ["rh","rm","rl"].forEach(function(x,k){id(x).textContent=d.n[k]});
    list.innerHTML=d.items.map(function(it,i){return '<li data-i="'+i+'"><span class="tg '+cls[it.level]+'">'+it.level+'</span><b>'+it.name+'</b><span class="mn">'+it.money+'</span></li>'}).join("");
    document.querySelectorAll("[data-p]").forEach(function(b){b.setAttribute("aria-pressed",String(+b.dataset.p===n))});why(0)};
  list.addEventListener("click",function(e){var li=e.target.closest("li");if(li){hand2=true;why(+li.dataset.i)}});
  document.querySelectorAll("[data-p]").forEach(function(b){b.addEventListener("click",function(){hand2=true;show(+b.dataset.p)})});
  show(0);
  if(!still)setInterval(function(){if(hand2)return;if(wi+1<Math.min(D[cur].items.length,4))why(wi+1);else show((cur+1)%D.length)},2400)}
})();
