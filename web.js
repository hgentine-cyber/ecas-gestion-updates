// Lo que en Android hace la app, acá lo hace el navegador: compartir, actualizar y guardar para jugar sin internet.
(() => {
  if (!Object.hasOwn) Object.hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const reg = 'serviceWorker' in navigator ? navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => null) : Promise.resolve(null);
  let espera = null, aplicando = false;
  const hay = w => { espera = w; if (window.alVersion) window.alVersion('nueva'); };
  const sigue = n => { if (n) n.addEventListener('statechange', () => { if (n.state === 'installed' && navigator.serviceWorker.controller) hay(n); }); };
  const mirar = r => { if (!r) return; if (r.waiting && navigator.serviceWorker.controller) hay(r.waiting); sigue(r.installing); r.addEventListener('updatefound', () => sigue(r.installing)); };
  if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('controllerchange', () => { if (aplicando) location.reload(); });
  let ultimo = Date.now();
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - ultimo > 18e5) { ultimo = Date.now(); reg.then(r => r && r.update().catch(() => {})); } });
  window.Telefono = {
    listo() { reg.then(r => { mirar(r); if (r) r.update().catch(() => {}); }); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); },
    aplicar() { if (!espera) return location.reload(); aplicando = true; espera.postMessage('ya'); setTimeout(() => location.reload(), 4000); },
    instalar() {},
    compartir(t) { const copia = () => navigator.clipboard && navigator.clipboard.writeText(t).catch(() => {}); if (navigator.share) navigator.share({ text: t }).catch(e => { if (e.name !== 'AbortError') copia(); }); else copia(); }
  };
  for (const e of ['gesturestart', 'dblclick']) document.addEventListener(e, x => x.preventDefault(), { passive: false });

  /* En iPhone, la app agregada a inicio guarda su avance aparte del de Safari: por eso conviene instalarla antes de empezar. */
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), instalada = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches;
  let ya = false; try { ya = localStorage.getItem('brotal.sininstalar') === '1'; } catch (e) { /* sin memoria */ }
  if (ios && !instalada && !ya) {
    const d = document.createElement('div'); d.id = 'instalar'; const otro = /CriOS|FxiOS|EdgiOS|FBAN|FBAV|Instagram|WhatsApp/.test(navigator.userAgent);
    d.innerHTML = '<img src="icono-180.png" alt="" width="96" height="96"><h1>Instalá Brotal</h1>' + (otro ? '<p>Abrí este link en Safari para poder instalarla.</p>' : '') + '<ol><li><span>Tocá <b>Compartir</b></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m0 0L8 7m4-4 4 4M7 10H5v11h14V10h-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></li><li><span>Elegí <b>Agregar a inicio</b></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8v8m-4-4h8M4 4h16v16H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></li><li><span>Abrila desde el ícono nuevo</span></li></ol><p>Si no ves Compartir, buscalo en el menú de tres puntos de Safari.</p><p>Lo que avances acá no pasa a la app instalada.</p><button>Jugar sin instalar</button>';
    d.querySelector('button').onclick = () => { try { localStorage.setItem('brotal.sininstalar', '1'); } catch (e) { /* igual se juega */ } d.remove(); }; document.body.append(d);
  }
})();
