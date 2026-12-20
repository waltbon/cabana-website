/*!
 * conocimiento-empresarial — ilustración animada.
 * La <img> original queda intacta en el HTML (indexable con su alt, sigue siendo el LCP).
 * Este script solo agrega encima una capa decorativa aria-hidden, hecha con piezas
 * recortadas de esa misma imagen (sin descargas extra) y animadas con CSS.
 * Uso: <figure class="coe" data-anim="conocimiento-empresarial"><img src="conocimiento-empresarial.webp" alt="…" width="1189" height="643"></figure>
 */
// @ts-nocheck
/* From the illustration package: init exported for a React effect. */
  var P = 'coe';
  var CFG = {"bg":null,"items":[{"k":"piece","s":["p",[[1100,43.5],[1122.5,71],[1100,98.5],[1077.5,71]]],"c":"coe-twinkle","d":0.4,"t":4.4},{"k":"piece","s":["p",[[1125,79.5],[1141.5,98],[1125,116.5],[1108.5,98]]],"c":"coe-twinkle","d":2.1,"t":3.8},{"k":"piece","s":["p",[[891,445.0],[914.0,473],[891,501.0],[868.0,473]]],"c":"coe-twinkle","d":1.3,"t":4.8},{"k":"piece","s":["p",[[861,437.0],[875.5,453],[861,469.0],[846.5,453]]],"c":"coe-twinkle","d":3.0,"t":4.0},{"k":"piece","s":["p",[[1108,137],[1079,110],[1042,89],[992,73],[941,66],[891,66],[838,73],[789,88],[761,102],[741,116],[718,139],[699,171],[689,205],[686,243],[686,272],[734,444],[739,447],[770,446],[1004,405],[1048,390],[1065,381],[1089,364],[1107,346],[1122,325],[1136,293],[1142,264],[1142,220],[1136,190],[1120,154]]],"c":"coe-bubble","o":[742,445]},{"k":"dot","path":"M550.0 282.0C553.5 281.2 564.0 277.8 571.0 277.0C578.0 276.2 585.0 275.8 592.0 277.0C599.0 278.2 608.0 281.3 613.0 284.0C618.0 286.7 621.5 288.7 622.0 293.0C622.5 297.3 617.8 303.2 616.0 310.0C614.2 316.8 611.2 326.3 611.0 334.0C610.8 341.7 611.5 350.5 615.0 356.0C618.5 361.5 626.3 367.0 632.0 367.0C637.7 367.0 645.5 361.3 649.0 356.0C652.5 350.7 653.5 342.0 653.0 335.0C652.5 328.0 648.8 319.8 646.0 314.0C643.2 308.2 639.0 304.0 636.0 300.0C633.0 296.0 627.3 293.3 628.0 290.0C628.7 286.7 634.7 283.3 640.0 280.0C645.3 276.7 653.2 272.3 660.0 270.0C666.8 267.7 674.7 266.8 681.0 266.0C687.3 265.2 695.2 265.2 698.0 265.0","c":"coe-idea"},{"k":"shine","s":["p",[[700,200],[760,120],[900,78],[1050,95],[1125,180],[1130,280],[1080,360],[960,398],[820,400],[730,350]]],"c":"coe-sweep"}],"w":1189,"h":643};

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
