(function () {
  if (window.__zimbarlaBrainInitialized) return;
  window.__zimbarlaBrainInitialized = true;

  function isEditableTarget(el) {
    if (!el || el.nodeType !== Node.ELEMENT_NODE) return false;
    const tag = el.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") {
      return !el.disabled && !el.readOnly;
    }
    return Boolean(el.isContentEditable);
  }

  document.addEventListener("contextmenu", function (event) {
    event.preventDefault();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "F12" || event.keyCode === 123) {
      event.preventDefault();
    }

    if (
      (event.ctrlKey || event.metaKey) &&
      event.shiftKey &&
      (event.key === "I" || event.key === "i" || event.keyCode === 73)
    ) {
      event.preventDefault();
    }

    if (
      (event.ctrlKey || event.metaKey) &&
      event.shiftKey &&
      (event.key === "J" || event.key === "j" || event.keyCode === 74)
    ) {
      event.preventDefault();
    }

    if (
      (event.ctrlKey || event.metaKey) &&
      (event.key === "U" || event.key === "u" || event.keyCode === 85)
    ) {
      event.preventDefault();
    }

    if (
      (event.ctrlKey || event.metaKey) &&
      (event.key === "S" || event.key === "s" || event.keyCode === 83)
    ) {
      event.preventDefault();
    }

    if (
      (event.ctrlKey || event.metaKey) &&
      (event.key === "+" ||
        event.key === "-" ||
        event.key === "=" ||
        event.key === "_" ||
        event.key === "0" ||
        event.code === "Equal" ||
        event.code === "Minus" ||
        event.code === "Digit0" ||
        event.code === "NumpadAdd" ||
        event.code === "NumpadSubtract" ||
        event.code === "Numpad0" ||
        event.keyCode === 187 ||
        event.keyCode === 189 ||
        event.keyCode === 48 ||
        event.keyCode === 107 ||
        event.keyCode === 109 ||
        event.keyCode === 96)
    ) {
      event.preventDefault();
    }
  });

  window.addEventListener(
    "wheel",
    function (event) {
      if (event.ctrlKey || event.metaKey) {
        event.preventDefault();
      }
    },
    { passive: false },
  );

  document.addEventListener(
    "touchstart",
    function (event) {
      if (event.touches && event.touches.length > 1) {
        event.preventDefault();
      }
    },
    { passive: false },
  );

  document.addEventListener(
    "touchmove",
    function (event) {
      if (
        (event.touches && event.touches.length > 1) ||
        (typeof event.scale === "number" && event.scale !== 1)
      ) {
        event.preventDefault();
      }
    },
    { passive: false },
  );

  ["gesturestart", "gesturechange", "gestureend"].forEach(
    function (gestureEvent) {
      document.addEventListener(
        gestureEvent,
        function (event) {
          event.preventDefault();
        },
        { passive: false },
      );
    },
  );

  const headTarget = document.head || document.documentElement;

  const existingViewportMeta = document.querySelector('meta[name="viewport"]');
  if (existingViewportMeta) {
    existingViewportMeta.setAttribute(
      "content",
      "width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no",
    );
  } else if (headTarget) {
    const lockedViewportMeta = document.createElement("meta");
    lockedViewportMeta.setAttribute("name", "viewport");
    lockedViewportMeta.setAttribute(
      "content",
      "width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no",
    );
    headTarget.appendChild(lockedViewportMeta);
  }

  if (headTarget) {
    const zoomLockStylesheet = document.createElement("style");
    zoomLockStylesheet.innerHTML = `
      html, body {
        touch-action: pan-x pan-y !important;
      }
    `;
    headTarget.appendChild(zoomLockStylesheet);
  }

  document.addEventListener("copy", function (event) {
    event.preventDefault();
  });

  document.addEventListener("cut", function (event) {
    event.preventDefault();
  });

  document.addEventListener("paste", function (event) {
    if (isEditableTarget(event.target)) {
      return;
    }
    event.preventDefault();
  });

  document.addEventListener("dragstart", function (event) {
    event.preventDefault();
  });

  document.documentElement.style.setProperty(
    "color-scheme",
    "dark",
    "important",
  );

  const existingColorSchemeMeta = document.querySelector(
    'meta[name="color-scheme"]',
  );
  if (existingColorSchemeMeta) {
    existingColorSchemeMeta.setAttribute("content", "dark only");
  } else if (headTarget) {
    const darkThemeMeta = document.createElement("meta");
    darkThemeMeta.setAttribute("name", "color-scheme");
    darkThemeMeta.setAttribute("content", "dark only");
    headTarget.appendChild(darkThemeMeta);
  }

  function ensureGoogleFonts() {
    if (!headTarget) return;
    const hasInter = Boolean(
      document.querySelector(
        'link[href*="fonts.googleapis.com"][href*="Inter"]',
      ),
    );
    const hasMontserrat = Boolean(
      document.querySelector(
        'link[href*="fonts.googleapis.com"][href*="Montserrat"]',
      ),
    );

    if (hasInter && hasMontserrat) return;

    if (
      !document.querySelector(
        'link[rel="preconnect"][href="https://fonts.googleapis.com"]',
      )
    ) {
      const preconnectGoogle = document.createElement("link");
      preconnectGoogle.rel = "preconnect";
      preconnectGoogle.href = "https://fonts.googleapis.com";
      headTarget.appendChild(preconnectGoogle);
    }

    if (
      !document.querySelector(
        'link[rel="preconnect"][href="https://fonts.gstatic.com"]',
      )
    ) {
      const preconnectGstatic = document.createElement("link");
      preconnectGstatic.rel = "preconnect";
      preconnectGstatic.href = "https://fonts.gstatic.com";
      preconnectGstatic.crossOrigin = "anonymous";
      headTarget.appendChild(preconnectGstatic);
    }

    const families = [];
    if (!hasInter) families.push("family=Inter:wght@400;500;600;700");
    if (!hasMontserrat) families.push("family=Montserrat:wght@800;900");

    if (families.length > 0) {
      const fontLink = document.createElement("link");
      fontLink.rel = "stylesheet";
      fontLink.href =
        "https://fonts.googleapis.com/css2?" +
        families.join("&") +
        "&display=swap";
      headTarget.appendChild(fontLink);
    }
  }

  ensureGoogleFonts();

  const securityStylesheet = document.createElement("style");
  securityStylesheet.innerHTML = `
    * {
      -webkit-user-select: none !important;
      -moz-user-select: none !important;
      -ms-user-select: none !important;
      user-select: none !important;
      outline: none !important;
      -webkit-tap-highlight-color: transparent !important;
    }
    input, textarea {
      -webkit-user-select: auto !important;
      -moz-user-select: auto !important;
      -ms-user-select: auto !important;
      user-select: auto !important;
    }
  `;
  headTarget.appendChild(securityStylesheet);

  const globalThemeAndLayoutStylesheet = document.createElement("style");
  globalThemeAndLayoutStylesheet.innerHTML = `
    :root, html, body {
      color-scheme: dark !important;
      text-size-adjust: 100% !important;
      -webkit-text-size-adjust: 100% !important;
      -moz-text-size-adjust: 100% !important;
      -ms-text-size-adjust: 100% !important;
      forced-color-adjust: none !important;
    }
    * {
      text-size-adjust: 100% !important;
      -webkit-text-size-adjust: 100% !important;
      forced-color-adjust: none !important;
    }
    a[data-nav-href] {
      cursor: pointer !important;
    }
  `;
  headTarget.appendChild(globalThemeAndLayoutStylesheet);

  const fontFamilyStylesheet = document.createElement("style");
  fontFamilyStylesheet.innerHTML = `
    :root, html, body, *, *::before, *::after {
      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;
    }
    .brand-upper,
    .brand-lower,
    .hero-heading,
    .platform-title,
    .visual-heading,
    .updates-title,
    .footer-brand,
    .footer-watermark,
    .modal-brand-tag,
    .modal-title,
    .modal-sub-status,
    .brain-offline-brand,
    .brain-offline-title,
    .brain-offline-sub,
    [data-brain-display="true"] {
      font-family: "Montserrat", "Inter", sans-serif !important;
    }
    code, pre, kbd, samp, tt,
    .mono, .monospace, .font-mono,
    [class*="monospace"], [class*="font-mono"],
    [style*="monospace"],
    input[type="password"],
    [data-brain-mono="true"] {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace !important;
    }
  `;
  headTarget.appendChild(fontFamilyStylesheet);

  const MONOSPACE_FONT_PATTERN =
    /monospace|courier|consolas|menlo|monaco|jetbrains\s*mono|fira\s*code|roboto\s*mono|source\s*code\s*pro|sfmono|inconsolata|ubuntu\s*mono/i;
  const DISPLAY_FONT_PATTERN = /montserrat/i;

  function preserveTypographyFonts(rootNode) {
    if (!rootNode || rootNode.nodeType !== Node.ELEMENT_NODE) {
      return;
    }

    const elementsToInspect = [];
    if (
      !rootNode.hasAttribute("data-brain-mono") &&
      !rootNode.hasAttribute("data-brain-display")
    ) {
      elementsToInspect.push(rootNode);
    }

    const descendants = rootNode.querySelectorAll("*");
    descendants.forEach(function (element) {
      if (
        !element.hasAttribute("data-brain-mono") &&
        !element.hasAttribute("data-brain-display")
      ) {
        elementsToInspect.push(element);
      }
    });

    if (elementsToInspect.length === 0) {
      return;
    }

    try {
      fontFamilyStylesheet.disabled = true;
      elementsToInspect.forEach(function (element) {
        const computedFont = window.getComputedStyle(element).fontFamily || "";
        if (MONOSPACE_FONT_PATTERN.test(computedFont)) {
          element.setAttribute("data-brain-mono", "true");
        } else if (DISPLAY_FONT_PATTERN.test(computedFont)) {
          element.setAttribute("data-brain-display", "true");
        }
      });
    } finally {
      fontFamilyStylesheet.disabled = false;
    }
  }

  function hardenInputElement(input) {
    if (!input || input.nodeType !== Node.ELEMENT_NODE) return;
    if (input.tagName !== "INPUT" && input.tagName !== "TEXTAREA") return;
    input.setAttribute("autocomplete", "off");
    input.setAttribute("autocorrect", "off");
    input.setAttribute("autocapitalize", "off");
    input.setAttribute("spellcheck", "false");
  }

  function sanitizeElement(element) {
    if (!element || element.nodeType !== Node.ELEMENT_NODE) {
      return;
    }

    if (element.hasAttribute("title")) {
      element.removeAttribute("title");
    }

    if (element.tagName === "A" && element.hasAttribute("href")) {
      const hrefValue = element.getAttribute("href");
      if (hrefValue !== null) {
        element.setAttribute("data-nav-href", hrefValue);
      }
      element.removeAttribute("href");
    }

    if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
      hardenInputElement(element);
    }
  }

  function sanitizeSubtree(rootNode) {
    if (!rootNode || rootNode.nodeType !== Node.ELEMENT_NODE) {
      return;
    }

    sanitizeElement(rootNode);

    const targetElements = rootNode.querySelectorAll(
      "a[href], [title], input, textarea",
    );
    targetElements.forEach(function (element) {
      sanitizeElement(element);
    });
  }

  document.addEventListener("click", function (event) {
    if (!event.target || typeof event.target.closest !== "function") {
      return;
    }

    const anchorElement = event.target.closest("a[data-nav-href]");
    if (!anchorElement) {
      return;
    }

    if (event.defaultPrevented) {
      return;
    }

    const navHref = (anchorElement.getAttribute("data-nav-href") || "").trim();

    if (
      !navHref ||
      navHref === "#" ||
      navHref.toLowerCase().startsWith("javascript:")
    ) {
      return;
    }

    if (anchorElement.hasAttribute("download")) {
      const temporaryDownloadLink = document.createElement("a");
      temporaryDownloadLink.href = navHref;
      temporaryDownloadLink.download =
        anchorElement.getAttribute("download") || "";
      temporaryDownloadLink.style.display = "none";
      document.body.appendChild(temporaryDownloadLink);
      temporaryDownloadLink.click();
      temporaryDownloadLink.remove();
      return;
    }

    if (navHref.startsWith("#")) {
      const targetId = navHref.slice(1);
      const targetSection = targetId ? document.getElementById(targetId) : null;
      if (targetSection) {
        const snapList = Array.from(document.querySelectorAll(".snap-section"));
        const snapIdx = snapList.indexOf(targetSection);
        if (snapIdx !== -1 && typeof window.scrollToSection === "function") {
          window.scrollToSection(snapIdx);
        } else {
          targetSection.scrollIntoView({ behavior: "smooth" });
        }
      }
      return;
    }

    if (
      anchorElement.getAttribute("target") === "_blank" ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey
    ) {
      window.open(navHref, "_blank", "noopener,noreferrer");
      return;
    }

    if (typeof window.navigateSmoothly === "function") {
      window.navigateSmoothly(navHref);
      return;
    }

    window.location.href = navHref;
  });

  let offlineOverlayEl = null;
  let offlineStatusNoteEl = null;
  let offlineSubTextEl = null;
  let offlineRetryTimer = null;

  function ensureOfflineOverlay() {
    if (offlineOverlayEl || !document.body) return offlineOverlayEl;

    const offlineStyle = document.createElement("style");
    offlineStyle.id = "brainOfflineOverlayStyle";
    offlineStyle.innerHTML = `
      .brain-offline-overlay {
        position: fixed;
        inset: 0;
        background: radial-gradient(
          circle at 50% 45%,
          rgba(var(--glow-rgb, 190, 42, 118), 0.2) 0%,
          rgba(4, 3, 9, 0.9) 72%
        );
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 18px;
        padding: 20px;
        z-index: 2147483500;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.38s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .brain-offline-overlay.is-open {
        opacity: 1;
        pointer-events: auto;
      }
      .brain-offline-box {
        position: relative;
        width: 100%;
        max-width: 450px;
        overflow: hidden;
        border-radius: 30px;
        padding: 34px 32px 32px;
        background: linear-gradient(
          155deg,
          rgba(var(--glow-rgb, 190, 42, 118), 0.22) 0%,
          rgba(14, 10, 24, 0.88) 50%,
          rgba(7, 5, 13, 0.96) 100%
        );
        border: 1px solid rgba(255, 255, 255, 0.22);
        box-shadow:
          0 32px 80px rgba(0, 0, 0, 0.72),
          0 0 54px rgba(var(--glow-rgb, 190, 42, 118), 0.3),
          inset 0 1px 0 rgba(255, 255, 255, 0.24);
        transform: translateY(22px) scale(0.95);
        transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
        color: #ffffff;
      }
      .brain-offline-overlay.is-open .brain-offline-box {
        transform: translateY(0) scale(1);
      }
      .brain-offline-box::before {
        content: "";
        position: absolute;
        top: -90px;
        right: -70px;
        width: 240px;
        height: 240px;
        border-radius: 50%;
        background: radial-gradient(
          circle,
          rgba(var(--glow-rgb, 190, 42, 118), 0.45) 0%,
          rgba(var(--glow-rgb, 190, 42, 118), 0) 72%
        );
        pointer-events: none;
      }
      .brain-offline-box::after {
        content: "";
        position: absolute;
        top: 0;
        left: 16%;
        right: 16%;
        height: 2px;
        border-radius: 999px;
        background: linear-gradient(
          90deg,
          transparent 0%,
          rgba(255, 255, 255, 0.85) 50%,
          transparent 100%
        );
        pointer-events: none;
      }
      .brain-offline-inner {
        position: relative;
        z-index: 1;
      }
      .brain-offline-brand {
        display: block;
        font-size: 0.92rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: lowercase;
        color: rgba(255, 255, 255, 0.86);
        margin-bottom: 18px;
      }
      .brain-offline-pill {
        display: inline-flex;
        align-items: center;
        gap: 9px;
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        padding: 6px 14px;
        border-radius: 999px;
        background-color: rgba(251, 113, 133, 0.18);
        border: 1px solid rgba(251, 113, 133, 0.48);
        color: #ffffff;
        margin-bottom: 16px;
        box-shadow: 0 0 20px rgba(251, 113, 133, 0.32);
      }
      .brain-offline-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background-color: #fb7185;
        box-shadow: 0 0 10px #fb7185;
        animation: brainOfflinePulse 1.6s ease-in-out infinite;
      }
      .brain-offline-title {
        font-size: 1.6rem;
        font-weight: 900;
        letter-spacing: -0.02em;
        text-transform: uppercase;
        color: #ffffff;
        margin-bottom: 10px;
      }
      .brain-offline-desc {
        font-size: 0.92rem;
        line-height: 1.65;
        color: rgba(255, 255, 255, 0.78);
        margin-bottom: 20px;
      }
      .brain-offline-note {
        font-size: 0.85rem;
        line-height: 1.55;
        color: rgba(255, 255, 255, 0.82);
        background-color: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 16px;
        padding: 14px 16px;
        margin-bottom: 22px;
        transition: border-color 0.3s ease, color 0.3s ease;
      }
      .brain-offline-note.is-warn {
        border-color: rgba(251, 113, 133, 0.55);
        color: #fecdd3;
      }
      .brain-offline-btn {
        width: 100%;
        background-color: rgba(255, 255, 255, 0.14);
        border: 1px solid rgba(255, 255, 255, 0.36);
        color: #ffffff;
        font-size: 0.94rem;
        font-weight: 800;
        letter-spacing: 0.03em;
        padding: 14px 20px;
        border-radius: 999px;
        cursor: pointer;
        transition:
          background-color 0.3s ease,
          border-color 0.3s ease,
          color 0.3s ease,
          transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
          box-shadow 0.3s ease;
      }
      .brain-offline-btn:hover {
        background-color: #ffffff;
        border-color: #ffffff;
        color: #120d1c;
        transform: translateY(-2px) scale(1.02);
        box-shadow:
          0 12px 28px rgba(0, 0, 0, 0.42),
          0 0 26px rgba(255, 255, 255, 0.42);
      }
      .brain-offline-sub {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
        padding: 9px 18px;
        border-radius: 999px;
        background: linear-gradient(
          155deg,
          rgba(var(--glow-rgb, 190, 42, 118), 0.2) 0%,
          rgba(14, 10, 24, 0.8) 55%,
          rgba(7, 5, 13, 0.9) 100%
        );
        border: 1px solid rgba(255, 255, 255, 0.18);
        box-shadow:
          0 14px 34px rgba(0, 0, 0, 0.52),
          0 0 28px rgba(var(--glow-rgb, 190, 42, 118), 0.26),
          inset 0 1px 0 rgba(255, 255, 255, 0.18);
        font-size: 0.68rem;
        font-weight: 800;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: rgba(255, 255, 255, 0.86);
        opacity: 0;
        transform: translateY(22px) scale(0.95);
        transition:
          opacity 0.38s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
        pointer-events: none;
      }
      .brain-offline-overlay.is-open .brain-offline-sub {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
      .brain-offline-dots {
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .brain-offline-dots span {
        width: 4.5px;
        height: 4.5px;
        border-radius: 50%;
        background-color: rgb(var(--glow-rgb, 190, 42, 118));
        box-shadow:
          0 0 8px rgba(var(--glow-rgb, 190, 42, 118), 0.95),
          0 0 14px rgba(255, 255, 255, 0.45);
        display: inline-block;
      }
      .brain-offline-dots.is-left span {
        animation: brainWaveL 1.2s infinite ease-in-out;
      }
      .brain-offline-dots.is-left span:nth-child(1) { animation-delay: 0s; }
      .brain-offline-dots.is-left span:nth-child(2) { animation-delay: 0.2s; }
      .brain-offline-dots.is-left span:nth-child(3) { animation-delay: 0.4s; }
      .brain-offline-dots.is-right span {
        animation: brainWaveR 1.2s infinite ease-in-out;
      }
      .brain-offline-dots.is-right span:nth-child(1) { animation-delay: 0.4s; }
      .brain-offline-dots.is-right span:nth-child(2) { animation-delay: 0.2s; }
      .brain-offline-dots.is-right span:nth-child(3) { animation-delay: 0s; }
      @keyframes brainOfflinePulse {
        0%, 100% { transform: scale(0.9); opacity: 0.65; }
        50% { transform: scale(1.25); opacity: 1; }
      }
      @keyframes brainWaveL {
        0%, 100% { transform: translateY(0); opacity: 0.35; }
        50% { transform: translateY(-4px); opacity: 1; }
      }
      @keyframes brainWaveR {
        0%, 100% { transform: translateY(0); opacity: 0.35; }
        50% { transform: translateY(4px); opacity: 1; }
      }
      @media (max-width: 600px) {
        .brain-offline-box {
          padding: 26px 22px 24px;
          border-radius: 24px;
        }
        .brain-offline-sub {
          font-size: 0.6rem;
          letter-spacing: 0.12em;
          padding: 8px 14px;
          gap: 9px;
        }
      }
    `;
    headTarget.appendChild(offlineStyle);

    offlineOverlayEl = document.createElement("div");
    offlineOverlayEl.id = "brainOfflineOverlay";
    offlineOverlayEl.className = "brain-offline-overlay";
    offlineOverlayEl.setAttribute("aria-hidden", "true");
    offlineOverlayEl.innerHTML = `
      <div class="brain-offline-box" role="alertdialog" aria-modal="true" aria-labelledby="brainOfflineHeading">
        <div class="brain-offline-inner">
          <span class="brain-offline-brand">zimbarla</span>
          <span class="brain-offline-pill">
            <span class="brain-offline-dot"></span>
            <span>NETWORK STATUS: OFFLINE</span>
          </span>
          <h2 class="brain-offline-title" id="brainOfflineHeading">Connection Lost</h2>
          <p class="brain-offline-desc">
            Your device is currently disconnected from the internet. Reconnect to continue exploring Zimbarla seamlessly.
          </p>
          <div class="brain-offline-note" id="brainOfflineNote">
            Your current session and position are safely preserved. This screen will dismiss automatically once your connection returns.
          </div>
          <button type="button" class="brain-offline-btn" id="brainOfflineRetryBtn">
            Retry Connection
          </button>
        </div>
      </div>
      <div class="brain-offline-sub">
        <div class="brain-offline-dots is-left">
          <span></span><span></span><span></span>
        </div>
        <span id="brainOfflineSubText">AWAITING NETWORK RESTORATION</span>
        <div class="brain-offline-dots is-right">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;

    document.body.appendChild(offlineOverlayEl);
    offlineStatusNoteEl = document.getElementById("brainOfflineNote");
    offlineSubTextEl = document.getElementById("brainOfflineSubText");

    const retryBtn = document.getElementById("brainOfflineRetryBtn");
    if (retryBtn) {
      retryBtn.addEventListener("click", function () {
        if (navigator.onLine) {
          hideOfflineOverlay();
        } else if (offlineStatusNoteEl && offlineSubTextEl) {
          clearTimeout(offlineRetryTimer);
          offlineStatusNoteEl.classList.add("is-warn");
          offlineStatusNoteEl.textContent =
            "Still offline. Please verify your Wi-Fi or mobile data connection and try again.";
          offlineSubTextEl.textContent = "NO ACTIVE NETWORK DETECTED";
          offlineRetryTimer = setTimeout(function () {
            if (!offlineStatusNoteEl || !offlineSubTextEl) return;
            offlineStatusNoteEl.classList.remove("is-warn");
            offlineStatusNoteEl.textContent =
              "Your current session and position are safely preserved. This screen will dismiss automatically once your connection returns.";
            offlineSubTextEl.textContent = "AWAITING NETWORK RESTORATION";
          }, 2200);
        }
      });
    }

    offlineOverlayEl.addEventListener(
      "wheel",
      function (e) {
        if (offlineOverlayEl.classList.contains("is-open")) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      { passive: false },
    );

    return offlineOverlayEl;
  }

  function showOfflineOverlay() {
    try {
      sessionStorage.setItem("zimbarla_last_online_page", window.location.href);
    } catch (e) {}
    const overlay = ensureOfflineOverlay();
    if (!overlay) return;
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
  }

  function hideOfflineOverlay() {
    clearTimeout(offlineRetryTimer);
    if (!offlineOverlayEl) return;
    offlineOverlayEl.classList.remove("is-open");
    offlineOverlayEl.setAttribute("aria-hidden", "true");
  }

  function runInitialProtectionSweep() {
    sanitizeSubtree(document.documentElement);
    if (document.body) {
      preserveTypographyFonts(document.body);
    }

    const domProtectionObserver = new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        if (mutation.type === "attributes") {
          sanitizeElement(mutation.target);
          return;
        }

        if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
          mutation.addedNodes.forEach(function (addedNode) {
            if (addedNode.nodeType === Node.ELEMENT_NODE) {
              sanitizeSubtree(addedNode);
              preserveTypographyFonts(addedNode);
            }
          });
        }
      });
    });

    domProtectionObserver.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["href", "title"],
    });

    if (!navigator.onLine) {
      showOfflineOverlay();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runInitialProtectionSweep);
  } else {
    runInitialProtectionSweep();
  }

  window.addEventListener("offline", function () {
    showOfflineOverlay();
  });

  window.addEventListener("online", function () {
    hideOfflineOverlay();
  });

  window.addEventListener("popstate", function () {});

  (function initZimbarlaUniversalScroll() {
    if (window.__brainUniversalScrollInitialized) return;
    window.__brainUniversalScrollInitialized = true;

    const HOLD_SPEED_NORMAL = 420;
    const HOLD_SPEED_FAST = 1050;
    const DOUBLE_TAP_WINDOW_MS = 360;
    const SINGLE_TAP_STEP_PX = 95;
    const DOUBLE_TAP_STEP_PX = 260;
    const SNAP_HOLD_INTERVAL_NORMAL = 460;
    const SNAP_HOLD_INTERVAL_FAST = 240;

    const scrollStylesheet = document.createElement("style");
    scrollStylesheet.id = "brainUniversalScrollStyle";
    scrollStylesheet.innerHTML = `
      @property --brain-sb-fill {
        syntax: "<percentage>";
        inherits: true;
        initial-value: 0%;
      }
      [data-brain-scroll-managed="true"] {
        scrollbar-width: none !important;
        -ms-overflow-style: none !important;
      }
      [data-brain-scroll-managed="true"]::-webkit-scrollbar {
        display: none !important;
        width: 0 !important;
        height: 0 !important;
      }
      .brain-u-scroll-rail {
        --brain-sb-fill: 0%;
        position: fixed;
        top: 0;
        right: 0;
        width: 24px;
        height: 100dvh;
        z-index: 2147483000;
        pointer-events: none;
        user-select: none;
        -webkit-user-select: none;
        opacity: 0;
        visibility: hidden;
        transform: translateX(4px);
        transition:
          opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1),
          visibility 0.4s ease,
          transform 0.36s cubic-bezier(0.16, 1, 0.3, 1),
          --brain-sb-fill 0.55s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .brain-u-scroll-rail.is-inner-rail {
        z-index: 2147482990;
      }
      .brain-u-scroll-rail.is-visible {
        opacity: 1;
        visibility: visible;
        transform: translateX(0);
      }
      .brain-u-scroll-rail.is-active {
        --brain-sb-fill: 100%;
      }
      .brain-u-scroll-arrow {
        position: absolute;
        right: 3px;
        width: 18px;
        height: 18px;
        padding: 0;
        margin: 0;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: rgba(255, 255, 255, 0.34);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        pointer-events: none;
        touch-action: none;
        outline: none;
        box-sizing: border-box;
        transition:
          color 0.45s cubic-bezier(0.16, 1, 0.3, 1),
          background-color 0.35s cubic-bezier(0.16, 1, 0.3, 1),
          box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1),
          opacity 0.35s ease,
          transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),
          filter 0.35s ease;
      }
      .brain-u-scroll-rail.is-visible .brain-u-scroll-arrow {
        pointer-events: auto;
      }
      .brain-u-scroll-arrow.is-up {
        top: 8px;
      }
      .brain-u-scroll-arrow.is-down {
        bottom: 8px;
      }
      .brain-u-scroll-arrow svg {
        width: 14px;
        height: 14px;
        fill: currentColor;
        pointer-events: none;
      }
      .brain-u-scroll-rail.is-visible.is-active .brain-u-scroll-arrow:not(.is-edge-disabled) {
        color: rgba(255, 255, 255, 0.8);
      }
      .brain-u-scroll-rail.is-visible .brain-u-scroll-arrow:hover:not(.is-edge-disabled) {
        color: #ffffff !important;
        background: rgba(var(--glow-rgb, 190, 42, 118), 0.28);
        box-shadow: 0 0 12px rgba(var(--glow-rgb, 190, 42, 118), 0.65);
        filter: drop-shadow(0 0 4px rgba(255, 255, 255, 0.65));
      }
      .brain-u-scroll-rail.is-visible .brain-u-scroll-arrow.is-up:hover:not(.is-edge-disabled) {
        transform: translateY(-1.5px);
      }
      .brain-u-scroll-rail.is-visible .brain-u-scroll-arrow.is-down:hover:not(.is-edge-disabled) {
        transform: translateY(1.5px);
      }
      .brain-u-scroll-rail.is-visible .brain-u-scroll-arrow.is-holding {
        color: #ffffff !important;
        background: rgba(var(--glow-rgb, 190, 42, 118), 0.38);
        box-shadow: 0 0 14px rgba(var(--glow-rgb, 190, 42, 118), 0.8);
        transform: scale(0.9);
      }
      .brain-u-scroll-rail.is-visible .brain-u-scroll-arrow.is-fast-holding {
        color: #ffffff !important;
        background: rgba(var(--glow-rgb, 190, 42, 118), 0.52);
        box-shadow: 0 0 18px rgba(var(--glow-rgb, 190, 42, 118), 0.95);
        transform: scale(0.92);
      }
      .brain-u-scroll-rail.is-visible .brain-u-scroll-arrow.is-edge-disabled {
        opacity: 0.16;
        cursor: default;
        pointer-events: none;
      }
      .brain-u-scroll-track {
        position: absolute;
        top: 30px;
        bottom: 30px;
        right: 5px;
        width: 14px;
        pointer-events: none;
        touch-action: none;
        cursor: pointer;
      }
      .brain-u-scroll-rail.is-visible .brain-u-scroll-track {
        pointer-events: auto;
      }
      .brain-u-scroll-thumb {
        position: absolute;
        top: 0;
        right: 4px;
        width: 5px;
        min-height: 28px;
        border-radius: 6px;
        background: linear-gradient(
          to bottom,
          rgba(255, 255, 255, 0.92) calc(var(--brain-sb-fill) * 1.2 - 20%),
          rgba(255, 255, 255, 0.22) calc(var(--brain-sb-fill) * 1.2)
        );
        box-shadow: 0 0 8px rgba(var(--glow-rgb, 190, 42, 118), 0);
        cursor: grab;
        touch-action: none;
        will-change: transform, height;
        transition:
          width 0.25s cubic-bezier(0.16, 1, 0.3, 1),
          box-shadow 0.35s ease;
      }
      .brain-u-scroll-rail.is-active .brain-u-scroll-thumb {
        box-shadow:
          0 0 12px rgba(var(--glow-rgb, 190, 42, 118), 0.65),
          0 0 6px rgba(255, 255, 255, 0.32);
      }
      .brain-u-scroll-thumb:hover,
      .brain-u-scroll-thumb.is-dragging {
        width: 6px;
        box-shadow:
          0 0 16px rgba(var(--glow-rgb, 190, 42, 118), 0.85),
          0 0 8px rgba(255, 255, 255, 0.52);
      }
      .brain-u-scroll-thumb.is-dragging {
        cursor: grabbing;
      }
      .brain-u-scroll-rail.is-compact-rail .brain-u-scroll-arrow.is-up {
        top: 4px;
      }
      .brain-u-scroll-rail.is-compact-rail .brain-u-scroll-arrow.is-down {
        bottom: 4px;
      }
      .brain-u-scroll-rail.is-compact-rail .brain-u-scroll-track {
        top: 22px;
        bottom: 22px;
      }
      .brain-u-scroll-rail.is-compact-rail .brain-u-scroll-thumb {
        min-height: 20px;
      }
    `;
    headTarget.appendChild(scrollStylesheet);

    function isDocScroller(el) {
      return (
        el === document.documentElement || el === document.scrollingElement
      );
    }

    function getSnapSections() {
      return Array.from(document.querySelectorAll(".snap-section"));
    }

    function isSnapDocument(el) {
      return isDocScroller(el) && getSnapSections().length > 1;
    }

    function getNearestSnapIndex(snapSections) {
      const y =
        window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        0;
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < snapSections.length; i++) {
        const dist = Math.abs(snapSections[i].offsetTop - y);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      return bestIdx;
    }

    function navigateToSnapIndex(snapSections, targetIndex) {
      if (!snapSections.length) return;
      const clamped = Math.max(
        0,
        Math.min(snapSections.length - 1, targetIndex),
      );
      if (typeof window.scrollToSection === "function") {
        window.scrollToSection(clamped);
        return;
      }
      const targetEl = snapSections[clamped];
      if (!targetEl) return;
      window.scrollTo({ top: targetEl.offsetTop, behavior: "smooth" });
    }

    function hasCustomPageArrows() {
      return Boolean(
        document.getElementById("pageScrollArrowUp") ||
        document.getElementById("pageScrollArrowDown") ||
        document.querySelector(".page-scroll-arrow"),
      );
    }

    function isScrollableOverflow(val) {
      return val === "auto" || val === "scroll" || val === "overlay";
    }

    function isExcludedInnerScroller(el) {
      if (!el || el.nodeType !== Node.ELEMENT_NODE) return true;
      if (el === document.documentElement || el === document.body) return true;
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") return true;
      if (el.closest(".brain-u-scroll-rail")) return true;
      if (el.classList.contains("fog-stage")) return true;
      if (
        el.querySelector(
          ".scroll-arrow-btn, .dd-scroll-arrow, .page-scroll-arrow",
        )
      ) {
        return true;
      }
      const parent = el.parentElement;
      if (
        parent &&
        parent.querySelector(
          ":scope > .scroll-arrow-btn, :scope > .dd-scroll-arrow, :scope > .page-scroll-arrow",
        )
      ) {
        return true;
      }
      return false;
    }

    function isAncestorVisible(el) {
      let cur = el;
      while (cur && cur !== document.body && cur !== document.documentElement) {
        const cs = window.getComputedStyle(cur);
        if (
          cs.display === "none" ||
          cs.visibility === "hidden" ||
          parseFloat(cs.opacity) < 0.1
        ) {
          return false;
        }
        cur = cur.parentElement;
      }
      return true;
    }

    function isElementVisiblyScrollable(el) {
      if (!el || isExcludedInnerScroller(el)) return false;
      const cs = window.getComputedStyle(el);
      if (
        !isScrollableOverflow(cs.overflowY) ||
        cs.display === "none" ||
        cs.visibility === "hidden" ||
        cs.pointerEvents === "none" ||
        parseFloat(cs.opacity) < 0.1
      ) {
        return false;
      }
      const max = el.scrollHeight - el.clientHeight;
      if (max <= 2 || el.clientHeight < 52 || el.clientWidth < 52) {
        return false;
      }
      const rect = el.getBoundingClientRect();
      return (
        rect.height >= 52 &&
        rect.width >= 52 &&
        rect.bottom > 0 &&
        rect.top < window.innerHeight &&
        rect.right > 0 &&
        rect.left < window.innerWidth &&
        isAncestorVisible(el)
      );
    }

    function getScrollMetrics(el) {
      if (!el) return { top: 0, max: 0, client: 0, total: 0 };
      if (isDocScroller(el)) {
        const client =
          window.innerHeight || document.documentElement.clientHeight || 0;
        const total = Math.max(
          document.documentElement.scrollHeight || 0,
          document.body ? document.body.scrollHeight : 0,
        );
        const top =
          window.scrollY ||
          window.pageYOffset ||
          document.documentElement.scrollTop ||
          0;
        return {
          top,
          max: Math.max(0, total - client),
          client,
          total,
        };
      }
      const client = el.clientHeight || 0;
      const total = el.scrollHeight || 0;
      const top = el.scrollTop || 0;
      return {
        top,
        max: Math.max(0, total - client),
        client,
        total,
      };
    }

    function setScrollTopPos(el, val) {
      if (!el) return;
      const metrics = getScrollMetrics(el);
      const clamped = Math.max(0, Math.min(metrics.max, val));
      if (isDocScroller(el)) {
        window.scrollTo({ top: clamped, behavior: "auto" });
      } else {
        el.scrollTop = clamped;
      }
    }

    function findActiveFullscreenOverlay() {
      if (!document.body) return null;
      const vw = window.innerWidth || 0;
      const vh = window.innerHeight || 0;
      let topCandidate = null;
      let highestZ = -1;

      const nodes = document.body.children;
      for (let i = 0; i < nodes.length; i++) {
        const el = nodes[i];
        if (!el || el.nodeType !== Node.ELEMENT_NODE) continue;
        if (
          el.classList.contains("brain-u-scroll-rail") ||
          el.classList.contains("fog-stage") ||
          el.classList.contains("top-navbar") ||
          el.classList.contains("morph-brand") ||
          el.classList.contains("toast")
        ) {
          continue;
        }
        const cs = window.getComputedStyle(el);
        if (
          cs.position !== "fixed" ||
          cs.display === "none" ||
          cs.visibility === "hidden" ||
          cs.pointerEvents === "none" ||
          parseFloat(cs.opacity) < 0.1
        ) {
          continue;
        }
        const rect = el.getBoundingClientRect();
        if (rect.width < vw * 0.75 || rect.height < vh * 0.75) continue;
        const z = parseInt(cs.zIndex, 10) || 0;
        if (z >= highestZ) {
          highestZ = z;
          topCandidate = el;
        }
      }
      return topCandidate;
    }

    function getPrimaryScrollTarget() {
      const activeOverlay = findActiveFullscreenOverlay();
      if (activeOverlay) {
        const cs = window.getComputedStyle(activeOverlay);
        const metrics = getScrollMetrics(activeOverlay);
        if (isScrollableOverflow(cs.overflowY) && metrics.max > 2) {
          return {
            el: activeOverlay,
            isOverlay: true,
            overlayRoot: activeOverlay,
          };
        }
        return {
          el: null,
          isOverlay: true,
          overlayRoot: activeOverlay,
        };
      }

      if (hasCustomPageArrows()) {
        return { el: null, isOverlay: false, overlayRoot: null };
      }

      const htmlEl = document.documentElement;
      const bodyEl = document.body;
      if (!htmlEl || !bodyEl) {
        return { el: null, isOverlay: false, overlayRoot: null };
      }

      const htmlCs = window.getComputedStyle(htmlEl);
      const bodyCs = window.getComputedStyle(bodyEl);

      if (
        (htmlCs.overflowY === "hidden" || htmlCs.overflowY === "clip") &&
        isScrollableOverflow(bodyCs.overflowY)
      ) {
        return { el: bodyEl, isOverlay: false, overlayRoot: null };
      }

      if (htmlCs.overflowY === "hidden" || htmlCs.overflowY === "clip") {
        return { el: null, isOverlay: false, overlayRoot: null };
      }

      return {
        el: document.scrollingElement || htmlEl,
        isOverlay: false,
        overlayRoot: null,
      };
    }

    function findDefaultInnerScroller(scopeRoot, primaryEl) {
      const root = scopeRoot || document.body;
      if (!root) return null;
      const all = root.querySelectorAll("*");
      let bestEl = null;
      let bestArea = 0;

      for (let i = 0; i < all.length; i++) {
        const el = all[i];
        if (el === primaryEl) continue;
        if (!isElementVisiblyScrollable(el)) continue;
        const rect = el.getBoundingClientRect();
        const area = rect.width * rect.height;
        if (area > bestArea) {
          bestArea = area;
          bestEl = el;
        }
      }
      return bestEl;
    }

    function createScrollRailController(isInner) {
      const rail = document.createElement("div");
      rail.className = isInner
        ? "brain-u-scroll-rail is-inner-rail"
        : "brain-u-scroll-rail";
      rail.setAttribute("aria-hidden", "true");

      const upBtn = document.createElement("button");
      upBtn.type = "button";
      upBtn.className = "brain-u-scroll-arrow is-up is-edge-disabled";
      upBtn.tabIndex = -1;
      upBtn.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z"/></svg>';

      const track = document.createElement("div");
      track.className = "brain-u-scroll-track";

      const thumb = document.createElement("div");
      thumb.className = "brain-u-scroll-thumb";
      track.appendChild(thumb);

      const downBtn = document.createElement("button");
      downBtn.type = "button";
      downBtn.className = "brain-u-scroll-arrow is-down is-edge-disabled";
      downBtn.tabIndex = -1;
      downBtn.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z"/></svg>';

      rail.appendChild(upBtn);
      rail.appendChild(track);
      rail.appendChild(downBtn);

      let targetEl = null;
      let holdRafId = null;
      let snapHoldIntervalId = null;
      let stepRafId = null;
      let holdDir = 0;
      let holdSpeed = HOLD_SPEED_NORMAL;
      let holdLastTime = 0;
      let holdStartTime = 0;
      let isFastHold = false;
      let activeArrowBtn = null;
      let lastTapTime = 0;
      let lastTapDir = 0;
      let isDragging = false;
      let dragStartY = 0;
      let dragStartTop = 0;
      let isPointerHovering = false;
      let isBoxHovering = false;
      let idleTimer = null;
      let snapWheelCooldown = 0;

      function setActive(active, autoFadeDelay) {
        if (idleTimer) {
          clearTimeout(idleTimer);
          idleTimer = null;
        }
        if (active) {
          rail.classList.add("is-active");
          if (autoFadeDelay > 0) {
            idleTimer = setTimeout(function () {
              idleTimer = null;
              if (
                !isPointerHovering &&
                !isBoxHovering &&
                holdDir === 0 &&
                !isDragging
              ) {
                rail.classList.remove("is-active");
              }
            }, autoFadeDelay);
          }
        } else if (
          !isPointerHovering &&
          !isBoxHovering &&
          holdDir === 0 &&
          !isDragging
        ) {
          rail.classList.remove("is-active");
        }
      }

      function cancelStep() {
        if (stepRafId !== null) {
          cancelAnimationFrame(stepRafId);
          stepRafId = null;
        }
      }

      function runSmoothStep(direction, distancePx, durationMs) {
        if (!targetEl) return;
        cancelStep();

        const el = targetEl;
        const metrics = getScrollMetrics(el);
        const startTop = metrics.top;
        const endTop = Math.max(
          0,
          Math.min(metrics.max, startTop + direction * distancePx),
        );

        if (Math.abs(endTop - startTop) < 0.5) {
          syncGeometry();
          return;
        }

        if (!isDocScroller(el)) {
          el.style.scrollBehavior = "auto";
        }

        const startTime = performance.now();
        setActive(true, 950);

        const step = function (now) {
          const progress = Math.min((now - startTime) / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setScrollTopPos(el, startTop + (endTop - startTop) * eased);
          syncGeometry();

          if (progress < 1) {
            stepRafId = requestAnimationFrame(step);
          } else {
            stepRafId = null;
            if (!isDocScroller(el)) {
              el.style.scrollBehavior = "";
            }
            syncGeometry();
          }
        };

        stepRafId = requestAnimationFrame(step);
      }

      function stopHold(allowTapBurst) {
        const completedDir = holdDir;
        const heldMs = performance.now() - holdStartTime;
        const snapMode = Boolean(targetEl && isSnapDocument(targetEl));

        if (snapHoldIntervalId !== null) {
          clearInterval(snapHoldIntervalId);
          snapHoldIntervalId = null;
        }

        const shouldFastBurst =
          !snapMode &&
          allowTapBurst &&
          completedDir !== 0 &&
          isFastHold &&
          heldMs < 220;
        const shouldSingleStep =
          !snapMode &&
          allowTapBurst &&
          completedDir !== 0 &&
          !isFastHold &&
          heldMs < 185;

        if (holdRafId !== null) {
          cancelAnimationFrame(holdRafId);
          holdRafId = null;
        }
        holdDir = 0;
        isFastHold = false;
        holdSpeed = HOLD_SPEED_NORMAL;

        if (activeArrowBtn) {
          activeArrowBtn.classList.remove("is-holding", "is-fast-holding");
          activeArrowBtn = null;
        }

        if (targetEl && !isDocScroller(targetEl) && stepRafId === null) {
          targetEl.style.scrollBehavior = "";
        }

        if (shouldFastBurst) {
          runSmoothStep(completedDir, DOUBLE_TAP_STEP_PX, 220);
        } else if (shouldSingleStep) {
          runSmoothStep(completedDir, SINGLE_TAP_STEP_PX, 190);
        } else if (completedDir !== 0) {
          setActive(true, 900);
        }
      }

      function startHold(direction, btn, useFast) {
        if (!targetEl || !btn || btn.classList.contains("is-edge-disabled")) {
          return;
        }
        stopHold(false);
        cancelStep();

        holdDir = direction;
        isFastHold = Boolean(useFast);
        holdSpeed = isFastHold ? HOLD_SPEED_FAST : HOLD_SPEED_NORMAL;
        holdStartTime = performance.now();
        holdLastTime = holdStartTime;
        activeArrowBtn = btn;

        setActive(true, 0);
        btn.classList.add("is-holding");
        if (isFastHold) btn.classList.add("is-fast-holding");

        if (isSnapDocument(targetEl)) {
          const stepSnap = function () {
            const snapSections = getSnapSections();
            if (snapSections.length <= 1 || holdDir === 0) {
              stopHold(false);
              return;
            }
            const curIdx = getNearestSnapIndex(snapSections);
            const nextIdx = Math.max(
              0,
              Math.min(snapSections.length - 1, curIdx + holdDir),
            );
            if (nextIdx === curIdx) {
              stopHold(false);
              return;
            }
            navigateToSnapIndex(snapSections, nextIdx);
          };

          stepSnap();
          const intervalMs = isFastHold
            ? SNAP_HOLD_INTERVAL_FAST
            : SNAP_HOLD_INTERVAL_NORMAL;
          snapHoldIntervalId = setInterval(stepSnap, intervalMs);
          return;
        }

        if (!isDocScroller(targetEl)) {
          targetEl.style.scrollBehavior = "auto";
        }

        const step = function (now) {
          if (holdDir === 0 || !targetEl) return;
          const dtSec = Math.min((now - holdLastTime) / 1000, 0.05);
          holdLastTime = now;
          const metrics = getScrollMetrics(targetEl);
          const delta = holdDir * holdSpeed * dtSec;
          const nextTop = metrics.top + delta;
          setScrollTopPos(targetEl, nextTop);
          syncGeometry();

          const updated = getScrollMetrics(targetEl);
          if (
            (holdDir < 0 && updated.top <= 0.5) ||
            (holdDir > 0 && updated.top >= updated.max - 0.5)
          ) {
            stopHold(false);
            return;
          }
          holdRafId = requestAnimationFrame(step);
        };

        holdRafId = requestAnimationFrame(step);
      }

      function stopDrag() {
        if (!isDragging) return;
        isDragging = false;
        thumb.classList.remove("is-dragging");
        if (targetEl && isSnapDocument(targetEl)) {
          document.documentElement.style.scrollSnapType = "";
          document.documentElement.style.scrollBehavior = "";
          const snapSections = getSnapSections();
          const nearest = getNearestSnapIndex(snapSections);
          navigateToSnapIndex(snapSections, nearest);
        } else if (targetEl && !isDocScroller(targetEl)) {
          targetEl.style.scrollBehavior = "";
        }
        setActive(true, 900);
      }

      function bindArrow(btn, direction) {
        btn.addEventListener("pointerenter", function () {
          isPointerHovering = true;
          setActive(true, 0);
        });
        btn.addEventListener("pointerleave", function () {
          isPointerHovering = false;
          setActive(false, 0);
        });
        btn.addEventListener("pointerdown", function (e) {
          if (e.button !== undefined && e.button !== 0) return;
          e.preventDefault();
          e.stopPropagation();
          const now = performance.now();
          const isDoubleTap =
            lastTapDir === direction &&
            now - lastTapTime <= DOUBLE_TAP_WINDOW_MS;
          if (isDoubleTap) {
            lastTapTime = 0;
            lastTapDir = 0;
          } else {
            lastTapTime = now;
            lastTapDir = direction;
          }
          startHold(direction, btn, isDoubleTap);
        });
        btn.addEventListener("contextmenu", function (e) {
          e.preventDefault();
        });
      }

      bindArrow(upBtn, -1);
      bindArrow(downBtn, 1);

      track.addEventListener("pointerenter", function () {
        isPointerHovering = true;
        setActive(true, 0);
      });
      track.addEventListener("pointerleave", function () {
        isPointerHovering = false;
        setActive(false, 0);
      });

      thumb.addEventListener("pointerdown", function (e) {
        if (e.button !== undefined && e.button !== 0) return;
        if (!targetEl) return;
        e.preventDefault();
        e.stopPropagation();
        cancelStep();
        stopHold(false);
        isDragging = true;
        dragStartY = e.clientY;
        dragStartTop = getScrollMetrics(targetEl).top;
        thumb.classList.add("is-dragging");
        if (isSnapDocument(targetEl)) {
          document.documentElement.style.scrollSnapType = "none";
          document.documentElement.style.scrollBehavior = "auto";
        } else if (!isDocScroller(targetEl)) {
          targetEl.style.scrollBehavior = "auto";
        }
        setActive(true, 0);
      });

      track.addEventListener("pointerdown", function (e) {
        if (e.target === thumb || !targetEl) return;
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();
        const trackRect = track.getBoundingClientRect();
        const thumbHeight = thumb.offsetHeight || 28;
        const available = Math.max(1, trackRect.height - thumbHeight);
        const clickOffset = Math.max(
          0,
          Math.min(available, e.clientY - trackRect.top - thumbHeight / 2),
        );

        if (isSnapDocument(targetEl)) {
          const snapSections = getSnapSections();
          const ratio = clickOffset / available;
          const targetIdx = Math.round(ratio * (snapSections.length - 1));
          setActive(true, 950);
          navigateToSnapIndex(snapSections, targetIdx);
          return;
        }

        const metrics = getScrollMetrics(targetEl);
        const targetTop = (clickOffset / available) * metrics.max;
        const diff = targetTop - metrics.top;
        if (Math.abs(diff) > 1) {
          runSmoothStep(diff > 0 ? 1 : -1, Math.abs(diff), 260);
        }
      });

      rail.addEventListener(
        "wheel",
        function (e) {
          if (e.ctrlKey || e.metaKey || !targetEl) return;
          const metrics = getScrollMetrics(targetEl);
          if (metrics.max <= 2) return;
          e.preventDefault();
          e.stopPropagation();

          if (isSnapDocument(targetEl)) {
            const now = performance.now();
            if (now - snapWheelCooldown < 420 || Math.abs(e.deltaY) < 8) return;
            snapWheelCooldown = now;
            const snapSections = getSnapSections();
            const curIdx = getNearestSnapIndex(snapSections);
            const dir = e.deltaY > 0 ? 1 : -1;
            setActive(true, 950);
            navigateToSnapIndex(snapSections, curIdx + dir);
            return;
          }

          let dy = e.deltaY;
          if (e.deltaMode === 1) dy *= 36;
          else if (e.deltaMode === 2) dy *= metrics.client;
          setScrollTopPos(targetEl, metrics.top + dy);
          setActive(true, 950);
          syncGeometry();
        },
        { passive: false },
      );

      window.addEventListener(
        "pointermove",
        function (e) {
          if (isDragging && targetEl) {
            const trackRect = track.getBoundingClientRect();
            const thumbHeight = thumb.offsetHeight || 28;
            const available = Math.max(1, trackRect.height - thumbHeight);
            const metrics = getScrollMetrics(targetEl);
            const dy = e.clientY - dragStartY;
            const nextTop = dragStartTop + (dy / available) * metrics.max;
            setScrollTopPos(targetEl, nextTop);
            syncGeometry();
            return;
          }

          if (!isInner && rail.classList.contains("is-visible")) {
            const nearEdge = e.clientX >= window.innerWidth - 42;
            if (nearEdge !== isPointerHovering) {
              isPointerHovering = nearEdge;
              setActive(nearEdge, 0);
            }
          }
        },
        { passive: true },
      );

      window.addEventListener("pointerup", function () {
        stopHold(true);
        stopDrag();
      });
      window.addEventListener("pointercancel", function () {
        stopHold(false);
        stopDrag();
      });
      window.addEventListener("blur", function () {
        isPointerHovering = false;
        isBoxHovering = false;
        stopHold(false);
        stopDrag();
        setActive(false, 0);
      });

      function syncGeometry() {
        if (!targetEl) {
          rail.classList.remove("is-visible");
          if (holdDir !== 0) stopHold(false);
          if (isDragging) stopDrag();
          return;
        }

        if (isInner) {
          if (!isElementVisiblyScrollable(targetEl)) {
            rail.classList.remove("is-visible");
            if (holdDir !== 0) stopHold(false);
            if (isDragging) stopDrag();
            return;
          }
          const rect = targetEl.getBoundingClientRect();
          const topPos = Math.max(0, rect.top);
          const bottomPos = Math.min(window.innerHeight, rect.bottom);
          const visibleH = Math.max(0, bottomPos - topPos);
          if (visibleH < 52) {
            rail.classList.remove("is-visible");
            return;
          }
          rail.classList.toggle("is-compact-rail", visibleH <= 170);
          rail.style.top = topPos + "px";
          rail.style.left = rect.right - 24 + "px";
          rail.style.right = "auto";
          rail.style.height = visibleH + "px";
        } else {
          rail.classList.remove("is-compact-rail");
          rail.style.top = "0px";
          rail.style.right = "0px";
          rail.style.left = "auto";
          rail.style.height = "100dvh";
        }

        const metrics = getScrollMetrics(targetEl);
        const hasOverflow = metrics.max > 2;
        rail.classList.toggle("is-visible", hasOverflow);

        if (!hasOverflow) {
          if (holdDir !== 0) stopHold(false);
          if (isDragging) stopDrag();
          upBtn.classList.add("is-edge-disabled");
          downBtn.classList.add("is-edge-disabled");
          return;
        }

        const isCompact = rail.classList.contains("is-compact-rail");
        const minThumb = isCompact ? 20 : 28;
        const trackHeight =
          track.clientHeight ||
          Math.max(20, rail.clientHeight - (isCompact ? 44 : 60));
        const ratio = metrics.client / Math.max(1, metrics.total);
        const thumbHeight = Math.max(
          minThumb,
          Math.min(trackHeight, Math.round(trackHeight * ratio)),
        );
        const availableTravel = Math.max(0, trackHeight - thumbHeight);
        const progress = metrics.max > 0 ? metrics.top / metrics.max : 0;
        const thumbY = Math.round(availableTravel * progress);

        thumb.style.height = thumbHeight + "px";
        thumb.style.transform = "translateY(" + thumbY + "px)";

        upBtn.classList.toggle("is-edge-disabled", metrics.top <= 1);
        downBtn.classList.toggle(
          "is-edge-disabled",
          metrics.max - metrics.top <= 1,
        );
      }

      function setTarget(el) {
        if (targetEl === el) {
          syncGeometry();
          return;
        }
        if (holdDir !== 0) stopHold(false);
        if (isDragging) stopDrag();
        cancelStep();
        isBoxHovering = false;
        targetEl = el;
        if (targetEl) {
          targetEl.setAttribute("data-brain-scroll-managed", "true");
          if (isDocScroller(targetEl) && document.documentElement) {
            document.documentElement.setAttribute(
              "data-brain-scroll-managed",
              "true",
            );
          }
        }
        syncGeometry();
      }

      return {
        rail,
        setTarget,
        getTarget: function () {
          return targetEl;
        },
        syncGeometry,
        pulseActive: function () {
          setActive(true, 950);
        },
        setBoxHover: function (hovered) {
          const next = Boolean(hovered);
          if (isBoxHovering === next) return;
          isBoxHovering = next;
          setActive(isBoxHovering || isPointerHovering, 0);
        },
        isBusy: function () {
          return isDragging || holdDir !== 0 || isPointerHovering;
        },
      };
    }

    function mountUniversalScroll() {
      if (!document.body) return;

      const primaryCtrl = createScrollRailController(false);
      const innerCtrl = createScrollRailController(true);
      document.body.appendChild(primaryCtrl.rail);
      document.body.appendChild(innerCtrl.rail);

      let syncRafId = null;
      let activeScopeRoot = null;

      function refreshPrimary() {
        const targetInfo = getPrimaryScrollTarget();
        activeScopeRoot = targetInfo.isOverlay ? targetInfo.overlayRoot : null;
        primaryCtrl.setTarget(targetInfo.el);

        const curInner = innerCtrl.getTarget();
        const curInnerValid =
          curInner &&
          curInner !== targetInfo.el &&
          isElementVisiblyScrollable(curInner) &&
          (!activeScopeRoot || activeScopeRoot.contains(curInner));

        if (curInnerValid) {
          innerCtrl.syncGeometry();
        } else {
          const fallbackInner = findDefaultInnerScroller(
            activeScopeRoot,
            targetInfo.el,
          );
          innerCtrl.setTarget(fallbackInner);
        }
      }

      function scheduleRefresh() {
        if (syncRafId !== null) return;
        syncRafId = requestAnimationFrame(function () {
          syncRafId = null;
          refreshPrimary();
        });
      }

      function findInnerScrollableFromNode(node) {
        let cur = node && node.nodeType === Node.ELEMENT_NODE ? node : null;
        const primaryEl = primaryCtrl.getTarget();
        while (
          cur &&
          cur !== document.body &&
          cur !== document.documentElement
        ) {
          if (cur === primaryEl) return null;
          if (activeScopeRoot && !activeScopeRoot.contains(cur)) return null;
          if (isElementVisiblyScrollable(cur)) {
            return cur;
          }
          cur = cur.parentElement;
        }
        return null;
      }

      window.addEventListener(
        "scroll",
        function () {
          const pTarget = primaryCtrl.getTarget();
          if (pTarget && isDocScroller(pTarget)) {
            primaryCtrl.pulseActive();
            primaryCtrl.syncGeometry();
          }
          if (innerCtrl.getTarget()) {
            innerCtrl.syncGeometry();
          }
        },
        { passive: true },
      );

      document.addEventListener(
        "scroll",
        function (e) {
          const scrolledEl = e.target;
          if (!scrolledEl) return;
          const pTarget = primaryCtrl.getTarget();
          if (
            scrolledEl === document ||
            scrolledEl === pTarget ||
            (isDocScroller(pTarget) && scrolledEl === document.documentElement)
          ) {
            primaryCtrl.pulseActive();
            primaryCtrl.syncGeometry();
            if (innerCtrl.getTarget()) {
              innerCtrl.syncGeometry();
            }
            return;
          }
          if (
            scrolledEl.nodeType === Node.ELEMENT_NODE &&
            (!activeScopeRoot || activeScopeRoot.contains(scrolledEl)) &&
            isElementVisiblyScrollable(scrolledEl)
          ) {
            innerCtrl.setTarget(scrolledEl);
            innerCtrl.pulseActive();
          }
        },
        { passive: true, capture: true },
      );

      document.addEventListener(
        "pointermove",
        function (e) {
          if (innerCtrl.isBusy()) return;
          if (e.target && typeof e.target.closest === "function") {
            if (e.target.closest(".brain-u-scroll-rail.is-inner-rail")) return;
          }
          const foundInner = findInnerScrollableFromNode(e.target);
          if (foundInner) {
            innerCtrl.setTarget(foundInner);
            innerCtrl.setBoxHover(true);
          } else {
            innerCtrl.setBoxHover(false);
            const curInner = innerCtrl.getTarget();
            if (
              !curInner ||
              !isElementVisiblyScrollable(curInner) ||
              (activeScopeRoot && !activeScopeRoot.contains(curInner))
            ) {
              const fallbackInner = findDefaultInnerScroller(
                activeScopeRoot,
                primaryCtrl.getTarget(),
              );
              innerCtrl.setTarget(fallbackInner);
            }
          }
        },
        { passive: true },
      );

      window.addEventListener("resize", scheduleRefresh, { passive: true });
      window.addEventListener("load", scheduleRefresh, { passive: true });
      if (window.visualViewport) {
        window.visualViewport.addEventListener("resize", scheduleRefresh, {
          passive: true,
        });
      }

      if (typeof ResizeObserver === "function") {
        const ro = new ResizeObserver(scheduleRefresh);
        ro.observe(document.documentElement);
        ro.observe(document.body);
      }

      const mo = new MutationObserver(function (mutations) {
        for (let i = 0; i < mutations.length; i++) {
          const t = mutations[i].target;
          if (
            t &&
            t.nodeType === Node.ELEMENT_NODE &&
            t.closest &&
            t.closest(".brain-u-scroll-rail")
          ) {
            continue;
          }
          scheduleRefresh();
          break;
        }
      });

      mo.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["class", "style"],
      });

      refreshPrimary();
      setTimeout(refreshPrimary, 200);
      setTimeout(refreshPrimary, 700);
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountUniversalScroll);
    } else {
      mountUniversalScroll();
    }
  })();
})();
