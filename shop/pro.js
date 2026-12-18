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
})();
