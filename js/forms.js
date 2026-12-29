/* Sends every form to the company email through FormSubmit (no server needed) */
(function () {
  var TO = 'logisticsmaryamatika@gmail.com', URL = 'https://formsubmit.co/ajax/' + TO;
  [].forEach.call(document.querySelectorAll('form[data-ma-form]'), function (f) {
    var st = f.querySelector('.form-status') || (f.nextElementSibling && f.nextElementSibling.classList.contains('form-status') ? f.nextElementSibling : null);
    var btn = f.querySelector('button[type=submit]'), label = btn ? btn.textContent : '';
    function say(msg, ok) { if (!st) return; st.textContent = msg; st.className = st.className.replace(/\b(ok|err)\b/g, '').trim() + ' ' + (ok ? 'ok' : 'err'); }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      var fd = new FormData(f); if (fd.get('_honey')) return;
      var data = {}; fd.forEach(function (v, k) { if (k !== '_honey') data[k] = v; });
      data._subject = 'Maryam Atika & Co. website: ' + f.getAttribute('data-ma-form'); data._template = 'table'; data._captcha = 'false';
      if (data.email) data._replyto = data.email;
      if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; } say('', true);
      fetch(URL, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (x) {
          if (x.ok && (x.j.success === true || x.j.success === 'true')) { f.reset(); say(Object.keys(data).filter(function (k) { return k.charAt(0) !== '_'; }).length === 1 ? 'Thank you! You are signed up.' : 'Thank you! Your message has been sent. We will contact you soon.', true); }
          else throw new Error('failed');
        })
        .catch(function () {
          var lines = Object.keys(data).filter(function (k) { return k.charAt(0) !== '_'; }).map(function (k) { return k.charAt(0).toUpperCase() + k.slice(1) + ': ' + data[k]; }).join('\n');
          var body = encodeURIComponent((f.getAttribute('data-ma-form') + '\n\n' + lines));
          if (st) {
            st.className = st.className.replace(/\b(ok|err)\b/g, '').trim() + ' err';
            st.innerHTML = 'Sorry, the message could not be sent from here. Please send it another way: ' +
              '<a href="https://api.whatsapp.com/send?phone=923213495898&text=' + body + '" target="_blank" rel="noopener">WhatsApp</a> or ' +
              '<a href="mailto:' + TO + '?subject=' + encodeURIComponent('Maryam Atika & Co. website: ' + f.getAttribute('data-ma-form')) + '&body=' + body + '">email</a>, or call 0321-3495898.';
          }
        })
        .then(function () { if (btn) { btn.disabled = false; btn.textContent = label; } });
    });
  });
})();
