# Part B — Worked Answers

## Answers to the prerequisite checks — P

1. n=4 gives N=16 labels. A uniform amplitude is 1/√16=1/4; each probability is 1/16, and sixteen such probabilities add to 1.
2. |1/2|²=|−1/2|²=1/4. The signs can still affect later interference.
3. The conjugate-transposed bra of (1,i)/√2 is (1,−i)/√2. Its product with the ket is [1+(−i)i]/2=[1−i²]/2=1.

## Answers to checks in the lecture notes

### B1 — Recap

1. Marked amplitudes change sign; unmarked amplitudes stay unchanged. Immediate computational-basis probabilities are unchanged because magnitude squares remove the sign.
2. The original uniform v is the fixed reference direction. It is not replaced by the evolving state after each query.
3. No. A query is one use of the specified checker. Its reversible implementation may involve many elementary gates.

### B2 — The rank-one trap

1. Orthogonality to a uniform vector requires the relevant amplitudes to sum to zero, allowing positive and negative entries to cancel. It does not require every unmarked entry to vanish.
2. Z_f changes only marked coordinate 2. R_b reverses all components perpendicular to the single b direction, including nonuniform variations within the unmarked sector. Those variations contribute to coordinate 0.
3. Restrict the input to the span of the fixed uniform g and b vectors. On that plane the marked and perpendicular-to-b directions coincide.

### B3 — Membership and normalization

1. No. The bad coordinates 0,1,2 are 1/2,1/2,0; they are not equal. Their squared magnitudes together are 1/2, so the state is normalized with the good coordinate 1/√2, but normalization alone does not ensure membership in this plane.
2. The three bad probabilities sum to 3·(1/6)=1/2. The good probability must be 1−1/2=1/2; a positive good amplitude is 1/√2.

### B4 — Group states

1. For N=8,t=2, the good coefficient is √(2/8)=1/2 and the bad coefficient is √(6/8)=√3/2.
2. A normalized good vector contains t entries of amplitude 1/√t. Multiplying it by the group coefficient gives each individual amplitude. Summing probabilities over t labels cancels the 1/t factor.

### B5 — Two rounds

1. The angle is initially θ, after the first oracle −θ, and after diffusion 3θ.
2. The second oracle maps 3θ to −3θ. This is 4θ below the fixed mirror at +θ, so the reflection lands at θ+4θ=5θ. The mirror does not move to 3θ.
3. No. D continues to reflect about the original v. Updating the reference would define a different operation.

### B6 — Matrices and k rounds

1. In ordered coordinates (bad,good), Z_f=diag(1,−1). The diffusion matrix has rows (cos2θ,sin2θ) and (sin2θ,−cos2θ).
2. The first row, second column of DZ_f is cos2θ·0+sin2θ·(−1)=−sin2θ. The product is the rotation R(2θ).
3. Repeated rotations add: R(2θ)ᵏ=R(2kθ). Acting on the initial angle θ gives final angle (2k+1)θ. Squaring the good coefficient yields the total success probability.

### B7 — Finding every answer

1. With two equally likely good outputs, the chance that two independent successful runs both return the first is (1/2)²=1/4.
2. Once an already found good label is excluded, the number of remaining accepted labels decreases. That changes θ=arcsin√(remaining/N), so the earlier stopping count need not remain appropriate.

### B8 — One quarter marked

1. t/N=1/4 gives sinθ=1/2 and θ=30°. One round reaches 90°, giving success 1.
2. There are 16−4=12 unmarked labels. A classical checker can see twelve zero responses before a positive query. With the exact count promised, after those twelve zeros it can instead infer that any remaining label is good.

### B9 — Half marked and a custom mirror

1. Probability uses the squared magnitude, so both +1/√2 and −1/√2 give 1/2.
2. A line drawn at a known angle in the abstract good–bad basis does not specify a circuit acting on the unknown marked labels. The algorithm needs an efficient implementation with its resource assumptions stated.
3. The probability that both samples fail is (1/2)²=1/4. The chance at least one succeeds is 3/4.

### B10 — Dense cases

1. At t=3N/4, zero-round success is 3/4. One round sends θ=60° to 180°, giving probability zero.
2. X flips selected candidate bits. A general f need not change its value when those bits are flipped; labels and acceptance values are different objects.

### B11 — Rounding

1. Divide (2κ+1)θ=π/2 by θ to obtain 2κ+1=π/(2θ). Subtract 1, then divide both sides by 2: κ=π/(4θ)−1/2.
2. The final angle depends on k with a factor 2θ, so its error is 2θ|k−κ|≤2θ(1/2)=θ.
3. No. The exact probability is sin²((2k+1)θ). The inequality guarantees a floor; a quarter-marked run attains 1 even though its lower bound is 3/4.

### B12 — Resources

1. Initial H count is n=5. Diffusion has 2nk=2·5·2=20 H gates. Total for these two categories is 25, excluding any helper-preparation convention.
2. Seven phase queries plus one final verification query: eight.
3. A many-controlled gate is a convenient abstract operation. Compiling it into the allowed elementary gate set uses additional gates and may require workspace. It is not automatically one native physical operation.

