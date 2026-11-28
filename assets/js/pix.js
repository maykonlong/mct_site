/* ==========================================================================
   INSTITUTO MCT SOCIAL — Doações por PIX
   Gera o BR Code (EMV) e o QR Code a partir de uma chave PIX.
   --------------------------------------------------------------------------
   COMO CONFIGURAR
   1. Abra este arquivo e preencha "chave" com a chave PIX oficial do Instituto,
      exatamente como cadastrada no banco (CNPJ, e-mail, telefone ou aleatória).
   2. Confira "nome" (máx. 25 caracteres) e "cidade" (máx. 15 caracteres).
   3. Salve. O código copia e cola e o QR Code passam a ser gerados na hora.

   O QR Code usa a biblioteca local assets/js/vendor/qrcode.js (MIT).
   ========================================================================== */

(function () {
  'use strict';

  var CONFIG = {
    // Chave PIX provisória: CNPJ do Instituto, somente dígitos (padrão do DICT).
    // Se o banco informar outra chave (e-mail, telefone ou aleatória), troque aqui.
    chave: '60054039000113',
    nome: 'INSTITUTO MCT SOCIAL', // aparece no app do doador
    cidade: 'BARUERI'             // aparece no app do doador
  };

  var state = { amount: 0 };

  var brl = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });

  /* Remove acentos e caracteres fora do padrão aceito no BR Code. */
  function ascii(value) {
    return String(value == null ? '' : value)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\x20-\x7E]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* Monta um campo EMV: ID + tamanho com 2 dígitos + valor. */
  function field(id, value) {
    var text = String(value);
    if (text.length > 99) {
      throw new Error('Campo PIX maior que 99 caracteres: ' + id);
    }
    return id + (text.length < 10 ? '0' + text.length : text.length) + text;
  }

  /* CRC16/CCITT-FALSE, conforme especificação do BR Code. */
  function crc16(payload) {
    var crc = 0xFFFF;
    for (var i = 0; i < payload.length; i++) {
      crc ^= payload.charCodeAt(i) << 8;
      for (var bit = 0; bit < 8; bit++) {
        crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
        crc &= 0xFFFF;
      }
    }
    return ('0000' + crc.toString(16).toUpperCase()).slice(-4);
  }

  /* Monta o payload PIX. amount = 0 gera um código sem valor fixo. */
  function buildPayload(amount) {
    var key = ascii(CONFIG.chave);
    if (!key) return '';

    var merchant = field('00', 'br.gov.bcb.pix') + field('01', key);

    var payload =
      field('00', '01') +
      field('26', merchant) +
      field('52', '0000') +
      field('53', '986');

    if (amount > 0) {
      payload += field('54', Number(amount).toFixed(2));
    }

    payload +=
      field('58', 'BR') +
      field('59', ascii(CONFIG.nome).slice(0, 25).toUpperCase()) +
      field('60', ascii(CONFIG.cidade).slice(0, 15).toUpperCase()) +
      field('62', field('05', '***'));

    payload += '6304';
    return payload + crc16(payload);
  }

  function renderQr(payload) {
    var box = document.getElementById('pix-qr');
    if (!box) return;

    if (!payload) {
      box.innerHTML = '<p class="pix-card__setup">O QR Code aparece aqui quando a chave PIX estiver configurada.</p>';
      return;
    }

    if (typeof qrcode !== 'function') {
      box.innerHTML = '<p class="pix-card__setup">QR Code indisponível neste navegador. Use o código copia e cola ao lado.</p>';
      return;
    }

    try {
      var qr = qrcode(0, 'M');
      qr.addData(payload);
      qr.make();
      box.innerHTML = qr.createSvgTag({
        cellSize: 4,
        margin: 8,
        scalable: true,
        alt: 'QR Code para doação via PIX ao Instituto MCT Social',
        title: 'Doação por PIX — Instituto MCT Social'
      });
    } catch (err) {
      box.innerHTML = '<p class="pix-card__setup">Não foi possível gerar o QR Code. Use o código copia e cola ao lado.</p>';
    }
  }

  function render() {
    var payload = '';
    try {
      payload = buildPayload(state.amount);
    } catch (err) {
      payload = '';
    }

    var key = ascii(CONFIG.chave);

    var value = document.getElementById('pix-valor');
    if (value) {
      value.textContent = state.amount > 0
        ? 'Doação de ' + brl.format(state.amount)
        : 'Valor livre — você decide no app';
    }

    var code = document.getElementById('pix-codigo');
    if (code) {
      code.textContent = payload || 'Chave PIX ainda não configurada.';
    }

    var copy = document.getElementById('pix-copy');
    if (copy) {
      if (payload) {
        copy.disabled = false;
        copy.setAttribute('data-copy', payload);
      } else {
        copy.disabled = true;
        copy.removeAttribute('data-copy');
      }
    }

    var copyKey = document.getElementById('pix-copy-key');
    if (copyKey) {
      if (key) {
        copyKey.hidden = false;
        copyKey.setAttribute('data-copy', key);
      } else {
        copyKey.hidden = true;
        copyKey.removeAttribute('data-copy');
      }
    }

    var fallback = document.getElementById('pix-fallback');
    if (fallback) fallback.hidden = !!payload;

    renderQr(payload);
  }

  function initAmounts() {
    var buttons = document.querySelectorAll('[data-pix-amount]');
    if (!buttons.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var raw = btn.getAttribute('data-pix-amount');
        state.amount = raw ? parseFloat(raw) : 0;

        buttons.forEach(function (other) {
          var active = other === btn;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        render();
      });
    });
  }

  function initForm() {
    var publish = document.getElementById('d-publicar');
    var publicName = document.getElementById('d-nome-publico');
    if (!publish || !publicName) return;

    var sync = function () {
      publicName.disabled = !publish.checked;
      if (!publish.checked) publicName.value = '';
    };

    publish.addEventListener('change', sync);
    sync();
  }

  function init() {
    if (!document.querySelector('[data-pix]')) return;
    initAmounts();
    initForm();
    render();
  }

  /* Exposto para testes e integrações futuras. */
  window.InstitutoPix = {
    config: CONFIG,
    buildPayload: buildPayload,
    crc16: crc16,
    render: render
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
