// ==========================================
// SKETCH DEL ENCABEZADO — "Cuerdas de señal"
// Líneas de onda que vibran cerca del cursor y dejan una onda expansiva al hacer clic.
// Canvas 2D puro (sin librerías). Se pausa fuera de pantalla y respeta "reducir movimiento".
// ==========================================
(() => {
  const contenedor = document.getElementById('hero-sketch');
  if (!contenedor) return;
  const canvas = contenedor.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const pista = contenedor.querySelector('.hero-sketch-hint');
  const movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)');

  let ancho = 0;
  let alto = 0;
  let colores = { tinta: '#1A1A1A', acento: '#8C4A32' };

  // Cursor real y cursor suavizado (el suavizado evita que las líneas salten)
  const cursor = { x: -9999, y: -9999, activo: false };
  const suave = { x: -9999, y: -9999 };
  let energia = 0;           // sube con la velocidad del cursor
  let energiaObjetivo = 0;
  const ondas = [];          // ondas expansivas de los clics

  let visible = true;
  let animando = false;
  let tiempoInicio = performance.now();
  let ondaDeInvitacion = false;

  function leerColores() {
    const estilo = getComputedStyle(document.documentElement);
    colores = {
      tinta: estilo.getPropertyValue('--ink-charcoal').trim() || '#1A1A1A',
      acento: estilo.getPropertyValue('--accent-terracotta').trim() || '#8C4A32'
    };
  }

  function ajustarTamano() {
    const rect = contenedor.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ancho = rect.width;
    alto = rect.height;
    canvas.width = Math.round(ancho * dpr);
    canvas.height = Math.round(alto * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!animando) dibujar(performance.now());
  }

  function numeroDeLineas() {
    return ancho < 500 ? 9 : 14;
  }

  function dibujar(ahora) {
    const t = (ahora - tiempoInicio) / 1000;
    ctx.clearRect(0, 0, ancho, alto);

    // Suavizado del cursor y de la energía
    if (cursor.activo) {
      if (suave.x < -1000) { suave.x = cursor.x; suave.y = cursor.y; }
      suave.x += (cursor.x - suave.x) * 0.14;
      suave.y += (cursor.y - suave.y) * 0.14;
    }
    energiaObjetivo *= 0.94;
    const base = cursor.activo ? 0.35 : 0;
    energia += (Math.max(base, energiaObjetivo) - energia) * 0.08;

    // Ondas expansivas vigentes
    for (let k = ondas.length - 1; k >= 0; k--) {
      if (t - ondas[k].t0 > 2.6) ondas.splice(k, 1);
    }

    const n = numeroDeLineas();
    const margen = alto * 0.12;
    const separacion = (alto - margen * 2) / (n - 1);
    const paso = 6;
    const sigmaX = Math.max(60, ancho * 0.16);
    const sigmaY = separacion * 2.2;
    const lineaAcento = Math.floor(n / 2);

    for (let i = 0; i < n; i++) {
      const yBase = margen + i * separacion;
      let energiaLinea = 0;

      ctx.beginPath();
      for (let x = 0; x <= ancho + paso; x += paso) {
        // Movimiento en reposo: una respiración lenta, distinta en cada línea
        const respiracion = 0.5 + 0.5 * Math.sin(t * 0.35 + i * 0.9);
        let y = yBase + Math.sin(x * 0.012 + t * 0.7 + i * 0.55) * 3 * respiracion;

        // Vibración cerca del cursor, como una cuerda pulsada
        if (cursor.activo || energia > 0.01) {
          const dx = x - suave.x;
          const dy = yBase - suave.y;
          const g = Math.exp(-(dx * dx) / (2 * sigmaX * sigmaX)) * Math.exp(-(dy * dy) / (2 * sigmaY * sigmaY));
          const d = g * energia * 22 * Math.sin(x * 0.075 - t * 7 + i * 0.8);
          y += d;
          energiaLinea = Math.max(energiaLinea, Math.abs(d) / 22);
        }

        // Ondas expansivas de los clics
        for (const onda of ondas) {
          const edad = t - onda.t0;
          const radio = edad * 380;
          const dx = x - onda.x;
          const dy = yBase - onda.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const banda = Math.exp(-((dist - radio) ** 2) / (2 * 28 * 28));
          const d = banda * 20 * Math.exp(-edad * 1.4) * Math.sin(dist * 0.07);
          y += d;
          energiaLinea = Math.max(energiaLinea, Math.abs(d) / 20);
        }

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      // Las líneas "se encienden" cuando vibran
      const esAcento = i === lineaAcento;
      ctx.strokeStyle = esAcento ? colores.acento : colores.tinta;
      ctx.globalAlpha = esAcento ? 0.9 : Math.min(0.85, 0.22 + energiaLinea * 0.9);
      ctx.lineWidth = esAcento ? 1.6 : 1.1;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function cuadro(ahora) {
    if (!animando) return;
    dibujar(ahora);

    // Una sola onda de invitación al inicio, para que se note que es interactivo
    const t = (ahora - tiempoInicio) / 1000;
    if (!ondaDeInvitacion && t > 1.6) {
      ondaDeInvitacion = true;
      ondas.push({ x: ancho * 0.5, y: alto * 0.5, t0: t });
    }
    requestAnimationFrame(cuadro);
  }

  function iniciar() {
    if (animando || movimientoReducido.matches || !visible || document.hidden) return;
    animando = true;
    requestAnimationFrame(cuadro);
  }

  function detener() {
    animando = false;
  }

  function ocultarPista() {
    if (pista) pista.style.opacity = '0';
  }

  // Interacción
  let ultimo = null;
  contenedor.addEventListener('pointermove', (e) => {
    const rect = contenedor.getBoundingClientRect();
    cursor.x = e.clientX - rect.left;
    cursor.y = e.clientY - rect.top;
    cursor.activo = true;
    if (ultimo) {
      const v = Math.hypot(e.clientX - ultimo.x, e.clientY - ultimo.y);
      energiaObjetivo = Math.min(1, Math.max(energiaObjetivo, v / 18));
    }
    ultimo = { x: e.clientX, y: e.clientY };
  });

  contenedor.addEventListener('pointerleave', () => {
    cursor.activo = false;
    ultimo = null;
  });

  contenedor.addEventListener('pointerdown', (e) => {
    const rect = contenedor.getBoundingClientRect();
    const t = (performance.now() - tiempoInicio) / 1000;
    ondas.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, t0: t });
    if (ondas.length > 6) ondas.shift();
    ocultarPista();
  });

  contenedor.addEventListener('pointerenter', ocultarPista, { once: true });

  // Pausa cuando no se ve o la pestaña está oculta
  new IntersectionObserver((entradas) => {
    visible = entradas[0].isIntersecting;
    if (visible) iniciar(); else detener();
  }).observe(contenedor);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) detener(); else iniciar();
  });

  // Colores según el tema (claro, oscuro o automático)
  new MutationObserver(() => {
    leerColores();
    if (!animando) dibujar(performance.now());
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  movimientoReducido.addEventListener('change', () => {
    if (movimientoReducido.matches) {
      detener();
      dibujar(performance.now());
    } else {
      iniciar();
    }
  });

  const observadorTamano = new ResizeObserver(ajustarTamano);
  observadorTamano.observe(contenedor);

  leerColores();
  ajustarTamano();
  if (pista && window.matchMedia('(hover: none)').matches) pista.textContent = 'TOCA LAS ONDAS';
  if (movimientoReducido.matches && pista) pista.hidden = true;
  iniciar();
})();
