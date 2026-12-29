/*
  Realtor Rewards referrals.
  - When an agent signs up, they get a referral code and a QR code that links to
    https://premiermovingusa.com/?ref=CODE&a=NAME#quote
  - When a client opens that link, the site remembers the agent for 60 days and adds
    "Referred by agent" and "Referral code" to every quote or booking request they send.
  - An agent can see their QR code again at the "My QR code" link (?myqr=CODE&a=NAME).
  Uses qrcode.js (qrcode-generator by Kazuhiko Arase, MIT license).
*/
var REFERRAL = (function () {
  var SITE = 'https://premiermovingusa.com/';
  var KEY = 'pmc_referral', DAYS = 60;
  var params = new URLSearchParams(location.search);
  var clean = function (s, max) { return String(s || '').replace(/[^\w .,'&-]/g, '').trim().slice(0, max); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  // A client arrived from an agent's QR code: remember who sent them
  var code = clean(params.get('ref'), 24).toLowerCase(), agent = clean(params.get('a'), 60);
  if (code) { try { localStorage.setItem(KEY, JSON.stringify({ code: code, agent: agent, t: Date.now() })); } catch (e) {} }

  function current() {
    try {
      var r = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (r && r.code && Date.now() - r.t < DAYS * 864e5) return r;
    } catch (e) {}
    return null;
  }

  function newCode(name) {
    var parts = name.toLowerCase().replace(/[^a-z ]/g, '').split(/\s+/).filter(Boolean);
    var base = (parts[0] || 'agent').slice(0, 10) + (parts.length > 1 ? parts[parts.length - 1][0] : '');
    var abc = 'abcdefghjkmnpqrstuvwxyz23456789', tail = '';
    var rnd = new Uint32Array(4); crypto.getRandomValues(rnd);
    for (var i = 0; i < 4; i++) tail += abc[rnd[i] % abc.length];
    return base + '-' + tail;
  }
  function clientLink(c, a) { return SITE + '?ref=' + encodeURIComponent(c) + '&a=' + encodeURIComponent(a) + '#quote'; }
  function myLink(c, a) { return SITE + 'realtor-rewards/?myqr=' + encodeURIComponent(c) + '&a=' + encodeURIComponent(a); }

  // Draws a printable card: QR code, "Scan to book your move", the agent's name and our phone
  function drawCard(link, a) {
    var qr = qrcode(0, 'M'); qr.addData(link); qr.make();
    var n = qr.getModuleCount(), W = 900, H = 1180, q = 680, cell = Math.floor(q / (n + 8)), size = cell * (n + 8);
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var g = cv.getContext('2d');
    g.fillStyle = '#2E0A0E'; g.fillRect(0, 0, W, H);
    g.textAlign = 'center'; g.fillStyle = '#E8873A';
    g.font = '800 34px Poppins, Arial, sans-serif'; g.fillText('PREMIER MOVING CO.', W / 2, 86);
    g.fillStyle = '#FFFFFF'; g.font = '800 60px Poppins, Arial, sans-serif'; g.fillText('Scan to book your move', W / 2, 166);
    var x = (W - size) / 2, y = 210;
    g.fillStyle = '#FFFFFF'; g.fillRect(x, y, size, size);
    g.fillStyle = '#000000';
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (qr.isDark(r, c)) g.fillRect(x + (c + 4) * cell, y + (r + 4) * cell, cell, cell);
    g.fillStyle = '#FBE9D7'; g.font = '600 34px "Open Sans", Arial, sans-serif';
    g.fillText('Referred by ' + a, W / 2, y + size + 70);
    g.fillStyle = '#E8873A'; g.font = '800 54px Poppins, Arial, sans-serif'; g.fillText('909-362-1291', W / 2, y + size + 150);
    g.fillStyle = '#FBE9D7'; g.font = '600 28px "Open Sans", Arial, sans-serif';
    g.fillText('Local and state-to-state moves \u00b7 premiermovingusa.com', W / 2, y + size + 200);
    return cv;
  }

  // Replaces the sign-up form with the agent's QR code and ways to save or share it
  function showQR(box, c, a) {
    var link = clientLink(c, a), cv = drawCard(link, a), png = cv.toDataURL('image/png');
    var file = 'Premier-Moving-QR-' + c + '.png';
    box.innerHTML =
      '<div class="qr-panel">' +
      '<h2>Your Referral QR Code</h2>' +
      '<p class="form-intro">Send this to clients who are moving. When they scan it and book with us, the referral is credited to you.</p>' +
      '<img class="qr-card" alt="QR code that books a move with Premier Moving Co., referred by ' + esc(a) + '" src="' + png + '">' +
      '<div class="qr-actions">' +
      '<a class="btn-cta" download="' + file + '" href="' + png + '">Download QR Code</a>' +
      '<button type="button" class="btn-cta qr-share">Share</button>' +
      '<button type="button" class="qr-copy">Copy booking link</button>' +
      '</div>' +
      '<p class="qr-code-line">Your referral code: <b>' + esc(c) + '</b></p>' +
      '<p class="form-note">Save this link to get your QR code again any time: <a href="' + esc(myLink(c, a)) + '">My QR code</a></p>' +
      '</div>';
    var share = box.querySelector('.qr-share'), copy = box.querySelector('.qr-copy');
    var text = 'Moving soon? Book Premier Moving Co. here and mention I referred you: ';
    if (!navigator.share) share.hidden = true;
    share.addEventListener('click', function () {
      cv.toBlob(function (blob) {
        var f = new File([blob], file, { type: 'image/png' }), data = { title: 'Premier Moving Co.', text: text + link };
        if (navigator.canShare && navigator.canShare({ files: [f] })) data.files = [f];
        navigator.share(data).catch(function () {});
      });
    });
    copy.addEventListener('click', function () {
      (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject()).then(function () {
        copy.textContent = 'Link copied';
      }, function () { prompt('Copy your booking link:', link); });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    // "Referred by" note on the client's booking forms
    var ref = current();
    if (ref) {
      var who = ref.agent || ref.code;
      var local = document.querySelector('[data-local-booking]');
      var localHref = local ? '#' + ((local.closest('section[id]') || {}).id || 'local') : '/southern-california-local-movers/#book';
      document.querySelectorAll('form.quote-form:not(#rewardsForm), form.lb').forEach(function (f) {
        var note = document.createElement('p'); note.className = 'ref-note';
        note.innerHTML = 'Referred by <b>' + esc(who) + '</b>. Your request will include their referral.' +
          (f.classList.contains('lb') ? '' : '<a class="ref-local" href="' + localHref + '">Moving locally? See our hourly prices and book a time &rarr;</a>');
        f.insertBefore(note, f.querySelector('.form-intro') ? f.querySelector('.form-intro').nextSibling : f.firstChild);
      });

    }

    var form = document.getElementById('rewardsForm');
    if (!form) return;
    var box = form.parentNode;

    // An agent opening their "My QR code" link sees it again
    var mine = clean(params.get('myqr'), 24).toLowerCase();
    if (mine) { var holder = document.createElement('div'); holder.className = 'quote-form rewards-form'; box.replaceChild(holder, form); showQR(holder, mine, agent || 'your agent'); return; }

    // Agent sign-up: make a code, email it to us, then show the QR code
    var button = document.getElementById('rewardsSubmit'), status = document.getElementById('rewardsStatus'), label = button.textContent;
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (button.disabled) return;
      var name = clean(form.elements['Agent name'].value, 60) || 'Agent';
      var c = newCode(name);
      ['Referral code', 'Client booking link', 'Agent QR page'].forEach(function (k) { var old = form.elements[k]; if (old) old.remove(); });
      [['Referral code', c], ['Client booking link', clientLink(c, name)], ['Agent QR page', myLink(c, name)]].forEach(function (kv) {
        var i = document.createElement('input'); i.type = 'hidden'; i.name = kv[0]; i.value = kv[1]; form.appendChild(i);
      });
      button.disabled = true; button.textContent = 'Signing you up...';
      status.className = 'form-status'; status.textContent = 'Creating your QR code. Please keep this page open.';
      if (await sendLead(form)) {
        var holder = document.createElement('div'); holder.className = 'quote-form rewards-form';
        box.replaceChild(holder, form); showQR(holder, c, name);
        holder.scrollIntoView({ block: 'start' });
      } else {
        showTextBackup(form, status);
        button.disabled = false; button.textContent = label;
      }
    });
  });

  return { current: current };
})();
