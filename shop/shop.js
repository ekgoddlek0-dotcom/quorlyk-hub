// 쿼릭 자체 주문·상담 — 메일 앱 없이 바로 접수(구글 설문지 '쿼릭 접수함'). 자체주문.py 가 15분마다 접수함을 읽어 원장·텔레그램.
// ⛔ 12-24: 예전엔 메일 앱을 열어 손님이 보내기를 한 번 더 눌러야 했다(인스타·스레드·네이버 앱 안에서는 메일 앱이 안 열린다) → 개점 뒤 접수 0건.
// 보내기가 실패하면 그때만 메일로 안내한다. 결제 자리: PAY.bank 만 켜져 있다.
var BOX = "https://docs.google.com/forms/d/e/1FAIpQLSeK559_EG_2f-KTyU01BSOMR4LiOP3lVrYztKIQ2meAsST5tw/formResponse", FIELD = "entry.68134325";
var NEEDFILE = {"엑셀": "엑셀/CSV 파일", "쇼츠": "", "상세": ""};
var MAIL = "moveworksai@daum.net";
var PAY = {bank: {name: "기업은행", no: "54704163401018", holder: "윤민호(쿼릭)"}, card: null};
function oid(){var d=new Date(),p=function(n){return String(n).padStart(2,"0")};
  return "Q"+String(d.getFullYear()).slice(2)+p(d.getMonth()+1)+p(d.getDate())+p(d.getHours())+p(d.getMinutes())+Math.random().toString(36).slice(2,5).toUpperCase()}
function won(n){return Number(n).toLocaleString("ko-KR")+"원"}
function tab(name){document.querySelectorAll("[data-tab]").forEach(function(b){b.setAttribute("aria-selected",b.dataset.tab===name)});
  document.querySelectorAll(".panel").forEach(function(p){p.classList.toggle("on",p.id==="panel-"+name)})}
document.addEventListener("click",function(e){
  var t=e.target.closest("[data-tab],[data-open],button.copy,.prev button");if(!t)return;
  if(t.dataset.tab)tab(t.dataset.tab);
  if(t.dataset.open){e.preventDefault();tab(t.dataset.open);document.getElementById("order").scrollIntoView({behavior:"smooth"})}
  if(t.matches("button.copy")){var x=t.closest(".panel").querySelector("pre.mail").textContent;
    navigator.clipboard.writeText(x).then(function(){t.textContent="복사했어요 — 메일에 붙여넣어 보내 주세요"})}
  if(t.matches(".prev button")){var lb=document.getElementById("lb");lb.querySelector("img").src=t.querySelector("img").src;
    lb.querySelector("img").alt=t.querySelector("img").alt;lb.showModal()}
});
document.querySelectorAll("form.order").forEach(function(f){
  f.addEventListener("submit",function(e){
    e.preventDefault();
    var fd=new FormData(f),id=oid(),kind=f.dataset.kind,plan=fd.get("plan")||"",amt=Number((plan.split("|")[1])||0);
    var lines=["주문번호: "+id,"상품: "+kind,"구성: "+plan.split("|")[0],"금액: "+amt];
    fd.forEach(function(v,k){if(k!=="plan"&&k!=="agree")lines.push(k+": "+v)});
    lines.push("결제: "+(amt?"계좌이체":"무료"));
    var from=[];try{from=JSON.parse(sessionStorage.getItem("from")||"[]")}catch(_){}
    lines.push("유입: "+(from.join(" / ")||"직접"));
    var subj="[쿼릭 자체주문] "+id+" "+kind+" "+(amt?won(amt):"무료"),body=lines.join("\n");
    var box=f.closest(".panel").querySelector(".bank"),head=box.querySelector("b"),btn=f.querySelector("button.btn");
    box.querySelector(".oid").textContent=id;
    box.querySelector(".amt").textContent=amt?won(amt):"무료";
    var pay=box.querySelector(".pay");if(pay)pay.style.display=amt?"block":"none";
    box.querySelector("pre.mail").textContent="받는 주소: "+MAIL+"\n제목: "+subj+"\n\n"+body;
    if(amt){box.querySelector(".bno").textContent=PAY.bank.name+" "+PAY.bank.no;box.querySelector(".bh").textContent=PAY.bank.holder;
      box.querySelector(".dep").textContent=(fd.get("이름")||"")+" (주문자 이름 그대로)"}
    var notes=box.querySelectorAll("p.note"),tip=notes[notes.length-1],pre=box.querySelector("pre.mail"),copy=box.querySelector("button.copy");
    var link=box.querySelector("a.bymail")||box.insertBefore(Object.assign(document.createElement("a"),{className:"btn line bymail"}),copy);
    link.href="mailto:"+MAIL+"?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body);
    var show=function(ok){var file=NEEDFILE[kind];
      head.textContent=ok?(amt?"주문이 접수됐어요 — 아래 계좌로 입금해 주세요.":"접수됐어요 — 영업일 1일 안에 적어 주신 메일로 답장드려요."):"인터넷 연결 문제로 접수하지 못했어요 — 아래 버튼으로 메일을 보내 주세요.";
      tip.textContent=ok?(file?file+"은 "+MAIL+" 로 보내 주세요. 제목에 번호 "+id+" 를 적어 주시면 바로 찾아요.":"번호를 저장해 두시면 문의하실 때 빨라요."):"메일 앱이 안 열리면 내용을 복사해 "+MAIL+" 로 보내 주세요.";
      link.textContent=ok?"파일 메일로 보내기":"메일로 보내기";link.style.display=(!ok||file)?"":"none";
      pre.style.display=copy.style.display=ok?"none":"";
      btn.disabled=false;box.classList.add("on");box.scrollIntoView({behavior:"smooth",block:"center"})};
    btn.disabled=true;
    var d=new URLSearchParams();d.append(FIELD,body);
    fetch(BOX,{method:"POST",mode:"no-cors",body:d}).then(function(){show(true);f.reset()},function(){show(false)});
  });
});
// 어디서 왔는지(주소 꼬리표·앞 사이트 이름만) — 주문서 '유입' 줄. 개인을 알아볼 정보는 넣지 않는다.
(function(){try{if(sessionStorage.getItem("from"))return;var q=new URLSearchParams(location.search),a=["utm_source","utm_medium","utm_campaign","utm_content"].map(function(k){return q.get(k)||""}).filter(Boolean),r=document.referrer?new URL(document.referrer).hostname:"";
  if(r&&r!==location.hostname)a.push(r);sessionStorage.setItem("from",JSON.stringify(a.map(function(x){return x.slice(0,60)})))}catch(_){}})();
document.querySelectorAll("form.order .chk").forEach(function(l){l.insertAdjacentHTML("beforeend"," <small>신청 내용은 쿼릭의 구글 설문지에 보관돼요.</small>")});
