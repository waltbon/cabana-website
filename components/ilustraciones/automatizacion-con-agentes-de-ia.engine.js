/*!
 * automatizacion-con-agentes-de-ia — ilustración animada.
 * La <img> original queda intacta en el HTML (indexable con su alt, sigue siendo el LCP).
 * Este script solo agrega encima una capa decorativa aria-hidden, hecha con piezas
 * recortadas de esa misma imagen (sin descargas extra) y animadas con CSS.
 * Uso: <figure class="aai" data-anim="automatizacion-con-agentes-de-ia"><img src="automatizacion-con-agentes-de-ia.webp" alt="…" width="1102" height="681"></figure>
 */
// @ts-nocheck
/* From the illustration package: init exported for a React effect. */
  var P = 'aai';
  var CFG = {"bg":null,"items":[{"k":"piece","s":["p",[[825,63.5],[850.0,94],[825,124.5],[800.0,94]]],"c":"aai-twinkle","d":0.3,"t":4.2},{"k":"piece","s":["p",[[786,45.5],[806.0,66],[786,86.5],[766.0,66]]],"c":"aai-twinkle","d":2.2,"t":3.6},{"k":"piece","s":["p",[[550,253.5],[570.5,279],[550,304.5],[529.5,279]]],"c":"aai-twinkle","d":1.0,"t":4.6},{"k":"piece","s":["p",[[673,255.5],[693.5,281],[673,306.5],[652.5,281]]],"c":"aai-twinkle","d":2.8,"t":4.0},{"k":"piece","s":["p",[[281,120.0],[306.0,151],[281,182.0],[256.0,151]]],"c":"aai-twinkle","d":0.6,"t":4.4},{"k":"piece","s":["p",[[107,212.0],[127.5,238],[107,264.0],[86.5,238]]],"c":"aai-twinkle","d":1.9,"t":4.8},{"k":"piece","s":["p",[[81,426.0],[103.0,453],[81,480.0],[59.0,453]]],"c":"aai-twinkle","d":3.3,"t":4.2},{"k":"piece","s":["p",[[360,442.5],[384.0,472],[360,501.5],[336.0,472]]],"c":"aai-twinkle","d":1.4,"t":3.9},{"k":"piece","s":["p",[[572,286.5],[584.5,299],[572,311.5],[559.5,299]]],"c":"aai-twinkle","d":2.5,"t":3.5},{"k":"piece","s":["r",416,269,44,12],"c":"aai-whoosh","d":0},{"k":"piece","s":["r",360,279,98,12],"c":"aai-whoosh","d":0.15},{"k":"piece","s":["r",364,406,63,10],"c":"aai-whoosh","d":0.3},{"k":"piece","s":["r",383,414,36,10],"c":"aai-whoosh","d":0.45},{"k":"piece","s":["r",63,555,18,40],"c":"aai-jiggle","d":0},{"k":"piece","s":["r",48,565,11,25],"c":"aai-jiggle","d":0.2},{"k":"piece","s":["r",317,567,10,30],"c":"aai-jiggle","d":0.1},{"k":"shine","s":["c",739.1,181.5,73],"c":"aai-sweep"},{"k":"glow","x":739.1,"y":181.5,"r":82,"c":"aai-ring"},{"k":"glow","x":739.1,"y":181.5,"r":82,"c":"aai-ring","d":0.35},{"k":"dot","path":"M500.0 280.0C500.5 275.7 501.5 261.2 503.0 254.0C504.5 246.8 506.7 242.3 509.0 237.0C511.3 231.7 513.8 227.0 517.0 222.0C520.2 217.0 524.0 211.5 528.0 207.0C532.0 202.5 536.3 198.7 541.0 195.0C545.7 191.3 550.7 187.8 556.0 185.0C561.3 182.2 567.3 180.0 573.0 178.0C578.7 176.0 583.2 174.0 590.0 173.0C596.8 172.0 610.0 172.2 614.0 172.0","c":"aai-task","d":0.3}],"w":1102,"h":681};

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
