let datosProyectos = [
  {
    id: 'carmenere',
    video: 'videos/carmenere.mp4',
    codigo: 'PROYECTO-09',
    categoria: 'web',
    categoriaLabel: 'WEB & INTERFACES',
    titulo: 'El Redescubrimiento del Carménère',
    resumen: 'Experiencia de realidad virtual en el navegador sobre la cepa que Chile conservó tras la filoxera. Se recorre una bodega con expedientes interactivos, audio espacial 8D y un recorrido guiado de 60 segundos. Proyecto para el concurso Chile Re-Descubre.',
    imagen: 'carmenere.jpg',
    github: 'https://github.com/joandbe/Carmenere-VR',
    demo: 'https://joandbe.github.io/Carmenere-VR/',
    herramientas: ['A-Frame', 'Realidad Virtual', 'Web Audio API'],
    destacado: true
  },
  {
    id: 'electrodomestico',
    video: 'videos/electrodomestico.mp4',
    codigo: 'PROYECTO-01',
    categoria: 'web',
    categoriaLabel: 'WEB & INTERFACES',
    titulo: 'Interfaz Electrodoméstico',
    resumen: 'Sistema de control y visualización para dispositivo electrodoméstico con diseño de paneles interactivos de control e interfaces de usuario físicas.',
    imagen: 'interfaz electrodomestico.png',
    github: 'https://github.com/joandbe/T.-Interfaces',
    herramientas: ['Arduino', 'Prototipado', 'Interfaz']
  },
  {
    id: 'transcripcion',
    video: 'videos/transcripcion.mp4',
    codigo: 'PROYECTO-02',
    categoria: 'audio',
    categoriaLabel: 'AUDIO & PROCESAMIENTO',
    titulo: 'Voice Transcription & Audio Analysis',
    resumen: 'Interfaz de análisis espectral en tiempo real que evalúa volumen en amplitud, decibeles aproximados y frecuencia principal mediante micrófono.',
    imagen: 'Voice Transcription.png',
    github: 'https://github.com/joandbe/voice-transcription',
    demo: 'https://joandbe.github.io/voice-transcription/',
    herramientas: ['Web Audio API', 'Análisis FFT', 'JavaScript']
  },
  {
    id: 'maxmsp',
    codigo: 'PROYECTO-03',
    categoria: 'audio',
    categoriaLabel: 'AUDIO & PROCESAMIENTO',
    titulo: 'Patch Interactivo de Procesamiento (Max/MSP)',
    resumen: 'Entorno modular de procesamiento de audio en tiempo real con control de volumen, filtros biquad y visualización espectral interactiva.',
    imagen: 'Interfaz audio.png',
    github: 'https://github.com/joandbe/Interfaz-audio',
    demo: 'https://joandbe.github.io/Interfaz-audio/',
    herramientas: ['Max/MSP', 'DSP', 'Audio Patching']
  },
  {
    id: 'sonificador',
    video: 'videos/sonificador.mp4',
    codigo: 'PROYECTO-04',
    categoria: 'audio',
    categoriaLabel: 'AUDIO & PROCESAMIENTO',
    titulo: 'Sonificador RGB Interactivo',
    resumen: 'Sistema de síntesis visual interactiva que traduce propiedades lumínicas y cromáticas de imágenes en frecuencias y tonalidades musicales.',
    imagen: 'Sonificador.png',
    github: 'https://github.com/joandbe/Sonificacion-imagenes',
    demo: 'https://joandbe.github.io/Sonificacion-imagenes/',
    herramientas: ['JavaScript', 'p5.js', 'Web Audio API', 'HTML5']
  },
  {
    id: 'idiomas',
    video: 'videos/idiomas.mp4',
    codigo: 'PROYECTO-05',
    categoria: 'web',
    categoriaLabel: 'WEB & INTERFACES',
    titulo: 'El sonido de los idiomas',
    resumen: 'Plataforma interactiva de entrenamiento auditivo y desafíos temporales para comparar muestras acústicas de diferentes lenguas del mundo.',
    imagen: 'Idiomas.png',
    github: 'https://github.com/joandbe/Idiomas',
    demo: 'https://joandbe.github.io/Idiomas/',
    herramientas: ['HTML5 Semántico', 'CSS Grid', 'JavaScript Vanilla']
  },
  {
    id: 'morse',
    video: 'videos/morse.mp4',
    codigo: 'PROYECTO-06',
    categoria: 'web',
    categoriaLabel: 'WEB & INTERFACES',
    titulo: 'Entrenador Morse',
    resumen: 'Simulador de misiones en código Morse con control físico mediante microcontrolador y pulsadores integrados.',
    imagen: 'morse.png',
    github: 'https://github.com/joandbe/Morse',
    herramientas: ['Arduino', 'Web Serial', 'Hardware']
  },
  {
    id: 'lampara',
    video: 'videos/lampara.mp4',
    codigo: 'PROYECTO-07',
    categoria: 'audio',
    categoriaLabel: 'AUDIO & PROCESAMIENTO',
    titulo: 'Lámpara Interactiva',
    resumen: 'Sistema lumínico controlado por hardware y web que traduce entradas de audio y micrófono en patrones dinámicos de LEDs direccionables.',
    imagen: 'lampara.png',
    anatomia: 'lampara-anatomia.html',
    github: 'https://github.com/joandbe/Lampara-Interactiva-',
    herramientas: ['Arduino', 'WS2812B', 'Web Audio API']
  },
  {
    id: 'arjs',
    video: 'videos/arjs.mp4',
    codigo: 'PROYECTO-08',
    categoria: 'web',
    categoriaLabel: 'WEB & INTERFACES',
    titulo: 'AR.js Experience',
    resumen: 'Prototipo de realidad aumentada basada en web para visualización espacial e interacción con modelos 3D.',
    imagen: 'arjs.jpg',
    github: 'https://github.com/joandbe/ar.js',
    herramientas: ['WebAR', 'AR.js', 'Three.js']
  }

];

