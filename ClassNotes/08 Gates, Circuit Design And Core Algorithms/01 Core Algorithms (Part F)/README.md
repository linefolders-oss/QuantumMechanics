# Core Algorithms (Part F) — Study pack

Lecture 5 December 2026 · IIT Delhi · Prof. Amit Kumar

## Start here

Open [the complete lecture notes](notes/lecture-notes.md). The notes follow the supplied transcript, incorporating the annotated PDF through slide 19. They explain QFT and phase estimation, RSA, modular arithmetic, GCD, inverses, exponentiation, group cycles, the factoring reduction, and CRT. The closing phase-to-order expansion is explicitly marked as supplementary. The recording ends before the next session’s full period-recovery procedure.

## How to use the pack

1. Extract the entire ZIP to one folder; do not move individual HTML files out of the folder while relying on Markdown links.
2. Open `notes/lecture-notes.md` in a Markdown viewer that supports LaTeX, e.g. VS Code with Markdown math enabled. Mathematical equations are written with `$...$` and `$$...$$`. Some plain text viewers show the LaTeX source instead.
3. At each interactive section click the link to open the HTML in a browser. Some Markdown viewers disable iframes or local file links; if so, open the HTML directly from the `animations` folder. No network, server, installation or external library is required for these HTML files.
4. Set inputs, predict the outcome, and use Next step / Previous / Play / Pause / Reset. Reset restarts the current inputs. Speed changes autoplay timing. The Sample buttons simulate measurements using ideal probabilities. The examples deliberately use small numbers; they are teaching models, not scalable quantum implementations.
5. Study the [roadmap diagram](images/shor-roadmap.svg) and solve the practice questions in section 7 before reading their answers.

## Interactive labs

- [QFT phase wheel](animations/qft-phases.html) — Change the input x and see how every output amplitude changes direction while its magnitude stays constant.
- [Phase estimation probability explorer](animations/phase-estimation.html) — Select an exact phase and then a non-exact phase. Increase counting qubits; watch the grid become finer and the peak move. Use Sample to simulate measurement.
- [Phase estimation without an eigenvector](animations/eigenphase-mixture.html) — Change the eigenvector weights and see the two phase peaks change. Both example phases are exactly representable.
- [Permutation and eigenphase cycle](animations/permutation-cycle.html) — Step through the four-element cycle, and change its length. Observe how the possible phases divide a complete turn.
- [Modular arithmetic and inverse explorer](animations/modular-inverses.html) — Change the modulus and multiplier. Watch the products and see which choices have an inverse. Try 3 and 2 modulo 10.
- [RSA key, encryption and decryption walkthrough](animations/rsa-toy.html) — Step through key generation, encryption, repeated squaring and recovery. Change the small primes, exponent or message.
- [15-position modular clock](animations/modular-clock.html) — Move around the clock one step at a time. Change the starting value, number of steps, or modulus, including negative shifts.
- [Euclid and extended Euclid](animations/euclidean-algorithm.html) — Step through the changing pairs, quotients, and remainders; then see how the coefficient updates produce a Bézout identity.
- [Fast modular exponentiation](animations/repeated-squaring.html) — Set base 2, exponent 13, modulus 21. Follow the binary bits, repeated squares, and chosen products; compare with the naive operation count.
- [Multiplication cycles and orders](animations/order-cycles.html) — Choose M=15, A=7 and see the cycle return to 1 at step 4. Try A=4 or M=21, A=2. Non-coprime choices explain why the method requires an inverse.
- [Factor an integer using its order](animations/factor-from-order.html) — Try the successful 15,7 example, then A=14, A=6, and 21,4. See the exact point each branch succeeds or requires a retry. The demo finds small orders classically only to illustrate the reduction.
- [Hidden period pattern explorer](animations/period-finding.html) — Watch colored function values appear in a row. Try to guess the smallest repeating block; reveal it and compare points separated by one period.
- [Chinese remainder theorem and square roots](animations/chinese-remainder.html) — Choose the two target remainders and see the unique matching position. Try mixed sign patterns to recover 4 and 11 modulo 15.
- [From a cycle length to phase-estimation peaks](animations/order-phase-bridge.html) — Choose cycle length s and counting width t. The simulator computes the phase mixture for |1⟩; notice exact peaks for s=4 and approximate peaks for s=6. This is a conceptual preview, not a full scalable factoring implementation.

## Recommended sequence

QFT → phase estimation → eigenphase mixture → permutation cycles → modular arithmetic and RSA → Euclid / repeated squaring → order → factoring → period → CRT → phase-to-order bridge. The main notes include the exact lecture order, including repeated concepts when the professor revisits them.

The supplied source files are not duplicated in this archive. All learning assets used by the notes are included.
