/**
 * Embedded lesson pages (?embed=1): measure [data-qm-embed-root] height only.
 */
(function () {
  "use strict";

  var SLACK = 20;
  var params = new URLSearchParams(location.search);
  if (params.get("embed") !== "1" && window.self === window.top) {
    return;
  }

  document.documentElement.classList.add("is-embed");

  var currentScript = document.currentScript;
  var embedBase =
    currentScript && currentScript.src
      ? currentScript.src.replace(/\/[^/]+$/, "/")
      : "";
  if (embedBase) {
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = embedBase + "qm-embed.css";
    document.head.appendChild(link);
  }

  var embedId =
    (currentScript && currentScript.getAttribute("data-embed-id")) ||
    params.get("embedId") ||
    "";

  function findRoot() {
    return (
      document.querySelector("[data-qm-embed-root]") ||
      document.querySelector("main") ||
      document.body
    );
  }

  function measure() {
    var body = document.body;
    var root = findRoot();
    var bs = getComputedStyle(body);
    var padB = parseFloat(bs.paddingBottom) || 0;
    var padT = parseFloat(bs.paddingTop) || 0;

    if (root === body) {
      var end = padT;
      for (var i = 0; i < body.children.length; i++) {
        var el = body.children[i];
        if (el.tagName === "SCRIPT" || el.tagName === "LINK") continue;
        if (getComputedStyle(el).display === "none") continue;
        var bottom =
          el.offsetTop + el.offsetHeight + (parseFloat(getComputedStyle(el).marginBottom) || 0);
        if (bottom > end) end = bottom;
      }
      return Math.ceil(end + padB + SLACK);
    }

    var rs = getComputedStyle(root);
    var mb = parseFloat(rs.marginBottom) || 0;
    return Math.ceil(root.offsetTop + root.offsetHeight + mb + padB + SLACK);
  }

  var last = 0;
  var raf = 0;

  function publish() {
    if (raf) return;
    raf = requestAnimationFrame(function () {
      raf = 0;
      var h = measure();
      if (h < 1 || Math.abs(h - last) < 2) return;
      last = h;

      try {
        var frame = window.frameElement;
        if (frame) {
          frame.style.height = h + "px";
          frame.setAttribute("height", String(h));
        }
      } catch (e) {}

      try {
        parent.postMessage(
          { type: "qm-embed-height", id: embedId, height: h },
          "*"
        );
      } catch (e) {}
    });
  }

  window.qmEmbedNotify = publish;

  function wire() {
    var root = findRoot();
    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(publish).observe(root);
    }
    window.addEventListener("resize", publish);
    window.addEventListener("load", publish);
    publish();
    setTimeout(publish, 300);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wire);
  } else {
    wire();
  }
})();