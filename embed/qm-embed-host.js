/**
 * Markdown / HTML parent: resize iframes from child postMessage (qm-embed-height).
 * Requires a working script context in the preview page (not all file:// MD viewers).
 */
(function () {
  "use strict";

  var MIN_DELTA = 2;
  var TYPE = "qm-embed-height";

  function setFrameHeight(frame, targetHeight) {
    var current =
      parseInt(frame.getAttribute("height"), 10) ||
      parseInt(frame.style.height, 10) ||
      frame.clientHeight;

    if (Math.abs(targetHeight - current) < MIN_DELTA) {
      return;
    }

    frame.style.height = targetHeight + "px";
    frame.setAttribute("height", String(targetHeight));
  }

  function isQmEmbedFrame(frame) {
    if (frame.getAttribute("data-qm-embed") !== null) {
      return true;
    }
    var src = frame.getAttribute("src") || "";
    return /[?&]embed=1(?:&|$)/.test(src);
  }

  window.addEventListener("message", function (event) {
    var data = event.data;
    if (!data || data.type !== TYPE || typeof data.height !== "number") {
      return;
    }

    var embedId = data.id;
    var frames = document.querySelectorAll("iframe");
    var targetHeight = Math.ceil(data.height);

    for (var i = 0; i < frames.length; i++) {
      var frame = frames[i];
      if (frame.contentWindow !== event.source) {
        continue;
      }
      if (embedId) {
        var frameId = frame.getAttribute("data-embed-id") || "";
        if (frameId && frameId !== embedId) {
          continue;
        }
      }
      if (!isQmEmbedFrame(frame)) {
        continue;
      }
      setFrameHeight(frame, targetHeight);
    }
  });
})();