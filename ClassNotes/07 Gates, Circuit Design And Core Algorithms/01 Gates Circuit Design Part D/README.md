# Gates & Circuit Design — Part D: Complete Beginner Study Package

**IIT Delhi · Quantum Computing CEP · Professor Kolin Paul · Lecture slides dated 28 November 2026**

This folder is a self-study companion to the uploaded lecture transcript and slides. It preserves the lecture's teaching sequence and explains the concepts in everyday language, then with worked mathematics and interactive examples.

## What is inside?

- **`notes/lecture-notes.md`** — full, detailed lecture notes, derivations, professor's examples, key tables, glossary, questions and worked solutions.
- **`animations/`** — ten standalone HTML learning tools (all CSS and JavaScript are embedded, no external dependencies).
- **`images/`** — three original, locally stored SVG reference diagrams used inside the Markdown.
- **`practice/`** — quick revision sheet.

## Quickest way to start

Double-click **`index.html`** for a visual lesson menu with clickable animations. Or follow the full reading sequence below.

## How to study

1. Begin with **`notes/lecture-notes.md`** in VS Code Markdown Preview, Cursor, Obsidian, Typora, or another Markdown reader that supports LaTeX mathematics and local images.
2. Read from **Section 1** in order, because later sections build on earlier concepts.
3. Whenever the notes show **“Try the animation”**, click the relative link or browse directly to that `.html` file in `animations/` and open it in your usual web browser.
4. Use **Next Step**, **Previous**, **Play/Pause**, **Reset**, or the dropdowns and sliders. Observe the positions, distances, gate counts, explanations and changing mathematical expressions.
5. Complete the exercises in **Section 22**, then check the detailed answers in **Section 23**.
6. Finish with the one-page-style summary in `practice/Quick_Revision.md`.

## Interactive index

| HTML file | Core idea |
|---|---|
| `animations/dinner-table-routing.html` | Person/seat analogy, 2 SWAPs versus zero |
| `animations/cnot-cz-decomposition.html` | How H–CZ–H implements a CNOT |
| `animations/coupling-maps-explorer.html` | Distance, adjacency, line, ring, grid and illustrative sparse topology |
| `animations/ghz4-swap-routing.html` | GHZ-4 star routing and a zero-SWAP GHZ-state chain |
| `animations/initial-layout-quiz.html` | Compare three initial layouts |
| `animations/greedy-vs-sabre.html` | Six greedy SWAPs versus three look-ahead SWAPs |
| `animations/sabre-forward-backward.html` | Compiler-side forward/backward layout search |
| `animations/routing-tax-optimizer.html` | 35 + 3×SWAPs and optimisation levels |
| `animations/transpiler-pipeline.html` | The compiler's six stages |
| `animations/knowledge-check-quiz.html` | Ten conceptual MCQs with feedback |

## Offline usage and common problems

The HTML activities do **not** require Python, Qiskit, an internet connection, a local server, or a login. Double-click any HTML file to open it. All diagrams and calculations are generated locally in the browser.

Some Markdown applications **block embedded HTML iframes** for security. The notes deliberately use normal clickable links instead; open the corresponding `.html` file directly. Some applications render LaTeX only in preview mode. VS Code Markdown Preview supports local Markdown images, and LaTeX display may need a suitable Markdown math renderer.

If you unzip the folder, **keep the `notes/`, `animations/` and `images/` folders together**; their relative links depend on that directory arrangement. All content is static and local; the quiz does not send results anywhere.

## Accuracy and sources

The uploaded **video transcript** is the primary source for the professor's explanation and progression; the uploaded **PDF slides** supply the diagrams, equations, tables and presentation examples. Lecture figures such as SWAP counts and optimisation results refer to the professor's particular runs; they are not general hardware guarantees. The accompanying new derivations and visualisations are educational explanations, not purported quotations from the professor. One transcript/slides inconsistency in the dinner example is explicitly called out in the notes.

**Recommended order:** Start with the dinner table, native gates, coupling maps, GHZ routing, greedy versus SABRE, then optimisation and the quiz.
