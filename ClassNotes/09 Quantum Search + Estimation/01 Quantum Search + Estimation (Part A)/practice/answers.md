# Worked Answers

## Answers to the checks in the notes

### P — Prerequisites

1. n=4 gives N=2⁴=16 labels. Uniform amplitudes are 1/√16=1/4. There are sixteen probabilities of 1/16, adding to 1.
2. Squaring the magnitude removes the sign: |1/2|²=|−1/2|²=1/4. The signs can still affect later interference.
3. The bra is (1,−i)/√2. Its product with the ket is [1+(−i)i]/2=[1−i²]/2=1.

### A — Context

1. Deterministic means f assigns the same output to the same input every time. Unstructured means no helpful relation among its outputs is promised. The algorithm's measurement randomness is a separate issue.
2. The basis queries select the corresponding s entries, so the results are 0,1,1.

### B — Search and SAT

1. n=5, N=32, t=3, and uniform success is 3/32=9.375%.
2. No. The query answers whether that one assignment satisfies the formula. Without extra structure, it provides no yes/no answer for an entire half of the candidate set.
3. A literal is x or ¬x. A clause is an OR of literals, such as x₁∨¬x₂∨x₃.

### C — Classical limits

1. (q+1)/N=4/10=0.4. The queried set contributes 3/10 and the final unqueried guess contributes 1/10.
2. Fixing the random coins produces a deterministic strategy with the same bound. Averaging such strategies preserves the inequality.
3. E=1/p=4. This is an expected value, not a guarantee that the fourth attempt succeeds.

### D — Bit oracle

1. The answer remains 1 after the first query because 1⊕0=1, and remains 1 after the second. When f=1 it would flip twice instead.
2. Even if f(x)=f(y), the retained candidate registers distinguish |x⟩|f(x)⟩ and |y⟩|f(y)⟩. Applying the oracle again restores the helper input.

### E — Phase oracle

1. The new amplitude is −1/4. Its probability is still 1/16.
2. 1−2t/N=1−4/16=3/4.

### F — Kickback

1. X swaps the two basis kets: (|1⟩−|0⟩)/√2=−(|0⟩−|1⟩)/√2.
2. If f differs across branches, some branches gain −1 while others gain +1. There is no common factor −1 on the entire superposition. The relative sign can affect later interference.
3. One oracle query. Preparation and cleanup use two X gates and two H gates, which are counted as extra elementary gates rather than function calls.

### G — Reflection

1. Otherwise |u⟩⟨u| is not the unit-direction projector. For unnormalized u one would need |u⟩⟨u|/⟨u|u⟩ before forming 2P−I.
2. a=4/5, au=(4/5,0), w=(0,3/5), and the reflection is (4/5,−3/5).
3. No. It is an orthogonal component, not necessarily a separately normalized state. It may even be zero.

### H — Diffusion construction

1. The rightmost Hₙ acts first, then Z_OR, then the left Hₙ. The two H layers are the same operation.
2. Hₙ²=I, so HₙIHₙ=HₙHₙ=I.

### I — Z_OR circuit

1. Ideal Z_OR gives −1 to nonzero label 101. The constructed circuit gives +1. The same opposite-sign relation holds on every label, making the operators differ globally by −1.
2. On 11, each Z contributes −1; their product is +1. The desired phase there is −1.
3. No. It uses fixed gates independent of the particular function f. Its elementary-gate cost is still real.

### J — Good/bad grouping

1. Good coefficient √(2/8)=1/2. Bad coefficient √(6/8)=√3/2. Their squared magnitudes add to 1.
2. The normalized good state contains t basis terms, each of amplitude 1/√t. Multiplying by the group coefficient gives the amplitude of one label. The total good probability sums over all t labels.

### K — Rotation

1. θ, then −θ, then 3θ. One complete round adds 2θ to the original angle.
2. (2·2+1)10°=50°.
3. Generally no. The good axis is a normalized superposition of the good labels. For standard uniform search it is uniform over that group.

### L — Fractions and overshoot

1. t/N=1/4, so θ=30°. One round reaches 90° and succeeds with probability 1.
2. The rotations continue beyond the good axis. Once past a peak, the squared good component can shrink.
3. One run has probability 1/2 at any integer count. Two independent checked samples have probability 1−(1/2)²=3/4 of at least one success.

### M — Stopping and cost

1. Iterations are integer counts; κ locates the real-valued first peak. Rounding gives a nearby realizable count, while continuing can overshoot.
2. Seven phase-oracle queries plus one bit-checker verification query: eight.
3. No. For example p=1/4 gives a bound of 3/4 but actual one-round success 1.

### N — Amplitude mean

