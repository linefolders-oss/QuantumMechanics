# Gates & Circuit Design (Part E): Simulating a Magnet

A self-study package for Prof. Kolin Paul's 6 December 2026 lecture, including the pre-break revision of Pauli faults, Hellinger fidelity, superdense coding and CHSH, and the post-break magnet simulation.

## Start here

1. Extract the entire ZIP, preserving its folder structure.
2. Open [the lecture notes](notes/lecture-notes.md) in your Markdown editor (VS Code: Ctrl+Shift+V for preview). Use a viewer with LaTeX math support if possible.
3. Click the relative links to open animations, or double-click any HTML file in the `animations/` directory in a browser. No network, installation or third-party libraries are needed. If the Markdown viewer blocks embedded HTML or local links, open the file from the extracted folder directly.
4. Read the explanations, try the corresponding visualisations, then complete the practice questions before checking the answers.

## Suggested study order

| Session | Topics | Tools |
|---|---|---|
| 1 | Gate errors and probability | [Pauli](animations/pauli-errors.html), [hidden phase](animations/hidden-phase-error.html), [noisy Bell](animations/noisy-bell.html) |
| 2 | Fidelity and propagation | [Hellinger](animations/hellinger-fidelity.html), [CNOT propagation](animations/cnot-propagation.html) |
| 3 | Communication and correlations | [Dense coding](animations/superdense-coding.html), [CHSH](animations/chsh-game.html) |
| 4 | Magnet model and gates | [Compass chain](animations/compass-chain.html), [RX field](animations/rx-field.html), [layers](animations/spin-bond-layers.html), [RZZ](animations/rzz-decomposition.html) |
| 5 | Run the simulation | [Counts](animations/magnetisation-counts.html), [full kicked Ising](animations/kicked-ising.html) |

## Controls

Use Next and Previous to advance or revisit calculations, Play to advance automatically, Pause to stop, and Reset to restart the current experiment. Change sliders and dropdowns to select new inputs. The sampling tools have an additional Sample button: click it to add new independent simulated shots. In the noisy Ising tool, reset draws a new random trajectory when noise is enabled. The default zero-noise configuration reproduces the slide's ideal curves. The plots display values computed from state vectors rather than fabricated or interpolated slide data.

## Folder contents

- `notes/lecture-notes.md`: complete study guide, formulas, glossary, 28 practice questions with answers.
- `animations/`: 13 standalone interactive HTML learning tools (inline CSS, JS and SVG).
- `images/simulation-roadmap.svg`: static reference diagram; open in a browser or use the embedded Markdown figure.

## Scope and verification

The complete transcript and 12 PDF pages (14 numbered slides with progressive builds) were used. The slides contain only the magnet section; the earlier revision is reconstructed from the transcript. Explicit mathematical corrections and supplementary derivations are identified in the notes. No actual IBM device or original lecture video was available. The HTML model uses ideal logical gates, with an optional independent Pauli trajectory for educational purposes. Qiskit examples are provided for study but were not executed here. The lecture's reading list is reproduced without independent literature or hardware-status verification.

The HTML JavaScript was syntax-checked and exercised in Chromium with step, reset, play and sampling controls. Browser contents were loaded directly for testing because local-file navigation is restricted in the test environment. Mobile-width overflow checks and specific numerical assertions (CHSH, RZZ, propagation and magnetisation) passed. The independent state-vector calculation reproduces the lecture's exact magnetisation and middle-spin Bloch lengths.
