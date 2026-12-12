/* BAIO · II PUC Premium monthly plan (all 13 chapters)
   ------------------------------------------------------------------
   A student pays ₹2,760 a month by auto-debit: a Razorpay Subscription Button on pay/pu2-monthly.html
   (plan ₹2,760 every 1 month). The student approves a one-time UPI AutoPay mandate (GPay / PhonePe / Paytm / any UPI
   app) or a card / e-NACH mandate, and Razorpay charges it every month until cancelled. After each payment
   Narendra Sir makes a monthly code in ns-gen.html ("PU2 All 13 Chapters — Monthly plan"), which
   is tied to the student's name, roll, section and the day it was issued. Entered on any II PUC
   chapter, the code unlocks Premium on all 13 chapters for 30 days from that day.
   An old code cannot be stretched: it always ends 30 days after its issue date.

   Chapter pages call:
     BAIOSub.active()                                    -> the active plan or null
     BAIOSub.tryCode(name, roll, section, code, compute) -> the plan if the code is a monthly code
   where compute is the page's computeStudentCode(), so no secret lives in this file. */
(function(){
  var KEY = 'baio_pu2_sub', DAY = 864e5, DAYS = 30, LOOKBACK = DAYS + 3;
  var S = window.BAIOSub = {
    PRICE: 2760,
    DAYS: DAYS,
    /* The Razorpay Subscription Button (plan ₹2,760, every 1 month, UPI AutoPay) lives on
       pay/pu2-monthly.html, next to this file. Every "Subscribe" / "Renew" button opens it.
       WHATSAPP stays as the fallback if that page cannot be worked out. */
    LINK: (function(){ try { var c = document.currentScript; return c && c.src ? new URL('pu2-monthly.html', c.src).href : ''; } catch (e) { return ''; } })(),
    WHATSAPP: 'https://wa.me/919008968389?text=' + encodeURIComponent('Hi Narendra Sir, I want the II PUC Biology Premium monthly plan (all 13 chapters, ₹2,760/month). Please send the payment link.'),
    payUrl: function(){ return S.LINK || S.WHATSAPP; },
    /* the app's own page opens in the same tab; WhatsApp opens outside */
    payTarget: function(){ return S.LINK ? '' : ' target="_blank" rel="noopener"'; }
  };
  function read(){ try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  /* the IST calendar day of a time, as YYYYMMDD, and the IST midnight that starts it */
  function istDay(t){ var d = new Date(t + 5.5 * 36e5); return d.getUTCFullYear() * 1e4 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate(); }
  function istMidnight(t){ var d = new Date(t + 5.5 * 36e5); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - 5.5 * 36e5; }
  S.contentKey = function(t){ return 'PU2-SUB-' + istDay(t == null ? Date.now() : t); };
  S.untilFor = function(issued){ return istMidnight(issued) + (DAYS + 1) * DAY - 1; };   /* end of day 30 after the issue day */
  S.get = read;
  S.active = function(){ var s = read(); return s && s.until > Date.now() ? s : null; };
  S.daysLeft = function(){ var s = S.active(); return s ? Math.max(1, Math.round((s.until - Date.now()) / DAY)) : 0; };
  S.clear = function(){ try { localStorage.removeItem(KEY); } catch (e) {} };
  S.tryCode = function(name, roll, section, code, compute){
    if (!name || !roll || !section || !code || typeof compute !== 'function') return null;
    code = String(code).trim().toUpperCase();
    var now = Date.now();
    for (var i = 0; i <= LOOKBACK; i++) {
      var day = now - i * DAY;
      if (compute(name, roll, section, S.contentKey(day)) !== code) continue;
      var until = S.untilFor(day);
      if (until <= now) return { expired: true, until: until };
      var s = { active: true, until: until, issued: istDay(day), name: name, roll: roll, section: section, ts: now };
      try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
      return s;
    }
    return null;
  };
  S.untilText = function(t){ try { return new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }); } catch (e) { return ''; } };

  /* Offer shown on each II PUC chapter's Premium paywall, under the one-time bundle. */
  S.offerHtml = function(){
    var on = S.active();
    if (on) return '<div style="margin-top:12px;padding:10px 12px;border-radius:12px;background:rgba(19,151,127,.12);border:1px solid rgba(19,151,127,.45);font-size:12px;text-align:center">✅ Monthly plan active until <b>' + S.untilText(on.until) + '</b></div>';
    return '<div style="margin-top:14px;padding:12px;border-radius:14px;background:linear-gradient(135deg,rgba(19,151,127,.16),rgba(255,210,63,.12));border:1px solid rgba(19,151,127,.5);text-align:center">'
      + '<div style="font-size:11px;font-weight:800;letter-spacing:.06em;color:#13977F">🆕 OR GO MONTHLY</div>'
      + '<div style="font-size:16px;font-weight:800;margin:4px 0 2px">₹' + S.PRICE.toLocaleString('en-IN') + ' <span style="font-size:12px;font-weight:600;opacity:.8">/ month</span></div>'
      + '<div style="font-size:11.5px;opacity:.85;margin-bottom:9px">All 13 PU-II chapters · auto-debit every month by UPI AutoPay · cancel anytime in your UPI app</div>'
      + '<a href="' + S.payUrl() + '"' + S.payTarget() + ' style="display:inline-block;background:#13977F;color:#fff;border-radius:999px;padding:9px 16px;font-weight:800;font-size:13px;text-decoration:none">📲 Subscribe with UPI AutoPay</a>'
      + '<div style="font-size:10.5px;opacity:.75;margin-top:7px">After each monthly payment, Narendra Sir sends your monthly code on WhatsApp. Enter it with your name, section and roll number on any chapter: all 13 open for 30 days.</div>'
      + '</div>';
  };

  /* A small reminder on chapter pages when 5 days or fewer are left (once a day). */
  function remind(){
    var s = S.active(); if (!s) return;
    var left = S.daysLeft(); if (left > 5) return;
    var k = 'baio_pu2_sub_nudge', today = String(istDay(Date.now()));
    try { if (localStorage.getItem(k) === today) return; localStorage.setItem(k, today); } catch (e) {}
    var b = document.createElement('div');
    b.setAttribute('role', 'status');
    b.style.cssText = 'position:fixed;left:12px;right:12px;bottom:84px;z-index:99990;max-width:460px;margin:0 auto;padding:12px 14px;border-radius:16px;'
      + 'background:linear-gradient(135deg,#0F6E5C,#13977F);color:#fff;font:600 13.5px/1.4 Poppins,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25);display:flex;gap:10px;align-items:center';
    b.innerHTML = '<span style="font-size:22px">⏳</span><span style="flex:1">Your II PUC monthly plan ends in <b>' + left + ' day' + (left === 1 ? '' : 's') + '</b> (' + S.untilText(s.until) + '). Renew to keep all 13 chapters open.</span>'
      + '<a href="' + S.payUrl() + '"' + S.payTarget() + ' style="background:#FFD23F;color:#123B33;border-radius:999px;padding:7px 12px;text-decoration:none;font-weight:800;white-space:nowrap">Renew</a>'
      + '<button type="button" aria-label="Close" style="background:none;border:0;color:#fff;font-size:20px;line-height:1;cursor:pointer">×</button>';
    b.querySelector('button').onclick = function(){ b.remove(); };
    document.body.appendChild(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', remind); else remind();
})();
