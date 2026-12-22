/* Patouché : Ti Bouton s'envole jusqu'au panier quand on ajoute un produit. */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var src = document.currentScript && document.currentScript.dataset.img;
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.product-form__submit, .quick-add__submit');
    if (!btn || btn.disabled) return;
    var cart = document.getElementById('cart-icon-bubble');
    if (!cart || !src) return;
    var a = btn.getBoundingClientRect(), b = cart.getBoundingClientRect();
    var tb = document.createElement('img');
    tb.src = src; tb.alt = '';
    tb.style.cssText = 'position:fixed;z-index:9999;width:44px;height:auto;pointer-events:none;left:' + (a.left + a.width / 2 - 22) + 'px;top:' + (a.top - 10) + 'px;';
    document.body.appendChild(tb);
    var dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top - a.top + 10;
    var anim = tb.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1 },
      { transform: 'translate(' + dx * 0.4 + 'px,' + (dy * 0.4 - 120) + 'px) scale(1.15)', opacity: 1, offset: 0.45 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.35)', opacity: 0.2 }
    ], { duration: 800, easing: 'cubic-bezier(.45,0,.2,1)' });
    anim.onfinish = function () {
      tb.remove();
      cart.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 300 });
    };
  }, true);
})();