const gridContainer = document.getElementById('proyectos-grid');
const filterButtons = document.querySelectorAll('.filter-btn');

// Si una imagen no existe, muestra un marcador con el título en vez del ícono roto
function conFallbackDeImagen(img, titulo) {
  if (!img) return;
  img.addEventListener('error', () => {
    const marcador = document.createElement('div');
    marcador.className = 'thumb-fallback';
    marcador.textContent = titulo;
    img.replaceWith(marcador);
  }, { once: true });
}

// Pausas de la entrada inicial: se acortan para que se lea como una ola, no como una fila
const RETRASOS_ENTRADA = [260, 390, 490, 565, 620, 655, 675, 685, 690];
let primeraCarga = true;

function renderizarProyectos(filtro = 'todos') {
  if (!gridContainer) return;
  gridContainer.innerHTML = '';
  const filtrados = filtro === 'todos' ? datosProyectos : datosProyectos.filter(p => p.categoria === filtro);

  filtrados.forEach(proyecto => {
    const article = document.createElement('article');
    article.className = proyecto.destacado ? 'project-entry destacada' : 'project-entry';
    article.tabIndex = 0;
    article.setAttribute('role', 'button');
    article.setAttribute('aria-label', `${proyecto.titulo}: ver detalle`);
    // Nombre estable para que View Transitions reconozca la misma tarjeta al filtrar
    article.style.viewTransitionName = `tarjeta-${proyecto.id}`;
    if (primeraCarga) {
      article.classList.add('entrada-inicial');
      const i = gridContainer.children.length;
      article.style.setProperty('--delay', `${RETRASOS_ENTRADA[Math.min(i, RETRASOS_ENTRADA.length - 1)]}ms`);
      article.addEventListener('animationend', () => article.classList.remove('entrada-inicial'), { once: true });
    }
    article.innerHTML = `
      <div>
        <div class="entry-header">
          <span class="mono-tag">${proyecto.codigo}</span>
          <span class="mono-tag accent-text">${proyecto.categoriaLabel}</span>
        </div>
        <div class="entry-thumb-box">
          <img src="${proyecto.imagen}" alt="${proyecto.titulo}">
        </div>
        <h3 class="entry-title">${proyecto.titulo}</h3>
        <p class="entry-summary">${proyecto.resumen}</p>
      </div>
      <div class="entry-footer">
        <div>${proyecto.herramientas.map(h => `<span class="tech-pill">${h}</span>`).join('')}</div>
        <span class="mono-tag accent-text">VER DETALLE →</span>
      </div>
    `;
    conFallbackDeImagen(article.querySelector('.entry-thumb-box img'), proyecto.titulo);
    article.addEventListener('click', () => abrirModalProyecto(proyecto, article));
    article.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        abrirModalProyecto(proyecto, article);
      }
    });
    gridContainer.appendChild(article);
  });
  primeraCarga = false;
}

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    const filtro = btn.dataset.filter;
    if (document.startViewTransition) {
      document.startViewTransition(() => renderizarProyectos(filtro));
    } else {
      renderizarProyectos(filtro);
    }
  });
});

