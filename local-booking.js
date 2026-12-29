/*
  Local moving booking form (homepage #local and the Southern California local moving page).
  It builds a step-by-step booking request, like U-Haul Moving Help and HireAHelper,
  and emails it to pmovingco@gmail.com through FormSubmit.

  ===== YOUR HOURLY RATES: EDIT HERE =====
  Put in the price per hour for each crew size and your minimum hours.
  While a rate is 0, the form takes bookings without showing a price.
  Example: RATES: { 2: 120, 3: 165, 4: 210 }, MIN_HOURS: 2
*/
var LOCAL_BOOKING = {
  RATES: { 2: 120, 3: 145, 4: 180 }, // dollars per hour, by number of movers (0 = Derek quotes it)
  MIN_HOURS: 2,                // shortest job you book
  TRUCK_FEE: 0,                // extra charge when the customer books your truck (0 = no extra / not shown)
  EMAIL: 'pmovingco@gmail.com',
  PHONE: '909-362-1291',
  REPLY_TIME: 'within 1 hour (7am to 8pm)', // shown in the thank-you message: how fast Derek replies
  WEB3_KEY: 'a190236a-e89e-453d-bc57-84dc058930ee'                 // Web3Forms access key (public, safe to have here). Empty = use FormSubmit
  , SHEET_URL: 'https://script.google.com/macros/s/AKfycbyYews6xiNw7qX0wC5DFhEsrS7AHcTuNV0pubY1YLwGy6rZtagbOFjsk1959hrs7Fs/exec'                // Google Sheet lead tracker (Apps Script web app URL). Empty = email only
};

// Emails a form to us and returns true only if the service confirms it. Used by both forms on the site.
async function sendLead(form) {
  var data = new FormData(form);
  // Client came from a Realtor Rewards QR code: tag the request with the agent
  var ref = form.id !== 'rewardsForm' && window.REFERRAL && REFERRAL.current();
  if (ref) { data.set('Referred by agent', ref.agent || '(name not given)'); data.set('Referral code', ref.code); data.set('_subject', data.get('_subject') + ' (Realtor referral: ' + (ref.agent || ref.code) + ')'); }
  logToSheet(form, data);
  var url = form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), wait = 35000;
  if (LOCAL_BOOKING.WEB3_KEY) {
    var mail = new FormData();
    mail.append('access_key', LOCAL_BOOKING.WEB3_KEY);
    mail.append('subject', data.get('_subject'));
    mail.append('from_name', 'Premier Moving website');
    if (data.get('Email')) mail.append('replyto', data.get('Email'));
    if (data.get('_honey')) mail.append('botcheck', 'on');
    data.forEach(function (v, k) { if (k.charAt(0) !== '_' && String(v).trim()) mail.append(k, v); });
    data = mail; url = 'https://api.web3forms.com/submit'; wait = 20000;
  }
  try {
    var res = await fetch(url, { method: 'POST', headers: { Accept: 'application/json' }, body: data,
      signal: AbortSignal.timeout ? AbortSignal.timeout(wait) : undefined });
    var answer = await res.json();
    if (String(answer.success) === 'true') return true;
    console.error('Form email:', answer.message);
  } catch (err) { console.error('Form email:', err); }
  return false;
}

// Adds the request to the Google Sheet tracker too. Fire and forget: the email is still the confirmation.
function logToSheet(form, data) {
  if (!LOCAL_BOOKING.SHEET_URL) return;
  try {
    var row = new URLSearchParams();
    row.append('kind', form.id === 'rewardsForm' ? 'agent' : 'lead');
    if (data.get('_honey')) row.append('botcheck', 'on');
    data.forEach(function (v, k) { if (k.charAt(0) !== '_' && String(v).trim()) row.append(k, v); });
    fetch(LOCAL_BOOKING.SHEET_URL, { method: 'POST', mode: 'no-cors', body: row, keepalive: true }).catch(function () {});
  } catch (e) {}
}

// Thank-you after a request is sent: when Derek will reply, plus a button to text him right away
function showThanks(status, first) {
  var ref = window.REFERRAL && REFERRAL.current();
  var body = 'Hi Derek, I just sent a request on your website.' + (ref && ref.agent ? ' ' + ref.agent + ' referred me.' : '');
  status.className = 'form-status ok';
  status.innerHTML = first + ' Derek will call or text you ' + LOCAL_BOOKING.REPLY_TIME + '.' +
    '<span>In a hurry? Text Derek now and he will get right back to you.</span>' +
    '<a class="btn-cta text-backup">Text Derek</a>';
  status.querySelector('.text-backup').href = 'sms:' + LOCAL_BOOKING.PHONE + '?&body=' + encodeURIComponent(body);
}

