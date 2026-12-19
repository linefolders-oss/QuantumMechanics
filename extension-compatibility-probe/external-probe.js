(function () {
  "use strict";

  window.__qmExternalProbeLoaded = true;
  var marker = document.getElementById("external-marker");
  if (marker) {
    marker.textContent = "EXTERNAL JAVASCRIPT: EXECUTED";
  }
  console.info("[qm-compatibility-probe] external script executed");
})();
