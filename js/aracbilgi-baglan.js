/* Pist ekranına "Araç bilgisi (mavi sorular)" sekmesi ekler; tıklanınca POV alıştırmayı tam ekran açar. */
(function () {
  const GRUP = { oto: 'B', moto: 'A', kamyon: 'C', otobus: 'C', tir: 'C' };
  function ac() {
    if (typeof ARACBILGI === 'undefined') return;
    const tur = (typeof pistD !== 'undefined' && pistD.tur) || 'oto';
    const d = document.createElement('div'); d.className = 'ab-ortu'; document.body.appendChild(d);
    document.documentElement.style.overflow = 'hidden';
    ARACBILGI.ac(d, { grup: GRUP[tur] || 'B', mod: 'egitim', kapat: () => { d.remove(); document.documentElement.style.overflow = ''; } });
  }
  function ekle() {
    const a = document.querySelector('[data-mod="anlatim"]');
    if (!a || a.parentNode.querySelector('.ab-pist-btn')) return;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'ab-pist-btn'; b.setAttribute('role', 'tab');
    b.textContent = 'Araç bilgisi · mavi sorular'; b.onclick = ac;
    a.parentNode.appendChild(b);
  }
  new MutationObserver(ekle).observe(document.body, { childList: true, subtree: true });
  ekle();
})();
