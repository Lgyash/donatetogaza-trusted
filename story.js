/* صفحة «حكايتهم» — بتبني معرض الصور من media.js (قبل الحرب / أثناء الحرب) */
(function () {
  "use strict";

  var MEDIA = Array.isArray(window.MEDIA) ? window.MEDIA : [];
  var beforeEl = document.getElementById("galleryBefore");
  var afterEl = document.getElementById("galleryAfter");
  var noteEl = document.getElementById("galleryNote");

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function emptyFrames() {
    var frames = "";
    for (var i = 0; i < 2; i++) {
      frames +=
        '<div class="gal-empty" aria-hidden="true">' +
          '<svg width="26" height="26" viewBox="0 0 24 24" fill="none">' +
            '<rect x="3" y="4.5" width="18" height="15" rx="2.6" stroke="currentColor" stroke-width="1.5"/>' +
            '<circle cx="8.6" cy="9.8" r="1.6" stroke="currentColor" stroke-width="1.5"/>' +
            '<path d="M4 17l4.8-4.2 3.4 2.9 3.1-2.6L20 17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>' +
          "</svg>" +
          "<span>لسه فاضي</span>" +
        "</div>";
    }
    return frames;
  }

  function figure(m) {
    var media;
    if (m.type === "video") {
      media =
        '<video controls preload="metadata"' +
        (m.poster ? ' poster="' + esc(m.poster) + '"' : "") +
        ' src="' + esc(m.src) + '"></video>';
    } else {
      media = '<img src="' + esc(m.src) + '" alt="' + esc(m.caption || "") + '"' +
        (m.w && m.h ? ' width="' + Number(m.w) + '" height="' + Number(m.h) + '"' : "") +
        ' loading="lazy" decoding="async">';
    }
    /* سطر الحقوق بيتقسّم على «·» وكل جزء بيفضل في سطر واحد، عشان الرخصة متتقطعش */
    function creditParts(text) {
      return String(text).split("·").map(function (part) {
        return '<span class="cred-part">' + esc(part.trim()) + "</span>";
      }).join(' <span class="cred-dot" aria-hidden="true">·</span> ');
    }
    var credit = m.credit
      ? '<span class="gal-credit">' +
          (m.credit_url
            ? '<a href="' + esc(m.credit_url) + '" target="_blank" rel="noopener noreferrer">' + creditParts(m.credit) + "</a>"
            : creditParts(m.credit)) +
        "</span>"
      : '<span class="gal-credit gal-credit-missing">الحقوق مش مكتوبة</span>';
    return (
      '<figure class="gal-item">' +
        media +
        '<figcaption class="gal-cap">' +
          (m.caption ? esc(m.caption) : "") +
          credit +
        "</figcaption>" +
      "</figure>"
    );
  }

  function render(el, list) {
    if (!el) return;
    el.innerHTML = list.length ? list.map(figure).join("") : emptyFrames();
  }

  var items = MEDIA.filter(function (m) { return m && m.src; });
  var before = items.filter(function (m) { return m.group !== "after"; });
  var after = items.filter(function (m) { return m.group === "after"; });

  render(beforeEl, before);
  render(afterEl, after);

  if (noteEl && !items.length) {
    noteEl.textContent =
      "مفيش صور متضافه دلوقتي. الصور بتتضاف من ملف assets/media وبتتكتب تحت كل واحدة حقوقها. " +
      "مفيش هنا أي صورة مولّدة بالذكاء الاصطناعي.";
  }
})();