### B13 — Scaling

1. Both sides are positive. For positive a≥b, taking reciprocals gives 1/a≤1/b. Apply this with a=θ and b=√(t/N).
2. The approximate factor is √100=10. This compares the query scale at the same small marked count, not arbitrary physical runtimes.

### B14 — Mean inversion

1. It is the mean of amplitudes, including signs or complex values. It is not a mean of probabilities.
2. With mean 0.2 and input −0.1, the output is 2(0.2)−(−0.1)=0.5.
3. For N=16,t=1, θ=arcsin(1/4)≈14.48°. One round reaches about 43.43°, rather than 90°. Its success is (11/16)²≈47.27%, not certainty.

### B15 — SAT and implementation

1. √(2ⁿ)=(2ⁿ)^(1/2)=2^(n/2). Halving an exponent still leaves exponential dependence on n.
2. The initial H layer is only one part. The checker, entangling gates, repeated coherent depth, and treatment of errors also matter. An easy starting-state preparation does not implement the rest of the circuit.

### B16 — Preview versus completed lecture

1. No. Unknown-t stopping is explicitly announced for the next class. Part B's derived first-peak count assumes t is known.
2. An announcement does not supply the assumptions, construction, or proof. Labelling it as a completed derivation would misrepresent both what the source contains and what has been established.

## Worked answers to the practice set

### 1–6: Concepts

1. The full unmarked subspace contains every combination of unmarked basis states. The uniform b vector is just one direction in that subspace. A phase oracle fixes the whole subspace; 2|b⟩⟨b|−I fixes only the b direction and reverses every orthogonal direction.
2. No. Its three bad entries are unequal. A combination of |3⟩ and (|0⟩+|1⟩+|2⟩)/√3 has equal entries on 0,1,2.
3. g is defined using the unknown good labels. If a preparation of it were free, measurement would already return a good label. The definition is an analysis device.
4. The sum of squared magnitudes is 1. Amplitudes can be negative or complex and need not sum to 1. In the two-group plane, |a|²+|b|²=1 for normalized orthogonal group vectors, so increasing one group's probability lowers the other's probability.
5. It gives the count, not the identities. It supplies the initial angle θ=arcsin√(4/N) and therefore the standard stopping count.
6. If the good-group coefficient is a, each of the t marked labels has amplitude a/√t and probability |a|²/t. Summing over t gives total probability |a|².

### 7: Weighted counterexample

Let d=√(55/72)≈0.8740073735 and μ=(1/4+1/3+d)/3≈0.4857802356. The projection coefficient is a=(1/4+1/3+d)/√3≈0.8413960494. The parallel part is (μ,μ,0,μ).

Subtracting gives w≈(−0.2357802356,−0.1524469023,0.25,0.3882271379). Its bad components add to zero, so ⟨b|w⟩=0.

Z_fψ≈(0.25,0.3333333333,−0.25,0.8740073735). R_bψ≈(0.7215604712,0.6382271379,−0.25,0.0975530977). The unmarked coordinates differ. Both transformations are unitary, so the difference does not signal a normalization failure; they are different operations.

### 8: Missing bad coordinate

With b=(|0⟩+|1⟩+|2⟩)/√3, the overlap is (1+1+0)/3=2/3. Z_f leaves coordinate 2 at zero because it is unmarked. R_b gives coordinate 2 equal to 2·(2/3)·(1/√3)−0=4/(3√3). Hence the two actions do not agree on this state.

### 9: Normalize a repair

Normalization gives 3c²+2/3=1. Subtract 2/3 to get 3c²=1/3. Divide by 3: c²=1/9. The positive solution is c=1/3.

### 10: Expand the groups

g=(|1⟩+|6⟩)/√2. The bad vector is (|0⟩+|2⟩+|3⟩+|4⟩+|5⟩+|7⟩)/√6. Since t/N=2/8=1/4, v=(1/2)g+(√3/2)b. The amplitude of label 6 is (1/2)(1/√2)=1/√8. A bad label has amplitude (√3/2)(1/√6)=1/√8 as well.

### 11: Multiply the two matrices

At θ=30°, cos2θ=1/2 and sin2θ=√3/2. Thus D has rows (1/2,√3/2) and (√3/2,−1/2); Z_f has rows (1,0) and (0,−1). Multiplication yields rows (1/2,−√3/2) and (√3/2,1/2).

Apply this to v=(√3/2,1/2). The bad output is (1/2)(√3/2)−(√3/2)(1/2)=0. The good output is (√3/2)(√3/2)+(1/2)(1/2)=3/4+1/4=1. The output lies exactly on g.

### 12: Angles and probabilities

The angles are 15°,45°,75°. Their probabilities are sin²15°=(2−√3)/4≈0.0669873, sin²45°=1/2, and sin²75°=(2+√3)/4≈0.9330127. This is an illustrative angle calculation; it does not assert that an arbitrary angle is an exact uniform finite-N instance.

