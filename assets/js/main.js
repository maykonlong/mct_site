/* ==========================================================================
   INSTITUTO MCT SOCIAL — Scripts
   Sem dependências. Funciona abrindo o arquivo direto ou no GitHub Pages.
   ========================================================================== */

(function () {
  'use strict';

  /* ----------------------------------------------------------------------
     1. Menu mobile
     ---------------------------------------------------------------------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav-principal');

  if (toggle && nav) {
    var lastFocused = null;

    var trapFocus = function (e) {
      if (e.key !== 'Tab') return;
      var focusables = Array.prototype.slice.call(nav.querySelectorAll('a, button')).filter(function (el) {
        return el.offsetWidth > 0 || el.offsetHeight > 0 || el === document.activeElement;
      });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    var setMenuState = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      document.body.style.overflow = open ? 'hidden' : '';

      if (open) {
        lastFocused = document.activeElement;
        document.addEventListener('keydown', trapFocus);
        var firstLink = nav.querySelector('a');
        if (firstLink) firstLink.focus();
      } else {
        document.removeEventListener('keydown', trapFocus);
        if (lastFocused && lastFocused.focus) lastFocused.focus();
        lastFocused = null;
      }
    };

    toggle.addEventListener('click', function () {
      setMenuState(!nav.classList.contains('is-open'));
    });

    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setMenuState(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenuState(false);
        toggle.focus();
      }
    });
  }

  /* ----------------------------------------------------------------------
     2. Link ativo no menu
     ---------------------------------------------------------------------- */
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a[href]').forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.setAttribute('aria-current', 'page');
    }
  });

  /* ----------------------------------------------------------------------
     3. Header com sombra ao rolar
     ---------------------------------------------------------------------- */
  var header = document.querySelector('.header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ----------------------------------------------------------------------
     3b. Barra de progresso de leitura (fallback sem scroll-timeline)
     ---------------------------------------------------------------------- */
  var progress = document.querySelector('.scroll-progress span');
  var supportsTimeline = window.CSS && CSS.supports && CSS.supports('animation-timeline: scroll()');

  if (progress && !supportsTimeline) {
    var framePending = false;

    var paintProgress = function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progress.style.transform = 'scaleX(' + ratio + ')';
      framePending = false;
    };

    var requestProgress = function () {
      if (framePending) return;
      framePending = true;
      requestAnimationFrame(paintProgress);
    };

    window.addEventListener('scroll', requestProgress, { passive: true });
    window.addEventListener('resize', requestProgress, { passive: true });
    paintProgress();
  }

  /* ----------------------------------------------------------------------
     4. Revelação ao entrar na tela
     ---------------------------------------------------------------------- */
  var revealEls = document.querySelectorAll('.reveal');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ----------------------------------------------------------------------
     5. Acordeão: apenas um aberto por vez
     ---------------------------------------------------------------------- */
  document.querySelectorAll('.faq').forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      var group = item.closest('[data-accordion]');
      if (!group) return;
      group.querySelectorAll('.faq[open]').forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* ----------------------------------------------------------------------
     6. Simulador de destinação de imposto
     ---------------------------------------------------------------------- */
  var simInput = document.getElementById('sim-ir');
  var simRange = document.getElementById('sim-range');

  if (simInput) {
    var brl = new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0
    });

    var setText = function (id, value) {
      var el = document.getElementById(id);
      if (el) el.textContent = brl.format(value);
    };

    var parse = function (raw) {
      var n = parseFloat(String(raw).replace(/\./g, '').replace(',', '.'));
      return isNaN(n) || n < 0 ? 0 : n;
    };

    var update = function () {
      var ir = parse(simInput.value);

      setText('sim-esporte', ir * 0.04);
      setText('sim-fia', ir * 0.01);
      setText('sim-idoso', ir * 0.01);
      setText('sim-total', ir * 0.06);

      if (simRange && document.activeElement !== simRange) {
        simRange.value = Math.min(ir, parse(simRange.max));
      }
    };

    simInput.addEventListener('input', update);

    simInput.addEventListener('blur', function () {
      var n = parse(simInput.value);
      simInput.value = n ? n.toLocaleString('pt-BR') : '';
    });

    if (simRange) {
      simRange.addEventListener('input', function () {
        simInput.value = simRange.value;
        update();
      });
    }

    update();
  }

  /* ----------------------------------------------------------------------
     7. Copiar PIX
     ---------------------------------------------------------------------- */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy');
      if (!value) return;

      var label = btn.querySelector('[data-copy-label]');
      var original = label ? label.textContent : btn.textContent;

      var setLabel = function (text) {
        if (label) label.textContent = text;
        else btn.textContent = text;
      };

      var done = function () {
        setLabel('Copiado!');
        setTimeout(function () { setLabel(original); }, 2200);
      };

      var fallback = function () {
        var tmp = document.createElement('textarea');
        tmp.value = value;
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(tmp);
        if (ok) {
          done();
        } else {
          setLabel('Selecione e copie');
          setTimeout(function () { setLabel(original); }, 2600);
        }
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(done, fallback);
      } else {
        fallback();
      }
    });
  });

  /* ----------------------------------------------------------------------
     8. Ano automático no rodapé
     ---------------------------------------------------------------------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ----------------------------------------------------------------------
     9. Compartilhar: usa a URL real da página publicada
     ---------------------------------------------------------------------- */
  document.querySelectorAll('[data-share]').forEach(function (link) {
    if (!/^https?:$/.test(location.protocol)) return;
    var url = location.href.split('#')[0];
    link.href = 'https://wa.me/?text=' + encodeURIComponent(link.getAttribute('data-share') + ' ' + url);
  });

  /* ----------------------------------------------------------------------
     10. Imprimir documento (guia interno)
     ---------------------------------------------------------------------- */
  document.querySelectorAll('[data-print]').forEach(function (btn) {
    btn.addEventListener('click', function () { window.print(); });
  });

  /* ----------------------------------------------------------------------
     11. Formulário: feedback amigável quando não há backend configurado
     ---------------------------------------------------------------------- */
  var form = document.querySelector('form[data-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      var action = form.getAttribute('action') || '';
      if (action.indexOf('SEU-ID') !== -1 || action === '' || action === '#') {
        e.preventDefault();
        var note = form.querySelector('[data-form-note]');
        if (note) {
          note.hidden = false;
          note.textContent = 'Formulário ainda não conectado. Configure o endereço em action="..." (veja o README) ou fale com a gente pelo WhatsApp.';
          note.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    });
  }
})();
