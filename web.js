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
    const ua = navigator.userAgent, d = document.createElement('div'); d.id = 'instalar'; const otro = /CriOS|FxiOS|EdgiOS|OPiOS|GSA|FBAN|FBAV|Instagram|WhatsApp|Line\//.test(ua) || !/Safari\//.test(ua), nuevo = +(ua.match(/Version\/(\d+)/) || [])[1] >= 26;
    const ic = t => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + t + '</svg>', COMP = ic('<path d="M12 15V3m0 0L8 7m4-4 4 4M7 10H5v11h14V10h-2"/>'), MAS = ic('<path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3.5"/>'), SUMA = ic('<path d="M12 8v8m-4-4h8M4 4h16v16H4z"/>');
    let guardado = ''; try { guardado = (localStorage.getItem('brotal.idioma') || '').replace(/"/g, ''); } catch (e) { /* sin memoria */ } const en = guardado ? guardado === 'en' : !/^es/i.test(navigator.language || 'es'), D = (a, b) => en ? b : a;
    const pasos = en ? [...(nuevo ? ['Tap ' + MAS + ' in the Safari bar. If you already see ' + COMP + ', tap it and go to step 3.', 'Tap <b>Share</b> ' + COMP] : ['Tap <b>Share</b> ' + COMP + ' in the Safari bar, at the bottom.']), 'Scroll down the list and choose <b>Add to Home Screen</b> ' + SUMA + '. If it isn\'t there, tap <b>View More</b>.', 'Tap <b>Add</b>. If it offers to open it as an app, leave that on.'] : [...(nuevo ? ['Tocá ' + MAS + ' en la barra de Safari. Si ya ves ' + COMP + ', tocá ese y seguí con el paso 3.', 'Tocá <b>Compartir</b> ' + COMP] : ['Tocá <b>Compartir</b> ' + COMP + ' en la barra de Safari, abajo.']), 'Bajá en la lista y elegí <b>Agregar a inicio</b> ' + SUMA + '. Si no aparece, tocá <b>Ver más</b>.', 'Tocá <b>Agregar</b>. Si te ofrece abrirla como app, dejalo activado.'];
    d.innerHTML = '<img src="icono-180.png" alt="" width="84" height="84"><h1>' + D('Instalá Brotal', 'Install Brotal') + '</h1>' + (otro ? D('<p>Para instalarla hay que abrir este link en Safari. Copialo y pegalo ahí.</p><button class="copia">Copiar el link</button>', '<p>To install it, open this link in Safari. Copy it and paste it there.</p><button class="copia">Copy the link</button>') : D('<p>El iPhone no deja instalar desde un botón de la página. Se hace desde la barra de Safari:</p>', '<p>iPhones can\'t install from a button on the page. You do it from the Safari bar:</p>') + '<ol>' + pasos.map(t => '<li><span>' + t + '</span></li>').join('') + '</ol>') + D('<p>Hacelo antes de jugar: lo que avances acá no pasa a la app instalada.</p><button class="sin">Jugar sin instalar</button>', '<p>Do it before playing: progress made here doesn\'t carry over to the installed app.</p><button class="sin">Play without installing</button>') + (otro ? '' : '<div class="flecha" aria-hidden="true">' + ic('<path d="M12 4v16m0 0-6-6m6 6 6-6"/>') + '</div>');
    const cp = d.querySelector('.copia'); if (cp) cp.onclick = () => { const l = location.href.split(/[?#]/)[0], mal = () => { cp.textContent = l; cp.style.userSelect = cp.style.webkitUserSelect = 'text'; }; try { navigator.clipboard.writeText(l).then(() => { cp.textContent = D('Copiado. Pegalo en Safari', 'Copied. Paste it in Safari'); }, mal); } catch (e) { mal(); } };
    d.querySelector('.sin').onclick = () => { try { localStorage.setItem('brotal.sininstalar', '1'); } catch (e) { /* igual se juega */ } d.remove(); }; document.body.append(d);
  }
})();
