/* Layout-only enhancements for KURO GAMES mobile page. */
(function(){
  'use strict';
  document.documentElement.classList.add('kuro-mobile-document');
  function mountNavigation(){
    if(document.querySelector('.kuro-mobile-bottom-nav')) return;
    var nav=document.createElement('nav');
    nav.className='kuro-mobile-bottom-nav';
    nav.setAttribute('aria-label','スマホ用メインメニュー');
    nav.innerHTML=
      '<a href="/games/" aria-current="page"><span class="mobile-nav-icon" aria-hidden="true">⌂</span><span>ホーム</span></a>'+
      '<a href="/games/ranking/"><span class="mobile-nav-icon" aria-hidden="true">🏆</span><span>ランキング</span></a>'+
      '<a href="/games/store/"><span class="mobile-nav-icon" aria-hidden="true">🛍</span><span>ショップ</span></a>'+
      '<a href="https://kurolab.cc.cd/test/kuro-sns/"><span class="mobile-nav-icon" aria-hidden="true">💬</span><span>SNS</span></a>'+
      '<button type="button" data-mobile-account><span class="mobile-nav-icon" aria-hidden="true">♙</span><span>アカウント</span></button>';
    nav.addEventListener('click',function(event){
      var account=event.target.closest('[data-mobile-account]');
      if(!account) return;
      var trigger=document.getElementById('kuroAccountOpen');
      if(trigger) trigger.click();
      else {
        var profile=document.getElementById('kuroGamesTopProfile');
        if(profile) profile.click();
      }
    });
    document.body.appendChild(nav);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',mountNavigation,{once:true});
  else mountNavigation();
})();
