// 쿼릭 공통: 방문·신청 측정(구글 애널리틱스, quorlyk.com 과 같은 태그) + 견본 영상 재생 + 분석표 신청(구글 설문지 '쿼릭 접수함', shop.js 의 BOX·FIELD·oid 를 쓴다)
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-K56ZQ1C8KJ");
document.head.appendChild(Object.assign(document.createElement("script"),{async:true,src:"https://www.googletagmanager.com/gtag/js?id=G-K56ZQ1C8KJ"}));
document.addEventListener("click",function(e){var a=e.target.closest("a,button");if(!a)return;var n=(a.dataset.ev||"").slice(0,40);if(n)gtag("event",n,{label:(a.textContent||"").trim().slice(0,40)});
  if(a.dataset.plan){var r=document.querySelector('#f-lead input[value="'+a.dataset.plan+'"]');if(r)r.checked=true}});
(function(){var vs=document.querySelectorAll("video[data-auto]");if(!vs.length)return;if(matchMedia("(prefers-reduced-motion:reduce)").matches){vs.forEach(function(v){v.controls=true});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.preload="auto";var p=x.target.play();if(p)p.catch(function(){})}else x.target.pause()})},{threshold:.25});vs.forEach(function(v){v.muted=true;io.observe(v)})})();
(function(){var bar=document.querySelector(".q-bar"),h=document.querySelector(".q-hero"),f=document.querySelector("#start");if(!bar||!h)return;var a=true,b=false,set=function(){bar.classList.toggle("on",!a&&!b)};
  new IntersectionObserver(function(e){a=e[0].isIntersecting;set()}).observe(h);if(f)new IntersectionObserver(function(e){b=e[0].isIntersecting;set()}).observe(f)})();
document.querySelectorAll("form[data-lead]").forEach(function(f){
  var began=false;f.addEventListener("input",function(){if(!began){began=true;gtag("event","form_start",{form_id:f.id})}});
  f.addEventListener("submit",function(e){e.preventDefault();var fd=new FormData(f),id=oid(),btn=f.querySelector("button"),mail=(fd.get("이메일")||"").trim(),from=[];
    try{from=JSON.parse(sessionStorage.getItem("from")||"[]")}catch(_){}
    var one=function(v){return String(v||"").replace(/\s+/g," ").trim()},L=["주문번호: "+id,"상품: 대행","구성: "+(one(fd.get("구성"))||"첫 달 체험 상담"),"금액: 0","이름: "+(one(fd.get("이름"))||"사장"),"이메일: "+mail];
    ["연락처","상호","업종","고민","채널"].forEach(function(k){if(one(fd.get(k)))L.push(k+": "+one(fd.get(k)))});
    L.push("결제: 무료","유입: "+(from.concat([f.dataset.lead]).join(" / ")));btn.disabled=true;btn.textContent="보내는 중입니다";
    var d=new URLSearchParams();d.append(FIELD,L.join("\n"));
    fetch(BOX,{method:"POST",mode:"no-cors",body:d}).then(function(){gtag("event","generate_lead",{form_id:f.id});
      var x=document.createElement("div");x.className="q-done";x.setAttribute("role","status");x.innerHTML='<b>신청이 들어왔습니다</b><p class="m"></p><p>기다리시는 동안 휴대폰에 있는 가게 사진이나 영상을 세 개만 골라 두세요. 분석표 메일에 답장으로 보내 주시면, 어떤 영상이 될 수 있는지 봐 드립니다.</p><p class="n"></p>';
      x.querySelector(".m").textContent="보통 1시간 안에 "+mail+" 로 분석표가 도착합니다. 안 보이면 스팸함도 확인해 주세요.";x.querySelector(".n").textContent="신청번호 "+id;f.replaceWith(x);x.scrollIntoView({block:"center",behavior:"smooth"})},
      function(){btn.disabled=false;btn.textContent="다시 보내기";var p=f.querySelector(".err")||f.appendChild(Object.assign(document.createElement("p"),{className:"err"}));p.textContent="인터넷 연결 때문에 보내지 못했습니다. 다시 눌러 주시거나 "+MAIL+" 로 업종을 적어 보내 주세요."})})});
document.querySelectorAll("form.order").forEach(function(f){f.addEventListener("submit",function(){gtag("event","order_submit",{kind:f.dataset.kind||"",plan:(new FormData(f).get("plan")||"").split("|")[0]})})});