1. It is the arithmetic mean of amplitudes. Squared amplitudes are probabilities and do not obey this reflection rule.
2. 2(0.2)−(−0.1)=0.5.
3. Its starting angle is arcsin(1/4)≈14.48°, so after one round the angle is about 43.43°, not 90°. Its success is (11/16)²≈47.27%.

### O — Unknown solutions

1. More solutions increase θ. With the old fixed k, the final angle can move from near π/2 to near π, changing high success to near zero.
2. One factor 2 comes from sin²z=(1−cos2z)/2. The second comes from sin(x+y)−sin(x−y)=2cosx siny when isolating the cosine.
3. A later attempt's cost grows by 6/5 per stage, while its probability of being reached decreases at least by a factor 3/4 after the threshold. Their product is 9/10<1, so the expected-cost tail is a convergent geometric sum.

### Q — General amplification

1. The reflection is AZ_ORA†. A† changes coordinates back to the zero reference direction before the zero-state reflection; A then changes back.
2. p=3/16+1/16=1/4. The normalized good state is (√3/2)|1⟩+(1/2)|2⟩, obtained by dividing the original good component by √p=1/2.
3. No. Their probabilities are 3/4 and 1/4. The within-good amplitude ratio is inherited from the starting state.

### R — Lower bound

1. The same measurement must give substantially different YES probabilities. If the state vectors were too close, every common projector would give close probabilities; the inequality |p_i−p_0|≤2D_i makes this quantitative.
2. The component with the marked address i and answer state |−⟩, with arbitrary workspace. The |+⟩ answer component does not change under X.
3. It bounds ∑_i√m_i(k) by √N√(∑m_i(k))≤√N for one normalized empty-run state. This produces the per-query summed separation budget.

## Answers to the mixed practice questions

### 1–6: Concepts

1. f is fixed. The same candidate always has the same acceptance status. Random input selection or measurement determines which candidate we happen to inspect or obtain, not the definition of f.
2. A many-to-one map would merge orthogonal inputs into one state, violating preservation of inner products. The standard oracle keeps x and reversibly XORs f(x) into a helper bit.
3. A global minus multiplies every amplitude together. A selective minus changes ratios of amplitudes between branches; later gates can convert that relative phase into a probability difference.
4. The oracle records the mark in relative signs. Diffusion responds to the signed amplitudes and redistributes their magnitudes. Without diffusion, the uniform start remains uniform in basis measurement probabilities.
5. a=⟨u|ψ⟩ is the projection coefficient; w=ψ−au is orthogonal to u. Only the reference u is required to be normalized for the displayed reflection formula. If ψ is a quantum state it is also normalized, but au and w need not be.
6. The uniform start is a combination of uniform good and uniform bad states. The phase oracle and diffusion preserve their span. There are still N amplitudes; the accessible evolution from this start lies in a two-dimensional invariant plane.

### 7: Classical bound

With N=15,q=4, success is at most (4+1)/15=1/3. For a target 2/3, solve (q+1)/15≥2/3: q+1≥10, hence q≥9. This bound includes one final guess after querying.

### 8: Reflection

The inner product a=(1,0)·(5/13,12/13)=5/13. Thus au=(5/13,0), w=(0,12/13), and au−w=(5/13,−12/13). The squared norm is 25/169+144/169=1.

### 9: Four-label search

Start with (1/2,1/2,1/2,1/2). The oracle changes it to (1/2,1/2,−1/2,1/2), because 10 is the third label. The mean is (1/2+1/2−1/2+1/2)/4=1/4. Diffusion gives 2(1/4)−1/2=0 at the three unmarked labels and 2(1/4)−(−1/2)=1 at 10. The output is exactly |10⟩.

### 10: Sixteen-label stopping

θ=arcsin√(1/16)=arcsin(1/4)≈0.252680255 radians. κ=π/(4θ)−1/2≈2.6083, so k=3. The success is sin²(7θ)≈0.96131897, about 96.13%. There are three phase queries plus one verification query, totaling four. The bound 1−1/16=93.75% is satisfied but is not the exact achieved value.

### 11: Quarter marked

θ=arcsin(1/2)=30°. At k=0, the angle is 30° and success is 1/4. At k=1, it is 90° and success is 1. At k=2, it is 150° and success returns to 1/4. The second round overshoots the first peak.

### 12: Random stopping

θ=arcsin(0.1). The three successes are 0.01,0.087616,0.2305536256. Their average is 0.1093898752, about 10.94%. The threshold is 1/[2√(0.01·0.99)]≈5.02519, so M=3 is below threshold and M=6 is sufficient. The lemma does not say every smaller M fails; it gives a sufficient condition.

### 13: Nonuniform amplification

