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

  const INF_ADDRESS_LABEL_REGEX = /\bINF(\s+)Address(es)?\b/gi;

  function replaceInfAddressText(value) {
    if (!value || value.length < 11) return value;
    if (value.toLowerCase().indexOf("inf") === -1) return value;
    return value.replace(
      INF_ADDRESS_LABEL_REGEX,
      function (match, space, plural) {
        const suffix = plural || "";
        if (match === match.toUpperCase()) {
          return "INFINITY" + space + "ADDRESS" + suffix.toUpperCase();
        }
        return "Infinity" + space + "Address" + suffix;
      },
    );
  }

  function replaceInfAddressInTextNode(textNode) {
    if (!textNode || textNode.nodeType !== Node.TEXT_NODE) return;
    const parent = textNode.parentNode;
    if (parent && parent.nodeType === Node.ELEMENT_NODE) {
      const tag = parent.tagName;
      if (
        tag === "SCRIPT" ||
        tag === "STYLE" ||
        tag === "NOSCRIPT" ||
        tag === "INPUT" ||
        tag === "TEXTAREA"
      ) {
        return;
      }
    }
    const currentVal = textNode.nodeValue;
    const updatedVal = replaceInfAddressText(currentVal);
    if (updatedVal !== currentVal) {
      textNode.nodeValue = updatedVal;
    }
  }

  function replaceInfAddressInElementAttrs(el) {
    if (!el || el.nodeType !== Node.ELEMENT_NODE) return;
    if (el.hasAttribute("aria-label")) {
      const curLabel = el.getAttribute("aria-label");
      const nextLabel = replaceInfAddressText(curLabel);
      if (nextLabel !== curLabel) {
        el.setAttribute("aria-label", nextLabel);
      }
    }
  }

  function replaceInfAddressInSubtree(rootNode) {
    if (!rootNode) return;
    if (rootNode.nodeType === Node.TEXT_NODE) {
      replaceInfAddressInTextNode(rootNode);
      return;
    }
    if (rootNode.nodeType !== Node.ELEMENT_NODE) return;
    replaceInfAddressInElementAttrs(rootNode);

    const walker = document.createTreeWalker(
      rootNode,
      NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT,
      null,
      false,
    );
    let node = walker.nextNode();
    while (node) {
      if (node.nodeType === Node.TEXT_NODE) {
        replaceInfAddressInTextNode(node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        replaceInfAddressInElementAttrs(node);
      }
      node = walker.nextNode();
    }
  }

  let offlineOverlayEl = null;
  let offlineBoxEl = null;
  let offlineSubPillEl = null;
  let offlineConfirmOverlayEl = null;
  let offlineDirectBtnEl = null;
  let offlineStatusNoteEl = null;
  let offlineStatusNoteTextEl = null;
  let offlineSubTextEl = null;
  let offlineRetryTimer = null;
  let offlineSwapTimer = null;
  let offlineSizeReleaseTimer = null;
  let offlineNavTimer = null;
  let confirmOpenedFromOfflineWarning = false;
  const overlayRafHandles = {
    offline: [0, 0],
    confirm: [0, 0],
  };

  const DEFAULT_OFFLINE_NOTE =
    "Your current session is safely preserved. Choose Offline Page below if you want to play the simulator game while waiting for your network.";
  const WARN_OFFLINE_NOTE =
    "Still offline. Verify your connection or open the Offline Page to play the built-in Zimbarla Simulator game.";
  const DEFAULT_OFFLINE_SUB = "AWAITING NETWORK RESTORATION";
  const WARN_OFFLINE_SUB = "NO ACTIVE NETWORK DETECTED";

  function isOfflineHubPage() {
    const path = (window.location.pathname || "").toLowerCase();
    return path.indexOf("offline") !== -1;
  }

  function navigateToOfflineHub() {
    try {
      sessionStorage.setItem("zimbarla_last_online_page", window.location.href);
    } catch (e) {}
    if (typeof window.navigateSmoothly === "function") {
      window.navigateSmoothly("offline.html");
      return;
    }
    if (document.body) {
      document.body.style.opacity = "0";
    }
    setTimeout(function () {
      window.location.href = "offline.html";
    }, 420);
  }

  function cancelOverlayOpenRaf(key) {
    const handles = overlayRafHandles[key];
    if (!handles) return;
    if (handles[0]) {
      cancelAnimationFrame(handles[0]);
      handles[0] = 0;
    }
    if (handles[1]) {
      cancelAnimationFrame(handles[1]);
      handles[1] = 0;
    }
  }

  function openOverlaySmoothly(el, key) {
    if (!el) return;
    cancelOverlayOpenRaf(key);
    void el.offsetHeight;
    overlayRafHandles[key][0] = requestAnimationFrame(function () {
      overlayRafHandles[key][0] = 0;
      overlayRafHandles[key][1] = requestAnimationFrame(function () {
        overlayRafHandles[key][1] = 0;
        el.classList.add("is-open");
        el.setAttribute("aria-hidden", "false");
      });
    });
  }

  function closeOverlaySmoothly(el, key) {
    if (!el) return;
    cancelOverlayOpenRaf(key);
    el.classList.remove("is-open");
    el.setAttribute("aria-hidden", "true");
  }

  function clearOfflineBoxInlineSizes() {
    if (offlineBoxEl) offlineBoxEl.style.height = "";
    if (offlineStatusNoteEl) offlineStatusNoteEl.style.height = "";
    if (offlineSubPillEl) offlineSubPillEl.style.width = "";
  }

  function smoothUpdateOfflineNote(noteText, subText, isWarn) {
    if (
      !offlineBoxEl ||
      !offlineStatusNoteEl ||
      !offlineStatusNoteTextEl ||
      !offlineSubPillEl ||
      !offlineSubTextEl
    ) {
      return;
    }

    clearTimeout(offlineSwapTimer);
    clearTimeout(offlineSizeReleaseTimer);

    const startBoxH = offlineBoxEl.getBoundingClientRect().height;
    const startNoteH = offlineStatusNoteEl.getBoundingClientRect().height;
    const startSubW = offlineSubPillEl.getBoundingClientRect().width;

    if (startBoxH > 0) offlineBoxEl.style.height = startBoxH + "px";
    if (startNoteH > 0) offlineStatusNoteEl.style.height = startNoteH + "px";
    if (startSubW > 0) offlineSubPillEl.style.width = startSubW + "px";

    offlineStatusNoteTextEl.classList.add("is-switching");
    offlineSubTextEl.classList.add("is-switching");

    offlineSwapTimer = setTimeout(function () {
      offlineSwapTimer = null;
      if (
        !offlineBoxEl ||
        !offlineStatusNoteEl ||
        !offlineStatusNoteTextEl ||
        !offlineSubPillEl ||
        !offlineSubTextEl
      ) {
        return;
      }

      const curBoxH = offlineBoxEl.getBoundingClientRect().height;
      const curNoteH = offlineStatusNoteEl.getBoundingClientRect().height;
      const curSubW = offlineSubPillEl.getBoundingClientRect().width;

      offlineStatusNoteEl.classList.toggle("is-warn", Boolean(isWarn));
      offlineStatusNoteTextEl.textContent = noteText;
      offlineSubTextEl.textContent = subText;

      offlineBoxEl.style.transition = "none";
      offlineStatusNoteEl.style.transition = "none";
      offlineSubPillEl.style.transition = "none";

      offlineBoxEl.style.height = "auto";
      offlineStatusNoteEl.style.height = "auto";
      offlineSubPillEl.style.width = "auto";

      const targetNoteH = Math.ceil(
        offlineStatusNoteEl.getBoundingClientRect().height,
      );
      const targetBoxH = Math.ceil(offlineBoxEl.getBoundingClientRect().height);
      const targetSubW = Math.ceil(
        offlineSubPillEl.getBoundingClientRect().width,
      );

      offlineBoxEl.style.height = curBoxH + "px";
      offlineStatusNoteEl.style.height = curNoteH + "px";
      offlineSubPillEl.style.width = curSubW + "px";

      void offlineBoxEl.offsetHeight;

      offlineBoxEl.style.transition = "";
      offlineStatusNoteEl.style.transition = "";
      offlineSubPillEl.style.transition = "";

      requestAnimationFrame(function () {
        if (
          !offlineBoxEl ||
          !offlineStatusNoteEl ||
          !offlineStatusNoteTextEl ||
          !offlineSubPillEl ||
          !offlineSubTextEl
        ) {
          return;
        }
        offlineStatusNoteEl.style.height = targetNoteH + "px";
        offlineBoxEl.style.height = targetBoxH + "px";
        offlineSubPillEl.style.width = targetSubW + "px";
        offlineStatusNoteTextEl.classList.remove("is-switching");
        offlineSubTextEl.classList.remove("is-switching");
      });

      offlineSizeReleaseTimer = setTimeout(function () {
        offlineSizeReleaseTimer = null;
        clearOfflineBoxInlineSizes();
      }, 580);
    }, 240);
  }

  function ensureOfflineStyles() {
    if (document.getElementById("brainOfflineOverlayStyle")) return;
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
        visibility: hidden;
        pointer-events: none;
        transition:
          opacity 0.56s cubic-bezier(0.22, 1, 0.36, 1),
          visibility 0.56s ease;
      }
      .brain-offline-overlay.is-confirm-layer {
        z-index: 2147483560;
      }
      .brain-offline-overlay.is-open {
        opacity: 1;
        visibility: visible;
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
        opacity: 0;
        transform: translateY(28px) scale(0.94);
        transition:
          opacity 0.52s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.56s cubic-bezier(0.22, 1, 0.36, 1),
          height 0.52s cubic-bezier(0.22, 1, 0.36, 1),
          box-shadow 0.45s ease;
        color: #ffffff;
      }
      .brain-offline-overlay.is-open .brain-offline-box {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
      .brain-offline-overlay.is-receded .brain-offline-box,
      .brain-offline-overlay.is-receded .brain-offline-sub {
        opacity: 0 !important;
        transform: translateY(-12px) scale(0.94) !important;
        pointer-events: none !important;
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
      .brain-offline-pill.is-game {
        background-color: rgba(var(--glow-rgb, 190, 42, 118), 0.22);
        border-color: rgba(255, 255, 255, 0.34);
        box-shadow: 0 0 20px rgba(var(--glow-rgb, 190, 42, 118), 0.36);
      }
      .brain-offline-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background-color: #fb7185;
        box-shadow: 0 0 10px #fb7185;
        animation: brainOfflinePulse 1.6s ease-in-out infinite;
      }
      .brain-offline-pill.is-game .brain-offline-dot {
        background-color: #34d399;
        box-shadow: 0 0 10px #34d399;
      }
      .brain-offline-title {
        font-size: 1.56rem;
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
        margin-bottom: 18px;
      }
      .brain-offline-note {
        font-size: 0.85rem;
        line-height: 1.55;
        color: rgba(255, 255, 255, 0.84);
        background-color: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 16px;
        padding: 14px 16px;
        margin-bottom: 20px;
        overflow: hidden;
        transition:
          height 0.5s cubic-bezier(0.22, 1, 0.36, 1),
          border-color 0.4s ease,
          background-color 0.4s ease,
          color 0.4s ease;
      }
      .brain-offline-note.is-warn {
        border-color: rgba(251, 113, 133, 0.55);
        background-color: rgba(251, 113, 133, 0.08);
        color: #fecdd3;
      }
      .brain-offline-note-text {
        display: block;
        opacity: 1;
        transform: translateY(0);
        transition:
          opacity 0.26s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .brain-offline-note-text.is-switching {
        opacity: 0;
        transform: translateY(6px);
      }
      .brain-offline-btn-row {
        display: flex;
        gap: 12px;
        width: 100%;
      }
      .brain-offline-btn {
        flex: 1;
        width: 100%;
        background-color: rgba(255, 255, 255, 0.12);
        border: 1px solid rgba(255, 255, 255, 0.32);
        color: #ffffff;
        font-size: 0.88rem;
        font-weight: 800;
        letter-spacing: 0.03em;
        padding: 13px 16px;
        border-radius: 999px;
        cursor: pointer;
        transition:
          background-color 0.3s ease,
          border-color 0.3s ease,
          color 0.3s ease,
          transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
          box-shadow 0.3s ease;
      }
      .brain-offline-btn.is-primary {
        background-color: rgba(var(--glow-rgb, 190, 42, 118), 0.28);
        border-color: rgba(255, 255, 255, 0.72);
        box-shadow: 0 0 22px rgba(var(--glow-rgb, 190, 42, 118), 0.36);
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
        max-width: calc(100vw - 32px);
        overflow: hidden;
        white-space: nowrap;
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
        transform: translateY(24px) scale(0.94);
        transition:
          opacity 0.52s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.56s cubic-bezier(0.22, 1, 0.36, 1),
          width 0.48s cubic-bezier(0.22, 1, 0.36, 1);
        pointer-events: none;
      }
      .brain-offline-overlay.is-open .brain-offline-sub {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
      .brain-offline-sub-text {
        display: inline-block;
        opacity: 1;
        transform: translateY(0);
        transition:
          opacity 0.26s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .brain-offline-sub-text.is-switching {
        opacity: 0;
        transform: translateY(4px);
      }
      .brain-offline-dots {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        flex-shrink: 0;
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
      .brain-offline-direct-btn {
        position: fixed;
        bottom: 22px;
        left: 24px;
        z-index: 190;
        display: inline-flex;
        align-items: center;
        gap: 9px;
        padding: 10px 16px;
        border-radius: 999px;
        background: linear-gradient(
          155deg,
          rgba(var(--glow-rgb, 190, 42, 118), 0.2) 0%,
          rgba(14, 10, 24, 0.82) 100%
        );
        border: 1px solid rgba(255, 255, 255, 0.24);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        color: #ffffff;
        font-size: 0.76rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        box-shadow:
          0 12px 28px rgba(0, 0, 0, 0.42),
          0 0 22px rgba(var(--glow-rgb, 190, 42, 118), 0.28);
        cursor: pointer;
        transition:
          background-color 0.3s ease,
          border-color 0.3s ease,
          color 0.3s ease,
          transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
          box-shadow 0.3s ease;
      }
      .brain-offline-direct-btn:hover {
        background: #ffffff;
        border-color: #ffffff;
        color: #110d1b;
        transform: translateY(-3px) scale(1.04);
        box-shadow:
          0 14px 32px rgba(0, 0, 0, 0.46),
          0 0 24px rgba(255, 255, 255, 0.4);
      }
      .brain-offline-direct-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background-color: rgb(var(--glow-rgb, 190, 42, 118));
        box-shadow: 0 0 10px rgba(var(--glow-rgb, 190, 42, 118), 0.95);
        flex-shrink: 0;
      }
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
        .brain-offline-btn-row {
          flex-direction: column;
        }
        .brain-offline-sub {
          font-size: 0.6rem;
          letter-spacing: 0.12em;
          padding: 8px 14px;
          gap: 9px;
        }
        .brain-offline-direct-btn {
          bottom: 16px;
          left: 16px;
          padding: 9px 14px;
          font-size: 0.7rem;
        }
      }
    `;
    headTarget.appendChild(offlineStyle);
  }

  function ensureOfflineConfirmOverlay() {
    if (offlineConfirmOverlayEl || !document.body) {
      return offlineConfirmOverlayEl;
    }
    ensureOfflineStyles();

    offlineConfirmOverlayEl = document.createElement("div");
    offlineConfirmOverlayEl.id = "brainOfflineConfirmOverlay";
    offlineConfirmOverlayEl.className =
      "brain-offline-overlay is-confirm-layer";
    offlineConfirmOverlayEl.setAttribute("aria-hidden", "true");
    offlineConfirmOverlayEl.innerHTML = `
      <div class="brain-offline-box" role="dialog" aria-modal="true" aria-labelledby="brainOfflineConfirmHeading">
        <div class="brain-offline-inner">
          <span class="brain-offline-brand" data-brain-display="true">zimbarla</span>
          <span class="brain-offline-pill is-game">
            <span class="brain-offline-dot"></span>
            <span id="brainOfflineConfirmPill">OFFLINE HUB & MINI-GAME</span>
          </span>
          <h2 class="brain-offline-title" id="brainOfflineConfirmHeading" data-brain-display="true">Go to Offline Page?</h2>
          <p class="brain-offline-desc" id="brainOfflineConfirmDesc">
            Would you like to open the Zimbarla Offline Page now?
          </p>
          <div class="brain-offline-note" id="brainOfflineConfirmNote">
            Tip: The Zimbarla Offline Page includes the built-in Zimbarla Simulator mini-game you can play anytime — whether you're offline or online.
          </div>
          <div class="brain-offline-btn-row">
            <button type="button" class="brain-offline-btn" id="brainOfflineConfirmCancelBtn">
              Cancel
            </button>
            <button type="button" class="brain-offline-btn is-primary" id="brainOfflineConfirmGoBtn">
              Open Offline Page
            </button>
          </div>
        </div>
      </div>
      <div class="brain-offline-sub" data-brain-display="true">
        <div class="brain-offline-dots is-left">
          <span></span><span></span><span></span>
        </div>
        <span>AWAITING OFFLINE PAGE CONFIRMATION</span>
        <div class="brain-offline-dots is-right">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;

    document.body.appendChild(offlineConfirmOverlayEl);

    const cancelBtn = document.getElementById("brainOfflineConfirmCancelBtn");
    const goBtn = document.getElementById("brainOfflineConfirmGoBtn");

    if (cancelBtn) {
      cancelBtn.addEventListener("click", function () {
        hideOfflineConfirmOverlay(false);
      });
    }

    if (goBtn) {
      goBtn.addEventListener("click", function () {
        clearTimeout(offlineNavTimer);
        hideOfflineConfirmOverlay(true);
        if (
          offlineOverlayEl &&
          offlineOverlayEl.classList.contains("is-open")
        ) {
          hideOfflineOverlay();
        }
        offlineNavTimer = setTimeout(function () {
          offlineNavTimer = null;
          navigateToOfflineHub();
        }, 280);
      });
    }

    offlineConfirmOverlayEl.addEventListener("click", function (event) {
      if (event.target === offlineConfirmOverlayEl) {
        hideOfflineConfirmOverlay(false);
      }
    });

    offlineConfirmOverlayEl.addEventListener(
      "wheel",
      function (e) {
        if (offlineConfirmOverlayEl.classList.contains("is-open")) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      { passive: false },
    );

    document.addEventListener("keydown", function (event) {
      if (
        event.key === "Escape" &&
        offlineConfirmOverlayEl &&
        offlineConfirmOverlayEl.classList.contains("is-open")
      ) {
        hideOfflineConfirmOverlay(false);
      }
    });

    return offlineConfirmOverlayEl;
  }

  function showOfflineConfirmOverlay(fromDirectButton) {
    if (isOfflineHubPage()) return;
    const modal = ensureOfflineConfirmOverlay();
    if (!modal) return;
    confirmOpenedFromOfflineWarning = !fromDirectButton;
    const descEl = document.getElementById("brainOfflineConfirmDesc");
    const pillEl = document.getElementById("brainOfflineConfirmPill");
    if (descEl) {
      descEl.textContent = fromDirectButton
        ? "Do you want to leave this view and open the Zimbarla Offline Page right now?"
        : "Your internet connection is offline. Do you want to switch to the Zimbarla Offline Page now?";
    }
    if (pillEl) {
      pillEl.textContent = fromDirectButton
        ? "OFFLINE HUB & SIMULATOR GAME"
        : "OFFLINE MODE & SIMULATOR GAME";
    }
    if (
      !fromDirectButton &&
      offlineOverlayEl &&
      offlineOverlayEl.classList.contains("is-open")
    ) {
      offlineOverlayEl.classList.add("is-receded");
    }
    openOverlaySmoothly(modal, "confirm");
  }

  function hideOfflineConfirmOverlay(forNavigation) {
    if (!offlineConfirmOverlayEl) return;
    closeOverlaySmoothly(offlineConfirmOverlayEl, "confirm");
    if (!forNavigation && offlineOverlayEl) {
      offlineOverlayEl.classList.remove("is-receded");
    }
    confirmOpenedFromOfflineWarning = false;
  }

  function ensureOfflineDirectButton() {
    if (isOfflineHubPage() || offlineDirectBtnEl || !document.body) return;
    ensureOfflineStyles();

    offlineDirectBtnEl = document.createElement("button");
    offlineDirectBtnEl.type = "button";
    offlineDirectBtnEl.id = "brainOfflineDirectBtn";
    offlineDirectBtnEl.className = "brain-offline-direct-btn";
    offlineDirectBtnEl.innerHTML =
      '<span class="brain-offline-direct-dot"></span><span>Offline Page</span>';

    offlineDirectBtnEl.addEventListener("click", function () {
      showOfflineConfirmOverlay(true);
    });

    document.body.appendChild(offlineDirectBtnEl);
  }

  function ensureOfflineOverlay() {
    if (isOfflineHubPage()) return null;
    if (offlineOverlayEl || !document.body) return offlineOverlayEl;

    ensureOfflineStyles();

    offlineOverlayEl = document.createElement("div");
    offlineOverlayEl.id = "brainOfflineOverlay";
    offlineOverlayEl.className = "brain-offline-overlay";
    offlineOverlayEl.setAttribute("aria-hidden", "true");
    offlineOverlayEl.innerHTML = `
      <div class="brain-offline-box" id="brainOfflineBox" role="alertdialog" aria-modal="true" aria-labelledby="brainOfflineHeading">
        <div class="brain-offline-inner">
          <span class="brain-offline-brand" data-brain-display="true">zimbarla</span>
          <span class="brain-offline-pill">
            <span class="brain-offline-dot"></span>
            <span>NETWORK STATUS: OFFLINE</span>
          </span>
          <h2 class="brain-offline-title" id="brainOfflineHeading" data-brain-display="true">Connection Lost</h2>
          <p class="brain-offline-desc">
            Your device is currently disconnected from the internet. You can retry here or visit the Offline Page to play the built-in Zimbarla Simulator game.
          </p>
          <div class="brain-offline-note" id="brainOfflineNote">
            <span class="brain-offline-note-text" id="brainOfflineNoteText">${DEFAULT_OFFLINE_NOTE}</span>
          </div>
          <div class="brain-offline-btn-row">
            <button type="button" class="brain-offline-btn" id="brainOfflineRetryBtn">
              Retry Connection
            </button>
            <button type="button" class="brain-offline-btn is-primary" id="brainOfflineGoPageBtn">
              Offline Page
            </button>
          </div>
        </div>
      </div>
      <div class="brain-offline-sub" id="brainOfflineSubPill" data-brain-display="true">
        <div class="brain-offline-dots is-left">
          <span></span><span></span><span></span>
        </div>
        <span class="brain-offline-sub-text" id="brainOfflineSubText">${DEFAULT_OFFLINE_SUB}</span>
        <div class="brain-offline-dots is-right">
          <span></span><span></span><span></span>
        </div>
      </div>
    `;

    document.body.appendChild(offlineOverlayEl);
    offlineBoxEl = document.getElementById("brainOfflineBox");
    offlineSubPillEl = document.getElementById("brainOfflineSubPill");
    offlineStatusNoteEl = document.getElementById("brainOfflineNote");
    offlineStatusNoteTextEl = document.getElementById("brainOfflineNoteText");
    offlineSubTextEl = document.getElementById("brainOfflineSubText");

    const retryBtn = document.getElementById("brainOfflineRetryBtn");
    if (retryBtn) {
      retryBtn.addEventListener("click", function () {
        if (navigator.onLine) {
          hideOfflineOverlay();
        } else {
          clearTimeout(offlineRetryTimer);
          smoothUpdateOfflineNote(WARN_OFFLINE_NOTE, WARN_OFFLINE_SUB, true);
          offlineRetryTimer = setTimeout(function () {
            offlineRetryTimer = null;
            if (
              !offlineOverlayEl ||
              !offlineOverlayEl.classList.contains("is-open")
            ) {
              return;
            }
            smoothUpdateOfflineNote(
              DEFAULT_OFFLINE_NOTE,
              DEFAULT_OFFLINE_SUB,
              false,
            );
          }, 2400);
        }
      });
    }

    const goPageBtn = document.getElementById("brainOfflineGoPageBtn");
    if (goPageBtn) {
      goPageBtn.addEventListener("click", function () {
        showOfflineConfirmOverlay(false);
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

    window.addEventListener(
      "resize",
      function () {
        clearOfflineBoxInlineSizes();
      },
      { passive: true },
    );

    return offlineOverlayEl;
  }

  function showOfflineOverlay() {
    if (isOfflineHubPage()) return;
    try {
      sessionStorage.setItem("zimbarla_last_online_page", window.location.href);
    } catch (e) {}
    const overlay = ensureOfflineOverlay();
    if (!overlay) return;
    clearTimeout(offlineRetryTimer);
    clearTimeout(offlineSwapTimer);
    clearTimeout(offlineSizeReleaseTimer);
    clearOfflineBoxInlineSizes();
    overlay.classList.remove("is-receded");
    if (offlineStatusNoteEl && offlineStatusNoteTextEl && offlineSubTextEl) {
      offlineStatusNoteEl.classList.remove("is-warn");
      offlineStatusNoteTextEl.classList.remove("is-switching");
      offlineSubTextEl.classList.remove("is-switching");
      offlineStatusNoteTextEl.textContent = DEFAULT_OFFLINE_NOTE;
      offlineSubTextEl.textContent = DEFAULT_OFFLINE_SUB;
    }
    openOverlaySmoothly(overlay, "offline");
  }

  function hideOfflineOverlay() {
    clearTimeout(offlineRetryTimer);
    clearTimeout(offlineSwapTimer);
    clearTimeout(offlineSizeReleaseTimer);
    if (confirmOpenedFromOfflineWarning) {
      hideOfflineConfirmOverlay(false);
    }
    if (!offlineOverlayEl) return;
    offlineOverlayEl.classList.remove("is-receded");
    closeOverlaySmoothly(offlineOverlayEl, "offline");
  }

  function runInitialProtectionSweep() {
    sanitizeSubtree(document.documentElement);
    if (document.body) {
      preserveTypographyFonts(document.body);
      replaceInfAddressInSubtree(document.body);
    }

    const domProtectionObserver = new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        if (mutation.type === "characterData") {
          replaceInfAddressInTextNode(mutation.target);
          return;
        }

        if (mutation.type === "attributes") {
          sanitizeElement(mutation.target);
          replaceInfAddressInElementAttrs(mutation.target);
          return;
        }

        if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
          mutation.addedNodes.forEach(function (addedNode) {
            if (addedNode.nodeType === Node.ELEMENT_NODE) {
              sanitizeSubtree(addedNode);
              preserveTypographyFonts(addedNode);
              replaceInfAddressInSubtree(addedNode);
            } else if (addedNode.nodeType === Node.TEXT_NODE) {
              replaceInfAddressInTextNode(addedNode);
            }
          });
        }
      });
    });

    domProtectionObserver.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true,
      attributeFilter: ["href", "title", "aria-label"],
    });

    ensureOfflineDirectButton();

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

      const basePreserveTypographyFonts = preserveTypographyFonts;
      preserveTypographyFonts = function (rootNode) {
        if (!rootNode || rootNode.nodeType !== Node.ELEMENT_NODE) return;
        const tag = rootNode.tagName;
        if (
          tag === "STYLE" ||
          tag === "SCRIPT" ||
          tag === "CANVAS" ||
          tag === "LINK" ||
          tag === "META"
        ) {
          return;
        }
        if (
          rootNode.classList &&
          (rootNode.classList.contains("brain-z-cursor-ripple") ||
            rootNode.classList.contains("brain-z-cursor-layer") ||
            rootNode.classList.contains("brain-u-scroll-rail") ||
            rootNode.classList.contains("fog-canvas-gpu"))
        ) {
          return;
        }
        return basePreserveTypographyFonts(rootNode);
      };

      const NON_SCROLL_TAGS = {
        SVG: 1,
        PATH: 1,
        RECT: 1,
        CIRCLE: 1,
        LINE: 1,
        POLYLINE: 1,
        POLYGON: 1,
        G: 1,
        SPAN: 1,
        A: 1,
        BUTTON: 1,
        IMG: 1,
        CANVAS: 1,
        STYLE: 1,
        SCRIPT: 1,
        LINK: 1,
        META: 1,
        H1: 1,
        H2: 1,
        H3: 1,
        H4: 1,
        H5: 1,
        H6: 1,
        P: 1,
        LABEL: 1,
        LI: 1,
        INPUT: 1,
        TEXTAREA: 1,
        BR: 1,
        HR: 1,
        STRONG: 1,
        EM: 1,
      };

      const baseIsExcludedInnerScroller = isExcludedInnerScroller;
      isExcludedInnerScroller = function (el) {
        if (!el || el.nodeType !== Node.ELEMENT_NODE) return true;
        if (NON_SCROLL_TAGS[el.tagName]) return true;
        return baseIsExcludedInnerScroller(el);
      };

      findDefaultInnerScroller = function (scopeRoot, primaryEl) {
        const root = scopeRoot || document.body;
        if (!root) return null;
        const candidates = root.querySelectorAll(
          "div, aside, ul, ol, section, article",
        );
        let bestEl = null;
        let bestArea = 0;

        for (let i = 0; i < candidates.length; i++) {
          const el = candidates[i];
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
      };

      const primaryCtrl = createScrollRailController(false);
      const innerCtrl = createScrollRailController(true);
      primaryCtrl.rail.setAttribute("data-brain-display", "true");
      innerCtrl.rail.setAttribute("data-brain-display", "true");
      document.body.appendChild(primaryCtrl.rail);
      document.body.appendChild(innerCtrl.rail);

      let syncRafId = null;
      let scrollGeoRafId = null;
      let debounceRefreshTimer = null;
      let activeScopeRoot = null;
      let knownHasInnerScroller = false;
      let lastPointerTarget = null;
      let lastScrollEventMs = 0;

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
          knownHasInnerScroller = true;
        } else {
          const fallbackInner = findDefaultInnerScroller(
            activeScopeRoot,
            targetInfo.el,
          );
          innerCtrl.setTarget(fallbackInner);
          knownHasInnerScroller = Boolean(fallbackInner);
        }
      }

      function scheduleRefresh() {
        clearTimeout(debounceRefreshTimer);
        debounceRefreshTimer = null;
        if (syncRafId !== null) return;
        syncRafId = requestAnimationFrame(function () {
          syncRafId = null;
          refreshPrimary();
        });
      }

      function scheduleDebouncedRefresh(delayMs) {
        if (syncRafId !== null) return;
        clearTimeout(debounceRefreshTimer);
        const wait = Math.max(80, delayMs || 160);
        debounceRefreshTimer = setTimeout(function () {
          debounceRefreshTimer = null;
          if (Date.now() - lastScrollEventMs < 180) {
            scheduleDebouncedRefresh(200);
            return;
          }
          scheduleRefresh();
        }, wait);
      }

      function scheduleScrollGeometrySync(pulsePrimary) {
        if (pulsePrimary) {
          primaryCtrl.pulseActive();
        }
        if (scrollGeoRafId !== null) return;
        scrollGeoRafId = requestAnimationFrame(function () {
          scrollGeoRafId = null;
          const pTarget = primaryCtrl.getTarget();
          if (pTarget) {
            primaryCtrl.syncGeometry();
          }
          if (innerCtrl.getTarget()) {
            innerCtrl.syncGeometry();
          }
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
          if (
            !NON_SCROLL_TAGS[cur.tagName] &&
            isElementVisiblyScrollable(cur)
          ) {
            return cur;
          }
          cur = cur.parentElement;
        }
        return null;
      }

      function isIgnorableMutationTarget(t) {
        if (!t || t.nodeType !== Node.ELEMENT_NODE) return true;
        if (t === document.body || t === document.documentElement) return false;
        const cl = t.classList;
        if (
          cl &&
          (cl.contains("hover-intent") ||
            cl.contains("top-nav-link") ||
            cl.contains("platform-btn") ||
            cl.contains("hero-heading") ||
            cl.contains("heading-timer-fill") ||
            cl.contains("morph-brand") ||
            cl.contains("brand-upper") ||
            cl.contains("brand-lower") ||
            cl.contains("scroll-cue") ||
            cl.contains("intro-cue-stage") ||
            cl.contains("fog-stage") ||
            cl.contains("fog-cloud") ||
            cl.contains("fog-canvas-gpu") ||
            cl.contains("odometer-digit") ||
            cl.contains("odometer-strip") ||
            cl.contains("brain-z-cursor-layer") ||
            cl.contains("brain-z-cursor-ripple") ||
            cl.contains("brain-u-scroll-rail") ||
            cl.contains("platform-visual"))
        ) {
          return true;
        }
        if (
          t.closest &&
          (t.closest(".brain-u-scroll-rail") ||
            t.closest(".brain-z-cursor-layer") ||
            t.closest(".fog-stage"))
        ) {
          return true;
        }
        return false;
      }

      window.addEventListener(
        "scroll",
        function () {
          lastScrollEventMs = Date.now();
          const pTarget = primaryCtrl.getTarget();
          if (pTarget && isDocScroller(pTarget)) {
            scheduleScrollGeometrySync(true);
          } else if (innerCtrl.getTarget()) {
            scheduleScrollGeometrySync(false);
          }
        },
        { passive: true },
      );

      document.addEventListener(
        "scroll",
        function (e) {
          const scrolledEl = e.target;
          if (!scrolledEl) return;
          lastScrollEventMs = Date.now();
          const pTarget = primaryCtrl.getTarget();
          if (
            scrolledEl === document ||
            scrolledEl === pTarget ||
            (isDocScroller(pTarget) && scrolledEl === document.documentElement)
          ) {
            scheduleScrollGeometrySync(true);
            return;
          }
          if (
            scrolledEl.nodeType === Node.ELEMENT_NODE &&
            (!activeScopeRoot || activeScopeRoot.contains(scrolledEl)) &&
            isElementVisiblyScrollable(scrolledEl)
          ) {
            innerCtrl.setTarget(scrolledEl);
            innerCtrl.pulseActive();
            knownHasInnerScroller = true;
          }
        },
        { passive: true, capture: true },
      );

      document.addEventListener(
        "pointermove",
        function (e) {
          if (!knownHasInnerScroller || innerCtrl.isBusy()) return;
          const target = e.target;
          if (target === lastPointerTarget) return;
          lastPointerTarget = target;
          if (target && typeof target.closest === "function") {
            if (target.closest(".brain-u-scroll-rail.is-inner-rail")) return;
          }
          const foundInner = findInnerScrollableFromNode(target);
          if (foundInner) {
            innerCtrl.setTarget(foundInner);
            innerCtrl.setBoxHover(true);
          } else {
            innerCtrl.setBoxHover(false);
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
        const ro = new ResizeObserver(function () {
          scheduleDebouncedRefresh(140);
        });
        ro.observe(document.documentElement);
        ro.observe(document.body);
      }

      const mo = new MutationObserver(function (mutations) {
        let immediateNeeded = false;
        let debouncedNeeded = false;
        for (let i = 0; i < mutations.length; i++) {
          const m = mutations[i];
          const t = m.target;
          if (isIgnorableMutationTarget(t)) {
            continue;
          }
          if (
            t === document.body ||
            (t.classList &&
              (t.classList.contains("modal-overlay") ||
                t.classList.contains("profile-drawer-overlay") ||
                t.classList.contains("brain-offline-overlay") ||
                t.classList.contains("login-overlay")))
          ) {
            immediateNeeded = true;
            break;
          }
          debouncedNeeded = true;
        }
        if (immediateNeeded) {
          scheduleRefresh();
        } else if (debouncedNeeded) {
          scheduleDebouncedRefresh(180);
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

  (function initZimbarlaCaptureCursorAndInputShield() {
    if (window.__zimbarlaShieldPackInitialized) return;
    window.__zimbarlaShieldPackInitialized = true;

    document.documentElement.setAttribute("translate", "no");
    document.documentElement.classList.add("notranslate");

    if (!document.querySelector('meta[name="google"][content="notranslate"]')) {
      const noTranslateMeta = document.createElement("meta");
      noTranslateMeta.setAttribute("name", "google");
      noTranslateMeta.setAttribute("content", "notranslate");
      headTarget.appendChild(noTranslateMeta);
    }

    const shieldPackStyle = document.createElement("style");
    shieldPackStyle.id = "brainZimbarlaShieldPackStyle";
    shieldPackStyle.innerHTML = `
      input,
      textarea,
      [contenteditable="true"] {
        caret-color: rgb(var(--glow-rgb, 190, 42, 118)) !important;
        color: #ffffff !important;
        -webkit-text-fill-color: #ffffff !important;
        -webkit-font-smoothing: antialiased !important;
        letter-spacing: 0.015em !important;
      }

      input::placeholder,
      textarea::placeholder {
        color: rgba(255, 255, 255, 0.36) !important;
        -webkit-text-fill-color: rgba(255, 255, 255, 0.36) !important;
        opacity: 1 !important;
      }

      input::selection,
      textarea::selection,
      [contenteditable="true"]::selection {
        background-color: rgba(var(--glow-rgb, 190, 42, 118), 0.38) !important;
        color: #ffffff !important;
      }

      input.is-zimbarla-typing,
      textarea.is-zimbarla-typing {
        box-shadow:
          0 0 24px rgba(var(--glow-rgb, 190, 42, 118), 0.5),
          inset 0 0 10px rgba(var(--glow-rgb, 190, 42, 118), 0.16) !important;
      }

      input:-webkit-autofill,
      input:-webkit-autofill:hover,
      input:-webkit-autofill:focus,
      input:-webkit-autofill:active,
      textarea:-webkit-autofill,
      textarea:-webkit-autofill:hover,
      textarea:-webkit-autofill:focus,
      textarea:-webkit-autofill:active {
        -webkit-box-shadow: 0 0 0 1000px rgba(14, 10, 24, 0.94) inset !important;
        box-shadow: 0 0 0 1000px rgba(14, 10, 24, 0.94) inset !important;
        -webkit-text-fill-color: #ffffff !important;
        caret-color: rgb(var(--glow-rgb, 190, 42, 118)) !important;
        transition: background-color 99999s ease-in-out 0s !important;
      }

      input::-ms-reveal,
      input::-ms-clear,
      input::-webkit-credentials-auto-fill-button,
      input::-webkit-contacts-auto-fill-button,
      input::-webkit-search-cancel-button,
      input::-webkit-search-decoration,
      input::-webkit-inner-spin-button,
      input::-webkit-outer-spin-button {
        display: none !important;
        visibility: hidden !important;
        pointer-events: none !important;
        opacity: 0 !important;
        -webkit-appearance: none !important;
      }

      grammarly-extension,
      grammarly-desktop-integration,
      lt-mirror,
      lt-highlighter {
        display: none !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }

      html.brain-custom-cursor-active,
      html.brain-custom-cursor-active *,
      html.brain-custom-cursor-active *::before,
      html.brain-custom-cursor-active *::after {
        cursor: none !important;
      }

      .brain-z-cursor-layer {
        position: fixed;
        inset: 0;
        z-index: 2147483645;
        pointer-events: none !important;
        overflow: hidden;
        user-select: none;
        -webkit-user-select: none;
      }

      .brain-z-cursor-ring,
      .brain-z-cursor-dot {
        position: fixed;
        top: 0;
        left: 0;
        pointer-events: none !important;
        will-change: transform, width, height, opacity, background-color, border-color;
        opacity: 0;
      }

      .brain-z-cursor-layer.is-visible .brain-z-cursor-ring,
      .brain-z-cursor-layer.is-visible .brain-z-cursor-dot {
        opacity: 1;
      }

      .brain-z-cursor-ring {
        width: 32px;
        height: 32px;
        margin-left: -16px;
        margin-top: -16px;
        border-radius: 50%;
        border: 1.5px solid rgba(255, 255, 255, 0.56);
        background: radial-gradient(
          circle,
          rgba(var(--glow-rgb, 190, 42, 118), 0.12) 0%,
          rgba(var(--glow-rgb, 190, 42, 118), 0) 70%
        );
        box-shadow:
          0 0 16px rgba(var(--glow-rgb, 190, 42, 118), 0.45),
          inset 0 0 8px rgba(255, 255, 255, 0.12);
        transition:
          width 0.24s cubic-bezier(0.22, 1, 0.36, 1),
          height 0.24s cubic-bezier(0.22, 1, 0.36, 1),
          margin 0.24s cubic-bezier(0.22, 1, 0.36, 1),
          border-color 0.24s ease,
          background-color 0.24s ease,
          box-shadow 0.24s ease,
          opacity 0.22s ease;
      }

      .brain-z-cursor-dot {
        width: 7px;
        height: 7px;
        margin-left: -3.5px;
        margin-top: -3.5px;
        border-radius: 50%;
        background-color: #ffffff;
        box-shadow:
          0 0 10px rgba(var(--glow-rgb, 190, 42, 118), 0.95),
          0 0 18px rgba(255, 255, 255, 0.55);
        transition:
          width 0.2s cubic-bezier(0.22, 1, 0.36, 1),
          height 0.2s cubic-bezier(0.22, 1, 0.36, 1),
          margin 0.2s cubic-bezier(0.22, 1, 0.36, 1),
          border-radius 0.2s ease,
          background-color 0.2s ease,
          box-shadow 0.2s ease,
          opacity 0.22s ease;
      }

      .brain-z-cursor-layer.is-hover .brain-z-cursor-ring {
        width: 44px;
        height: 44px;
        margin-left: -22px;
        margin-top: -22px;
        border-color: rgba(255, 255, 255, 0.9);
        background-color: rgba(var(--glow-rgb, 190, 42, 118), 0.18);
        box-shadow:
          0 0 24px rgba(var(--glow-rgb, 190, 42, 118), 0.78),
          inset 0 0 12px rgba(255, 255, 255, 0.22);
      }

      .brain-z-cursor-layer.is-hover .brain-z-cursor-dot {
        width: 5px;
        height: 5px;
        margin-left: -2.5px;
        margin-top: -2.5px;
      }

      .brain-z-cursor-layer.is-text .brain-z-cursor-ring {
        width: 28px;
        height: 28px;
        margin-left: -14px;
        margin-top: -14px;
        border-color: rgba(var(--glow-rgb, 190, 42, 118), 0.55);
        background-color: rgba(var(--glow-rgb, 190, 42, 118), 0.08);
      }

      .brain-z-cursor-layer.is-text .brain-z-cursor-dot {
        width: 2.5px;
        height: 20px;
        margin-left: -1.25px;
        margin-top: -10px;
        border-radius: 999px;
        background-color: #ffffff;
        box-shadow:
          0 0 10px rgba(var(--glow-rgb, 190, 42, 118), 0.98),
          0 0 16px rgba(255, 255, 255, 0.7);
      }

      .brain-z-cursor-layer.is-pressed .brain-z-cursor-ring {
        width: 24px;
        height: 24px;
        margin-left: -12px;
        margin-top: -12px;
        border-color: #ffffff;
        background-color: rgba(var(--glow-rgb, 190, 42, 118), 0.34);
        box-shadow: 0 0 26px rgba(var(--glow-rgb, 190, 42, 118), 0.92);
      }

      .brain-z-cursor-layer.is-pressed .brain-z-cursor-dot {
        width: 9px;
        height: 9px;
        margin-left: -4.5px;
        margin-top: -4.5px;
      }

      .brain-z-cursor-ripple {
        position: fixed;
        top: 0;
        left: 0;
        width: 14px;
        height: 14px;
        margin-left: -7px;
        margin-top: -7px;
        border-radius: 50%;
        border: 1.5px solid rgba(255, 255, 255, 0.85);
        box-shadow: 0 0 16px rgba(var(--glow-rgb, 190, 42, 118), 0.85);
        pointer-events: none !important;
        animation: brainZCursorRipple 0.46s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }

      @keyframes brainZCursorRipple {
        0% {
          transform: translate3d(var(--rx), var(--ry), 0) scale(0.7);
          opacity: 0.9;
        }
        100% {
          transform: translate3d(var(--rx), var(--ry), 0) scale(3.2);
          opacity: 0;
        }
      }
    `;
    headTarget.appendChild(shieldPackStyle);

    const hasFinePointerEnv =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const typingGlowTimers = new WeakMap();

    function lockZimbarlaEditable(el) {
      if (!el || el.nodeType !== Node.ELEMENT_NODE) return;
      if (el.tagName === "FORM") {
        el.setAttribute("novalidate", "");
        return;
      }
      if (el.tagName === "VIDEO") {
        el.disablePictureInPicture = true;
        el.setAttribute("disablepictureinpicture", "");
        el.setAttribute("controlslist", "nodownload");
        return;
      }
      if (el.tagName !== "INPUT" && el.tagName !== "TEXTAREA") return;

      el.setAttribute("autocomplete", "off");
      el.setAttribute("autocorrect", "off");
      el.setAttribute("autocapitalize", "off");
      el.setAttribute("spellcheck", "false");
      el.setAttribute("writingsuggestions", "false");
      el.setAttribute("translate", "no");
      el.setAttribute("data-gramm", "false");
      el.setAttribute("data-gramm_editor", "false");
      el.setAttribute("data-enable-grammarly", "false");
      el.setAttribute("data-lt-active", "false");
      el.setAttribute("data-ms-editor", "false");
    }

    function sweepZimbarlaInputs(rootNode) {
      if (!rootNode || rootNode.nodeType !== Node.ELEMENT_NODE) return;
      lockZimbarlaEditable(rootNode);
      const targets = rootNode.querySelectorAll("input, textarea, form, video");
      targets.forEach(lockZimbarlaEditable);
    }

    document.addEventListener(
      "paste",
      function (event) {
        const target = event.target;
        if (!isEditableTarget(target)) return;
        if (target.tagName !== "INPUT" && target.tagName !== "TEXTAREA") return;

        const clipboard = event.clipboardData || window.clipboardData;
        if (!clipboard) return;

        event.preventDefault();
        event.stopImmediatePropagation();

        let plain = clipboard.getData("text/plain") || "";
        plain = plain.replace(/[\u200B-\u200D\uFEFF]/g, "");
        if (target.tagName === "INPUT") {
          plain = plain.replace(/[\r\n]+/g, " ");
        }

        const start =
          typeof target.selectionStart === "number"
            ? target.selectionStart
            : target.value.length;
        const end =
          typeof target.selectionEnd === "number"
            ? target.selectionEnd
            : target.value.length;

        const maxLen =
          typeof target.maxLength === "number" && target.maxLength > 0
            ? target.maxLength
            : Infinity;
        const currentLen = target.value.length - (end - start);
        const allowed = Math.max(0, maxLen - currentLen);
        const insertText = Number.isFinite(allowed)
          ? plain.slice(0, allowed)
          : plain;

        if (typeof target.setRangeText === "function") {
          target.setRangeText(insertText, start, end, "end");
        } else {
          target.value =
            target.value.slice(0, start) + insertText + target.value.slice(end);
        }

        target.dispatchEvent(new Event("input", { bubbles: true }));
      },
      true,
    );

    document.addEventListener(
      "input",
      function (event) {
        const target = event.target;
        if (!isEditableTarget(target)) return;
        if (target.tagName !== "INPUT" && target.tagName !== "TEXTAREA") return;
        target.classList.add("is-zimbarla-typing");
        const prevTimer = typingGlowTimers.get(target);
        if (prevTimer) clearTimeout(prevTimer);
        typingGlowTimers.set(
          target,
          setTimeout(function () {
            target.classList.remove("is-zimbarla-typing");
            typingGlowTimers.delete(target);
          }, 260),
        );
      },
      true,
    );

    function initZimbarlaMouseCursor() {
      if (!hasFinePointerEnv) return;

      document.documentElement.classList.add("brain-custom-cursor-active");

      const cursorLayer = document.createElement("div");
      cursorLayer.id = "brainZimbarlaCursorLayer";
      cursorLayer.className = "brain-z-cursor-layer";
      cursorLayer.setAttribute("aria-hidden", "true");

      const ringEl = document.createElement("div");
      ringEl.className = "brain-z-cursor-ring";

      const dotEl = document.createElement("div");
      dotEl.className = "brain-z-cursor-dot";

      cursorLayer.appendChild(ringEl);
      cursorLayer.appendChild(dotEl);
      document.documentElement.appendChild(cursorLayer);

      let targetX = -100;
      let targetY = -100;
      let ringX = -100;
      let ringY = -100;
      let cursorVisible = false;
      let cursorRafId = null;

      const INTERACTIVE_SELECTOR =
        'a, button, [role="button"], .hover-intent, .platform-btn, .top-nav-link, .updates-cta-btn, .social-icon, .modal-close, .brain-u-scroll-arrow, .brain-u-scroll-thumb, .brain-u-scroll-track, .btn-custom, .btn-half, .btn-sort-tab, .game-ctrl-btn, .btn-history-more, .brain-offline-btn';

      function updateCursorModeFromTarget(target) {
        if (!target || target.nodeType !== Node.ELEMENT_NODE) {
          cursorLayer.classList.remove("is-hover", "is-text");
          return;
        }
        const isText = isEditableTarget(target);
        if (isText) {
          cursorLayer.classList.add("is-text");
          cursorLayer.classList.remove("is-hover");
          return;
        }
        cursorLayer.classList.remove("is-text");
        const isInteractive = Boolean(
          typeof target.closest === "function" &&
          target.closest(INTERACTIVE_SELECTOR),
        );
        cursorLayer.classList.toggle("is-hover", isInteractive);
      }

      function animateCursor() {
        ringX += (targetX - ringX) * 0.2;
        ringY += (targetY - ringY) * 0.2;
        ringEl.style.transform =
          "translate3d(" +
          ringX.toFixed(2) +
          "px, " +
          ringY.toFixed(2) +
          "px, 0)";
        if (
          cursorVisible &&
          (Math.abs(targetX - ringX) > 0.15 || Math.abs(targetY - ringY) > 0.15)
        ) {
          cursorRafId = requestAnimationFrame(animateCursor);
        } else {
          ringX = targetX;
          ringY = targetY;
          ringEl.style.transform =
            "translate3d(" + ringX + "px, " + ringY + "px, 0)";
          cursorRafId = null;
        }
      }

      function ensureCursorRaf() {
        if (cursorRafId === null) {
          cursorRafId = requestAnimationFrame(animateCursor);
        }
      }

      window.addEventListener(
        "pointermove",
        function (e) {
          if (e.pointerType === "touch") {
            cursorLayer.classList.remove("is-visible");
            cursorVisible = false;
            return;
          }
          targetX = e.clientX;
          targetY = e.clientY;
          if (!cursorVisible) {
            ringX = targetX;
            ringY = targetY;
            ringEl.style.transform =
              "translate3d(" + ringX + "px, " + ringY + "px, 0)";
            cursorVisible = true;
            cursorLayer.classList.add("is-visible");
          }
          dotEl.style.transform =
            "translate3d(" + targetX + "px, " + targetY + "px, 0)";
          updateCursorModeFromTarget(e.target);
          ensureCursorRaf();
        },
        { passive: true },
      );

      window.addEventListener(
        "pointerdown",
        function (e) {
          if (e.pointerType === "touch") return;
          cursorLayer.classList.add("is-pressed");
          const ripple = document.createElement("div");
          ripple.className = "brain-z-cursor-ripple";
          ripple.style.setProperty("--rx", e.clientX + "px");
          ripple.style.setProperty("--ry", e.clientY + "px");
          cursorLayer.appendChild(ripple);
          setTimeout(function () {
            ripple.remove();
          }, 480);
        },
        { passive: true },
      );

      window.addEventListener(
        "pointerup",
        function () {
          cursorLayer.classList.remove("is-pressed");
        },
        { passive: true },
      );

      document.documentElement.addEventListener("mouseleave", function () {
        cursorVisible = false;
        cursorLayer.classList.remove("is-visible", "is-pressed");
      });

      window.addEventListener("blur", function () {
        cursorVisible = false;
        cursorLayer.classList.remove("is-visible", "is-pressed");
      });
    }

    function mountShieldPack() {
      sweepZimbarlaInputs(document.documentElement);
      initZimbarlaMouseCursor();

      const inputGuardObserver = new MutationObserver(function (mutations) {
        mutations.forEach(function (mutation) {
          if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
            mutation.addedNodes.forEach(function (node) {
              if (node.nodeType === Node.ELEMENT_NODE) {
                sweepZimbarlaInputs(node);
              }
            });
          }
        });
      });

      if (document.body) {
        inputGuardObserver.observe(document.body, {
          childList: true,
          subtree: true,
        });
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountShieldPack);
    } else {
      mountShieldPack();
    }
  })();
})();