// ==========================================
// CONTROL DE TEMA SUN-MOON THREE-WAY
// ==========================================
const themeBtn = document.getElementById('theme-toggle-btn');
const themeStatusLabel = document.getElementById('theme-status-label');
let currentThemeMode = 'auto';

function aplicarTema(modo) {
  currentThemeMode = modo;
  const html = document.documentElement;
  
  if (themeBtn) themeBtn.setAttribute('data-mode', modo);

  const temaAntes = document.documentElement.getAttribute('data-theme');
  queueMicrotask(() => {
    if (anatomiaActual && document.documentElement.getAttribute('data-theme') !== temaAntes) mostrarAnatomia(anatomiaActual);
  });

  if (modo === 'auto') {
    const hora = new Date().getHours();
    if (hora >= 20 || hora < 5) {
      html.setAttribute('data-theme', 'dark');
    } else {
      html.setAttribute('data-theme', 'light');
    }
    if (themeStatusLabel) themeStatusLabel.textContent = 'AUTO';
    if (themeBtn) themeBtn.setAttribute('aria-label', 'Cambiar tema (Actual: Automático, siguiente: Claro)');
  } else if (modo === 'light') {
    html.setAttribute('data-theme', 'light');
    if (themeStatusLabel) themeStatusLabel.textContent = 'CLARO';
    if (themeBtn) themeBtn.setAttribute('aria-label', 'Cambiar tema (Actual: Claro, siguiente: Oscuro)');
  } else if (modo === 'dark') {
    html.setAttribute('data-theme', 'dark');
    if (themeStatusLabel) themeStatusLabel.textContent = 'OSCURO';
    if (themeBtn) themeBtn.setAttribute('aria-label', 'Cambiar tema (Actual: Oscuro, siguiente: Automático)');
  }
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    if (currentThemeMode === 'auto') aplicarTema('light');
    else if (currentThemeMode === 'light') aplicarTema('dark');
    else aplicarTema('auto');
  });

  themeBtn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      if (currentThemeMode === 'auto') aplicarTema('light');
      else if (currentThemeMode === 'light') aplicarTema('dark');
      else aplicarTema('auto');
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (currentThemeMode === 'auto') aplicarTema('dark');
      else if (currentThemeMode === 'dark') aplicarTema('light');
      else aplicarTema('auto');
    }
  });
}

aplicarTema('auto');

const modalProyecto = document.getElementById('proyecto-modal');
const cerrarModalBtn = document.getElementById('cerrar-modal-btn');
let elementoQueAbrioModal = null;

