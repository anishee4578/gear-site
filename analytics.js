/* GearingSolver analytics: replace the ID below with your Google Analytics 4 Measurement ID. */
(function () {
  var ID = 'G-RHEJP3VEBV', KEY = 'gs-consent';
  if (ID.indexOf('XXXX') > -1) { return; }
  function load() {
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', ID);
  }
  var c = null; try { c = localStorage.getItem(KEY); } catch (e) {}
  if (c === 'yes') { load(); return; }
  if (c === 'no') { return; }
  function banner() {
    var b = document.createElement('div'); b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Analytics consent');
    b.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:99;max-width:640px;margin:0 auto;padding:14px 16px;background:var(--panel,#fff);color:var(--ink,#14233c);border:1px solid var(--line,#ccd);border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.2);font:14px/1.5 system-ui,sans-serif';
    b.innerHTML = '<p style="margin:0 0 10px">We use Google Analytics cookies to count visits and see which pages are useful. Nothing you type into the calculators is sent. <a href="privacy.html" style="color:var(--accent,#1670b8)">Details</a></p>';
    function btn(t, v, primary) {
      var x = document.createElement('button'); x.textContent = t; x.type = 'button';
      x.style.cssText = 'font:inherit;font-weight:700;cursor:pointer;margin-right:10px;padding:8px 16px;border-radius:6px;border:2px solid var(--accent,#1670b8);' + (primary ? 'background:var(--accent,#1670b8);color:#fff' : 'background:transparent;color:var(--accent,#1670b8)');
      x.onclick = function () { try { localStorage.setItem(KEY, v); } catch (e) {} b.remove(); if (v === 'yes') { load(); } };
      return x;
    }
    b.appendChild(btn('Accept', 'yes', true)); b.appendChild(btn('Decline', 'no', false)); document.body.appendChild(b);
  }
  if (document.body) { banner(); } else { document.addEventListener('DOMContentLoaded', banner); }
})();