### 13: Quarter marked

t/N=16/64=1/4 gives θ=30°. At k=0,1,2 the angles are 30°,90°,150°. Their probabilities are 1/4,1,1/4. The second round passes the first peak and lowers success.

### 14: Half marked

θ=π/4. Every angle (2k+1)π/4 is an odd multiple of π/4, and its squared sine is 1/2. Two independent checked samples give success 1−(1/2)²=3/4.

### 15: Dense case

With t/N=3/4, θ=60°. Zero rounds gives 3/4. One gives sin²180°=0. Two independent uniform samples both fail with probability (1/4)²=1/16, so success is 15/16=0.9375. Independent repetitions are not the same operation as two coherent Grover rounds.

### 16: N=16 stopping

θ=arcsin(1/4)≈0.2526802551 radians. κ=π/(4θ)−1/2≈2.60826884, so k=3. Actual success is sin²(7θ)=0.9613189697. The lower bound is 1−1/16=0.9375. Actual success is above the bound, not equal to it. Verification adds one more checker call after the three phase queries.

### 17: The graph comparison

For t=1, θ=arcsin(1/32), and the rounded first-peak count is 25, giving success about 0.9994612447. For t=4, θ=arcsin(1/16), and the rounded count is 12, giving about 0.9999470421. Keeping k=25 in the four-mark case gives sin²(51·arcsin(1/16))≈0.0023009083. It is close to zero, not exactly zero.

### 18: Resource categories

Initial H count: 6. Diffusion H count: 2nk=2·6·4=48. Diffusion X count: another 48. Abstract multi-controlled-Z count: k=4. Problem queries including verification: k+1=5. The elementary decomposition of those four controlled gates and of the oracle remains a separate cost; optional bit-to-phase helper layers must also be stated if included.

### 19: N=16 by the mean

Start with sixteen amplitudes 1/4. After sign marking, fifteen are +1/4 and one is −1/4. The sum is 14/4=7/2; dividing by 16 gives mean 7/32. Unmarked output is 14/32−8/32=3/16. Marked output is 14/32+8/32=11/16.

The final norm squared is 15(3/16)²+(11/16)²=(135+121)/256=1. The marked probability is 121/256≈0.47265625.

### 20: N=4 by the mean

Start (1/2,1/2,1/2,1/2). With label 2 marked, the oracle produces (1/2,1/2,−1/2,1/2). The mean is 1/4. The three unmarked outputs are 2(1/4)−1/2=0, and the marked output is 2(1/4)−(−1/2)=1. The result is (0,0,1,0), so measurement returns label 2 with certainty.

### 21: Have we seen both labels?

There are four equally likely two-run sequences: first/first, first/second, second/first, second/second. Exactly two contain both labels, so the probability is 1/2. Repeats remain possible; two runs do not guarantee distinct outputs.

### 22: Custom mirror

Reflection sends angle β to 2α−β. With β=−45° and α=22.5°, this is 45°+45°=90°. To turn the picture into an algorithm we still need a justified efficient circuit for that reflection, with allowed information and resource costs specified.

### 23: Flipping a candidate bit

X changes a basis label. A general f can be 0 on both the original and flipped labels, or 1 on both. For example a constant function has the same value on every label. There is no general relation f(Xx)=1−f(x).

### 24: Scaling comparison

At fixed t, multiplying N by 100 multiplies N/t by 100 and √(N/t) by 10. This compares the ideal query scaling, not all implementation overheads or physical runtime.

### 25: Boolean variables

There are 2ⁿ assignments. The one-mark Grover query scale is √(2ⁿ)=2^(n/2), which is exponential in n. Building and using the reversible checker costs additional elementary gates. If t=0, the known-positive-solution formula is not an absence proof.

### 26–28: Multiple choice

26. **B.** It is a lower bound for the rounded first-peak count. The exact achieved probability is sin²((2k+1)θ).
27. **A.** Diffusion sends α to 2ᾱ−α. The bar denotes the amplitude mean here, not complex conjugation or a probability average.
28. **C.** Unknown-t search and amplification are announced for later. An unreferenced research title is not a verified theorem in these notes.

### 29: Optional challenge — global and relative signs

The inner product ⟨b|w⟩=(1−1+0)/√6=0. Both nonzero components of w are unmarked, so Z_fw=w. Because w is perpendicular to b, R_bw=−w.

For this one input, the two outputs differ only by a global minus, so they represent the same physical pure state. That does not make the linear operators identical. Consider (b+w)/√2 instead: Z_f keeps both b and w, while R_b keeps b and reverses w. The resulting vectors have different relative signs between two orthogonal components. Their inner product is (1−1)/2=0, so the whole-state difference is physically meaningful. This is why the weighted superposition counterexample is more informative than comparing an isolated eigenvector alone.

[Return to questions](practice_questions.md) · [Return to the main notes](../notes/lecture-notes.md)
