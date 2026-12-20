/*!
 * por-donde-empezar — ilustración animada.
 * La <img> original queda intacta en el HTML (indexable con su alt, sigue siendo el LCP).
 * Este script solo agrega encima una capa decorativa aria-hidden, hecha con piezas
 * recortadas de esa misma imagen (sin descargas extra) y animadas con CSS.
 * Uso: <figure class="pde" data-anim="por-donde-empezar"><img src="por-donde-empezar.webp" alt="…" width="2000" height="2000"></figure>
 */
// @ts-nocheck
/* From the illustration package: init exported for a React effect. */
  var P = 'pde';
  var CFG = {"bg":"#0F172B","items":[{"k":"piece","s":["c",1341,265,41],"c":"pde-twinkle","d":0.4,"t":4.6},{"k":"piece","s":["c",1785,279,46],"c":"pde-twinkle","d":1.8,"t":4.0},{"k":"piece","s":["c",1766,394,29],"c":"pde-twinkle","d":2.9,"t":5.0},{"k":"piece","s":["c",1141,798,33],"c":"pde-twinkle","d":1.1,"t":4.4},{"k":"piece","s":["c",1425,207,28],"c":"pde-twinkle","d":3.4,"t":3.8},{"k":"piece","s":["r",1555,178,122,96],"c":"pde-flag","o":[1555,200]},{"k":"piece","s":["p",[[1300,750],[1350,735],[1400,780],[1400,835],[1350,840],[1305,800]]],"c":"pde-rays","o":[1300,820]},{"k":"glow","x":1721,"y":540,"r":120,"c":"pde-halo"},{"k":"piece","s":["c",1721,540,63],"c":"pde-seal"},{"k":"dot","path":"M455.0 1478.0C463.8 1472.0 487.0 1455.7 508.0 1442.0C529.0 1428.3 553.7 1406.3 581.0 1396.0C608.3 1385.7 640.8 1381.5 672.0 1380.0C703.2 1378.5 737.0 1381.7 768.0 1387.0C799.0 1392.3 829.0 1403.0 858.0 1412.0C887.0 1421.0 914.2 1431.7 942.0 1441.0C969.8 1450.3 997.2 1460.0 1025.0 1468.0C1052.8 1476.0 1080.3 1484.3 1109.0 1489.0C1137.7 1493.7 1167.3 1496.3 1197.0 1496.0C1226.7 1495.7 1257.2 1495.8 1287.0 1487.0C1316.8 1478.2 1351.5 1463.5 1376.0 1443.0C1400.5 1422.5 1422.5 1393.3 1434.0 1364.0C1445.5 1334.7 1451.2 1296.8 1445.0 1267.0C1438.8 1237.2 1417.7 1208.0 1397.0 1185.0C1376.3 1162.0 1349.7 1143.5 1321.0 1129.0C1292.3 1114.5 1270.2 1102.8 1225.0 1098.0C1179.8 1093.2 1108.2 1100.0 1050.0 1100.0C991.8 1100.0 919.3 1098.5 876.0 1098.0C832.7 1097.5 819.5 1100.2 790.0 1097.0C760.5 1093.8 726.2 1090.0 699.0 1079.0C671.8 1068.0 641.7 1052.5 627.0 1031.0C612.3 1009.5 610.2 975.2 611.0 950.0C611.8 924.8 616.3 905.0 632.0 880.0C647.7 855.0 677.0 824.7 705.0 800.0C733.0 775.3 770.8 751.0 800.0 732.0C829.2 713.0 852.7 700.3 880.0 686.0C907.3 671.7 935.7 658.2 964.0 646.0C992.3 633.8 1020.7 623.2 1050.0 613.0C1079.3 602.8 1110.0 593.8 1140.0 585.0C1170.0 576.2 1202.3 567.2 1230.0 560.0C1257.7 552.8 1286.0 547.0 1306.0 542.0C1326.0 537.0 1342.7 532.0 1350.0 530.0","c":"pde-car"}],"w":2000,"h":2000};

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