function abrirModalProyecto(p, origen) {
  if (!modalProyecto) return;
  elementoQueAbrioModal = origen || document.activeElement;
  document.getElementById('modal-codigo').textContent = p.codigo;
  document.getElementById('modal-categoria').textContent = p.categoriaLabel;
  document.getElementById('modal-titulo').textContent = p.titulo;
  document.getElementById('modal-descripcion').textContent = p.resumen;

  const contenedorImagen = document.getElementById('modal-imagen-container');
  contenedorImagen.innerHTML = '';
  if (p.video) {
    // Grabación del proyecto en uso: en bucle y sin sonido; con "reducir movimiento" no arranca sola
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const video = document.createElement('video');
    video.src = p.video;
    video.poster = p.imagen;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.autoplay = !quieto;
    video.controls = quieto;
    video.preload = 'metadata';
    video.setAttribute('aria-label', `Grabación de ${p.titulo} en uso`);
    contenedorImagen.appendChild(video);
  } else {
    const img = document.createElement('img');
    img.src = p.imagen;
    img.alt = p.titulo;
    contenedorImagen.appendChild(img);
    conFallbackDeImagen(img, p.titulo);
  }

  document.getElementById('modal-github-link').href = p.github;
  const demoLink = document.getElementById('modal-demo-link');
  if (demoLink) {
    if (p.demo) {
      demoLink.href = p.demo;
      demoLink.hidden = false;
    } else {
      demoLink.hidden = true;
    }
  }
  document.getElementById('modal-herramientas').innerHTML = p.herramientas.map(h => `<li>${h}</li>`).join('');
  mostrarAnatomia(p.anatomia);

  modalProyecto.classList.add('open');
  modalProyecto.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-abierto');
  if (cerrarModalBtn) cerrarModalBtn.focus();
}

// Figura interactiva "Cómo funciona" (solo en proyectos que la tienen)
const anatomia = document.getElementById('modal-anatomia');
const anatomiaFrame = document.getElementById('modal-anatomia-frame');
let anatomiaActual = null;

function temaResuelto() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'oscuro' : 'claro';
}

function mostrarAnatomia(archivo) {
  anatomiaActual = archivo || null;
  if (!anatomia || !anatomiaFrame) return;
  if (!archivo) {
    anatomia.hidden = true;
    anatomiaFrame.removeAttribute('src');
    return;
  }
  anatomia.hidden = false;
  anatomiaFrame.style.height = '';
  anatomiaFrame.src = `${archivo}?tema=${temaResuelto()}`;
}

window.addEventListener('message', (e) => {
  if (!anatomiaFrame || e.source !== anatomiaFrame.contentWindow || !e.data) return;
  if (e.data.tipo === 'anatomia-altura' && Number.isFinite(e.data.alto)) {
    anatomiaFrame.style.height = `${Math.min(e.data.alto, 2000)}px`;
  } else if (e.data.tipo === 'anatomia-cerrar') {
    cerrarModalProyecto();
  }
});

function cerrarModalProyecto() {
  if (!modalProyecto || !modalProyecto.classList.contains('open')) return;
  mostrarAnatomia(null);
  const videoAbierto = modalProyecto.querySelector('.modal-visual video');
  if (videoAbierto) videoAbierto.pause();
  modalProyecto.classList.remove('open');
  modalProyecto.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-abierto');
  if (elementoQueAbrioModal && document.body.contains(elementoQueAbrioModal)) {
    elementoQueAbrioModal.focus();
  }
}

if (cerrarModalBtn) cerrarModalBtn.addEventListener('click', cerrarModalProyecto);

if (modalProyecto) {
  modalProyecto.addEventListener('click', (e) => {
    if (e.target === modalProyecto) cerrarModalProyecto();
  });

  // Mantiene el foco del teclado dentro del modal mientras está abierto
  modalProyecto.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const enfocables = [...modalProyecto.querySelectorAll('button, a[href]:not([hidden])')];
    if (!enfocables.length) return;
    const primero = enfocables[0];
    const ultimo = enfocables[enfocables.length - 1];
    if (e.shiftKey && document.activeElement === primero) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primero.focus();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') cerrarModalProyecto();
});

document.addEventListener('DOMContentLoaded', () => {
  renderizarProyectos();
});