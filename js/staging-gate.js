(function() {
  if (sessionStorage.getItem('staging_auth') === 'ok') return;

  document.documentElement.style.overflow = 'hidden';

  var overlay = document.createElement('div');
  overlay.id = 'staging-gate';
  overlay.innerHTML =
    '<div style="position:fixed;inset:0;z-index:999999;background:#0a0e27;display:flex;align-items:center;justify-content:center;font-family:system-ui,sans-serif">' +
      '<div style="background:#151a36;border:1px solid #2a3060;border-radius:12px;padding:40px;max-width:360px;width:90%;text-align:center">' +
        '<div style="color:#6b7aff;font-size:13px;font-weight:600;letter-spacing:1px;text-transform:uppercase;margin-bottom:8px">STAGING</div>' +
        '<div style="color:#fff;font-size:20px;font-weight:600;margin-bottom:24px">nordhealth.ai</div>' +
        '<input id="staging-pw" type="password" placeholder="Password" autofocus ' +
          'style="width:100%;box-sizing:border-box;padding:12px 16px;border:1px solid #2a3060;border-radius:8px;background:#0a0e27;color:#fff;font-size:15px;outline:none;margin-bottom:12px">' +
        '<div id="staging-err" style="color:#ff4d6a;font-size:13px;min-height:20px;margin-bottom:8px"></div>' +
        '<button id="staging-btn" style="width:100%;padding:12px;border:none;border-radius:8px;background:#6b7aff;color:#fff;font-size:15px;font-weight:600;cursor:pointer">Enter</button>' +
      '</div>' +
    '</div>';

  document.body.appendChild(overlay);

  var pw = document.getElementById('staging-pw');
  var btn = document.getElementById('staging-btn');
  var err = document.getElementById('staging-err');

  function check() {
    if (pw.value === 'nora2026') {
      sessionStorage.setItem('staging_auth', 'ok');
      overlay.remove();
      document.documentElement.style.overflow = '';
    } else {
      err.textContent = 'Incorrect password';
      pw.value = '';
      pw.focus();
    }
  }

  btn.addEventListener('click', check);
  pw.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') check();
  });
})();
