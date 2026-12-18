// 쿼릭 자체 주문 — 서버 없이 메일로 접수(자체주문.py 가 [쿼릭 자체주문] 제목 메일을 읽어 원장·텔레그램).
// 결제 자리: PAY.bank 만 켜져 있다. 카드·간편결제(토스페이먼츠)는 PAY.card 를 채우면 같은 흐름에 붙는다.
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
    lines.push("결제: "+(amt?"계좌이체":"무료"),"","(이 줄 위 내용은 지우지 말고 보내 주세요"+({"엑셀":" — 엑셀/CSV 파일을 이 메일에 첨부해 주세요","상세":" — 주소가 안 열리는 상품이면 상세 설명 캡처를 첨부해 주세요","쇼츠":" — 영상 공유 링크가 열리는지 한 번 확인해 주세요"}[kind]||"")+")");
    var subj="[쿼릭 자체주문] "+id+" "+kind+" "+(amt?won(amt):"무료");
    var body=lines.join("\n");
    var box=f.closest(".panel").querySelector(".bank");
    box.querySelector(".oid").textContent=id;
    box.querySelector(".amt").textContent=amt?won(amt):"무료";
    var pay=box.querySelector(".pay");if(pay)pay.style.display=amt?"block":"none";
    box.querySelector("pre.mail").textContent="받는 주소: "+MAIL+"\n제목: "+subj+"\n\n"+body;
    if(amt){box.querySelector(".bno").textContent=PAY.bank.name+" "+PAY.bank.no;box.querySelector(".bh").textContent=PAY.bank.holder;
      box.querySelector(".dep").textContent=(fd.get("이름")||"")+" (주문자 이름 그대로)"}
    box.classList.add("on");box.scrollIntoView({behavior:"smooth",block:"center"});
    location.href="mailto:"+MAIL+"?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body);
  });
});
