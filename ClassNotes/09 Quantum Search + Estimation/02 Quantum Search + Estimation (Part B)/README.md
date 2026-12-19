# Quantum Search + Estimation — Part B

Start with [start-here.html](start-here.html), or open [the complete Markdown notes](notes/lecture-notes.md) in a mathematics-enabled Markdown reader.

## What this pack covers

The pack follows the Part B transcript: the distinction between a full phase-oracle reflection and reflection about one bad vector; the classroom counterexamples; normalized good and bad group states; two-reflection geometry and matrices; quarter/half/dense cases; stopping and gate costs; and inversion about the amplitude mean.

The professor's substantive questions and answers are retained. Unclear coefficients, incorrect numerical slips, and unverified research remarks are identified explicitly. Topics only announced for the next lecture are labelled as previews; Part C's later derivations are not represented as spoken in this transcript.

## Included files

- Complete beginner-friendly notes with prerequisites, intermediate calculations, examples, formulas, glossary, revision, and source coverage.
- Ten standalone offline HTML learning tools, including four prerequisite/Grover tools and six tools prepared specifically for the Part B discussions.
- Seven local SVG diagrams and figures.
- Twenty-nine mixed practice questions and separate worked answers, including answers to every in-note check.

| Directory or file | Purpose |
|---|---|
| `notes/lecture-notes.md` | Main lecture notes. |
| `animations/` | Ten interactive HTML files with inline CSS, JavaScript, and SVG. |
| `images/` | Seven vector reference diagrams and scientific figures. |
| `practice/practice_questions.md` | Mixed practice set. |
| `practice/answers.md` | Worked answers and answers to the checks. |
| `start-here.html` | Browser-friendly learning index. |

## Open and use the pack

1. Extract the ZIP completely. Do not open the learning tools directly inside the archive.
2. Keep the extracted `Lecture_Notes` directory and its subdirectories together.
3. Open `start-here.html` in a browser to reach the HTML tools. No internet connection, server, package installation, or account is required.
4. Open the Markdown notes in a viewer that supports LaTeX mathematics, such as a suitably configured VS Code preview or Obsidian. A normal browser may display Markdown as raw text instead of rendered equations.
5. Follow the lesson order. Use **Next step** and **Previous step** before using **Play**, **Pause**, **Reset**, and **Speed**. Parameters can be changed to test examples.

Every HTML tool contains its own styles, code, and SVG. It does not require CDN libraries, network fonts, or remotely hosted images. Links to the index are local navigation, not dependencies needed for the calculations.

The main notes always include direct animation links. Optional collapsed iframe previews are also provided for Markdown readers that permit them. If a reader blocks an iframe or local link, open the corresponding file from `animations/` directly. The standalone tools remain usable.

The SVG images are stored locally and can be zoomed. The three scientific figures show the N=1024 iteration curves, the N=16 amplitude stages, and the quarter-marked angle sequence. Lines connecting integer query counts are visual guides; the algorithm uses integer rounds.

## Suggested sequence

Review the prerequisites, then open the phase-oracle comparison and grouping tools. Use the Grover and matrix tools together to connect the coordinates to the two reflections. Compare quarter, half, and dense cases before choosing stopping counts. Finish by doing the mean-inversion calculations on paper and checking the quiz and practice answers.

A custom mirror in the matrix tool is an illustrative geometric operation. It is not a claim that an efficient circuit for that unknown-reference reflection has been provided. Similarly, defining the good state does not prepare it for free.

## Companion Markdown file

If you download the separate Markdown copy, place it beside the extracted `Lecture_Notes` directory. Its image and animation paths begin with `Lecture_Notes/`. The main copy in `notes/` already uses paths appropriate to that location.

## Verification and limits

The numerical examples, mathematical transformations, local links, script syntax, and interactive state transitions were checked directly. The SVG diagrams and chart layouts were rendered separately for visual inspection. Full real-browser layout verification could not run in this workspace; direct JavaScript checks do not replace that final browser-specific check.
