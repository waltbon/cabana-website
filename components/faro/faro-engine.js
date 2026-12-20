/*!
 * Faro animado — capa decorativa sobre la imagen del faro.
 * La <img> original queda intacta en el HTML (indexable, con alt, y sigue siendo el LCP).
 * Este script solo agrega encima una capa aria-hidden con piezas recortadas de esa
 * misma imagen (sin descargas extra) y las anima con CSS.
 * Uso: <figure class="faro" data-faro><img src="hero-faro.webp" alt="…" width="1080" height="1080"></figure>
 */
// @ts-nocheck
/* Adapted from the faro-animado package: init is exported for a React effect
   instead of booting on DOMContentLoaded. */

  var SIZE = 1080; // coordenadas de la ilustración original

  // Geometría medida sobre la ilustración (px en 1080 × 1080)
  var BEAM = {
    x: 592, y: 112, w: 370, h: 240,
    pivot: [598, 246],
    hull: [[948,145],[939,127],[930,116],[922,112],[906,113],[592,224],[592,269],[911,351],[925,351],[929,349],[936,341],[947,323],[954,306],[961,270],[961,201],[958,182]],
    green: [[947,201],[935,155],[921,124],[884,143],[857,154],[853,154],[815,172],[759,194],[703,212],[623,231],[598,234],[598,258],[655,265],[726,279],[786,295],[801,301],[837,311],[850,317],[856,317],[891,327],[924,339],[931,326],[938,307],[947,270],[949,255],[949,216]],
    sparks: [[884, 188, 27], [828, 262, 17]] // destellos dentro del haz
  };
  var LAMP = [547, 243, 46];
  // Destellos alrededor: [cx, cy, radio, duración s, retardo s]
  var SPARKS = [
    [799, 124, 29, 4.4, 0.6], [428.5, 150.5, 17, 3.8, 1.9], [338, 237, 23, 5.0, 1.1],
    [798, 344, 22, 4.2, 2.6], [652.5, 397.5, 16, 3.6, 0.2], [741, 519.5, 21, 4.8, 3.2]
  ];
  // Mar: [x0, y0, x1, y1, amplitud x, amplitud y, duración s, retardo s, roca a la…]
  // Las crestas tocan las rocas: en vez de desplazarse, se flexionan desde ese punto.
  var WAVES = [
    [85, 736, 291, 801, 0, 0, 6.0, 0.3, 'right'], [777, 736, 998, 801, 0, 0, 6.0, 1.1, 'left'],
    [96, 801, 256, 828, 12, 2, 7.0, 0.6],  [130, 843, 228, 867, -9, 1.5, 5.5, 1.4],
    [824, 811, 983, 840, -12, 2, 7.0, 0.9], [853, 851, 957, 876, 9, 1.5, 5.5, 1.8]
  ];
  var GEAR = [537.2, 913.5, 42];
  var PATHS = [
    'M252.4 688.3C252.7 685.3 252.9 676.5 254.0 670.5C255.1 664.5 256.6 657.9 258.8 652.0C261.0 646.1 263.6 640.3 267.0 635.0C270.4 629.7 274.5 624.7 278.9 620.2C283.3 615.7 288.3 611.7 293.4 608.0C298.5 604.3 303.9 601.2 309.3 598.0C314.7 594.8 320.6 592.2 325.9 588.9C331.2 585.6 336.6 582.3 341.3 578.3C346.0 574.2 350.6 569.8 354.1 564.6C357.6 559.4 360.4 553.1 362.3 547.2C364.2 541.3 365.3 535.1 365.5 529.1C365.7 523.1 365.4 516.6 363.3 511.2C361.2 505.8 357.5 499.7 352.9 496.9C348.2 494.1 340.6 492.9 335.4 494.3C330.1 495.7 324.3 500.4 321.4 505.0C318.5 509.6 317.0 516.6 318.1 521.8C319.2 527.0 323.9 532.5 328.3 536.2C332.7 539.9 338.9 542.1 344.6 543.9C350.3 545.7 356.2 547.5 362.3 547.2C368.4 546.9 375.2 544.9 380.9 542.2C386.6 539.5 392.3 535.8 396.5 531.2C400.7 526.6 403.9 520.4 406.0 514.6C408.1 508.8 409.0 502.5 409.4 496.2C409.8 489.9 409.1 483.3 408.2 477.0C407.2 470.7 405.5 464.5 403.7 458.4C401.9 452.3 399.4 446.5 397.3 440.6C395.2 434.7 392.9 428.9 391.0 422.9C389.1 416.9 387.4 410.7 386.2 404.5C385.0 398.3 384.3 392.0 384.0 385.7C383.7 379.4 383.9 373.2 384.6 366.9C385.3 360.6 386.7 354.1 388.4 347.9C390.1 341.7 392.2 335.6 394.8 329.7C397.4 323.8 402.2 315.5 403.7 312.7',
    'M701.4 631.5C699.6 629.1 694.0 622.1 690.4 617.1C686.8 612.1 682.8 607.0 679.5 601.6C676.2 596.2 673.2 590.6 670.7 584.7C668.2 578.9 666.1 572.7 664.5 566.5C662.9 560.3 661.6 553.9 661.1 547.5C660.6 541.1 660.8 534.6 661.5 528.3C662.2 521.9 663.7 515.6 665.6 509.4C667.5 503.2 670.2 497.1 672.9 491.2C675.6 485.3 679.0 479.9 681.8 474.2C684.6 468.4 687.4 462.7 689.7 456.7C692.1 450.7 694.3 444.6 695.9 438.3C697.5 432.1 698.7 425.5 699.3 419.2C699.9 412.9 699.9 406.6 699.6 400.3C699.3 394.0 698.5 387.6 697.3 381.3C696.0 375.0 693.0 365.7 692.1 362.6'
  ];
  // Circuito de energía (ciclo de 12 s): se encienden los íconos, sube un dato verde
  // por cada flecha y, al llegar, la lámpara destella y el brillo recorre el haz.
  var CIRCUIT = { start: 1.7, cycle: 12, flash: 5.5 };
  var ICONS = [[311, 863, 77, 87, 0], [640, 867, 93, 78, 1.6]]; // [x, y, w, h, retardo s]: base de datos y navegador
  var GEAR_ON = 0.8;                                         // el engranaje se enciende en medio
  var DATA_TAIL = [' L413.5 298.5 L428 279', ' L684 345.7 L668 319']; // tramo final hasta la punta de cada flecha
  // El brillo del haz cruza en 2.4 s, justo cuando la lámpara destella
  var SHINE = { delay: CIRCUIT.start + CIRCUIT.flash, travel: 2.4, band: 140 };
  // Reflejo verde sobre las olas de la derecha (bajo el haz): [índice de ola, duración s, retardo s]
  var GLINTS = [[1, 5.0, 0.8], [4, 6.0, 2.3], [5, 7.0, 3.9]];

  var reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');

  function el(tag, cls, parent) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (parent) parent.appendChild(n);
    return n;
  }
  function box(n, x, y, w, h) {
    var s = n.style;
    s.left = x + 'px'; s.top = y + 'px'; s.width = w + 'px'; s.height = h + 'px';
    return n;
  }
  function piece(n, src, x, y) {
    n.style.backgroundImage = 'url("' + src.replace(/"/g, '\\"') + '")';
    n.style.backgroundPosition = (-x) + 'px ' + (-y) + 'px';
    return n;
  }
  function poly(pts, ox, oy) {
    return 'polygon(' + pts.map(function (p) { return (p[0] - ox) + 'px ' + (p[1] - oy) + 'px'; }).join(',') + ')';
  }
  function circle(parent, src, cx, cy, r, cls) {
    box(el('div', 'faro-cover faro-round', parent), cx - r, cy - r, r * 2, r * 2);
    return piece(box(el('div', 'faro-piece faro-round ' + cls, null), cx - r, cy - r, r * 2, r * 2), src, cx - r, cy - r);
  }

  var uid = 0;

  function build(fig, img) {
    var src = img.currentSrc || img.src;
    var fx = el('div', 'faro-fx');
    fx.setAttribute('aria-hidden', 'true');
    var top = []; // piezas que van encima de todos los parches

    // Filtro que convierte los trazos claros en el verde del haz (#60FF7A) con un halo suave
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    var fid = 'faro-green-' + (++uid);
    svg.innerHTML = '<defs><filter id="' + fid + '" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">' +
      '<feColorMatrix type="matrix" values="0 0 0 0 0.376  0 0 0 0 1  0 0 0 0 0.478  0.6 2 0.2 0 -0.25" result="g"/>' +
      '<feGaussianBlur in="g" stdDeviation="3" result="b"/>' +
      '<feMerge><feMergeNode in="b"/><feMergeNode in="g"/></feMerge></filter></defs>';
    var green = 'url(#' + fid + ')';
    function greenCopy(parent, x, y, cls) { // copia en verde de la pieza que la contiene
      var c = piece(el('div', 'faro-piece ' + cls, parent), src, x, y);
      c.style.filter = green;
      return c;
    }
    function at(n, t) { n.style.animationDelay = t.toFixed(2) + 's'; return n; }
    var waves = [];

    // Olas
    WAVES.forEach(function (w) {
      var x = w[0], y = w[1], W = w[2] - w[0], H = w[3] - w[1];
      var group = fx;
      var crest = !!w[8];
      if (crest) { // borde suave junto a la roca
        group = box(el('div', 'faro-group', fx), x, y, W, H);
        var m = 'linear-gradient(to ' + w[8] + ', #000 88%, transparent 100%)';
        group.style.webkitMaskImage = m; group.style.maskImage = m;
        x = 0; y = 0;
      }
      box(el('div', 'faro-cover', group), x, y, W, H);
      var p = piece(box(el('div', 'faro-piece ' + (crest ? 'faro-flex' : 'faro-swell'), group), x, y, W, H), src, w[0], w[1]);
      waves.push([p, w[0], w[1], W]);
      if (crest) {
        p.style.transformOrigin = (w[8] === 'right' ? '100%' : '0%') + ' 70%';
        p.style.setProperty('--dir', w[8] === 'right' ? 1 : -1);
      } else {
        p.style.setProperty('--ax', w[4] + 'px');
        p.style.setProperty('--ay', w[5] + 'px');
      }
      p.style.animationDuration = w[6] + 's';
      p.style.animationDelay = w[7] + 's';
    });

    // Engranaje
    var g = circle(fx, src, GEAR[0], GEAR[1], GEAR[2], 'faro-spin');
    top.push(g);

    // Íconos que se encienden en verde (el engranaje lo hace mientras gira)
    at(greenCopy(g, GEAR[0] - GEAR[2], GEAR[1] - GEAR[2], 'faro-fill faro-round faro-icon'), CIRCUIT.start + GEAR_ON);
    ICONS.forEach(function (ic) {
      var c = greenCopy(null, ic[0], ic[1], 'faro-icon');
      top.push(at(box(c, ic[0], ic[1], ic[2], ic[3]), CIRCUIT.start + ic[4]));
    });

    // Reflejo del haz en el mar
    GLINTS.forEach(function (gl) {
      var w = waves[gl[0]];
      var c = greenCopy(w[0], w[1], w[2], 'faro-fill faro-glint');
      c.style.setProperty('--w', w[3] + 'px');
      c.style.animationDuration = gl[1] + 's';
      at(c, gl[2]);
    });

    // Destellos alrededor
    SPARKS.forEach(function (s) {
      var p = circle(fx, src, s[0], s[1], s[2], 'faro-twinkle faro-lighten');
      p.style.animationDuration = s[3] + 's';
      p.style.animationDelay = s[4] + 's';
      top.push(p);
    });

    // Flechas punteadas
    svg.setAttribute('class', 'faro-paths');
    svg.setAttribute('width', SIZE); svg.setAttribute('height', SIZE);
    svg.setAttribute('viewBox', '0 0 ' + SIZE + ' ' + SIZE);
    svg.setAttribute('focusable', 'false');
    ['faro-dash-cover', 'faro-dash'].forEach(function (cls) {
      PATHS.forEach(function (d, i) {
        var path = document.createElementNS(NS, 'path');
        path.setAttribute('d', d);
        path.setAttribute('class', cls);
        if (cls === 'faro-dash') path.style.animationDelay = (-i * 0.6) + 's';
        svg.appendChild(path);
      });
    });
    fx.appendChild(svg);

    // Haz de luz
    var bc = box(el('div', 'faro-cover', fx), BEAM.x, BEAM.y, BEAM.w, BEAM.h);
    // el parche empieza en x=598; la copia del haz se solapa unos px con la linterna para no dejar costura al girar
    bc.style.clipPath = poly(BEAM.hull.map(function (p) { return [Math.max(p[0], 598), p[1]]; }), BEAM.x, BEAM.y);
    var beam = piece(box(el('div', 'faro-piece faro-beam', null), BEAM.x, BEAM.y, BEAM.w, BEAM.h), src, BEAM.x, BEAM.y);
    beam.style.clipPath = poly(BEAM.hull, BEAM.x, BEAM.y);
    beam.style.transformOrigin = (BEAM.pivot[0] - BEAM.x) + 'px ' + (BEAM.pivot[1] - BEAM.y) + 'px';
    var shine = el('div', 'faro-shine', beam);
    shine.style.clipPath = poly(BEAM.green, BEAM.x, BEAM.y);
    el('i', '', shine);
    BEAM.sparks.forEach(function (s) {
      var r = s[2];
      var p = piece(box(el('div', 'faro-piece faro-round faro-lighten faro-pop', beam), s[0] - r - BEAM.x, s[1] - r - BEAM.y, r * 2, r * 2), src, s[0] - r, s[1] - r);
      // el destello "salta" justo cuando la franja de luz pasa sobre él
      var t = (s[0] - BEAM.x + SHINE.band / 2) / (BEAM.w + SHINE.band) * SHINE.travel;
      p.style.animationDelay = (SHINE.delay + t - 0.3).toFixed(2) + 's';
    });
    fx.appendChild(beam);
    box(el('div', 'faro-glow', fx), LAMP[0] - LAMP[2], LAMP[1] - LAMP[2], LAMP[2] * 2, LAMP[2] * 2);
    var fr = LAMP[2] * 1.7;
    at(box(el('div', 'faro-glow faro-flash', fx), LAMP[0] - fr, LAMP[1] - fr, fr * 2, fr * 2), CIRCUIT.start);

    // Datos verdes que suben por las flechas hacia la luz
    PATHS.forEach(function (d, i) {
      var dot = el('div', 'faro-data faro-data-' + i, null);
      dot.style.offsetPath = "path('" + d + DATA_TAIL[i] + "')";
      top.push(at(dot, CIRCUIT.start));
    });

    top.forEach(function (n) { fx.appendChild(n); });

    // Escala la capa al tamaño real de la imagen
    function fit() {
      var k = img.clientWidth / SIZE;
      fx.style.left = img.offsetLeft + 'px';
      fx.style.top = img.offsetTop + 'px';
      fx.style.transform = 'scale(' + k + ')';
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
    requestAnimationFrame(function () { requestAnimationFrame(function () { fx.classList.add('is-ready'); }); });
    return fx;
  }

  export function initFaro(fig) {
    if (fig.__faro) return;
    var img = fig.querySelector('img');
    if (!img) return;
    fig.__faro = true;
    var start = function () {
      if (reduce && reduce.matches) return;
      var go = function () { build(fig, img); };
      (img.decode ? img.decode() : Promise.resolve()).then(go, go);
    };
    if (img.complete && img.naturalWidth) start();
    else img.addEventListener('load', start, { once: true });
  }
