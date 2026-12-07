# Core Algorithms Part E — offline study package

Start with **[index.html](index.html)** in your browser, or open **[notes/lecture-notes.md](notes/lecture-notes.md)** in a Markdown editor that supports LaTeX mathematics (for example a configured VS Code Markdown preview). The notes use local relative paths. If your Markdown reader disables iframes, click the standalone HTML link beside each iframe. All HTML lessons work offline and contain their own CSS, JavaScript and SVG, without Python or Qiskit. They simulate ideal small-register mathematics, not actual hardware.

## Recommended reading sequence

Read the introduction and prerequisites, then follow the main lecture in order: periodicity and Fourier matrices, interference and periodic combs, product-form QFT circuits and inverse, then eigenphases and one-bit phase estimation. The multi-qubit QPE preview is supplementary: the professor deferred the full algorithm to the next lecture. For revision, see [quick revision](practice/quick-revision.md); try the questions at the end of the notes before checking [worked solutions](practice/solutions.md).

## Opening an animation

Extract the complete ZIP, double-click `index.html`, then choose a lesson. Use Play/Pause, Previous/Next, Reset and speed controls. Change parameters to restart; use the sampling buttons where available. The images directory contains reference SVG diagrams; click a diagram in the Markdown reader or open the SVG itself in a browser.

The standalone Markdown copy distributed alongside the ZIP can be placed next to the extracted `Lecture_Notes` folder for working relative links. The canonical copy inside the folder is `notes/lecture-notes.md`.

## Contents

- [Roots of unity](animations/roots-of-unity.html) — Rotate complex arrows and evaluate the cancellation sum.
- [Hidden periodic groups](animations/periodic-groups.html) — Find repeating colors and compare XOR vs modular periods.
- [Fourier matrix](animations/fourier-matrix.html) — Pick a column and compute complex amplitudes.
- [Spikes and waves](animations/spikes-and-waves.html) — See even/odd peaks and inverse transform.
- [Period to frequency](animations/period-to-frequency.html) — Change input spacing and offset.
- [Controlled phase gates](animations/controlled-phase.html) — Watch the 11 amplitude rotate.
- [Tensor factorization](animations/tensor-factorization.html) — Multiply single-qubit factors.
- [QFT circuit](animations/qft-circuit.html) — Run 2, 3 or 4 qubit circuits, forward or inverse.
- [Gate count](animations/gate-count.html) — Compare exact and truncated gate counts.
- [Phase kickback](animations/phase-kickback.html) — Encode an eigenphase on the control.
- [Binary phase shifts](animations/binary-phase-shifts.html) — Double phase and discard full turns.
- [One-bit phase estimation](animations/one-bit-phase-estimation.html) — Run and sample the H–CU–H test.
- [QPE preview](animations/qpe-preview.html) — Explore exact and off-grid phase estimates.

## Sources and scope

Based on the supplied `02 Core Algorithms Part E.txt` and all 63 pages of `02 Core Algorithms (Part E).pdf` (including repeated slide builds). Obvious transcription mistakes are corrected and qualifications/teaching additions are explicitly marked in the notes. The full multi-qubit QPE and Shor algorithms were not taught in this session.
