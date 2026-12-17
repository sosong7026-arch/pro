(function(){
  function toast(msg){
    var el=document.getElementById('pf-toast');
    if(!el){el=document.createElement('div');el.id='pf-toast';
      el.style.cssText='position:fixed;left:50%;bottom:40px;transform:translateX(-50%);background:rgba(43,33,24,.94);color:#fff;padding:12px 20px;border-radius:6px;font:14px/1.4 Pretendard,"Noto Sans KR",sans-serif;z-index:100000;transition:opacity .3s;pointer-events:none;max-width:90vw;text-align:center';
      document.body.appendChild(el);}
    el.textContent=msg;el.style.opacity=1;clearTimeout(el._t);el._t=setTimeout(function(){el.style.opacity=0},2200);
  }
  var MSG='포트폴리오용 데모라서 이 메뉴는 열리지 않아요';
  var ACT='데모 사이트에서는 가입·로그인·주문이 작동하지 않아요';
  var base=document.baseURI.replace(/[^\/]*$/,'');
  var PAGES=['index.html','list.html','detail.html','join.html','popup_2.html'];
  function route(href){
    var raw=href.getAttribute('href')||'';
    if(!raw||raw.charAt(0)==='#'||/^(javascript:|mailto:|tel:|sms:)/i.test(raw))return null;
    var u; try{u=new URL(raw,document.baseURI)}catch(e){return null}
    var gag=/gaguneb2b\.cafe24\.com$/.test(u.hostname);
    if(u.origin!==location.origin&&!gag)return null; // external links keep working
    var p=decodeURIComponent(u.pathname), q=u.searchParams;
    if(gag||p.indexOf(base.replace(location.origin,''))!==0){
      if(p==='/'||p==='/index.html')return base+'index.html';
      if(p==='/product/list.html'&&q.get('cate_no')==='42')return base+'list.html';
      if((/^\/product\//.test(p)&&/\/135\//.test(p))||q.get('product_no')==='135')return base+'detail.html';
      if(p==='/member/join.html')return base+'join.html';
      return false;
    }
    var file=p.split('/').pop();
    if(file===''||PAGES.indexOf(file)>-1||/\/assets\//.test(p))return null;
    return false;
  }
  document.addEventListener('click',function(e){
    var t=e.target; if(!t.closest)return;
    var a=t.closest('a[data-demo-link]');
    if(a){e.preventDefault();e.stopPropagation();toast(MSG);return;}
    a=t.closest('a[href]');
    if(a){var r=route(a);
      if(r===false){e.preventDefault();e.stopPropagation();toast(MSG);return;}
      if(r){e.preventDefault();location.href=r;return;}}
    var b=t.closest('[onclick*="submit"],[onclick*="Basket"],[onclick*="basket"],[onclick*="Order"],[onclick*="order"],[onclick*="login"],[onclick*="Login"],[onclick*="memberJoin"],[onclick*="Wish"],[onclick*="wish"]');
    if(b){e.preventDefault();e.stopImmediatePropagation();toast(ACT);}
  },true);
  document.addEventListener('submit',function(e){e.preventDefault();toast(ACT);},true);
  function fitPopup(){
    var p=document.getElementById('popup_2'); if(!p)return;
    var s=Math.min(1,(window.innerWidth*0.92)/480);
    if(s<1){p.style.transformOrigin='top left';p.style.transform='scale('+s+')';p.style.left=(window.innerWidth*0.04)+'px';p.style.top='70px';}
    else{p.style.transform='';}
  }
  window.addEventListener('resize',fitPopup);
  var n=0,iv=setInterval(function(){fitPopup();if(++n>20)clearInterval(iv)},250);
})();
