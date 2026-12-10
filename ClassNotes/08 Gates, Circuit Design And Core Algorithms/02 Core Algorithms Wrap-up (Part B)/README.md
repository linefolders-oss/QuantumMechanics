# Quantum Computing — Core Algorithms Wrap-up (Part B)

This offline study package covers the last core algorithms lecture on Shor's algorithm. It combines the supplied lecture transcript and the 86-page annotated slide deck (printed slides 21–51), with step-by-step arithmetic, supplementary explanations, the professor's revision exercises and a practice set with answers.

## Start here

1. Extract the entire ZIP; do not open individual files directly inside the archive.
2. Open [notes/lecture-notes.md](notes/lecture-notes.md) in VS Code or a Markdown viewer with LaTeX math support. In VS Code, use **Ctrl+Shift+V** to preview. Some Markdown viewers block iframes; every animation has a normal relative hyperlink too.
3. Begin with prerequisite concepts and the factoring workflow. Then study cycles and eigenvectors, the simple target state, controlled powers, phase measurement, precision, continued fractions and LCM recovery. Finish with the full Shor run and the revision exercises.
4. Open any `animations/*.html` directly in Chrome, Edge or Firefox. The files contain their own CSS and JavaScript, with no network dependencies. Use Next/Previous, Play/Pause, Reset and speed controls; change input values to explore other cases. Reset clears the step position and any accumulated simulation history, but generally retains the selected parameters.
5. The `images/` directory holds local SVG reference diagrams. Keep these paths unchanged.

## Suggested hands-on sequence

- [Factoring workflow](animations/factoring-workflow.html): M=15, A=7, 14 and 6.
- [Cycle eigenvectors](animations/cycle-eigenvectors.html): compare the shifted and phase-rotated amplitudes.
- [Eigenvector cancellation](animations/eigenvector-cancellation.html): see why the target can be |1⟩.
- [Controlled powers](animations/controlled-powers-circuit.html): choose M=21, A=2, x=5.
- [Measurement spectrum](animations/phase-measurement.html): choose s=6 and t=9; sample outcomes.
- [Continued fractions](animations/continued-fractions.html): use 427/512, then 93/11 and 95/17.
- [LCM recovery](animations/lcm-recovery.html): add 171 and 256 to combine 3 and 2 into 6.
- [Complete Shor run](animations/shor-complete-run.html): compare the 15 and 21 examples.
- Complete the remaining visual labs and practice questions in the notes.

## Scope and verification

The HTML files are small educational simulations, not quantum hardware executions. Their phase distributions are ideal. Small cycle enumeration is used to illustrate the order and generate ideal statistics, not as a claim of implementing Shor's speed-up on a classical browser. The post-processing demonstrates continued fractions, modular tests and GCD. The lecture's obvious mathematical slips are identified and corrected in the notes; industry/hardware statements are attributed to the lecture rather than updated independently.

All 15 HTML files passed JavaScript syntax and Chromium interaction smoke tests (loading content, stepping, reset, play/pause, and narrow-width checks). Key numerical paths, including 15 and 21 factoring, failed denominator verification, LCM recovery and SWAP overlap, were checked. The browser checks loaded HTML contents locally rather than relying on Markdown iframe rendering. Different Markdown preview applications may restrict local iframes, so use the standalone links.
