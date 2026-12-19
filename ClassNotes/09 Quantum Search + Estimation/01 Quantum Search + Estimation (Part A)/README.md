# Quantum Search — Beginner-Friendly Learning Pack

Start with [start-here.html](start-here.html) for the interactive tools, or open [the complete lecture notes](notes/lecture-notes.md) in your Markdown reader.

## What is included

- Detailed Markdown notes covering the Part A transcript and the Part B and Part C slides.
- Ten independent offline HTML learning tools, with step controls, calculations, and interactive parameters where relevant.
- Six local SVG diagrams.
- Twenty-seven mixed practice questions, plus checks within the notes and detailed worked answers.
- An offline multiple-choice quiz with explanatory feedback.

The notes distinguish what is covered by the supplied transcript from later slide-based explanations. They also identify mathematical corrections rather than silently preserving misleading transcript wording.

## Open the files

1. Extract the ZIP. Do not open the animations directly inside the compressed archive.
2. Keep the complete `Lecture_Notes` directory together, including its subdirectories.
3. Open `start-here.html` in a current browser such as Chrome, Edge, or Firefox. No server or internet connection is needed.
4. Open `notes/lecture-notes.md` in a math-enabled Markdown viewer. VS Code's Markdown preview or Obsidian can display the LaTeX equations. Enable mathematical notation if your viewer requires it.
5. Follow each topic's relative link to the corresponding HTML tool. If an editor blocks local HTML links, open the file directly from `animations/` in your browser.

HTML tools contain their own HTML, CSS, JavaScript, and SVG. There are no external libraries, network assets, web fonts, or CDN dependencies. The SVG diagrams also work offline and can be opened separately or zoomed without loss of sharpness.

## Suggested reading sequence

Read the prerequisites, then follow Section 3 in order: search and classical limits; reversible and phase oracles; kickback; reflections; diffusion circuits; good–bad geometry; stopping and mean inversion; unknown solutions; general amplitude amplification; and the BBBV proof.

After each topic, answer its checks on paper and inspect the tool. For a timeline, use **Next step** and **Previous step** first, then **Play**, **Pause**, **Speed**, and **Reset**. The Grover tool alternates individual oracle and reflection half-steps. Its success curve refers to completed rounds. There are no intermediate measurements.

The random-stopping tool simulates fresh measurement outcomes from the exact success probability. A failed simulated trial is possible even when an average-success guarantee applies. The BBBV tool illustrates bounds; it does not construct a complete search algorithm.

## Practice

- [Practice questions](practice/practice_questions.md)
- [Worked answers to the questions and all in-note checks](practice/answers.md)
- [Interactive quiz](animations/concept-quiz.html)

## Folder contents

| Location | Contents |
|---|---|
| `notes/lecture-notes.md` | Main notes, formulas, glossary, revision, source coverage and corrections. |
| `animations/` | Ten standalone HTML learning tools. |
| `images/` | Six static SVG reference diagrams. |
| `practice/` | Questions and a separate worked answer section. |
| `start-here.html` | Browser-friendly entry point to the learning tools. |

## Companion Markdown download

If you also download the separate `Lecture_Notes.md`, place it **beside the extracted `Lecture_Notes` directory**. Its links use paths such as `Lecture_Notes/animations/grover-search.html`. The copy inside `notes/` already has paths appropriate to that location.

## Scope and accuracy

The provided Part A transcript ends before the break after building diffusion. Its filename does not describe the full later material. The notes mark the remaining Part B and Part C content as slide-based continuation. Progressive slide reveals are consolidated without discarding their derivations or relevant annotations. The later applications named in the slides are identified as previews, not presented as completed lectures.

All models here describe ideal circuit mathematics. The visual arrows represent state coordinates, not particle motion. Oracle-query counts and elementary-gate costs are distinguished. The random-k and general-amplification guarantees include their assumptions and edge cases.

## Verification note

The calculations, relative links, script syntax, and interactive state transitions were checked. The SVG diagrams and narrow chart layouts were rendered for visual review. A complete browser layout check could not run in this workspace; the direct JavaScript checks do not replace that check.
