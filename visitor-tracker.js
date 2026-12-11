/* ════════════════════════════════════════════════════
   VISITOR TRACKER — Fonsec System Tech
   Avisa por notificación push cuando alguien entra a la página.
   Usa ntfy.sh (gratis, sin registro):
   1) Instala la app "ntfy" en tu celular.
   2) Suscríbete al tema: fonsec-tech-visitantes-3043469821
   3) Cada visita te llega al teléfono con equipo, hora y ciudad.
════════════════════════════════════════════════════ */
(function visitorTracker() {
  'use strict';

  var TOPIC = 'fonsec-tech-visitantes-3043469821';

  function sendNotification(title, body, tags) {
    try {
      fetch('https://ntfy.sh/' + TOPIC, {
        method: 'POST',
        headers: {
          'Title': title,
          'Tags': tags || 'eye',
          'Priority': 'high'
        },
        body: body
      }).catch(function () { /* silencioso: nunca rompe la página */ });
    } catch (e) { /* nunca rompe la página */ }
  }

  /* ── Info del equipo (marca / modelo / SO) ─────────── */
  function brandFromText(text) {
    var brands = ['Redmi','Xiaomi','Samsung','Motorola','Huawei','Honor','Oppo','Realme','Vivo','Infinix','Tecno','ZTE','LG','Nokia','OnePlus','Google Pixel','iPhone','iPad','Apple','Asus','POCO','Blackview','Doogee','Cubot'];
    text = (text || '').toLowerCase().replace(/applewebkit/g, '');
    for (var i = 0; i < brands.length; i++) {
      if (text.indexOf(brands[i].toLowerCase()) !== -1) return brands[i];
    }
    return '';
  }

  /* ── Versión de Windows según platformVersion ──────── */
  function windowsVersion(pv) {
    if (!pv) return '';
    var parts = String(pv).split('.');
    var major = parseInt(parts[0], 10) || 0;
    var minor = parseInt(parts[1], 10) || 0;
    if (major >= 15) return 'Windows 11';
    if (major === 10) return 'Windows 10';
    if (major === 6 && minor === 3) return 'Windows 8.1';
    if (major === 6 && minor === 2) return 'Windows 8';
    if (major === 6 && minor === 1) return 'Windows 7';
    return 'Windows ' + pv;
  }

  function getDevice(uaData) {
    var ua = navigator.userAgent || '';
    var info = { brand: '', model: '', os: '', ram: '', cores: '' };
    var done = false;

    // RAM y núcleos aproximados (Chrome/Edge/Android)
    if (navigator.deviceMemory) info.ram = '~' + navigator.deviceMemory + ' GB';
    if (navigator.hardwareConcurrency) info.cores = navigator.hardwareConcurrency;

    function finishOnce(i) {
      if (done) return;
      done = true;
      finish(i);
    }

    if (uaData && uaData.getHighEntropyValues) {
      // Timeout de seguridad: si el navegador no responde, seguimos con UA normal
      setTimeout(function () { finishOnce(info); }, 2500);
      uaData.getHighEntropyValues(['model', 'platform', 'platformVersion', 'brands'])
        .then(function (h) {
          info.model  = h.model || '';
          info.os     = h.platform || '';
          info.brand  = brandFromText((h.model || '') + ' ' + ua) || brandFromText(ua);
          if (/windows/i.test(info.os) && h.platformVersion) {
            info.os = windowsVersion(h.platformVersion);
          }
          finishOnce(info);
        })
        .catch(function () { finishOnce(info); });
    } else {
      // Fallback sin userAgentData: adivinar Windows por el UA
      var m = ua.match(/Windows NT (\d+)\.(\d+)/);
      if (m) {
        var nt = parseInt(m[1], 10) * 10 + parseInt(m[2], 10);
        info.os = nt >= 150 ? 'Windows 11' : nt >= 100 ? 'Windows 10' : nt === 63 ? 'Windows 8.1' : nt === 62 ? 'Windows 8' : nt === 61 ? 'Windows 7' : 'Windows';
      }
      finishOnce(info);
    }

    function finish(i) {
      i.brand = i.brand || brandFromText(ua);
      i.os = i.os || (/iPhone|iPad/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac/.test(ua) ? 'macOS' : 'Desconocido');
      window.__fonsecDevice = i;
      reportVisit(i);
    }
  }

  /* ── Ubicación aproximada por IP (sin permisos) ────── */
  function getLocation(cb) {
    var called = false;
    function done(loc) { if (!called) { called = true; cb(loc); } }
    // Timeout: si ipapi.co no responde en 4s, notificamos igual sin ciudad
    setTimeout(function () { done({}); }, 4000);
    fetch('https://ipapi.co/json/')
      .then(function (r) { return r.json(); })
      .then(function (d) {
        done({
          city: d.city || '',
          region: d.region || d.region_code || '',
          country: d.country_name || '',
          isp: d.org || ''
        });
      })
      .catch(function () { done({}); });
  }

  /* ── Hora del visitante ────────────────────────────── */
  function visitTime() {
    try {
      return new Intl.DateTimeFormat('es-CO', {
        hour: 'numeric', minute: '2-digit',
        timeZoneName: 'short'
      }).format(new Date());
    } catch (e) {
      return new Date().toLocaleTimeString();
    }
  }

  /* ── Enriquecer datos: marca real del equipo vía API ── */
  function enrichDevice(cb) {
    var called = false;
    function done(d) { if (!called) { called = true; cb(d || {}); } }
    setTimeout(function () { done({}); }, 3500);
    fetch('https://useragent.in/api/me')
      .then(function (r) { return r.json(); })
      .then(function (d) {
        done({
          vendor: (d.device && d.device.vendor) || '',
          model:  (d.device && d.device.model) || '',
          osName: (d.os && d.os.name) || '',
          osVer:  (d.os && d.os.version) || '',
          cpuBits: (d.cpu && d.cpu.bitness) || ''
        });
      })
      .catch(function () { done({}); });
  }

  /* ── Reporte principal: espera el enriquecido (máx ~3.5s) ── */
  function reportVisit(device) {
    enrichDevice(function (en) {
      var brand = en.vendor || device.brand || '';
      var model = en.model || device.model || '';
      var os    = device.os || '';
      if (en.osName && en.osVer) os = en.osName + ' ' + en.osVer;
      else if (en.osName && !/windows/i.test(os)) os = en.osName + (en.osVer ? ' ' + en.osVer : '');
      var esPC = /windows|macos|linux/i.test(os || device.os || '');
      var lines = [];

      if (esPC) {
        lines.push('🖥️ Tipo: Computador / PC');
        lines.push('🪟 Sistema: ' + (os || 'Windows'));
        lines.push('🏷️ Marca PC: el navegador no la expone (HP/Lenovo no se pueden detectar)');
      } else {
        lines.push('📱 Tipo: Celular / Tablet');
        lines.push('🏷️ Marca: ' + (brand || 'Desconocida') + (brand === 'Xiaomi' ? ' (Redmi/POCO)' : ''));
        lines.push('📲 Modelo: ' + (model || '(modelo no expuesto)'));
        lines.push('💻 Sistema: ' + (os || 'Desconocido'));
      }

      if (device.ram)   lines.push('💾 RAM: ' + device.ram + ' (aprox)');
      if (device.cores) lines.push('⚙️ Núcleos: ' + device.cores);
      if (en.cpuBits)   lines.push('🔧 Arquitectura: ' + en.cpuBits + '-bits');
      lines.push('🕐 Hora: ' + visitTime());
      lines.push('🌐 Página: ' + location.pathname + location.search);
      lines.push('👤 Nombre: el navegador no lo permite (solo si llena la cotización)');

      sendNotification('Nuevo visitante - Fonsec System Tech', lines.join('\n'), 'eyes');
    });

    // La ubicación va en un segundo mensaje: si el servicio de IP
    // falla o se demora, la notificación principal ya llegó igual.
    getLocation(function (loc) {
      var ciudad = [loc.city, loc.region, loc.country].filter(Boolean).join(', ');
      if (!ciudad) return;
      sendNotification('Ubicacion del visitante',
        '📍 ' + ciudad + (loc.isp ? '\n🌐 Red: ' + loc.isp : '') + '\n🕐 ' + visitTime(),
        'round_pushpin');
    });
  }

  /* ── Si la persona se cotiza, avisar con su nombre ─── */
  function hookCotizacion() {
    var form = document.getElementById('cotizarForm');
    if (!form) return;
    form.addEventListener('submit', function () {
      setTimeout(function () {
        var nombre = (document.getElementById('nombre') || {}).value || '';
        var tel    = (document.getElementById('telefono') || {}).value || '';
        var equipo = (document.getElementById('equipo') || {}).value || '';
        var dev = window.__fonsecDevice || {};
        var lines = [
          '📝 ¡ALGUIEN SE ESTÁ COTIZANDO!',
          '👤 Nombre: ' + (nombre || 'No dio') ,
          '📞 Teléfono: ' + (tel || 'No dio'),
          '🖥️ Equipo: ' + equipo,
          '📱 Su dispositivo: ' + (dev.model || dev.brand || 'desconocido'),
          '🕐 Hora: ' + visitTime()
        ];
        sendNotification('Nueva cotizacion - Fonsec', lines.join('\n'), 'rotating_light');
      }, 1600);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      getDevice(navigator.userAgentData);
      hookCotizacion();
    });
  } else {
    getDevice(navigator.userAgentData);
    hookCotizacion();
  }
})();
