/* إيد بإيد — منطق الصفحة. مفيش أي طلبات خارجية ومفيش تتبّع. */
(function () {
  "use strict";

  var PEOPLE = Array.isArray(window.PEOPLE) ? window.PEOPLE : [];
  var META = window.PEOPLE_META || {};
  var AMOUNTS = [10, 25, 50];

  var state = { amount: 25, walk: false, index: 0 };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var cardsEl = $("#cards");
  var countEl = $("#count");
  var chipsEl = $("#chips");
  var sheet = $("#sheet");
  var toastEl = $("#toast");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function digits(n) { return String(n || "").replace(/\D/g, ""); }

  function pretty(n) {
    var d = digits(n);
    if (d.length === 11) return d.slice(0, 4) + " " + d.slice(4, 7) + " " + d.slice(7);
    return d;
  }

  function methodLabel(m) {
    if (m === "instapay") return "إنستاباي";
    if (m === "vodafone") return "ڤودافون كاش";
    return "إنستاباي · ڤودافون كاش";
  }
  /* في تنويه الشيت بس: «فودافون» بالفاء زي ما علي كتبها */
  function noticeLabel(m) {
    return methodLabel(m).replace(/\u06A4/g, "\u0641");
  }

  /* إنستاباي مسجّل إنه بيفتح مع أي لينك على ipn.eg (App Links + Universal Links)،
     فده الطريق الوحيد الموثّق اللي بيفتح التطبيق من المتصفح:
     https://ipn.eg/.well-known/assetlinks.json و apple-app-site-association */
  var APP_LINK = "https://ipn.eg/";

  function isMobile() {
    return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
  }

  /* التحويل كله بيتم من تطبيق إنستاباي، أيًّا كان نوع المحفظة اللي الرقم بيستقبل عليها. */
  var OPEN_LABEL = "انسخ الرقم وافتح إنستاباي";
  var STEP_ONE = "دوس على الزر اللي تحت: الرقم بيتنسخ، وإنستاباي بيفتح عندك.";

  /* ---------- copy ---------- */
  function legacyCopy(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:0;left:-9999px;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () {
        return legacyCopy(text);
      });
    }
    return Promise.resolve(legacyCopy(text));
  }

  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("on"); }, 2600);
  }

  var flashTimer;
  function flashSheet(msg) {
    var el = sheet ? $(".sheet-flash", sheet) : null;
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(flashTimer);
    flashTimer = setTimeout(function () { el.hidden = true; }, 2600);
  }

  /* زرار واحد: بينسخ الرقم، وبعدها بيفتح لينك ipn.eg اللي نظام التشغيل بيحوّله لتطبيق إنستاباي.
     النسخ بيحصل متزامن قبل التنقّل، والتنقّل نفسه من href بتاع اللينك مش من كود. */
  function copyNumber(e, el) {
    var p = currentPerson();
    if (!p) return;
    var num = digits(p.number);
    /* على الكمبيوتر مفيش تطبيق يفتح، فبنمنع التنقّل وبنكتفي بالنسخ. */
    if (e && !isMobile()) e.preventDefault();
    /* نسخين في نفس اللمسة: واحد متزامن وواحد عادي في الخلفية. */
    var okSync = legacyCopy(num);
    var asyncOk = copy(num);
    var okMsg = "الرقم اتنسخ. افتح إنستاباي عندك والصقه.";
    var noMsg = "مقدرناش ننسخ لوحدنا، دوس على الرقم فوق وانسخه بإيدك";
    if (sheet && sheet.open) flashSheet(okSync ? okMsg : "بننسخ الرقم...");
    else if (okSync) toast("الرقم اتنسخ: \u2066" + pretty(num) + "\u2069");
    asyncOk.then(function (ok) {
      if (ok) { if (sheet && sheet.open) flashSheet(okMsg); else toast("الرقم اتنسخ: \u2066" + pretty(num) + "\u2069"); }
      else if (!okSync) { if (sheet && sheet.open) flashSheet(noMsg); else toast(noMsg); }
    });
    return el;
  }

  /* ---------- render cards ---------- */
  function renderCards() {
    if (!cardsEl) return;
    if (!PEOPLE.length) {
      cardsEl.innerHTML = '<p class="list-foot">القايمة فاضية دلوقتي.</p>';
      if (countEl) countEl.textContent = "";
      return;
    }
    cardsEl.innerHTML = PEOPLE.map(function (p, i) {
      return '<article class="card">' +
        '<div class="card-top">' +
          '<h3>' + esc(p.name) + '</h3>' +
        '</div>' +
        '<span class="method-pill">' + esc(methodLabel(p.method)) + '</span>' +
        '<div class="numline">' +
          '<span class="num" dir="ltr">' + esc(pretty(p.number)) + '</span>' +
        '</div>' +
        '<button type="button" class="btn btn-send" data-i="' + i + '">' +
          'ابعت لـ' + esc(p.name) +
          '<svg class="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
          '<path d="M14 6l-6 6 6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '</button>' +
      '</article>';
    }).join("");

    if (countEl) countEl.textContent = PEOPLE.length + " أشخاص";

    cardsEl.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-i]");
      if (!btn) return;
      var i = Number(btn.getAttribute("data-i"));
      openSheet(i, false);
    });
  }

  /* ---------- amount chips ---------- */
  function paintChips() {
    if (!chipsEl) return;
    Array.prototype.forEach.call(chipsEl.querySelectorAll(".chip"), function (c) {
      c.setAttribute("aria-pressed", String(Number(c.getAttribute("data-amount")) === state.amount));
    });
  }

  if (chipsEl) {
    chipsEl.addEventListener("click", function (e) {
      var chip = e.target.closest(".chip");
      if (!chip) return;
      var v = Number(chip.getAttribute("data-amount"));
      if (AMOUNTS.indexOf(v) === -1) return;
      state.amount = v;
      paintChips();
      if (sheet && sheet.open) renderSheet();
    });
  }

  /* ---------- sheet ---------- */
  function sheetMarkup(p, opts) {
    var stepOne = STEP_ONE;
    var walkLine = opts.walk
      ? '<p class="sheet-progress">' + (opts.index + 1) + " من " + PEOPLE.length + "</p>"
      : "";
    var nextBtn = opts.walk
      ? '<button type="button" class="btn btn-next" data-act="next">' +
        "التالي" +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M10 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'
      : '<button type="button" class="btn btn-ghost" data-act="close">تم، شكرًا</button>';

    return '<div class="sheet-panel" tabindex="-1">' +
      '<div class="sheet-grab"></div>' +
      '<div class="sheet-head">' +
        '<h2 id="sheetTitle">' + esc(p.name) + "</h2>" +
        '<button type="button" class="sheet-close" data-act="close" aria-label="إغلاق">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>' +
        "</button>" +
      "</div>" +
      '<div class="sheet-scroll">' +
      walkLine +
      '<p class="sheet-wallet">خلي بالك: ده تحويل <span class="wallet-prep">ل‍</span><strong>‍' + esc(noticeLabel(p.method)) + "</strong></p>" +
      '<div class="numbox">' +
        '<div class="numbox-label">الرقم اللي هتحوّل عليه</div>' +
        '<span class="num" dir="ltr">' + esc(pretty(p.number)) + "</span>" +
        '<span class="amount">هتبعت ' + state.amount + " جنيه</span>" +
      "</div>" +
      '<ol class="sheet-steps">' +
        '<li><span class="b">1</span><div>' + esc(stepOne) + "</div></li>" +
        '<li><span class="b">2</span><div>لما إنستاباي يفتح، اختار «تحويل» أو «إرسال فلوس»، والصق الرقم اللي فوق.</div></li>' +
        '<li><span class="b">3</span><div>اكتب <strong>' + state.amount + " جنيه</strong> وكمّل التحويل.</div></li>" +
      "</ol>" +
      '<p class="sheet-note">الرقم مش بيتنسخ غير لما تدوس الزر اللي تحت. لو مش اتنسخ، دوس على الرقم اللي فوق وانسخه بإيدك.</p>' +
      '<div class="sheet-calm">' +
        '<p>لو ظهرتلك رسالة <bdi>Invalid Link</bdi> جوه إنستاباي، دوس <bdi>Okay</bdi> وكمّل عادي. ' +
        'معناها إن التطبيق فتح على شاشته الرئيسية وبس، مش مشكلة في إنستاباي ولا في حسابك.</p>' +
      '</div>' +
      '<p class="sheet-fine">الزرار بينسخ الرقم وبيفتح إنستاباي عندك. لو التطبيق مش متسطّب، الرقم هيفضل متنسخ، نزّله والصقه. مفيش فلوس بتعدّي علينا.</p>' +
      '</div>' +
      '<div class="sheet-foot">' +
      '<p class="sheet-flash" hidden></p>' +
      '<div class="sheet-actions">' +
        '<a class="btn btn-copy" data-act="copy" role="button" href="' + APP_LINK + '" target="_blank" rel="noopener">' +
          '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5" stroke="currentColor" stroke-width="1.9"/><path d="M15 6.5A2.5 2.5 0 0012.5 4H6.5A2.5 2.5 0 004 6.5v6A2.5 2.5 0 006.5 15" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>' +
          OPEN_LABEL + "</a>" +
        nextBtn +
      "</div>" +
      "</div>" +
    "</div>";
  }

  function currentPerson() { return PEOPLE[state.index] || null; }

  /* ظل خفيف تحت منطقة المحتوى بس لما يبقى فيه كلام لسه تحت محتاج سكرول */
  function paintScrollHint() {
    var sc = sheet ? $(".sheet-scroll", sheet) : null;
    if (!sc) return;
    var more = sc.scrollHeight - sc.scrollTop - sc.clientHeight > 2;
    if (more) sc.classList.add("has-more");
    else sc.classList.remove("has-more");
  }

  function renderSheet() {
    var p = currentPerson();
    if (!p || !sheet) return;
    sheet.innerHTML = sheetMarkup(p, { walk: state.walk, index: state.index });
    clearTimeout(flashTimer);
    sheet.setAttribute("aria-label", "طريقة الإرسال لـ " + p.name);
    paintScrollHint();
    requestAnimationFrame(paintScrollHint);
  }

  function openSheet(i, walk) {
    if (!sheet || !PEOPLE[i]) return;
    state.index = i;
    state.walk = !!walk;
    renderSheet();
    if (typeof sheet.showModal === "function") {
      if (!sheet.open) sheet.showModal();
    } else {
      sheet.setAttribute("open", "");
    }
    document.documentElement.style.overflow = "hidden";
    var panel = $(".sheet-panel", sheet);
    if (panel) { try { panel.focus({ preventScroll: true }); } catch (e) { panel.focus(); } }
  }

  function closeSheet() {
    if (!sheet) return;
    if (typeof sheet.close === "function" && sheet.open) sheet.close();
    else sheet.removeAttribute("open");
    document.documentElement.style.overflow = "";
    state.walk = false;
  }

  function advance() {
    if (state.index + 1 >= PEOPLE.length) {
      closeSheet();
      toast("خلصت القايمة كلها، شكرًا إنك وقفت معاهم");
      return;
    }
    state.index += 1;
    renderSheet();
    var sc = $(".sheet-scroll", sheet);
    if (sc) sc.scrollTop = 0;
    paintScrollHint();
  }

  if (sheet) {
    sheet.addEventListener("click", function (e) {
      if (e.target === sheet) { closeSheet(); return; }
      var act = e.target.closest("[data-act]");
      if (!act) return;
      var a = act.getAttribute("data-act");
      if (a === "close") closeSheet();
      else if (a === "copy") copyNumber(e, act);
      else if (a === "next") advance();
    });
    sheet.addEventListener("scroll", paintScrollHint, true);
    window.addEventListener("resize", paintScrollHint);
    sheet.addEventListener("close", function () {
      document.documentElement.style.overflow = "";
      state.walk = false;
    });
  }

  var walkBtn = $("#walkBtn");
  if (walkBtn) {
    walkBtn.addEventListener("click", function () {
      if (!PEOPLE.length) { toast("القايمة فاضية دلوقتي"); return; }
      openSheet(0, true);
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    if (META.siteName) {
      var fn = $("#footName");
      if (fn) fn.textContent = META.siteName;
      if (!document.title) document.title = META.siteName;
    }
    paintChips();
    renderCards();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  /* معاينة سريعة: افتح الصفحة بـ ?preview=sheet عشان تشوف الشيت */
  if (/[?&]preview=sheet/.test(location.search) && PEOPLE.length) {
    setTimeout(function () { openSheet(0, true); }, 120);
  }
})();
