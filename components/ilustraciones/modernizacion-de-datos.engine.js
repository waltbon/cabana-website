/*!
 * modernizacion-de-datos — ilustración animada.
 * La <img> original queda intacta en el HTML (indexable con su alt, sigue siendo el LCP).
 * Este script solo agrega encima una capa decorativa aria-hidden, hecha con piezas
 * recortadas de esa misma imagen (sin descargas extra) y animadas con CSS.
 * Uso: <figure class="mdd" data-anim="modernizacion-de-datos"><img src="modernizacion-de-datos.webp" alt="…" width="1201" height="699"></figure>
 */
// @ts-nocheck
/* From the illustration package: init exported for a React effect. */
  var P = 'mdd';
  var CFG = {"bg":null,"items":[{"k":"piece","s":["p",[[448,50.5],[469.5,78],[448,105.5],[426.5,78]]],"c":"mdd-twinkle","d":0.2,"t":4.4},{"k":"piece","s":["p",[[765,129.5],[788.0,159],[765,188.5],[742.0,159]]],"c":"mdd-twinkle","d":1.5,"t":4.0},{"k":"piece","s":["p",[[1115,354.5],[1140.0,387],[1115,419.5],[1090.0,387]]],"c":"mdd-twinkle","d":2.6,"t":4.8},{"k":"piece","s":["p",[[421,581.0],[442.0,608],[421,635.0],[400.0,608]]],"c":"mdd-twinkle","d":0.9,"t":4.2},{"k":"piece","s":["p",[[165,567.0],[187.0,595],[165,623.0],[143.0,595]]],"c":"mdd-twinkle","d":3.3,"t":4.6},{"k":"piece","s":["p",[[78,232.5],[98.5,258],[78,283.5],[57.5,258]]],"c":"mdd-twinkle","d":2.0,"t":3.9},{"k":"piece","s":["p",[[722,292],[748,292],[790,326],[790,350],[748,386],[722,386]]],"c":"mdd-arrow"},{"k":"piece","s":["c",912.7,86.7,11],"c":"mdd-point","d":0.0},{"k":"piece","s":["c",951.7,112.7,11],"c":"mdd-point","d":0.3},{"k":"piece","s":["c",995,61.7,11],"c":"mdd-point","d":0.6},{"k":"shine","s":["p",[[810,200],[835,186],[880,179],[930,177],[985,179],[1030,186],[1056,200],[1056,214],[1030,232],[985,243],[930,246],[880,243],[835,232],[810,214]]],"c":"mdd-sweep"},{"k":"dot","path":"M353.0 149.0C359.8 147.7 381.7 142.8 394.0 141.0C406.3 139.2 415.8 138.3 427.0 138.0C438.2 137.7 449.7 137.7 461.0 139.0C472.3 140.3 483.8 142.7 495.0 146.0C506.2 149.3 517.8 153.5 528.0 159.0C538.2 164.5 547.5 171.7 556.0 179.0C564.5 186.3 572.0 194.7 579.0 203.0C586.0 211.3 591.7 220.0 598.0 229.0C604.3 238.0 609.8 248.2 617.0 257.0C624.2 265.8 632.0 274.3 641.0 282.0C650.0 289.7 660.2 297.8 671.0 303.0C681.8 308.2 694.8 308.2 706.0 313.0C717.2 317.8 732.7 328.8 738.0 332.0","c":"mdd-data","d":0},{"k":"dot","path":"M450.0 262.0C454.5 262.2 468.7 262.2 477.0 263.0C485.3 263.8 492.3 265.0 500.0 267.0C507.7 269.0 515.7 272.0 523.0 275.0C530.3 278.0 537.0 281.3 544.0 285.0C551.0 288.7 558.2 292.8 565.0 297.0C571.8 301.2 578.2 306.2 585.0 310.0C591.8 313.8 598.7 317.0 606.0 320.0C613.3 323.0 621.2 325.3 629.0 328.0C636.8 330.7 644.7 334.3 653.0 336.0C661.3 337.7 670.3 337.5 679.0 338.0C687.7 338.5 695.2 338.7 705.0 339.0C714.8 339.3 732.5 339.8 738.0 340.0","c":"mdd-data","d":0.35},{"k":"dot","path":"M435.0 399.0C440.7 398.3 457.7 397.0 469.0 395.0C480.3 393.0 492.0 390.5 503.0 387.0C514.0 383.5 524.2 378.7 535.0 374.0C545.8 369.3 556.7 363.5 568.0 359.0C579.3 354.5 590.8 350.0 603.0 347.0C615.2 344.0 626.5 342.2 641.0 341.0C655.5 339.8 673.8 340.0 690.0 340.0C706.2 340.0 730.0 340.8 738.0 341.0","c":"mdd-data","d":0.7},{"k":"dot","path":"M408.0 544.0C414.5 543.8 434.5 544.5 447.0 543.0C459.5 541.5 471.3 538.7 483.0 535.0C494.7 531.3 506.5 526.8 517.0 521.0C527.5 515.2 537.2 508.0 546.0 500.0C554.8 492.0 562.5 482.3 570.0 473.0C577.5 463.7 584.0 453.7 591.0 444.0C598.0 434.3 604.2 424.0 612.0 415.0C619.8 406.0 628.3 397.2 638.0 390.0C647.7 382.8 658.7 376.3 670.0 372.0C681.3 367.7 694.7 368.0 706.0 364.0C717.3 360.0 732.7 350.7 738.0 348.0","c":"mdd-data","d":1.05}],"w":1201,"h":699};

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
