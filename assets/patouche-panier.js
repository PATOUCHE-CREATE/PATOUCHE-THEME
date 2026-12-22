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