Good weight is (√3/4)²+(1/4)²=3/16+1/16=1/4. Divide the good component by 1/2 to get g=(√3/2)|1⟩+(1/2)|2⟩. Divide the bad component by √3/2 to get b=(1/√3)|0⟩+√(2/3)|3⟩. One round takes θ=30° to 90°, so the final state is g. The four probabilities in label order are 0,3/4,1/4,0.

### 14: Query effect

The norm change is 2√(1/25)=2/5. With four equal weights 1/4, the square-root sum is 4·(1/2)=2. Squared weights and amplitude norms must not be interchanged.

### 15: Small success probability

Independent checked trials take an expected 1/p=10,000 preparations. Coherent amplification has θ=arcsin0.01≈0.01000017 and κ≈78.0385, giving a rounded count k=78, approximately (π/4)/√p. Each round requires one A, one A†, and a coherent phase checker; initial preparation adds one A. It is not correct to compare 78 single A calls with 10,000 classical trials without describing these resources.

### 16: Fixed-budget failure

At N=2²⁰,k=804, one mark gives success about 0.999999757. Four marks make θ roughly twice as large, so the same final angle is almost π and success is about 9.75×10⁻⁷. More solutions change the rotation speed, not merely the height of a fixed probability curve.

### 17: Verification access

No. The verifier is a bit-oracle or other actual checker call, which must be available. The lecture constructs its phase query from that bit oracle. An arbitrary uncontrolled phase oracle does not automatically supply the reverse conversion; complement functions differ only globally in that representation.

### 18: No result versus no solution

A finite random search can miss a solution. A failure observation is not a certainty proof of absence. A decision algorithm needs a specified error guarantee and stopping rule. The repeat-until-success adaptive procedure assumes a positive solution count and need not halt at t=0.

### 19: Global versus controlled sign

The constructed operation is C=−Z_OR. Using C instead of Z_OR without a control multiplies the whole register state by −1 for each use, leaving final probabilities unchanged. In controlled use the sign may apply only to the control-1 branch, becoming relative to the control-0 branch. Then it cannot simply be discarded.

### 20: Queries and runtime

A checker may require many elementary gates, ancillas, or error-correction resources. Diffusion also has a gate cost. Physical gate durations and noise matter. Counting oracle invocations abstracts those details; it does not assign a duration of one second or one elementary gate to a query.

### 21–24: Multiple choice

21. **B.** θ=π/4, so each angle (2k+1)π/4 has squared sine 1/2.
22. **B.** The amplitudes sum to 1, and there are four of them, so the mean is 1/4.
23. **B.** Right to left: sign-check good outputs, apply A†, reflect about zero, then apply A.
24. **A.** It is a necessary lower bound with a loose constant. It neither constructs an algorithm at that T nor measures runtime in seconds.

### 25: Random-k derivation

Average sin²((2k+1)θ) over k=0,…,M−1. Replace sin²z with (1−cos2z)/2 to obtain 1/2−(1/(2M))∑cos((4k+2)θ). Rewrite each cosine as [sin(4(k+1)θ)−sin(4kθ)]/(2sin2θ). Summing cancels all interior sine terms, leaving sin4Mθ/(2sin2θ). Multiply denominators to get 1/2−sin4Mθ/(4Msin2θ). The first 2 came from squaring the sine; the second came from the sine-difference identity. If Msin2θ≥1, the subtracted term is at most 1/4, proving average success at least 1/4.

### 26: BBBV in five steps

1. Correct YES/NO answers require probability gap at least 1/3, while the gap is at most 2D_i(T), so D_i(T)≥1/6.
2. The marked oracle reverses the address-i, answer-|−⟩ component, whose squared weight is m_i(k); its change norm is 2√m_i(k).
3. The triangle inequality through the intermediate O_iφ(k) gives D_i(k+1)≤D_i(k)+2√m_i(k), hence D_i(T)≤2∑_k√m_i(k).
4. The same normalized empty-run state gives ∑_im_i(k)≤1, so Cauchy–Schwarz gives ∑_i√m_i(k)≤√N.
5. Summing yields N/6≤∑_iD_i(T)≤2T√N, hence T≥√N/12; final output verification converts the result into the corresponding search lower bound.

### 27: Gate-set correction

CZ acts on two qubits and contributes a phase conditioned on that pair being 11. Repeating these diagonal commuting gates combines pairwise phases. It does not produce a phase conditioned jointly on three bits being 111. A multi-controlled Z decomposition needs additional gate types from a suitable universal set, often with helper workspace and compute/uncompute. The notes' O(n) extra-gate cost assumes such resources.

[Return to the questions](practice_questions.md) · [Return to the main notes](../notes/lecture-notes.md)
