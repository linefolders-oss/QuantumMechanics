/**
 * Fallback link for local HTML iframes (Markdown preview parent).
 * Load once per preview page (.crossnote/head.html).
 *
 * One fallback <p class="qm-embed-fallback"> is created per iframe, only when the
 * embed fails or times out, and removed again if the frame later loads. Markdown
 * files must not contain their own fallback links.
 *
 * Config (optional): window.QM_EMBED_TIMEOUT_MS (default 15000, time to fire `load`
 * once the frame is near the viewport), window.QM_EMBED_GRACE_MS (default 4000,
 * wait for the child's height message after `load`), data-qm-timeout on an iframe.
 */
(function () {
  "use strict";

  if (window.__qmEmbedFallbackInstalled) {
    return;
  }
  window.__qmEmbedFallbackInstalled = true;

  var MESSAGE_TYPE = "qm-embed-height";
  var states = typeof WeakMap === "function" ? new WeakMap() : null;

  function timeoutMs(frame) {
    var own = parseInt(frame.getAttribute("data-qm-timeout"), 10);
    return own > 0 ? own : window.QM_EMBED_TIMEOUT_MS > 0 ? window.QM_EMBED_TIMEOUT_MS : 15000;
  }

  function graceMs() {
    return window.QM_EMBED_GRACE_MS > 0 ? window.QM_EMBED_GRACE_MS : 4000;
  }

  function isLocalHtmlFrame(frame) {
    if (frame.hasAttribute("srcdoc")) {
      return false;
    }
    var src = frame.getAttribute("src") || "";
    if (/^[a-z][a-z0-9+.-]*:/i.test(src) && !/^(?:file|vscode-resource|vscode-webview-resource):/i.test(src) && !/^https?:\/\/(?:localhost|127\.0\.0\.1)/i.test(src)) {
      return false;
    }
    return /\.html?(?:[?#]|$)/i.test(src);
  }

  function injectStyle() {
    if (document.getElementById("qm-embed-fallback-style")) {
      return;
    }
    var style = document.createElement("style");
    style.id = "qm-embed-fallback-style";
    style.textContent =
      ".qm-embed-fallback{margin:.5em 0;font-size:.9em}.qm-embed-fallback[hidden]{display:none!important}";
    (document.head || document.documentElement).appendChild(style);
  }

  function getState(frame) {
    var st = states.get(frame);
    if (!st) {
      st = { loaded: false, timer: null, grace: null, seen: false, link: null };
      states.set(frame, st);
    }
    return st;
  }

  function removeFallback(frame, st) {
    if (st.link && st.link.parentNode) {
      st.link.parentNode.removeChild(st.link);
    }
    st.link = null;
  }

  function showFallback(frame, st) {
    if (st.link && st.link.parentNode) {
      return;
    }
    var src = (frame.getAttribute("src") || "").replace(/[?#].*$/, "");
    var title = frame.getAttribute("title") || "this animation";
    var p = document.createElement("p");
    p.className = "qm-embed-fallback";
    p.setAttribute("data-qm-fallback-for", src);
    var a = document.createElement("a");
    a.setAttribute("href", src);
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener");
    a.textContent = "Open " + title + " in full tab";
    p.appendChild(a);
    p.appendChild(document.createTextNode(" if the embed does not load."));
    frame.insertAdjacentElement("afterend", p);
    st.link = p;
  }

  function clearTimers(st) {
    clearTimeout(st.timer);
    clearTimeout(st.grace);
    st.timer = st.grace = null;
  }

  function markOk(frame, st) {
    clearTimers(st);
    st.loaded = true;
    removeFallback(frame, st);
  }

  function markFailed(frame, st) {
    clearTimers(st);
    st.loaded = false;
    showFallback(frame, st);
  }

  function documentLooksEmpty(frame) {
    try {
      var doc = frame.contentDocument;
      return !!doc && (!doc.body || doc.body.childElementCount === 0) && !doc.documentElement.textContent.trim();
    } catch (ignore) {
      return false;
    }
  }

  function probe(frame, st) {
    var src = frame.src;
    if (!/^https?:/i.test(src) || typeof fetch !== "function") {
      markOk(frame, st);
      return;
    }
    fetch(src, { method: "HEAD" }).then(
      function (res) {
        res.ok ? markOk(frame, st) : markFailed(frame, st);
      },
      function () {
        markFailed(frame, st);
      }
    );
  }

  function onLoad(frame) {
    var st = getState(frame);
    clearTimers(st);
    if (documentLooksEmpty(frame)) {
      markFailed(frame, st);
      return;
    }
    if (st.seen) {
      markOk(frame, st);
      return;
    }
    // Loaded, but not yet confirmed by the child script: slow rendering is not a failure.
    st.grace = setTimeout(function () {
      st.seen ? markOk(frame, st) : probe(frame, st);
    }, graceMs());
  }

  function startTimer(frame) {
    var st = getState(frame);
    clearTimeout(st.timer);
    st.timer = setTimeout(function () {
      if (!st.loaded) {
        markFailed(frame, st);
      }
    }, timeoutMs(frame));
  }

  function arm(frame) {
    var st = getState(frame);
    st.loaded = false;
    st.seen = false;
    clearTimers(st);
    removeFallback(frame, st);
    if (typeof IntersectionObserver === "function") {
      // loading="lazy" frames do not start loading until near the viewport.
      var io = new IntersectionObserver(
        function (entries) {
          if (entries[0] && entries[0].isIntersecting) {
            io.disconnect();
            if (!st.loaded) {
              startTimer(frame);
            }
          }
        },
        { rootMargin: "800px" }
      );
      io.observe(frame);
    } else {
      startTimer(frame);
    }
  }

  function wire(frame) {
    if (frame.getAttribute("data-qm-fb") === "1" || !isLocalHtmlFrame(frame)) {
      return;
    }
    frame.setAttribute("data-qm-fb", "1");
    getState(frame);
    frame.addEventListener("load", function () {
      onLoad(frame);
    });
    frame.addEventListener("error", function () {
      markFailed(frame, getState(frame));
    });
    arm(frame);
  }

  function wireAll() {
    injectStyle();
    var frames = document.querySelectorAll("iframe");
    for (var i = 0; i < frames.length; i++) {
      wire(frames[i]);
    }
  }

  window.addEventListener("message", function (event) {
    var data = event.data;
    if (!data || data.type !== MESSAGE_TYPE || !event.source) {
      return;
    }
    var frames = document.querySelectorAll('iframe[data-qm-fb="1"]');
    for (var i = 0; i < frames.length; i++) {
      if (frames[i].contentWindow === event.source) {
        var st = getState(frames[i]);
        st.seen = true;
        markOk(frames[i], st);
        return;
      }
    }
  });

  // A changed src is a reload of a different document: reset this frame's state.
  new MutationObserver(function (records) {
    var needsWire = false;
    for (var i = 0; i < records.length; i++) {
      var r = records[i];
      if (r.type === "attributes" && r.target.getAttribute("data-qm-fb") === "1") {
        arm(r.target);
      } else if (r.type === "childList") {
        needsWire = true;
      }
    }
    if (needsWire) {
      wireAll();
    }
  }).observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["src"],
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wireAll);
  } else {
    wireAll();
  }
})();
