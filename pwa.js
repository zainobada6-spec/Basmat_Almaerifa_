(() => {
  "use strict";

  const isStandalone = () =>
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  // A PWA cannot be installed from file://. Do not show an install prompt there.
  // localhost is a secure context and is suitable for local PWA testing.
  const isSupportedContext =
    window.isSecureContext &&
    location.protocol !== "file:" &&
    "serviceWorker" in navigator;

  if (!isSupportedContext || isStandalone()) return;

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js", { scope: "./" })
      .catch(error => console.warn("PWA service worker registration failed:", error));
  });

  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isSafari = isIOS && /safari/i.test(navigator.userAgent) && !/crios|fxios|edgios/i.test(navigator.userAgent);

  let installPrompt = null;
  let dismissedUntil = 0;
  try {
    dismissedUntil = Number(localStorage.getItem("bm_pwa_dismissed_until") || 0);
  } catch (_) {}
  if (dismissedUntil > Date.now()) return;

  const style = document.createElement("style");
  style.textContent = `
    .bm-pwa-card{position:fixed;z-index:99999;inset-inline:16px;bottom:16px;max-width:460px;margin-inline:auto;
      display:flex;align-items:center;gap:12px;padding:14px 16px;background:#fff;color:#17324d;
      border:1px solid rgba(8,59,112,.16);border-radius:18px;box-shadow:0 14px 40px rgba(5,28,52,.24);
      font-family:inherit;direction:rtl}
    .bm-pwa-card[hidden]{display:none}
    .bm-pwa-icon{width:48px;height:48px;flex:0 0 48px;border-radius:12px;object-fit:contain;background:#fff}
    .bm-pwa-copy{flex:1;min-width:0}.bm-pwa-copy strong{display:block;font-size:15px;margin-bottom:3px}
    .bm-pwa-copy span{display:block;font-size:12px;line-height:1.5;color:#64748b}
    .bm-pwa-actions{display:flex;gap:7px;align-items:center}
    .bm-pwa-install{border:0;border-radius:10px;background:#083b70;color:#fff;padding:10px 13px;font:inherit;
      font-size:13px;font-weight:800;white-space:nowrap;cursor:pointer}
    .bm-pwa-close{border:0;background:transparent;color:#64748b;font-size:22px;line-height:1;cursor:pointer;padding:4px}
    @media(max-width:480px){.bm-pwa-card{inset-inline:10px;bottom:10px;padding:11px;gap:9px}.bm-pwa-icon{width:42px;height:42px;flex-basis:42px}
      .bm-pwa-copy strong{font-size:13px}.bm-pwa-copy span{font-size:11px}.bm-pwa-install{padding:9px 10px;font-size:12px}}
  `;
  document.head.appendChild(style);

  const card = document.createElement("aside");
  card.className = "bm-pwa-card";
  card.dir = "rtl";
  card.hidden = true;
  card.setAttribute("aria-label", "تثبيت تطبيق بصمة المعرفة");
  card.innerHTML = `
    <img class="bm-pwa-icon" src="./icons/icon-192.png" alt="">
    <div class="bm-pwa-copy">
      <strong>ثبّت بصمة المعرفة على جهازك</strong>
      <span>أضف المنصة إلى جهازك وافتحها لاحقًا كتطبيق مستقل.</span>
    </div>
    <div class="bm-pwa-actions">
      <button class="bm-pwa-install" type="button">تثبيت</button>
      <button class="bm-pwa-close" type="button" aria-label="إغلاق">×</button>
    </div>`;
  document.body.appendChild(card);

  const installButton = card.querySelector(".bm-pwa-install");
  const closeButton = card.querySelector(".bm-pwa-close");

  closeButton.addEventListener("click", () => {
    card.hidden = true;
    try {
      localStorage.setItem("bm_pwa_dismissed_until", String(Date.now() + 7 * 86400000));
    } catch (_) {}
  });

  installButton.addEventListener("click", async () => {
    if (installPrompt) {
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      card.hidden = true;
      return;
    }

    if (isSafari) {
      alert("لتثبيت بصمة المعرفة على iPhone أو iPad: اضغط مشاركة في Safari، ثم اختر «إضافة إلى الشاشة الرئيسية».");
    } else {
      alert("لم يصبح الموقع جاهزًا للتثبيت بعد. تأكد من فتح النسخة المنشورة عبر HTTPS، ثم حدّث الصفحة. ويمكنك أيضًا اختيار «تثبيت بصمة المعرفة» من قائمة المتصفح إذا ظهر الخيار.");
    }
  });

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    card.hidden = false;
  });

  window.addEventListener("appinstalled", () => {
    card.hidden = true;
    installPrompt = null;
    try {
      localStorage.removeItem("bm_pwa_dismissed_until");
    } catch (_) {}
  });

  // Safari on iOS does not fire beforeinstallprompt; show its manual install guidance.
  if (isSafari) {
    window.addEventListener("load", () => {
      setTimeout(() => {
        if (!isStandalone()) card.hidden = false;
      }, 1800);
    });
  }
})();
