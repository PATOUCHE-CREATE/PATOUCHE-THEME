/* Patouché : suggestion et cadeau dans le panier tiroir. */
(function(){
  function refresh(openDrawer){
    var items = document.querySelector('cart-drawer-items');
    var p = (items && items.onCartUpdate) ? Promise.resolve(items.onCartUpdate()) : Promise.resolve();
    if (openDrawer) p.then(function(){ var d = document.querySelector('cart-drawer'); if (d) { d.classList.remove('is-empty'); if (d.open) d.open(); } });
    fetch('/?section_id=cart-icon-bubble').then(function(r){return r.text();}).then(function(h){
      var b = document.getElementById('cart-icon-bubble'); if(!b) return;
      var d = new DOMParser().parseFromString(h,'text/html').querySelector('.shopify-section');
      if (d) b.innerHTML = d.innerHTML;
    });
    return p;
  }
  window.ptcRefreshCart = refresh;
  document.addEventListener('click', function(e){
    var btn = e.target.closest('[data-ptc-add]'); if (!btn) return;
    var sug = btn.closest('.ptc-sug'); var sel = sug ? sug.querySelector('.ptc-sug__select') : null;
    var id = sel ? sel.value : btn.dataset.ptcAdd;
    btn.disabled = true;
    fetch('/cart/add.js',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:[{id:+id,quantity:1}]})})
      .then(function(){ return refresh(btn.hasAttribute('data-open-cart')); }).finally(function(){ btn.disabled = false; });
  });
  var timer;
  function save(box){
    var on = box.querySelector('[data-gift-on]').checked;
    var mot = box.querySelector('.ptc-gift__mot.is-on');
    var attrs = on ? {'Cadeau':'Oui','Mot doux':mot?mot.dataset.mot:'DOUDOU','Message cadeau':box.querySelector('[data-gift-msg]').value,'Cacher les prix':box.querySelector('[data-gift-prix]').checked?'Oui':'Non'}
                   : {'Cadeau':'','Mot doux':'','Message cadeau':'','Cacher les prix':''};
    clearTimeout(timer);
    timer = setTimeout(function(){ fetch('/cart/update.js',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({attributes:attrs})}); }, 400);
  }
  document.addEventListener('change', function(e){
    var box = e.target.closest('[data-ptc-gift]'); if (!box) return;
    if (e.target.matches('[data-gift-on]')) box.classList.toggle('is-on', e.target.checked);
    save(box);
  });
  document.addEventListener('input', function(e){
    if (!e.target.matches('[data-gift-msg]')) return;
    var box = e.target.closest('[data-ptc-gift]');
    box.querySelector('[data-gift-count]').textContent = e.target.value.length;
    save(box);
  });
  document.addEventListener('click', function(e){
    var m = e.target.closest('.ptc-gift__mot'); if (!m) return;
    var box = m.closest('[data-ptc-gift]');
    box.querySelectorAll('.ptc-gift__mot').forEach(function(x){ x.classList.toggle('is-on', x===m); x.setAttribute('aria-checked', x===m); });
    save(box);
  });
})();
/* Patouché : stickers Ti Bouton offerts dès 39,90 € (ajoutés et retirés tout seuls) */
(function(){
  var busy = false;
  function post(url, body){ return fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}); }
  function done(){
    if (location.pathname === '/cart') { location.reload(); return; }
    Promise.resolve(window.ptcRefreshCart && window.ptcRefreshCart(false)).finally(function(){ setTimeout(function(){ busy = false; }, 500); });
  }
  function check(){
    var id = +window.ptcSticker, min = window.ptcStickerMin || 3990;
    if (!id || busy) return;
    fetch('/cart.js').then(function(r){ return r.json(); }).then(function(c){
      var line = null, tot = 0;
      c.items.forEach(function(it){ if (it.variant_id === id) line = it; else tot += it.final_line_price; });
      if (tot >= min && !line) { busy = true; return post('/cart/add.js', {items:[{id:id, quantity:1}]}).then(done); }
      if (tot >= min && line && line.quantity !== 1) { busy = true; return post('/cart/change.js', {id:line.key, quantity:1}).then(done); }
      if (tot < min && line) { busy = true; return post('/cart/change.js', {id:line.key, quantity:0}).then(done); }
    }).catch(function(){ busy = false; });
  }
  window.ptcStickerCheck = check;
  var orig = window.ptcRefreshCart;
  if (orig) window.ptcRefreshCart = function(o){ var r = orig(o); if (!busy) setTimeout(check, 400); return r; };
  if (typeof subscribe === 'function' && window.PUB_SUB_EVENTS) subscribe(PUB_SUB_EVENTS.cartUpdate, function(){ setTimeout(check, 100); });
  if (document.readyState !== 'loading') check(); else document.addEventListener('DOMContentLoaded', check);
})();
/* Boutique : petits points qui suivent les photos qui défilent */
document.addEventListener('scroll', function(e){
  var s = e.target; if (!s.matches || !s.matches('[data-bq-slides]')) return;
  var i = Math.round(s.scrollLeft / s.clientWidth), d = s.parentNode.querySelectorAll('.ptc-bq__dots i');
  d.forEach(function(x, k){ x.classList.toggle('is-on', k === i); });
}, true);
