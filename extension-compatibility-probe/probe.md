# HTML Viewer Markdown compatibility probe

<div id="inline-marker">INLINE JAVASCRIPT: NOT EXECUTED</div>

<script>
  document.getElementById("inline-marker").textContent =
    "INLINE JAVASCRIPT: EXECUTED";
</script>

<div id="external-marker">EXTERNAL JAVASCRIPT: NOT EXECUTED</div>
<script src="./external-probe.js"></script>
<script src="../embed/qm-embed-host.js"></script>

<p>Parent host marker: <span id="host-marker">check window.__qmEmbedHostInstalled</span></p>

<iframe
  id="qm-probe-frame"
  data-qm-embed
  src="./child.html?embed=1"
  title="Compatibility probe child"
  width="100%"
  height="120">
</iframe>
