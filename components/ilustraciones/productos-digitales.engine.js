/*!
 * productos-digitales — ilustración animada.
 * La <img> original queda intacta en el HTML (indexable con su alt, sigue siendo el LCP).
 * Este script solo agrega encima una capa decorativa aria-hidden, hecha con piezas
 * recortadas de esa misma imagen (sin descargas extra) y animadas con CSS.
 * Uso: <figure class="pdg" data-anim="productos-digitales"><img src="productos-digitales.webp" alt="…" width="1094" height="761"></figure>
 */
// @ts-nocheck
/* From the illustration package: init exported for a React effect. */
  var P = 'pdg';
  var CFG = {"bg":null,"items":[{"k":"piece","s":["p",[[343,175.0],[366.5,206],[343,237.0],[319.5,206]]],"c":"pdg-twinkle","d":0.3,"t":4.6},{"k":"piece","s":["p",[[347,388.5],[372.5,421],[347,453.5],[321.5,421]]],"c":"pdg-twinkle","d":2.0,"t":4.2},{"k":"piece","s":["p",[[383,597.0],[411.0,634],[383,671.0],[355.0,634]]],"c":"pdg-twinkle","d":1.2,"t":5.0},{"k":"piece","s":["p",[[647,152.0],[674.5,187],[647,222.0],[619.5,187]]],"c":"pdg-twinkle","d":3.1,"t":4.4},{"k":"piece","s":["p",[[987,333.5],[1010.0,364],[987,394.5],[964.0,364]]],"c":"pdg-twinkle","d":0.8,"t":3.9},{"k":"piece","s":["r",843,463,29,32],"c":"pdg-bar","o":[857.5,494],"d":0.0},{"k":"piece","s":["r",871,440,30,54],"c":"pdg-bar","o":[886.0,493],"d":0.16},{"k":"piece","s":["r",900,415,30,79],"c":"pdg-bar","o":[915.0,493],"d":0.32},{"k":"piece","s":["r",930,391,32,102],"c":"pdg-bar","o":[946.0,492],"d":0.48},{"k":"piece","s":["p",[[949,537],[963,536],[972,540],[983,554],[984,567],[978,569],[951,569]]],"c":"pdg-slice"},{"k":"piece","s":["c",441.5,308,58],"c":"pdg-star"},{"k":"shine","s":["p",[[598.0,221.0],[604.7,221.9],[611.0,224.5],[616.4,228.6],[620.5,234.0],[623.1,240.3],[624.0,247.0],[624.0,371.0],[623.1,377.7],[620.5,384.0],[616.4,389.4],[611.0,393.5],[604.7,396.1],[598.0,397.0],[398.0,397.0],[391.3,396.1],[385.0,393.5],[379.6,389.4],[375.5,384.0],[372.9,377.7],[372.0,371.0],[372.0,247.0],[372.9,240.3],[375.5,234.0],[379.6,228.6],[385.0,224.5],[391.3,221.9],[398.0,221.0]]],"c":"pdg-sweep"}],"w":1094,"h":761};

  var reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');

  function el(cls, parent) {
    var n = document.createElement('div');
    if (cls) n.className = cls;
    if (parent) parent.appendChild(n);
    return n;
  }
  // Caja que encierra una forma: ['c', cx, cy, r] · ['r', x, y, w, h] · ['p', [[x, y], …]]
  function bounds(s) {
    if (s[0] === 'c') return [s[1] - s[3], s[2] - s[3], s[3] * 2, s[3] * 2];
    if (s[0] === 'r') return [s[1], s[2], s[3], s[4]];
    var xs = s[1].map(function (p) { return p[0]; }), ys = s[1].map(function (p) { return p[1]; });
    var x = Math.min.apply(0, xs), y = Math.min.apply(0, ys);
    return [x, y, Math.max.apply(0, xs) - x, Math.max.apply(0, ys) - y];
  }
  // Coloca una forma; k = escala de la ilustración a su tamaño en pantalla.
  // Con k ≠ 1 la caja se ajusta a píxeles enteros, para que la pieza calce exacta con la imagen.
  function shape(n, s, b, k) {
    var st = n.style, x = b[0] * k, y = b[1] * k, w = b[2] * k, h = b[3] * k;
    if (k !== 1) { w = Math.ceil(x + w) - Math.floor(x); h = Math.ceil(y + h) - Math.floor(y); x = Math.floor(x); y = Math.floor(y); }
    st.left = x + 'px'; st.top = y + 'px'; st.width = w + 'px'; st.height = h + 'px';
    if (s[0] === 'c') st.borderRadius = '50%';
    if (s[0] === 'p') st.clipPath = 'polygon(' + s[1].map(function (p) { return (p[0] * k - x) + 'px ' + (p[1] * k - y) + 'px'; }).join(',') + ')';
    return [x, y];
  }
  function svgShape(s) {
    if (s[0] === 'c') return '<circle cx="' + s[1] + '" cy="' + s[2] + '" r="' + s[3] + '"/>';
    if (s[0] === 'r') return '<rect x="' + s[1] + '" y="' + s[2] + '" width="' + s[3] + '" height="' + s[4] + '"/>';
    return '<polygon points="' + s[1].map(function (p) { return p.join(','); }).join(' ') + '"/>';
  }
  function timing(n, it) {
    if (it.d != null) n.style.animationDelay = it.d + 's';
    if (it.t != null) n.style.animationDuration = it.t + 's';
    if (it.v) for (var k in it.v) n.style.setProperty('--' + k, it.v[k]);
  }

  function build(fig, img) {
    var src = img.currentSrc || img.src;
    var bgImg = 'url("' + src.replace(/"/g, '\\"') + '")';
    var fx = el(P + '-fx');
    fx.setAttribute('aria-hidden', 'true');
    var holes = [], layout = [];

    // Las piezas recortadas se dibujan a tamaño real (nítidas, igual que la imagen);
    // los efectos (puntos, halos, brillos) van en un lienzo escalado en coordenadas de la ilustración.
    function stage() {
      var w = el(P + '-stage', fx);
      w.style.width = CFG.w + 'px'; w.style.height = CFG.h + 'px';
      return w;
    }

    // 1 · Parches: tapan en el original las piezas que se van a mover
    CFG.items.forEach(function (it) {
      if (it.k !== 'piece') return;
      if (!CFG.bg) { holes.push(svgShape(it.s)); return; }
      var c = el(P + '-cover', fx);
      c.style.background = CFG.bg;
      layout.push([c, it, false]);
    });

    // 2 · Capas animadas, en orden
    CFG.items.forEach(function (it) {
      var b, n;
      if (it.k === 'piece') {
        n = el(P + '-piece ' + (it.c || ''), fx);
        n.style.backgroundImage = bgImg;
        layout.push([n, it, true]);
      } else if (it.k === 'dot') {
        n = el(P + '-dot ' + (it.c || ''), stage());
        n.style.offsetPath = "path('" + it.path + "')";
      } else if (it.k === 'glow') {
        n = el(P + '-glow ' + (it.c || ''), stage());
        shape(n, ['c', it.x, it.y, it.r], [it.x - it.r, it.y - it.r, it.r * 2, it.r * 2], 1);
      } else if (it.k === 'shine') {
        var sh = el(P + '-shine', stage());
        shape(sh, it.s, bounds(it.s), 1);
        n = el(P + '-band ' + (it.c || ''), sh);
      }
      if (n) timing(n, it);
    });

    // Huecos en el original (imagen con fondo transparente): máscara CSS sobre la <img>
    if (holes.length) {
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + CFG.w + ' ' + CFG.h + '" preserveAspectRatio="none">' +
        '<defs><mask id="m"><rect width="100%" height="100%" fill="#fff"/><g fill="#000">' + holes.join('') + '</g></mask></defs>' +
        '<rect width="100%" height="100%" fill="#000" mask="url(#m)"/></svg>';
      var url = 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) + '")';
      ['webkitMask', 'mask'].forEach(function (pre) {
        img.style[pre + 'Image'] = url;
        img.style[pre + 'Size'] = '100% 100%';
        img.style[pre + 'Repeat'] = 'no-repeat';
      });
    }

    // Ajusta todo al tamaño real de la imagen
    function fit() {
      var k = img.clientWidth / CFG.w;
      fx.style.left = img.offsetLeft + 'px';
      fx.style.top = img.offsetTop + 'px';
      fx.style.width = img.clientWidth + 'px';
      fx.style.height = img.clientHeight + 'px';
      fx.style.setProperty('--k', k);
      Array.prototype.forEach.call(fx.querySelectorAll('.' + P + '-stage'), function (w) {
        w.style.transform = 'scale(' + k + ')';
      });
      layout.forEach(function (e) {
        var n = e[0], it = e[1], at = shape(n, it.s, bounds(it.s), k);
        if (!e[2]) return;
        n.style.backgroundSize = CFG.w * k + 'px ' + CFG.h * k + 'px';
        n.style.backgroundPosition = (-at[0]) + 'px ' + (-at[1]) + 'px';
        var o = it.o || (it.s[0] === 'c' ? [it.s[1], it.s[2]] : null);
        if (o) n.style.transformOrigin = (o[0] * k - at[0]) + 'px ' + (o[1] * k - at[1]) + 'px';
      });
    }
    fit();
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(img);
    else window.addEventListener('resize', fit);

    // Pausa fuera de pantalla o con la pestaña oculta
    var visible = true;
    function sync() { fx.classList.toggle('is-paused', !visible || document.hidden); }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; sync(); }).observe(fig);
    }
    document.addEventListener('visibilitychange', sync);

    fig.appendChild(fx);
  }

  export function init(fig) {
    if (fig['__' + P]) return;
    var img = fig.querySelector('img');
    if (!img) return;
    fig['__' + P] = true;
    var start = function () {
      if (reduce && reduce.matches) return;
      var go = function () { build(fig, img); };
      (img.decode ? img.decode() : Promise.resolve()).then(go, go);
    };
    if (img.complete && img.naturalWidth) start();
    else img.addEventListener('load', start, { once: true });
  }