// Backup when the email service fails: a button that texts Derek with everything the customer filled in
function showTextBackup(form, status) {
  var lines = ['Hi Derek, I filled out your website form:'];
  new FormData(form).forEach(function (v, k) {
    if (k.charAt(0) !== '_' && k !== 'Price estimate shown' && String(v).trim()) lines.push(k + ': ' + v);
  });
  var ref = form.id !== 'rewardsForm' && window.REFERRAL && REFERRAL.current();
  if (ref) lines.push('Referred by agent: ' + (ref.agent || ref.code) + ' (code ' + ref.code + ')');
  status.className = 'form-status error';
  status.innerHTML = 'Our email is running slow right now. Tap below to text your request to Derek instead. Your details are already filled in.' +
    '<a class="btn-cta text-backup">Text My Request to Derek</a><span>Or call <a href="tel:' + LOCAL_BOOKING.PHONE + '">' + LOCAL_BOOKING.PHONE + '</a></span>';
  status.querySelector('.text-backup').href = 'sms:' + LOCAL_BOOKING.PHONE + '?&body=' + encodeURIComponent(lines.join('\n'));
}

(function () {
  var C = LOCAL_BOOKING;
  var SERVICES = [
    { id: 'Loading help', title: 'Loading help', desc: 'We load your rental truck, PODS or container.', from: 'Loading address', to: null },
    { id: 'Unloading help', title: 'Unloading help', desc: 'We unload your truck or container at your new place.', from: 'Unloading address', to: null },
    { id: 'Loading and unloading', title: 'Loading + unloading', desc: 'You drive, we load and unload at both ends.', from: 'Loading address', to: 'Unloading address' },
    { id: 'Full move with our truck', title: 'Full move with our truck', desc: 'Our crew and truck handle the whole local move.', from: 'Moving from', to: 'Moving to' }
  ];
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var money = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
  var rateLabel = function (n) { return C.RATES[n] > 0 ? n + ' movers - ' + money(C.RATES[n]) + '/hour' : n + ' movers'; };
  var hasRates = function () { return Object.keys(C.RATES).some(function (k) { return C.RATES[k] > 0; }); };

  document.querySelectorAll('[data-local-booking]').forEach(function (box, n) {
    var p = 'lb' + n + '-';
    var today = new Date(); today = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    box.innerHTML =
      '<form class="lb" action="https://formsubmit.co/' + esc(C.EMAIL) + '" method="POST" novalidate>' +
      '<input type="hidden" name="_subject" value="New LOCAL moving booking request">' +
      '<input type="hidden" name="_template" value="table">' +
      '<input type="hidden" name="_next" class="lb-next">' +
      '<input type="hidden" name="Type of move" value="Local (Southern California)">' +
      '<input type="hidden" name="Price estimate shown" class="lb-est-field" value="">' +
      '<input type="text" name="_honey" style="display:none" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      (hasRates() ? '<ul class="lb-rates">' + Object.keys(C.RATES).filter(function (k) { return C.RATES[k] > 0; }).map(function (k) { return '<li><div><b>' + money(C.RATES[k]) + '</b>/hour</div><span>' + k + ' movers</span></li>'; }).join('') + '</ul>' : '') +
      '<ol class="lb-progress" aria-hidden="true"><li class="on">Service</li><li>Where &amp; when</li><li>Details</li><li>Contact</li></ol>' +

      '<fieldset class="lb-step" data-step="0"><legend>What do you need help with?</legend><div class="lb-cards">' +
      SERVICES.map(function (s, i) {
        return '<label class="lb-card"><input type="radio" name="Service" value="' + esc(s.id) + '" required>' +
          '<span class="lb-card-title">' + esc(s.title) + '</span><span class="lb-card-desc">' + esc(s.desc) + '</span></label>';
      }).join('') + '</div></fieldset>' +

      '<fieldset class="lb-step" data-step="1" hidden><legend>Where and when?</legend><div class="lb-grid">' +
      '<div class="form-field"><label for="' + p + 'from" class="lb-from-label">Address</label><input id="' + p + 'from" class="lb-addr1" name="Address 1" type="text" placeholder="Street, city or ZIP" autocomplete="street-address" required></div>' +
      '<div class="form-field lb-to"><label for="' + p + 'to" class="lb-to-label">Second address</label><input id="' + p + 'to" name="Address 2" type="text" placeholder="Street, city or ZIP" required></div>' +
      '<div class="form-field"><label for="' + p + 'date">Date</label><input id="' + p + 'date" name="Date" type="date" min="' + today + '" required></div>' +
      '<div class="form-field"><label for="' + p + 'time">Start time</label><select id="' + p + 'time" name="Start time" required><option value="">Choose one</option><option>Morning (8am - 11am)</option><option>Midday (11am - 2pm)</option><option>Afternoon (2pm - 5pm)</option><option>Flexible</option></select></div>' +
      '</div></fieldset>' +

      '<fieldset class="lb-step" data-step="2" hidden><legend>Tell us about the job</legend><div class="lb-grid">' +
      '<div class="form-field"><label for="' + p + 'size">Home size</label><select id="' + p + 'size" name="Home size" required><option value="">Choose one</option><option>Studio or a few items</option><option>1 bedroom</option><option>2 bedrooms</option><option>3 bedrooms</option><option>4+ bedrooms</option><option>Storage unit</option><option>Office or business</option></select></div>' +
      '<div class="form-field"><label for="' + p + 'movers">Number of movers</label><select id="' + p + 'movers" name="Movers" required><option value="">Choose one</option>' + [2, 3, 4].map(function (k) { return '<option value="' + k + '">' + esc(rateLabel(k)) + '</option>'; }).join('') + '<option value="Not sure">Not sure, recommend for me</option></select></div>' +
      '<div class="form-field"><label for="' + p + 'hours">Hours needed</label><select id="' + p + 'hours" name="Hours" required><option value="">Choose one</option><option value="2">2 hours</option><option value="3">3 hours</option><option value="4">4 hours</option><option value="5">5 hours</option><option value="6">6 hours</option><option value="8">8 hours</option><option value="Not sure">Not sure, recommend for me</option></select></div>' +
      '<div class="form-field"><label for="' + p + 'access">Stairs or elevator?</label><select id="' + p + 'access" name="Stairs or elevator" required><option value="">Choose one</option><option>Ground floor / no stairs</option><option>Stairs</option><option>Elevator</option></select></div>' +
      '<div class="form-field lb-wide"><label for="' + p + 'notes">Anything else? <span class="opt">(optional)</span></label><input id="' + p + 'notes" name="Notes" type="text" placeholder="Heavy items like a piano or safe, gate codes, etc."></div>' +
      '</div><p class="lb-estimate" hidden></p></fieldset>' +

      '<fieldset class="lb-step" data-step="3" hidden><legend>Where should Derek reach you?</legend><div class="lb-grid">' +
      '<div class="form-field"><label for="' + p + 'name">Your name</label><input id="' + p + 'name" name="Name" type="text" autocomplete="name" required></div>' +
      '<div class="form-field"><label for="' + p + 'phone">Phone number</label><input id="' + p + 'phone" name="Phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="(555) 555-5555" required></div>' +
      '<div class="form-field lb-wide"><label for="' + p + 'email">Email <span class="opt">(optional)</span></label><input id="' + p + 'email" name="Email" type="email" autocomplete="email"></div>' +
      '</div><div class="lb-summary"></div></fieldset>' +

      '<div class="lb-nav"><button type="button" class="lb-back" hidden>&larr; Back</button>' +
      '<button type="button" class="btn-cta lb-next-btn">Next</button>' +
      '<button type="submit" class="btn-cta lb-submit" hidden>Request My Booking</button></div>' +
      '<p class="form-note">No payment now. Derek confirms your date and price by phone or text. By sending this, you agree that we may call or text you about your move.</p>' +
      '<p class="form-status" role="status" aria-live="polite"></p>' +
      '</form>';

    var form = box.querySelector('form'), steps = form.querySelectorAll('.lb-step'), dots = form.querySelectorAll('.lb-progress li');
    var back = form.querySelector('.lb-back'), next = form.querySelector('.lb-next-btn'), submit = form.querySelector('.lb-submit');
    var status = form.querySelector('.form-status'), estimate = form.querySelector('.lb-estimate'), estField = form.querySelector('.lb-est-field');
    var toBox = form.querySelector('.lb-to'), toInput = toBox.querySelector('input');
    var anchor = box.closest('[id]') ? box.closest('[id]').id : 'local';
    form.querySelector('.lb-next').value = location.origin + location.pathname + '?sent=1#' + anchor;
    var at = 0;

    function service() { var r = form.querySelector('input[name="Service"]:checked'); return r ? SERVICES.filter(function (s) { return s.id === r.value; })[0] : null; }
    function val(name) { var el = form.elements[name]; return el ? el.value : ''; }

    // Addresses change with the service: one address for loading-only or unloading-only, two otherwise
    function setAddresses() {
      var s = service(); if (!s) return;
      form.querySelector('.lb-from-label').textContent = s.from;
      form.querySelector('.lb-addr1').name = s.from;
      toBox.hidden = !s.to; toInput.disabled = !s.to;
      if (s.to) { form.querySelector('.lb-to-label').textContent = s.to; toInput.name = s.to; }
    }

    function priceText() {
      var movers = +val('Movers'), hours = +val('Hours'), rate = C.RATES[movers];
      if (!hasRates() || !rate || !hours) return '';
      var h = Math.max(hours, C.MIN_HOURS), truck = (service() || {}).id === 'Full move with our truck' ? C.TRUCK_FEE : 0;
      return 'Estimated price: ' + money(rate * h + truck) + ' (' + movers + ' movers x ' + h + ' hours at ' + money(rate) + '/hr' +
        (truck ? ' + ' + money(truck) + ' truck' : '') + '). ' +
        ((service() || {}).id === 'Full move with our truck' && !truck ? 'Any truck cost is separate. ' : '') + 'Derek confirms the final price.';
    }
    function update() {
      var t = priceText(); estimate.hidden = !t; estimate.textContent = t; estField.value = t || 'No price shown';
    }
    form.addEventListener('change', function (e) { if (e.target.name === 'Service') setAddresses(); update(); });

    function show(i) {
      at = i;
      steps.forEach(function (s, k) { s.hidden = k !== i; });
      dots.forEach(function (d, k) { d.className = k < i ? 'done' : k === i ? 'on' : ''; });
      back.hidden = i === 0; next.hidden = i === steps.length - 1; submit.hidden = i !== steps.length - 1;
      if (i === steps.length - 1) summary();
      status.className = 'form-status'; status.textContent = '';
    }
    // Move to a step and bring the top of the form back into view
    function go(i) {
      show(i);
      if (form.getBoundingClientRect().top < 0) form.scrollIntoView({ block: 'start' });
    }
    function stepOk(i) {
      var bad = null;
      steps[i].querySelectorAll('input, select').forEach(function (el) {
        if (!bad && !el.disabled && el.type !== 'hidden' && !el.checkValidity()) bad = el;
      });
      if (bad) {
        status.className = 'form-status error';
        status.textContent = i === 0 ? 'Please choose what you need help with.' : 'Please fill in the highlighted fields.';
        steps[i].classList.add('lb-checked');
        bad.focus(); return false;
      }
      return true;
    }
    function summary() {
      var s = service(), addr1 = form.querySelector('.lb-addr1').value, lines = [
        ['Service', s ? s.title : ''], [s ? s.from : 'Address', addr1]
      ];
      if (s && s.to) lines.push([s.to, toInput.value]);
      lines.push(['Date', new Date(val('Date') + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })], ['Start time', val('Start time')], ['Home size', val('Home size')],
        ['Movers', val('Movers')], ['Hours', val('Hours')]);
      var t = priceText();
      form.querySelector('.lb-summary').innerHTML = '<h3>Your booking request</h3><dl>' +
        lines.map(function (l) { return '<dt>' + esc(l[0]) + '</dt><dd>' + esc(l[1] || '-') + '</dd>'; }).join('') + '</dl>' +
        (t ? '<p class="lb-estimate">' + esc(t) + '</p>' : '');
    }
    next.addEventListener('click', function () { if (stepOk(at)) go(at + 1); });
    back.addEventListener('click', function () { go(at - 1); });
    form.querySelectorAll('input[name="Service"]').forEach(function (r) {
      r.addEventListener('change', function () { setTimeout(function () { if (at === 0) go(1); }, 150); });
    });

    show(0);
    // Back from the regular way of sending: show the thank-you instead of the form
    if (/[?&]sent=1\b/.test(location.search) && location.hash === '#' + anchor) {
      steps.forEach(function (s) { s.hidden = true; });
      form.querySelector('.lb-progress').hidden = true; next.hidden = true;
      showThanks(status, 'Thank you! Your booking request was sent.');
      history.replaceState(null, '', location.pathname + '#' + anchor);
    }

    // Send through FormSubmit without leaving the page; if it fails or takes too long, offer a text to Derek
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (submit.disabled || !stepOk(at)) return;
      submit.disabled = true; submit.textContent = 'Sending...';
      status.className = 'form-status';
      status.textContent = 'Sending your request. Please keep this page open.';
      if (await sendLead(form)) {
        form.reset(); steps.forEach(function (s) { s.hidden = true; });
        form.querySelector('.lb-progress').hidden = true; back.hidden = true; submit.hidden = true;
        showThanks(status, 'Thank you! Your booking request was sent.');
      } else {
        showTextBackup(form, status);
        submit.disabled = false; submit.textContent = 'Request My Booking';
      }
    });
  });
})();
