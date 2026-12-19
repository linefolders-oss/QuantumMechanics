# Quantum Search + Estimation — Part B

## 1. Introduction

In Part A, the professor built two operations: a phase oracle that changes the sign of marked amplitudes, and diffusion that reflects a state about the original uniform state. Part B explains why putting these operations together helps us find a marked candidate.

The central question is: **how can a sign change, which does not immediately change a measurement probability, become a useful search algorithm?** We will answer it with a two-dimensional picture and then with ordinary amplitude arithmetic.

This pack follows the supplied **Part B transcript in its teaching order**. It includes the opening counterexamples, the questions about preparing the good state, the discussion about finding every marked answer, the three marked-fraction exercises, the integer stopping rule, gate counts, and the final amplitude calculations. Classroom administration and repeated invitations for questions are omitted; the mathematical questions are retained.

The corresponding Part B PDF has 133 file pages because it includes progressive reveals and handwritten working. Most of this lecture uses PDF pages 60–133. Its opening recap refers to earlier construction slides. The Part C PDF was also reviewed as context, but its later algorithms are **not presented as if they were taught in this transcript**. They are named only where the professor announces them as future work.

You do not need to remember all of Part A to start: the next section reviews the required notation. The pack contains its own prerequisite animations, so it can be used separately from earlier downloads.

### Recommended study path

1. Review amplitudes, inner products, and reflections.
2. Work through the counterexample showing why the invariant-plane condition matters.
3. Follow the good–bad grouping and the two reflection steps.
4. Verify the matrix multiplication.
5. Try the quarter-marked, half-marked, and dense examples.
6. Derive the stopping count and check the resources.
7. Recalculate the four- and sixteen-candidate examples by amplitude means.

All HTML learning tools work offline. Follow the links beside the relevant topic. Optional embedded previews are included for Markdown readers that permit local frames; the standalone links remain usable when frames are blocked. The SVG diagrams are local vector images and remain clear when zoomed.

### Notation used throughout

We write |g⟩ for the professor's |A⟩, the uniform good/marked group state, and |b⟩ for |B⟩, the uniform bad/unmarked group state. The starting uniform state is |v⟩. Lowercase n counts candidate-register qubits; uppercase N=2ⁿ counts candidate labels. The number of marked labels is t.

The diagrams show coordinates in state-vector space, not paths followed by a particle or positions on a Bloch sphere. The motion between discrete gate endpoints is an illustration of the transformation.

## 2. Prerequisite Concepts

### 2.1 Bits, labels, and the difference between n and N

A bit has value 0 or 1. A string of two bits has four possible values: 00, 01, 10, 11. A string of three bits has eight possibilities.

Every additional bit doubles the number of labels. Therefore:

$$N=2^n.$$

Here **n** is the number of bits or qubits in the candidate register, and **N** is the number of possible candidate labels. For example, n=4 gives N=16. Never interchange these quantities: a cost proportional to N is exponential in n.

We use the basis order 00, 01, 10, 11 for two qubits. The left bit is the first bit in a written label. A decimal label such as 3 means binary 11 when the register contains two qubits.

### 2.2 Vectors and ket notation

A vector is an ordered list of numbers. A ket is simply a way to name a column vector:

$$|0\rangle=\begin{pmatrix}1\\0\end{pmatrix},\qquad
|1\rangle=\begin{pmatrix}0\\1\end{pmatrix}.$$

For example:

$$|\psi\rangle=\frac35|0\rangle+\frac45|1\rangle
=\begin{pmatrix}3/5\\4/5\end{pmatrix}.$$

The first entry belongs to label 0; the second belongs to label 1. The notation is useful because it keeps the labels visible even when a register has many entries.

For two qubits:

$$|00\rangle=\begin{pmatrix}1\\0\\0\\0\end{pmatrix},\quad
|01\rangle=\begin{pmatrix}0\\1\\0\\0\end{pmatrix},\quad
|10\rangle=\begin{pmatrix}0\\0\\1\\0\end{pmatrix},\quad
|11\rangle=\begin{pmatrix}0\\0\\0\\1\end{pmatrix}.$$

These are **basis vectors**: each picks out one coordinate. A general two-qubit vector is a combination of these four vectors.

### 2.3 Amplitudes, complex numbers, and normalization

An amplitude is the coefficient of a basis vector. It can be a complex number. A complex number has the form z=a+bi, where i²=−1. Its conjugate is z*=a−bi. The squared magnitude is:

$$|z|^2=z^*z=(a-bi)(a+bi)
=a^2+abi-abi-b^2i^2=a^2+b^2.$$

The middle terms cancel, and −b²i² becomes +b² because i²=−1.

For a normalized state:

$$|\psi\rangle=\sum_x\alpha_x|x\rangle,\qquad
\sum_x|\alpha_x|^2=1.$$

The sum symbol means “add one term for every label x.” Normalization says the total probability is 1. The amplitudes themselves do not generally add to 1.

If we measure in the computational basis, the probability of label x is:

$$P(x)=|\alpha_x|^2.$$

For the state (3/5,4/5), P(0)=9/25 and P(1)=16/25. Adding gives 25/25=1. A negative amplitude also produces a nonnegative probability: |−1/2|²=1/4.

**Measurement** means carrying out an experiment that returns a classical label. A single measurement returns one label, not a list of all amplitudes. To estimate probabilities experimentally, repeatedly prepare a fresh copy of the state and measure it.

### 2.4 Bras and inner products

To make a bra from a ket, transpose the column into a row and conjugate its entries. This is the **conjugate transpose**, written †:

$$|u\rangle=\begin{pmatrix}a\\b\end{pmatrix}
\quad\Longrightarrow\quad
\langle u|=\begin{pmatrix}a^*&b^*\end{pmatrix}.$$

For |v⟩=(c,d), multiply the row by the column:

$$\langle u|v\rangle=a^*c+b^*d.$$

The inner product combines matching coordinates. It tells us about overlap and projection. A vector's squared length is ⟨u|u⟩=|a|²+|b|².

For a complex example, take |u⟩=(1,i)/√2. Then:

$$\langle u|=\frac1{\sqrt2}(1,-i),$$

$$\langle u|u\rangle
=\frac12[1\cdot1+(-i)i]
=\frac12(1-i^2)=\frac12(1+1)=1.$$

Without conjugation, one would incorrectly obtain (1+i²)/2=0. That is why the conjugate matters.

Two vectors are **orthogonal** when their inner product is zero. For computational basis states, ⟨x|y⟩ is 1 if the labels match and 0 otherwise. For example, ⟨00|10⟩=0 because the 1 entries occupy different coordinates.

### 2.5 Matrices, outer products, and reversible gates

A matrix transforms a column vector. Compute each output entry by multiplying a matrix row by the whole input column:

$$\begin{pmatrix}a&b\\c&d\end{pmatrix}
\begin{pmatrix}r\\s\end{pmatrix}
=\begin{pmatrix}ar+bs\\cr+ds\end{pmatrix}.$$

The **outer product** has the opposite order from the inner product: a column times a row gives a matrix. For real entries:

$$|u\rangle\langle u|
=\begin{pmatrix}r\\s\end{pmatrix}(r\;s)
=\begin{pmatrix}r^2&rs\\sr&s^2\end{pmatrix}.$$

With complex entries, conjugate the row entries. If u is a unit vector, this matrix is a projector: acting on ψ gives u⟨u|ψ⟩, the component along u.

The identity I leaves every vector unchanged. A unitary U satisfies U†U=I. Consequently U† reverses U and lengths are preserved. In the ideal, closed quantum circuits used here, gates are unitary. Measurement and general noisy processes require a broader description; they are not all reversible gates.

### 2.6 The X, Z, and H gates

$$X=\begin{pmatrix}0&1\\1&0\end{pmatrix},\quad
Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\quad
H=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}.$$

X swaps the two entries. Therefore X|0⟩=|1⟩ and X|1⟩=|0⟩. Z keeps the first entry and negates the second: Z(a,b)=(a,−b). A sign flip is different from a bit flip.

To compute H|0⟩, multiply its rows by (1,0):

$$H|0\rangle=\frac1{\sqrt2}
\begin{pmatrix}1\cdot1+1\cdot0\\1\cdot1+(-1)\cdot0\end{pmatrix}
=\frac{|0\rangle+|1\rangle}{\sqrt2}=|+\rangle.$$

Likewise:

$$H|1\rangle=\frac1{\sqrt2}
\begin{pmatrix}1\cdot0+1\cdot1\\1\cdot0+(-1)\cdot1\end{pmatrix}
=\frac{|0\rangle-|1\rangle}{\sqrt2}=|-\rangle.$$

H reverses itself. Indeed:

$$H^2=\frac12
\begin{pmatrix}1+1&1-1\\1-1&1+1\end{pmatrix}=I.$$

### 2.7 Tensor products and a uniform state

The tensor product combines registers. If a single-qubit column is (a,b) and another is (c,d), then:

$$\begin{pmatrix}a\\b\end{pmatrix}\otimes
\begin{pmatrix}c\\d\end{pmatrix}
=\begin{pmatrix}ac\\ad\\bc\\bd\end{pmatrix}.$$

For two plus states, every entry is (1/√2)(1/√2)=1/2:

$$|+\rangle\otimes|+\rangle
=\frac12(|00\rangle+|01\rangle+|10\rangle+|11\rangle).$$

Applying H to each of n initially zero qubits gives:

$$|v\rangle=H^{\otimes n}|0^n\rangle
=\frac1{\sqrt N}\sum_{x=0}^{N-1}|x\rangle.$$

The symbol ⊗n means one H on each qubit. These H gates act on different qubits and can be applied in parallel; it does not mean repeatedly applying H to one qubit. There are N amplitudes, each 1/√N, so the total probability is N(1/N)=1.

### 2.8 Global phase versus relative phase

Multiplying an entire state by a number of magnitude 1, such as −1, changes its **global phase**. It does not change its physical predictions. Multiplying only some terms changes **relative phase**, which can affect later interference.

For example, (|0⟩+|1⟩)/√2 and its negative represent the same physical state. But (|0⟩+|1⟩)/√2 and (|0⟩−|1⟩)/√2 are different states. They have the same immediate Z-basis probabilities, yet H maps the first to |0⟩ and the second to |1⟩.

**Analogy:** a shared change of reference affects all terms together; a relative change affects how terms combine. Do not confuse a negative amplitude with a negative probability.

### 2.9 Trigonometry and growth rates

For a unit arrow making angle θ above a horizontal axis, its horizontal coordinate is cos θ and vertical coordinate is sin θ. Thus sin²θ+cos²θ=1. Angles in proofs use radians: π radians=180°, π/2=90°, and π/6=30°.

For a small angle measured in radians, sin θ≈θ. We will label every use of this approximation; exact formulas use θ=arcsin√p.

O(g) describes an asymptotic upper bound up to a fixed multiplicative constant. Ω(g) is a lower bound, and Θ(g) means both. A constant success probability means a positive target independent of N, such as 2/3. It does not mean certainty.

If a method uses √N queries instead of N, its query improvement is quadratic. For N=10,000, these scales are 100 and 10,000. When N=2ⁿ, √N=2^(n/2), which is still exponential in n.

**Check Your Understanding — P**

1. Four qubits represent how many candidate labels? What is each uniform amplitude?
2. Why do amplitudes 1/2 and −1/2 give the same immediate probability?
3. Find ⟨u|u⟩ for |u⟩=(1,i)/√2, including the conjugation step.

[Answers to all checks](../practice/answers.md)

## 3. Main Lecture Content

### 3.1 Recap: what the two operations actually do

**Source:** transcript lines 1–38; Part B PDF pages 23–59 provide the earlier constructions.

We have a fixed yes/no checker f. A label x is **marked** when f(x)=1 and **unmarked** when f(x)=0. The function is fixed: random measurements do not change which labels are marked.

The bit oracle keeps the candidate label and XORs f(x) into an answer bit:

$$O_f|x\rangle|c\rangle=|x\rangle|c\oplus f(x)\rangle.$$

Preparing the answer bit in |−⟩ turns this into the phase action:

$$O_f|x\rangle|-\rangle=(-1)^{f(x)}|x\rangle|-\rangle.$$

Thus the effective phase oracle is Z_f|x⟩=(−1)^f(x)|x⟩. On a uniform state with N=4 and only label 3 marked:

$$\frac12(1,1,1,1)^T\longmapsto\frac12(1,1,1,-1)^T.$$

Every label still has probability 1/4. Changing a sign is not the same as doubling success.

The second operation is:

$$D=2|v\rangle\langle v|-I,\qquad
|v\rangle=\frac1{\sqrt N}\sum_x|x\rangle.$$

It keeps the component parallel to v and negates the entire orthogonal component. It reflects about the **original reference state v**, not about whichever state happens to be current.

Write Hₙ=H^⊗n. Since v=Hₙ|0ⁿ⟩ and Hₙ²=I:

$$D=2H_n|0^n\rangle\langle0^n|H_n-H_nIH_n$$
$$=H_n(2|0^n\rangle\langle0^n|-I)H_n
=H_nZ_{\mathrm{OR}}H_n.$$

The rightmost operator acts first. The zero-state reflection Z_OR keeps 0ⁿ and changes the sign of every other basis label. The familiar X–multi-controlled-Z–X construction implements −Z_OR, differing by a global minus in this uncontrolled use.

![Zero-state reflection construction](../images/zero-state-reflection.svg)

[Open the phase-kickback refresher](../animations/phase-kickback.html). Step through the helper preparation, one query, and cleanup. Observe that candidate signs change but their immediate probabilities do not.

<details>
<summary>Optional embedded preview</summary>

<iframe src="../animations/phase-kickback.html" title="phase-kickback refresher" width="100%" height="1100" style="border:0;" loading="lazy"></iframe>

</details>

[Open the diffusion-circuit refresher](../animations/diffusion-circuit.html). Try 000 and 101 to compare the implemented sign with ideal Z_OR.

<details>
<summary>Optional embedded preview</summary>

<iframe src="../animations/diffusion-circuit.html" title="diffusion-circuit refresher" width="100%" height="1100" style="border:0;" loading="lazy"></iframe>

</details>

**A cost distinction:** diffusion has an efficient fixed circuit under suitable gate-set and workspace assumptions. A problem-specific oracle is supplied in the query model. It is not generally an O(n)-gate circuit merely because a query is counted as one use. We will separate these costs later.

**Check Your Understanding — B1**

1. Which amplitudes change under Z_f, and which probabilities change immediately?
2. What is the fixed reference direction for D?
3. Does calling an oracle “one query” mean it uses one elementary gate?

### 3.2 The important trap: a phase oracle is not always a rank-one bad-state reflection

**Source:** transcript lines 39–143; Part B PDF pages 60–62 and their annotations.

The professor asks whether the phase oracle is a reflection about the uniform unmarked vector. It is tempting to answer yes for every state. The opening discussion shows why that answer needs a condition.

#### Start with the general reflection rule

For a normalized reference u, write:

$$a=\langle u|\psi\rangle,\qquad
|w\rangle=|\psi\rangle-a|u\rangle.$$

Then ⟨u|w⟩=⟨u|ψ⟩−a⟨u|u⟩=a−a=0. The rank-one reflection:

$$R_u=2|u\rangle\langle u|-I$$

maps a|u⟩+|w⟩ to a|u⟩−|w⟩. It reverses **every** direction orthogonal to that single reference vector.

![Along-reference and perpendicular components](../images/reflection-decomposition.svg)

[Open the projection and reflection refresher](../animations/vector-reflection.html). Inspect a·u and w separately before reversing w.

<details>
<summary>Optional embedded preview</summary>

<iframe src="../animations/vector-reflection.html" title="projection and reflection refresher" width="100%" height="1100" style="border:0;" loading="lazy"></iframe>

</details>

#### Distinct supports make the group vectors orthogonal

Suppose only label 2 is marked among 0,1,2,3. Define:

$$|g\rangle=|2\rangle,\qquad
|b\rangle=\frac{|0\rangle+|1\rangle+|3\rangle}{\sqrt3}.$$

No basis label occurs in both sums. Therefore:

$$\langle b|g\rangle=
\frac{\langle0|2\rangle+\langle1|2\rangle+\langle3|2\rangle}{\sqrt3}=0.$$

Orthogonality of these two vectors is true. It does **not** imply that every possible ψ is a combination of these two particular vectors. Two independent directions do not span a four-dimensional space.

#### Work the professor's nonuniform counterexample

The first clearly specified example is:

$$|\psi\rangle=\frac14|0\rangle+\frac13|1\rangle
+\frac14|2\rangle+d|3\rangle,$$
$$d=\sqrt{1-\frac1{16}-\frac19-\frac1{16}}
=\sqrt{1-\frac18-\frac19}
=\sqrt{\frac{72-9-8}{72}}
=\sqrt{\frac{55}{72}}.$$

Check normalization: 1/16+1/9+1/16+55/72=17/72+55/72=1. Numerically d≈0.8740073735.

Try projecting this state onto the uniform bad vector:

$$a=\langle b|\psi\rangle
=\frac1{\sqrt3}\left(\frac14+\frac13+d\right).$$

Let μ=(1/4+1/3+d)/3. Multiplying a by b gives:

$$a|b\rangle=\mu|0\rangle+\mu|1\rangle+0|2\rangle+\mu|3\rangle,$$

with μ≈0.4857802356. Subtract this projection:

$$|w\rangle=(\tfrac14-\mu)|0\rangle
+(\tfrac13-\mu)|1\rangle+\tfrac14|2\rangle+(d-\mu)|3\rangle.$$

Its bad-coordinate entries add to (1/4+1/3+d)−3μ=0, so w is orthogonal to b. But it still has nonzero entries on **unmarked** labels 0,1,3. Orthogonal to a uniform vector does not mean supported only on the marked labels.

Now compare the two operations. The true phase oracle changes only label 2:

$$Z_f|\psi\rangle=(\tfrac14,\tfrac13,-\tfrac14,d)^T.$$

Reflection about b instead gives 2ab−ψ:

$$R_b|\psi\rangle=(2\mu-\tfrac14,\;2\mu-\tfrac13,\;-\tfrac14,\;2\mu-d)^T.$$

| Output coordinate | Z_fψ | R_bψ |
|---|---:|---:|
| 0, unmarked | 0.250000 | 0.721560 |
| 1, unmarked | 0.333333 | 0.638227 |
| 2, marked | −0.250000 | −0.250000 |
| 3, unmarked | 0.874007 | 0.097553 |

They are different. The phase oracle keeps all unmarked components; the rank-one R_b flips bad-sector variations that are orthogonal to the uniform b vector.

#### What statement remains true in the full space?

Let Π_g=∑_(x marked)|x⟩⟨x| project onto the entire marked subspace. Then:

$$Z_f=I-2\Pi_g.$$

It keeps the whole unmarked subspace and negates the whole marked subspace. In this broader subspace sense, it is always a reflection. The restricted claim that can fail is **“it equals reflection about the one uniform bad vector b on every possible input.”**

On the two-dimensional span of g and b, however, Z_f(α|g⟩+β|b⟩)=−α|g⟩+β|b⟩, which is exactly reflection about the b axis.

**Analogy:** an entire floor is different from one line drawn on that floor. Keeping the whole floor fixed is a different transformation from keeping just that line fixed and reversing everything perpendicular to the line.

**Check Your Understanding — B2**

1. Why can w be orthogonal to uniform b while still containing unmarked coordinates?
2. In the counterexample, why does Z_f keep coordinate 0 while R_b changes it?
3. What extra restriction makes the “bad-axis reflection” description valid?

### 3.3 Testing the classroom examples: does the state lie in the plane?

**Source:** transcript lines 144–199; Part B PDF page 62 annotations.

Now let only label 3 be marked. Then:

$$|g\rangle=|3\rangle,\qquad
|b\rangle=\frac{|0\rangle+|1\rangle+|2\rangle}{\sqrt3}.$$

A vector in their span has coordinates:

$$a|g\rangle+c|b\rangle=
\left(\frac c{\sqrt3},\frac c{\sqrt3},\frac c{\sqrt3},a\right)^T.$$

The first three amplitudes must be identical. This is a quick membership test; they may share a negative or complex value, but they must share the **same amplitude**, not merely the same probability.

#### Example 1: a missing bad label breaks the condition

Take ψ=(|0⟩+|1⟩+|3⟩)/√3. Its coordinate 2 is zero, while coordinates 0 and 1 are 1/√3. No common c can produce all three bad entries. Hence it is outside this fixed plane.

Compute its projection coefficient onto b:

$$\langle b|\psi\rangle=\frac13(1+1+0)=\frac23.$$

The rank-one reflection gives bad coordinates:

$$2\left(\frac23\right)\frac1{\sqrt3}-\frac1{\sqrt3}
=\frac1{3\sqrt3}\quad\text{at labels 0 and 1},$$

$$2\left(\frac23\right)\frac1{\sqrt3}-0
=\frac4{3\sqrt3}\quad\text{at label 2}.$$

Its marked coordinate becomes −1/√3. In contrast Z_fψ keeps the first three original entries and only negates the marked one. The outputs disagree again.

#### Example 2: the entire uniform bad state works

If ψ=b, it is in the plane with good coefficient 0 and bad coefficient 1. Z_f does nothing because every component is unmarked. R_b also does nothing because b is its fixed reference vector. Zero good amplitude is allowed in the plane, though it is not the uniform starting state for a positive-solution Grover run.

#### Example 3: a normalized unequal mixture of the two group states works

Take the clearly normalized teaching example:

$$|\psi\rangle=\frac13(|0\rangle+|1\rangle+|2\rangle)
+\sqrt{\frac23}|3\rangle.$$

The norm is 3(1/3)²+2/3=1/3+2/3=1. Its group decomposition is:

$$|\psi\rangle=\sqrt{\frac23}|g\rangle+\frac1{\sqrt3}|b\rangle,$$

because (1/√3)(1/√3)=1/3 for each bad label. The overall state is not uniform, but its amplitudes **within each group** are uniform. It lies in the plane, so Z_f and R_b agree on it.

#### A source ambiguity we should not silently guess away

The later spoken/handwritten coefficients mix references to 1/√6 and √(2/3). If those are taken as three bad amplitudes 1/√6 plus a good amplitude √(2/3), their norm squared is 3/6+2/3=7/6, not 1. The exact intended numerical combination is therefore uncertain.

Two valid repairs are possible: keeping the good coefficient √(2/3) gives each bad amplitude 1/3, as above; keeping each bad amplitude 1/√6 requires good amplitude 1/√2. Both demonstrate the same plane condition. These repairs are labelled teaching examples, not a claim about which coefficient the professor intended.

[Open the phase-oracle versus reflection explorer](../animations/phase-oracle-vs-reflection.html). Compare the weighted counterexample, the missing-label case, the uniform bad state, and both normalized repairs. Read the four output amplitudes rather than relying on a slogan about reflections.

<details>
<summary>Optional embedded preview</summary>

<iframe src="../animations/phase-oracle-vs-reflection.html" title="phase-oracle versus reflection explorer" width="100%" height="1100" style="border:0;" loading="lazy"></iframe>

</details>

**Important takeaway:** uniformity within each group is what defines this particular Grover plane. Uniformity over all N labels is only one starting point in it.

**Check Your Understanding — B3**

1. With only label 3 marked, does (1/2,1/2,0,1/√2) lie in the fixed uniform good–bad plane?
2. If each of three bad amplitudes is 1/√6, what positive good amplitude makes the state normalized?


### 3.4 Defining the good and bad group states

**Source:** transcript lines 200–322; Part B PDF pages 64–67.

We have N coordinates, but Grover's uniform start lets us collect them into just two directions. Assume 0<t<N. Define:

$$|g\rangle=\frac1{\sqrt t}\sum_{x\in\mathcal M}|x\rangle,
\qquad
|b\rangle=\frac1{\sqrt{N-t}}\sum_{x\notin\mathcal M}|x\rangle.$$

The slides call these |A⟩ and |B⟩. We use g and b to avoid confusing the good state with the algorithm A introduced later. They are normalized uniform superpositions **within** the good and bad groups.

For N=4 with only 11 marked:

$$|g\rangle=|11\rangle,\qquad
|b\rangle=\frac{|00\rangle+|01\rangle+|10\rangle}{\sqrt3}.$$

Their supports are disjoint: no basis label belongs to both groups. Thus every cross term in ⟨g|b⟩ vanishes and ⟨g|b⟩=0. For the good norm, only the t matching terms survive:

$$\langle g|g\rangle=\frac1t
\sum_{x,y\in\mathcal M}\langle y|x\rangle
=\frac tt=1.$$

The same calculation gives ⟨b|b⟩=1.

Split the uniform sum into its marked and unmarked parts:

$$|v\rangle=\frac1{\sqrt N}\sum_{x\in\mathcal M}|x\rangle
+\frac1{\sqrt N}\sum_{x\notin\mathcal M}|x\rangle$$

$$=\sqrt{\frac tN}|g\rangle
+\sqrt{\frac{N-t}{N}}|b\rangle.$$

For example, √(t/N)(1/√t)=1/√N, which recovers the original amplitude of each marked label. This is why the group coefficient contains a square root.

Let θ be the angle with:

$$\sin\theta=\sqrt{t/N},\qquad
\cos\theta=\sqrt{1-t/N},\qquad0<\theta<\pi/2.$$

Then:

$$|v\rangle=\sin\theta|g\rangle+\cos\theta|b\rangle.$$

The total probability of the good group is sin²θ=t/N. It is not the probability of one particular good label when t>1.

**Why a plane is enough:** Z_f keeps the bad group and negates the good group. D reflects about v, which already lies in their span. Therefore neither operation sends a vector in this plane outside it. Starting at v, every iteration remains in the same good–bad plane.

In the full space, Z_f=I−2Π_g, where Π_g projects onto **all marked basis states**. It is not generally the rank-one operator 2|b⟩⟨b|−I on the whole N-dimensional space. It acts like a reflection about the b axis **within the two-dimensional invariant plane**. That restriction is essential.

If t=N, every candidate is good and a direct sample succeeds. If t=0, no solution exists and the initial promise fails. These cases do not require defining an empty group's normalized vector.

![The good–bad plane](../images/good-bad-plane.svg)

#### Are we actually preparing |g⟩ and |b⟩?

These group states are mathematical definitions, not extra preparations performed at the start. We can prepare v without knowing any marked label: apply H to each initially zero qubit. Knowing t gives the initial angle but does not reveal which x is good. If we could directly prepare g for free, measurement would already solve the search problem.

Changing the group coefficient changes every amplitude inside that group by the same factor. The good and bad group vectors themselves remain fixed throughout this standard algorithm. Conservation concerns the sum of squared magnitudes, not the sum of amplitudes.

[Open the good–bad grouping explorer](../animations/good-bad-grouping.html). Change which labels are marked and inspect normalization, orthogonality, and the expansion back into individual coordinates.

<details>
<summary>Optional embedded preview</summary>

<iframe src="../animations/good-bad-grouping.html" title="good–bad grouping explorer" width="100%" height="1100" style="border:0;" loading="lazy"></iframe>

</details>

**Check Your Understanding — B4**

1. For N=8 and t=2, find the coefficients of g and b in v.
2. Why does the good-group amplitude differ from each individual marked amplitude?


### 3.5 One complete round and the next: θ, 3θ, 5θ

**Source:** transcript lines 323–491; Part B PDF pages 68–73.

The vertical axis is g; the horizontal axis is b. Therefore coordinates are ordered **(bad coefficient, good coefficient)**. The starting vector has coordinates (cos θ,sin θ) and makes angle θ above the bad axis.

One Grover iteration is:

$$G=DZ_f.$$

Z_f acts first. It changes (cos θ,sin θ) to (cos θ,−sin θ), a reflection through the horizontal bad axis. Its angle becomes −θ.

Next, D reflects about the original starting direction v at angle θ. The incoming arrow at −θ is 2θ below this mirror. Its reflected image is 2θ above the mirror, at θ+2θ=3θ.

The net change is from θ to 3θ, a rotation by 2θ. The good probability changes from sin²θ to sin²3θ. It increases on the initial approach to the first peak; it does not increase indefinitely.

#### Why the second round reaches 5θ

After the first round, the state is at angle 3θ above the bad axis. The next oracle reflects it to −3θ. The fixed mirror v is still at +θ, so the incoming arrow is now 4θ below that mirror. Diffusion places it 4θ above the mirror, at θ+4θ=5θ.

The change between completed rounds is 5θ−3θ=2θ. It is not a multiplication of every angle by three. The first round happens to map θ to 3θ because θ was the starting angle. The general angle map is φ→−φ→2θ+φ.

**Why exactly 2θ?** The two fixed mirror axes are θ apart. Composing their reflections adds twice that separation to the current angle, wherever that arrow lies in the invariant plane. The state remains a combination of the same g and b; only the coefficients change.

**Check Your Understanding — B5**

1. Starting at θ, what angles occur after the oracle and after diffusion?
2. Starting the second round at 3θ, why is the final angle 5θ rather than 9θ?
3. Is the reference direction for diffusion replaced by the current state after each round?


### 3.6 The matrix calculation and the state after k rounds

**Source:** transcript lines 492–530; Part B PDF pages 74–92. The slides include the rotation-composition derivation that the professor passes over verbally.

[Open the two-reflections and matrix lab](../animations/two-reflections-matrices.html). Step through each row–column product. Compare the correct order with the reversed order.

<details>
<summary>Optional embedded preview</summary>

<iframe src="../animations/two-reflections-matrices.html" title="two-reflections and matrix lab" width="100%" height="1100" style="border:0;" loading="lazy"></iframe>

</details>

#### Checking the matrices entry by entry

In the ordered basis (b,g):

$$Z_f\big|_{\text{plane}}=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.$$

Write v=(c,s) with c=cos θ and s=sin θ. The diffusion matrix is:

$$D\big|_{\text{plane}}
=2\begin{pmatrix}c^2&cs\\cs&s^2\end{pmatrix}-I
=\begin{pmatrix}2c^2-1&2cs\\2cs&2s^2-1\end{pmatrix}.$$

Use the identities 2cos²θ−1=cos2θ, 2sinθcosθ=sin2θ, and 2sin²θ−1=−cos2θ:

$$D\big|_{\text{plane}}=
\begin{pmatrix}\cos2\theta&\sin2\theta\\
\sin2\theta&-\cos2\theta\end{pmatrix}.$$

Now multiply D by Z_f. For the four entries:

$$G_{11}=\cos2\theta\cdot1+\sin2\theta\cdot0=\cos2\theta,$$
$$G_{12}=\cos2\theta\cdot0+\sin2\theta\cdot(-1)=-\sin2\theta,$$
$$G_{21}=\sin2\theta\cdot1+(-\cos2\theta)\cdot0=\sin2\theta,$$
$$G_{22}=\sin2\theta\cdot0+(-\cos2\theta)(-1)=\cos2\theta.$$

Hence:

$$G\big|_{\text{plane}}=
\begin{pmatrix}\cos2\theta&-\sin2\theta\\
\sin2\theta&\cos2\theta\end{pmatrix}=R(2\theta).$$

This is a rotation matrix. To see why repeated rotations add their angles, multiply R(α)R(β). The top-left entry is cosαcosβ−sinαsinβ=cos(α+β). The top-right is −cosαsinβ−sinαcosβ=−sin(α+β). The bottom-left is sinαcosβ+cosαsinβ=sin(α+β). The bottom-right is −sinαsinβ+cosαcosβ=cos(α+β). Thus R(α)R(β)=R(α+β).

After k iterations, the rotation is R(2kθ). Acting on the initial coordinates:

$$\begin{pmatrix}\cos2k\theta&-\sin2k\theta\\
\sin2k\theta&\cos2k\theta\end{pmatrix}
\begin{pmatrix}\cos\theta\\\sin\theta\end{pmatrix}
=\begin{pmatrix}
\cos2k\theta\cos\theta-\sin2k\theta\sin\theta\\
\sin2k\theta\cos\theta+\cos2k\theta\sin\theta
\end{pmatrix}$$

$$=\begin{pmatrix}\cos((2k+1)\theta)\\\sin((2k+1)\theta)\end{pmatrix}.$$

Returning to ket notation:

$$G^k|v\rangle=
\sin((2k+1)\theta)|g\rangle+
\cos((2k+1)\theta)|b\rangle.$$

Each good label has amplitude sin((2k+1)θ)/√t. Summing its probability over t labels gives:

$$P_k=t\frac{\sin^2((2k+1)\theta)}{t}
=\sin^2((2k+1)\theta).$$

[Open the Grover search animation](../animations/grover-search.html). Step through oracle and diffusion separately. The signed amplitude bars show all candidate amplitudes; the arrow shows the same state grouped into good and bad coordinates. The arrow between half-steps is a visual transition, not an additional gate.

<details>
<summary>Optional embedded preview</summary>

<iframe src="../animations/grover-search.html" title="the Grover search animation" width="100%" height="1100" style="border:0;" loading="lazy"></iframe>

</details>

**Common mistakes:** applying the matrices in the wrong order; measuring after every iteration; treating the mirror as the current arrow instead of the fixed starting direction v; confusing the good–bad plane with the Bloch sphere.

**Check Your Understanding — B6**

1. In ordered coordinates (bad,good), write the oracle and diffusion matrices.
2. Compute the first-row, second-column entry of DZ_f and identify the resulting rotation.
3. Why does applying this rotation k times produce angle (2k+1)θ from the initial state?

### 3.7 Applications and the question about finding every marked answer

**Source:** transcript lines 531–557.

The professor pauses to explain why a general search primitive is useful. He names future applications such as minimum finding and element distinctness, as well as a later discussion of an interaction-free-measurement thought experiment and quantum key exchange. These are motivations and announcements here, not worked algorithms in this lecture.

One student's question is especially important: **if there are several marked labels, will repeated measurements necessarily reveal all of them?** No. A successful Grover run returns one label. Repeated freshly prepared runs can return the same good label again.

For instance, if the final state is (|01⟩+|11⟩)/√2, the two good labels each have probability 1/2. Two fresh measurements can return 01 twice with probability (1/2)²=1/4. Two runs do not guarantee discovery of both labels.

The professor suggests excluding previously found answers in a new checker. Conceptually, if F is the set of already found labels, use a checker that accepts x only when f(x)=1 **and** x is not in F. This changes the remaining marked count, so the angle and stopping count also change. Constructing the revised coherent checker has a cost.

**Correction to the casual query-count remark:** finding every marked label is not generally the same O(√N)-query task as finding one. If t solutions are found sequentially and r remain, the individual search scales are O(√(N/r)). The repeated-search upper-bound sum is:

$$O\!\left(\sqrt{N/t}+\sqrt{N/(t-1)}+\cdots+\sqrt{N/1}\right),$$

in the regime where these searches and their counts are used. For growing t, this cannot simply be advertised as the cost of one search. Separately, writing t distinct output labels itself takes at least t output actions; output cost and query cost are different resources. The lecture does not develop or prove a complete enumeration algorithm.

The goal for the rest of Part B remains: **find any one marked label with high probability**.

**Check Your Understanding — B7**

1. If two labels are equally likely good outputs, what is the probability that two fresh successful runs both return the first label?
2. Why does excluding one previously found label change the stopping calculation?

### 3.8 One quarter marked: one round reaches the good axis

**Source:** transcript lines 558–589; Part B PDF pages 93–94.

Assume t=N/4. Start from the definition:

$$\sin\theta=\sqrt{t/N}
=\sqrt{(N/4)/N}=\sqrt{1/4}=1/2.$$

On the angle range 0≤θ≤π/2, this gives θ=π/6=30°. The initial state is:

$$|v\rangle=\frac12|g\rangle+\frac{\sqrt3}{2}|b\rangle.$$

The phase oracle sends the angle from +π/6 to −π/6. The fixed mirror v lies at +π/6, so the incoming arrow is π/3 below it. Reflection places it π/3 above that mirror:

$$\frac\pi6+\frac\pi3=\frac\pi6+\frac{2\pi}6
=\frac{3\pi}6=\frac\pi2.$$

Thus Gv=g. The success probability is sin²(π/2)=1. With N=16,t=4 this gives a superposition over four good labels, not four classical answers simultaneously. A measurement returns one of them.

![Quarter-marked angle sequence](../images/quarter-marked-angles.svg)

#### The classical comparison in the discussion

There are N−t=3N/4 unmarked labels. A classical procedure may query all of those before seeing a 1. If success means actually querying an accepted candidate, its worst-case count is N−t+1=3N/4+1.

If the exact positive count is promised and the task allows an **inferred** unqueried good label, after N−t zero responses every remaining label must be good. Then N−t queries suffice to identify a good label without checking that output. The transcript's “3N/4” statement uses this distinction loosely. Both are linear in N; neither is the one phase query used by the quantum round. Optional final quantum verification is one additional checker call.

**What to try:** in the Grover animation set N=16,t=4. Compare the initial success 1/4 with the state after one complete round. Then take a second round and notice that success falls again.

**Common mistake:** interpreting “one query is enough” as “one elementary gate” or “every marked label is read out.” Neither follows.

**Check Your Understanding — B8**

1. For N=64,t=16, find θ and success after one round.
2. With N=16,t=4, how many unmarked labels could a classical checker encounter before its first positive response?

### 3.9 Half marked: why the unmodified rounds stay at probability one half

**Source:** transcript lines 590–701; Part B PDF pages 95–96.

Now t=N/2:

$$\sin\theta=\sqrt{1/2}=1/\sqrt2,\qquad\theta=\pi/4=45^\circ.$$

The completed-round angles are:

$$\pi/4,\quad3\pi/4,\quad5\pi/4,\quad7\pi/4,\ldots$$

Their sines alternate among +1/√2 and −1/√2. Squaring removes the sign. Therefore:

$$P_k=\sin^2((2k+1)\pi/4)=1/2$$

for every integer k. More rounds of this fixed version do not improve the probability. A direct uniform sample already succeeds with probability 1/2.

**This is a statement about this iteration, not a proof that no modified quantum method can behave differently.** Two independent checked uniform samples already succeed at least once with probability 1−(1/2)²=3/4. The lecture's comparison concerns the probability within one unmodified coherent run.

#### The student's question about choosing a different mirror

The professor suggests changing the second reflection instead of always reflecting about v. Geometrically, reflection about a line at angle α sends an incoming angle β to 2α−β.

For the half-marked example, the first oracle produces angle −45°. If the second mirror could be placed at α=22.5°, the resulting angle would be:

$$2(22.5^\circ)-(-45^\circ)=45^\circ+45^\circ=90^\circ.$$

So the geometry can reach the good axis. But drawing a mirror at a desired angle is not the same as receiving its quantum circuit for free. The new reference vector is expressed in the good–bad basis, whose actual labels are unknown. A complete algorithm must specify how to implement the new reflection efficiently using the allowed resources. The professor explicitly leaves that construction for later discussion.

An exact-success variant may still return different marked labels on different runs. “Success with certainty” does not mean one fixed classical output.

Knowing t tells us the angle; it does not reveal the good labels. We therefore do not replace this gap by an invented one-step implementation or claim exact success for the unchanged Grover circuit.

[Open the two-reflections and matrix lab](../animations/two-reflections-matrices.html). First keep the standard mirror at θ. Then select the **illustrative custom mirror**, set the input angle to 45° and mirror to 22.5°, and inspect the geometry. The tool labels this as a mathematical mirror experiment, not a freely supplied search circuit.

**Check Your Understanding — B9**

1. Why does the sign of sin((2k+1)π/4) not affect the success probability?
2. Why is a known angle for a desired mirror insufficient to claim an efficient implementation?
3. What is the chance that two independent checked uniform samples find at least one good label when t=N/2?

### 3.10 More than half marked, and why “just apply X” is not the answer

**Source:** transcript lines 702–734; Part B PDF pages 97–99.

When t>N/2, a uniform candidate is good with probability t/N>1/2. Independent checked sampling is already useful: after r attempts the failure probability is (1−t/N)ʳ<2^(−r).

For t=3N/4, θ=60°. One standard Grover round gives angle 180°, and:

$$P_1=\sin^2(3\cdot60^\circ)=\sin^2(180^\circ)=0.$$

This is a striking example of overshoot: the initial success was 3/4, yet one standard round makes it zero. The formula remains correct; the choice of operation count is poor.

The professor answers a question about “flipping” good and bad. There are different operations that should not be conflated:

- X on a candidate qubit changes its bit label. For a general fixed f, changing labels does not ensure that a formerly bad candidate becomes good.
- Replacing the checker by 1−f changes which candidates count as solutions. Finding an old bad label does not solve the original problem.
- The phase oracle for 1−f is −Z_f. That is only a global sign difference in an uncontrolled phase call; it does not provide a new way to read out the original good answers.

For the dense case, the straightforward lesson is to use the already-large sampling probability instead of blindly repeating the fixed rotation.

**Check Your Understanding — B10**

1. For t=3N/4, compare success with zero rounds and with one round.
2. Why does applying an X gate to a candidate register not generally exchange the solution and nonsolution sets of f?

### 3.11 Overshoot and the right integer stopping count

**Source:** transcript lines 709–786; Part B PDF pages 99–109. The graph discussion precedes the stopping proof.

The graph has N=1024 and two marked counts, t=1 and t=4. With one mark, the first best integer count is k=25 and success is about 0.999461. With four marks, it is k=12 and success is about 0.999947. The faster oscillation comes from the larger θ.

Using k=25 for the four-mark case gives about 0.002301 success. This is close to zero, not exactly zero. The approximate “10 queries” in the spoken graph discussion is not the precise optimum; evaluating the formula gives 12 complete rounds.

![Overshoot at two different marked counts](../images/iteration-success-curves.svg)

The curves join values at integer iteration counts as a visual guide; the algorithm uses complete integer rounds.

#### Solve for the ideal real-valued count first

The initial angle is θ, and each completed round adds 2θ. To aim at the first good-axis peak:

$$ (2\kappa+1)\theta=\pi/2.$$

Here κ is temporarily allowed to be a real number. Divide by θ:

$$2\kappa+1=\frac\pi{2\theta}.$$

Subtract 1, then divide by 2:

$$2\kappa=\frac\pi{2\theta}-1,\qquad
\kappa=\frac\pi{4\theta}-\frac12.$$

The extra division by 2 applies to **both** terms. The transcript briefly loses that factor; the correct denominator is 4θ, not 2θ. A later reference to “minus 1.5” is also inconsistent with this derivation: the constant is −1/2.

An actual implementation uses a whole number of complete rounds:

$$k=\operatorname{round}\!\left(\frac\pi{4\theta}-\frac12\right),\qquad
\theta=\arcsin\sqrt{t/N}.$$

At a tie, either nearest integer has the same angular distance from the first peak. The standard round is a specified pair of gates; a fractional κ is not an instruction to apply a fractional count of that pair. Modified continuous or phase-adjusted circuits would be different constructions.

#### Why the nearest integer works

Rounding ensures |k−κ|≤1/2. Multiply by 2θ:

$$2\theta|k-\kappa|\leq\theta.$$

Since (2κ+1)θ=π/2:

$$|(2k+1)\theta-\pi/2|
=|(2k+1)\theta-(2\kappa+1)\theta|
=2\theta|k-\kappa|\leq\theta.$$

Let δ=(2k+1)θ−π/2 be the angular error. The success probability is:

$$P_k=\sin^2(\pi/2+\delta)=\cos^2\delta.$$

On |δ|≤θ≤π/2, cos²δ≥cos²θ. Therefore:

$$P_k\geq\cos^2\theta=1-\sin^2\theta=1-t/N.$$

This is a **lower bound**. For t=N/4, the bound is 3/4 while actual one-round success is 1. The exact probability remains sin²((2k+1)θ).

**What about the lecturer's “constant probability” wording?** For t/N≤1/2, this bound gives at least 1/2. For t/N>1/2, θ>π/4 makes κ<1/2, so the nearest first-peak count is k=0 and direct sampling succeeds above 1/2. Thus the correctly chosen count, including zero rounds when appropriate, gives constant success. One run is not guaranteed to reach 2/3 for all marked fractions; fresh independent checked runs can boost reliability.

#### The 2²⁰-candidate example

Let N=1,048,576 and t=1. Then:

$$\sin\theta=1/\sqrt N=1/1024,$$
$$\theta=\arcsin(1/1024)\approx0.000976562655\;\text{radians},$$
$$\kappa=\frac\pi{4\theta}-\frac12\approx803.747591,
\qquad k=804.$$

Compute the actual final angle and success:

$$\phi_k=(2\cdot804+1)\theta=1609\theta\approx1.571289312,$$
$$P_k=\sin^2\phi_k\approx0.999999756965.$$

This corrects the transcript's isolated “824” wording. If verification is counted, there are 805 checker uses in this convention: 804 phase queries and one final check.

For a classical comparison, the sampling convention matters. Distinct guesses without replacement need roughly 0.99N candidates to give 99% success for one uniformly hidden mark. Independent guesses **with** replacement require r satisfying:

$$1-(1-1/N)^r\geq0.99.$$

These are different models. Both take a number proportional to N for fixed target success; neither is the roughly √N phase-query count of Grover. Worst-case certainty is yet another requirement.

[Open the stopping-time explorer](../animations/stopping-time.html). Compare κ with its neighboring integers. Read the angular error, the exact success, and the lower bound separately. Use the N=1024 presets to see why one count cannot serve both t=1 and t=4.

<details>
<summary>Optional embedded preview</summary>

<iframe src="../animations/stopping-time.html" title="stopping-time explorer" width="100%" height="1100" style="border:0;" loading="lazy"></iframe>

</details>

**Check Your Understanding — B11**

1. Solve (2κ+1)θ=π/2 for κ, showing the final division by 2.
2. Why does a rounding error of at most 1/2 become an angular error of at most θ?
3. Does the bound P≥1−t/N specify the exact probability?

### 3.12 The complete algorithm and its gate counts

**Source:** transcript lines 787–813; Part B PDF pages 110–114.

Now the pieces become a complete procedure:

1. Initialize n candidate qubits to 0.
2. Apply one H to each candidate qubit, preparing v.
3. Repeat k times: first the phase oracle Z_f, then diffusion D.
4. Measure the candidate register in the computational basis.
5. Check the measured candidate with the original checker. If the run is repeated after failure, start with a fresh prepared state.

![Grover circuit and final verification](../images/grover-circuit.svg)

No measurement occurs between the repeated rounds. The final label is classical; its probability of being marked is the value calculated above. You do not read out g as a whole list of labels.

#### Separate the resources

For k complete rounds, under the displayed construction:

| Resource | Count before final verification | Reason |
|---|---:|---|
| Candidate preparation H gates | n | One on each initially zero qubit. |
| Problem phase-oracle calls | k | One in each round. |
| H gates inside diffusion | 2nk | Two H layers per round. |
| X gates inside diffusion | 2nk | Two X layers per round. |
| Abstract multi-controlled Z gates | k | One per diffusion circuit. |
| Output verification calls | one additional | Check the measured label with the original f. |

The multi-controlled Z is an abstract gate in this table. Its elementary-gate decomposition is not a single physical gate by definition. Let its cost be C_MCZ(n). The explicitly displayed fixed-gate count, excluding the problem oracle, is:

$$n+2nk+2nk+kC_{\mathrm{MCZ}}(n)
=n+4nk+kC_{\mathrm{MCZ}}(n).$$

With a suitable universal gate set and enough appropriate workspace for an O(n) multi-controlled-Z decomposition, this is O(n+nk). Copies of two-qubit CZ **alone** do not implement a general multi-controlled Z; the earlier shorthand needs additional gate types and assumptions.

If each phase call is independently constructed using an answer helper prepared and cleaned as in Part A, add two H and two X gates per call: 4k helper gates. Alternatively the unchanged |−⟩ helper can be prepared once, reused, and cleaned at the end, because it factors out of the candidate evolution. State which convention you count.

The checker itself can be costly. If an implemented oracle costs C_f elementary operations, its k invocations cost about kC_f, in addition to the fixed layers. A circuit gate count should not silently omit C_f and then claim to be a complete wall-clock runtime.

For N=16, n=4, and the rounded t=1 count k=3, the displayed candidate operations are 4 preparation H gates, 24 diffusion H gates, 24 diffusion X gates, and 3 abstract multi-controlled Z gates. There are 3 phase queries plus 1 verification query. These are different categories, so do not add “three oracles” to “three MCZs” and call the result six elementary gates.

**Check Your Understanding — B12**

1. If n=5 and k=2, how many H gates appear in initial preparation and diffusion together?
2. How many problem-checker queries include final verification when k=7?
3. Why does an abstract multi-controlled Z require a separate decomposition cost?

### 3.13 Why the count scales as √(N/t), and what big O means

**Source:** transcript lines 814–836; Part B PDF pages 115–121.

The exact count uses θ, but we want a bound in terms of N and t. Two simple inequalities do the work.

First, the nearest integer k is at most κ+1/2:

$$k\leq\kappa+\frac12
=\left(\frac\pi{4\theta}-\frac12\right)+\frac12
=\frac\pi{4\theta}.$$

Second, sinθ≤θ for θ≥0 when θ is measured in radians. Since sinθ=√(t/N):

$$\theta\geq\sqrt{t/N}>0,$$
$$\frac1\theta\leq\frac1{\sqrt{t/N}}=\sqrt{N/t}.$$

The reciprocal reverses the inequality because both quantities are positive. Combine the two bounds:

$$k\leq\frac\pi{4\theta}
\leq\frac\pi4\sqrt{N/t}.$$

The factor π/4 is a constant, so the count is O(√(N/t)). Big O keeps the dependence on N and t while allowing a fixed multiplicative constant. It does not mean those constants are irrelevant to an actual numerical implementation.

For a small marked fraction, the additional approximation θ≈sinθ=√(t/N) gives the familiar estimate k≈(π/4)√(N/t). The exact inequality above does not require replacing sinθ by θ.

| Candidates N | Marks t | Rounded k | Actual success, approximately |
|---:|---:|---:|---:|
| 2¹⁰=1024 | 1 | 25 | 0.9994612447 |
| 2²⁰=1,048,576 | 1 | 804 | 0.9999997570 |
| 2⁴⁰ | 1 | 823,549 | 1−about 10⁻¹³ |

The first row is not 0.995; that decimal loses a 9 relative to the actual calculation. The factor π/4 explains why k is roughly 0.785√N rather than exactly √N.

Because n=log₂N, the extra fixed gates scale as O(n√(N/t)+n) under the decomposition assumptions. This does not include an arbitrary oracle's implementation cost. The search improvement is quadratic in candidate count: classical uniform checked search takes a scale N/t, while coherent Grover queries take a scale √(N/t).

**Check Your Understanding — B13**

1. Why does θ≥√(t/N) imply 1/θ≤√(N/t)?
2. If the candidate count becomes 100 times larger while t remains fixed and small, by what approximate factor does the query count grow?


### 3.14 A second view: inversion about the amplitude mean

**Source:** transcript lines 837–931; Part B PDF pages 122–133.

The geometric reflection has a coordinate-by-coordinate interpretation. Let:

$$|\psi\rangle=\sum_x\alpha_x|x\rangle,\qquad
\overline\alpha=\frac1N\sum_x\alpha_x.$$

The bar over α here means the **arithmetic mean of amplitudes**, not complex conjugation. We use α* for conjugation. The mean is not a mean of probabilities.

Compute the projection coefficient:

$$\langle v|\psi\rangle
=\frac1{\sqrt N}\sum_x\alpha_x
=\sqrt N\,\overline\alpha.$$

Now substitute into Dψ=2v⟨v|ψ⟩−ψ:

$$2|v\rangle\langle v|\psi\rangle
=2\left(\frac1{\sqrt N}\sum_x|x\rangle\right)
\sqrt N\,\overline\alpha
=\sum_x2\overline\alpha|x\rangle,$$

$$D|\psi\rangle=
\sum_x(2\overline\alpha-\alpha_x)|x\rangle.$$

Thus each amplitude is reflected about the mean:

$$\alpha_x\longmapsto2\overline\alpha-\alpha_x
=\overline\alpha+(\overline\alpha-\alpha_x).$$

If an amplitude is a distance d below the mean, it moves a distance d above it. Because the phase oracle first pushes good amplitudes below the others, diffusion can move them above the others.

#### The four-candidate calculation

Initially all amplitudes are 1/2. Mark 11, then query the phase oracle:

$$ (1/2,1/2,1/2,1/2)\longmapsto(1/2,1/2,1/2,-1/2).$$

The new mean is:

$$\overline\alpha=\frac{1/2+1/2+1/2-1/2}{4}=\frac14.$$

For each unmarked label, 2(1/4)−1/2=0. For the marked label, 2(1/4)−(−1/2)=1. Therefore the final state is |11⟩ with probability 1.

![Signed-amplitude view for sixteen candidates](../images/mean-inversion-stages.svg)

#### The sixteen-candidate calculation

With N=16,t=1, every starting amplitude is 1/4. After the oracle, fifteen are +1/4 and one is −1/4. The mean is:

$$\overline\alpha=\frac{15(1/4)-1/4}{16}
=\frac{14}{64}=\frac7{32}.$$

For an unmarked label:

$$2(7/32)-1/4=14/32-8/32=6/32=3/16.$$

For the marked label:

$$2(7/32)-(-1/4)=14/32+8/32=22/32=11/16.$$

Its probability is (11/16)²=121/256≈0.472656, improved from 1/16=0.0625. Check normalization:

$$15(3/16)^2+(11/16)^2
=\frac{135+121}{256}=1.$$

[Open the inversion-about-the-mean animation](../animations/inversion-about-mean.html). Compare diffusion alone with the oracle-then-diffusion sequence, using N=4 and N=16. Inspect the mean and each subtraction before moving to the next stage.

<details>
<summary>Optional embedded preview</summary>

<iframe src="../animations/inversion-about-mean.html" title="inversion-about-the-mean animation" width="100%" height="1100" style="border:0;" loading="lazy"></iframe>

</details>

**Check Your Understanding — B14**

1. What mean is used: amplitudes or squared amplitudes?
2. If the mean is 0.2 and an amplitude is −0.1, what does diffusion produce?
3. Why does the N=16 example not give certainty after just one iteration?

### 3.15 Closing questions: practical limitations, SAT, and an unverified aside

**Source:** transcript lines 932–965.

#### Preparing the uniform state is not the only implementation issue

The lecture describes maintaining a large superposition as the only practical bottleneck. That is too narrow. In the ideal circuit model, the initial uniform state needs just n independent H gates. This is precisely why it is a convenient starting reference.

A working search also needs a coherent problem checker, reliable entangling gates in its decomposition, enough coherent circuit depth for the repeated rounds, connectivity or routing as required by the gates, and adequate treatment of errors. Diffusion and the oracle must continue to work throughout the run. The circuit mathematics does not by itself give a current-device performance claim.

Also distinguish the size N of the search space from t, the number of solutions. A large N with relatively sparse solutions can make the query improvement substantial. Merely increasing t does not make the standard search harder: it increases the initial success fraction and generally reduces the useful iteration count. The transcript's closing wording appears to mix these two sizes.

#### The SAT scaling question

For n Boolean variables there are N=2ⁿ assignments. Define f(x)=1 when assignment x satisfies the formula. Checking one assignment and finding a satisfying assignment are different tasks.

For the simplest sparse case t=1:

$$\sqrt N=\sqrt{2^n}=2^{n/2}.$$

Thus a generic Grover search uses a query scale 2^(n/2), compared with the 2ⁿ scale of exhaustive candidate enumeration. For example n=20 gives N=1,048,576 and a rounded count of 804 phase queries in the idealized one-mark setting, rather than a million-scale exhaustive scan.

This is still exponential in n. Halving an exponent is not the same as making the algorithm polynomial or subexponential. The full gate count also includes the cost of a reversible implementation of the formula checker. The earlier promise t≥1 matters: if no satisfying assignment exists, this positive-solution stopping formula alone is not a complete absence-testing procedure.

#### The remark about a paper said to refute ETH

The professor separately mentions a purported recent paper called “ETH is false” and attributes an advance to an LLM. The supplied material gives no authors, formal statement, venue, link, or proof. **This aside is unverified here and is not used as an established result in these notes.** We cannot reconstruct a scientific conclusion from an uncertain title in a transcript.

In particular, the Grover derivation above does not establish such a claim. It is a different, explicitly derived statement about quantum oracle queries. Treat the lecture's research-paper aside as a source uncertainty, not an extra theorem to memorize.

**Check Your Understanding — B15**

1. Why does a √N search bound become 2^(n/2) when there are n Boolean variables?
2. Why does an efficient preparation of the initial uniform state not settle the difficulty of the whole circuit?

### 3.16 What the professor announces for the next lecture

**Source:** transcript lines 966–998. These are previews, not new derivations completed in Part B.

| Announced topic | Beginner-friendly meaning | What remains for later |
|---|---|---|
| Unknown t | Search without knowing how many labels pass the checker | A stopping strategy and its probability/cost analysis. |
| Amplitude amplification | Improve a coherent procedure whose initial success is p | The setup, inverse operation, checker access, and proof. |
| Minimum finding | Find a smallest item rather than merely an accepted one | How the comparison predicate and repeated searches are chosen. |
| Element distinctness | Determine whether any values repeat | The actual algorithm and its resource accounting. |

For the amplification preview, the spoken comparison is a scale 1/p independent trials versus a scale 1/√p coherent uses for constant success. This does not turn an arbitrary already measured black-box procedure into a reversible quantum routine for free. A complete treatment must state the coherent access and inverse-operation assumptions.

The Part C slides provide later material about unknown solutions, amplification, and the BBBV lower bound. They are a separate continuation. We have not moved their derivations ahead of the professor's Part B sequence or represented them as spoken in this recording.

**Check Your Understanding — B16**

1. Does Part B supply a complete stopping strategy for unknown t?
2. Why should a topic announced for tomorrow not be presented as a theorem proved in today's transcript?

## 4. Important Formulas

| Formula | Symbols and use |
|---|---|
| N=2ⁿ | n qubits encode N candidate labels. |
| P(x)=\|αₓ\|², ∑\|αₓ\|²=1 | Individual probabilities and normalization. |
| O_f\|x,c⟩=\|x,c⊕f(x)⟩ | Reversible bit checker; c is a helper bit. |
| Z_f\|x⟩=(−1)^f(x)\|x⟩ | Mark signs, preserving immediate basis probabilities. |
| R_u=2\|u⟩⟨u\|−I | Rank-one reference reflection for normalized u. |
| Z_f=I−2Π_g | Full-space phase oracle; Π_g projects onto all marked labels. |
| g=(1/√t)∑_(marked x)\|x⟩ | Uniform good-group state. |
| b=(1/√(N−t))∑_(unmarked x)\|x⟩ | Uniform bad-group state, for t<N. |
| v=√(t/N)g+√(1−t/N)b | Group decomposition of the uniform start. |
| sinθ=√(t/N) | Defines 0≤θ≤π/2; use radians in the stopping formula. |
| D=2\|v⟩⟨v\|−I | Fixed starting-state reflection. |
| G=DZ_f | Oracle first, diffusion second. |
| Gᵏv=sin((2k+1)θ)g+cos((2k+1)θ)b | State after k completed rounds. |
| P_k=sin²((2k+1)θ) | Total success over all marked labels. |
| κ=π/(4θ)−1/2; k=roundκ | Nearest first-peak integer count when t is known. |
| P_k≥cos²θ=1−t/N | Lower bound for that count, not exact equality. |
| k≤(π/4)√(N/t) | Query-count upper bound before optional final verification. |
| ᾱ=(1/N)∑αₓ | Arithmetic mean of amplitudes, not of probabilities. |
| αₓ→2ᾱ−αₓ | Diffusion on each amplitude. |
| n+4nk+kC_MCZ(n) | Displayed fixed-gate count excluding the problem oracle and optional helper convention. |

## 5. Key Concepts Summary

The lecture's first caution is about the space in which a picture is valid. The phase oracle always fixes all unmarked basis states and negates all marked ones. Its action looks like reflection about the single uniform bad vector only on the relevant two-dimensional good–bad plane. An arbitrary nonuniform state may lie outside that plane.

The uniform starting state lies inside the plane. The two operations preserve it, so we can follow just the good and bad coefficients. One oracle reflection takes angle θ to −θ; diffusion reflects about the fixed v direction and takes it to 3θ. The next completed round reaches 5θ. Repeated rounds add 2θ, giving success sin²((2k+1)θ).

The standard count must be chosen near the first peak. Quarter-marked search reaches certainty in one round, half-marked search stays at probability one half under the fixed iteration, and a dense case can overshoot badly. Direct sampling is often the practical comparison in a dense case.

Rounding π/(4θ)−1/2 guarantees an angular error at most θ, giving a success bound of at least 1−t/N. The query scale is √(N/t), and final verification adds one query. This query count is distinct from fixed-gate costs and the oracle's implementation cost.

Finally, diffusion can be understood coordinate by coordinate: reflect each signed amplitude about their arithmetic mean. This gives exactly the same N=4 and N=16 results as the geometric analysis.

## 6. Glossary

| Term | Simple meaning | Why it matters |
|---|---|---|
| Marked/good | A candidate x with f(x)=1 | An accepted search answer. |
| Unmarked/bad | A candidate x with f(x)=0 | A candidate we do not want to output. |
| Support | Labels with nonzero amplitude | Disjoint supports make the group vectors orthogonal. |
| Span | All linear combinations of chosen vectors | Tests whether a state belongs to the fixed plane. |
| Subspace | A collection closed under vector addition and scalar multiplication | The full good/bad sectors can have many dimensions. |
| Rank-one projector | Projection onto one normalized reference direction | Different from projection onto every unmarked state. |
| Orthogonal component | Part having zero inner product with a reference | It can still contain unmarked coordinates. |
| Phase oracle | Sign change conditional on f(x)=1 | Supplies one reflection in the good–bad plane. |
| Diffusion | Reflection about the original uniform v | Supplies the other reflection. |
| Invariant plane | A two-dimensional span preserved by both operations | Permits the two-coefficient analysis. |
| Group amplitude | Coefficient of normalized g or b | Its squared magnitude is a total group probability. |
| Overshoot | Continuing beyond a useful success peak | Makes the stopping count essential. |
| κ | Ideal real-valued count | Used only to choose an integer k. |
| Verification | Check the measured output with f | Detects failed search outputs and adds a query. |
| Big O | Scaling upper bound up to a constant factor | Separates growth from numeric constants. |
| Oracle implementation | Actual reversible circuit realizing the checker | A query need not be one elementary gate. |
| Amplitude mean | Arithmetic average of the signed/complex coefficients | The reflection point for diffusion. |
| Coherence | Preservation of the needed quantum relationships through the circuit | Needed beyond simply preparing the initial superposition. |

## 7. Practice Questions

Work the checks B1–B16 while reading. Then try [the mixed practice set](../practice/practice_questions.md), containing conceptual questions, numerical calculations, applications, and multiple choice. [Worked answers](../practice/answers.md) are kept separately, including the prerequisite checks.

Use the [Part B concept quiz](../animations/concept-quiz.html) for immediate explanatory feedback. It covers the reflection restriction, group amplitudes, stopping, and mean inversion rather than unrelated lecture topics.

## 8. Final Revision Notes

1. A sign flip preserves the immediate squared magnitude. A negative amplitude is not a negative probability.
2. A vector orthogonal to uniform b can still have unmarked coordinates.
3. The fixed Grover plane has uniform amplitudes within the good group and within the bad group.
4. Defining g for analysis does not prepare it for free. Knowing t does not reveal marked labels.
5. The oracle mirror is the bad axis on that plane. Diffusion's mirror is the fixed original v.
6. Angle sequence: θ→−θ→3θ→−3θ→5θ. Each completed round adds 2θ.
7. In ordered coordinates (bad,good), G is the counterclockwise rotation R(2θ).
8. After k rounds, success is sin²((2k+1)θ), not k times the initial success.
9. t=N/4: one round is perfect. t=N/2: the fixed iteration stays at one half. t=3N/4: one round gives zero.
10. Stop at k=round(π/(4θ)−1/2) for the first peak; θ=arcsin√(t/N).
11. The rounding result is P≥1−t/N. Keep “at least,” not an equality sign.
12. Query scale √(N/t) does not count every elementary gate. Verification and the oracle circuit need explicit accounting.
13. Diffusion uses the amplitude mean after the oracle: α→2ᾱ−α.
14. Finding one marked label is different from listing every marked label.
15. A drawn custom mirror needs an efficient circuit before it becomes an algorithm.
16. Treat unreferenced research claims as uncertain; do not mix them into the proved Grover formulas.

## 9. Interactive Learning

All tools below are independent HTML files containing their own styles, JavaScript, and inline SVG. No CDN, downloaded font, external image, installation, or internet connection is required. Extract the ZIP before opening them.

| Tool | What to observe |
|---|---|
| [Phase-kickback refresher](../animations/phase-kickback.html) | The helper factors out while candidate branch signs change. |
| [Vector-reflection refresher](../animations/vector-reflection.html) | Projection, orthogonality, and reversing only the perpendicular component. |
| [Diffusion-circuit refresher](../animations/diffusion-circuit.html) | X–CCZ–X and the −Z_OR sign convention. |
| [Phase oracle versus rank-one reflection](../animations/phase-oracle-vs-reflection.html) | Why the opening nonuniform examples fail the fixed-plane test. |
| [Good–bad grouping](../animations/good-bad-grouping.html) | Normalized group states, equal within-group amplitudes, and measurement probabilities. |
| [Grover search](../animations/grover-search.html) | Each half-step, signed bars, the mean, and the state-plane arrow. |
| [Two reflections and matrices](../animations/two-reflections-matrices.html) | Entrywise matrix products, operation order, and the illustrative custom mirror. |
| [Stopping-time explorer](../animations/stopping-time.html) | κ, neighboring integer counts, angular error, exact success, and its bound. |
| [Inversion about the mean](../animations/inversion-about-mean.html) | Every mean and amplitude subtraction for N=4 and N=16. |
| [Concept quiz](../animations/concept-quiz.html) | Common Part B mistakes with explanations for each answer. |

The starting page `start-here.html` provides a browser-friendly index. The main Markdown remains in `notes/lecture-notes.md`. Open Markdown in a mathematics-enabled reader for rendered equations; some browsers show a Markdown file as plain text.

## Appendix: Source Coverage, Corrections, and Limits

### Teaching-sequence coverage

| Transcript lines | Main topic | Notes |
|---|---|---|
| 1–38 | Oracle and diffusion recap | 3.1 |
| 39–143 | Orthogonality, rank-one trap, weighted counterexample | 3.2 |
| 144–199 | Plane-membership examples and normalization ambiguity | 3.3 |
| 200–322 | Group states, preparation question, normalization, angle | 3.4 |
| 323–491 | θ→3θ→5θ, why the increment is 2θ, invariant plane | 3.5 |
| 492–530 | Matrices, k rounds, total marked probability | 3.6 |
| 531–557 | Application announcements and finding-all question | 3.7 |
| 558–589 | Quarter-marked exercise and classical comparison | 3.8 |
| 590–701 | Half-marked exercise, repeated sampling, custom-mirror discussion | 3.9 |
| 702–734 | Dense solutions, graph, X/flipping question | 3.10–3.11 |
| 735–786 | κ, rounding, probability bound, large example | 3.11 |
| 787–813 | Complete circuit, gate counts, numerical comparisons | 3.12 |
| 814–836 | Query bound and big-O explanation | 3.13 |
| 837–931 | Mean inversion, derivation, N=16 and N=4 examples | 3.14 |
| 932–965 | Hardware discussion, SAT scaling, unverified research aside | 3.15 |
| 966–998 | Unknown-t/amplification/application previews and closing | 3.16 |

The matrix and rotation-composition details on PDF pages 74–92 are included even where the transcript says to skip a repeated derivation. Earlier pages provide the recap; PDF pages 93–133 support the exercises, stopping rule, counts, and amplitude view. The Part C file is later context and is not substituted for the present transcript.

### Corrections and uncertainties

- “Face oracle,” “cat,” “grower,” “subcrate,” and “resistor” are read as phase oracle, ket, Grover, circuit, and register when context establishes them.
- Good means f(x)=1; bad means f(x)=0. Reversed phrases in the speech are corrected using the defined oracle action.
- The full phase oracle reflects marked and unmarked subspaces. Its rank-one bad-axis interpretation has an invariant-plane condition.
- Squared magnitudes sum to 1. The sum of amplitudes need not be 1.
- The coefficient inconsistency in a later classroom example is identified explicitly; both normalized repairs are labelled additions.
- After one round the bad term is cos3θ|b⟩, not a replacement of b by the uniform v. The fixed diffusion mirror remains v.
- One completed round adds 2θ. It does not multiply an arbitrary current angle by three.
- Classical certainty counts distinguish encountering a positive query from inferring an unqueried answer under an exact-count promise.
- The “find every answer” remark is separated from the find-one task; the cost of repeated search is not silently replaced by a single √N bound.
- The exact rounded formula is π/(4θ)−1/2. The large one-mark example uses 804 rounds; the small table's success is about 0.999461, not 0.995.
- Rounding gives a lower bound of 1−t/N, not equality with the actual success in every instance.
- O(n) diffusion decomposition assumes a suitable gate set and workspace. It is not CZ-only synthesis or a claim that any f has an O(n) circuit.
- Diffusion reflects **amplitudes** about their mean. It does not average probabilities or multiply 2ᾱ by αₓ.
- Initial uniform preparation is not the only implementation issue. Large N and large t have different roles.
- The research-paper aside has insufficient citation information and remains unverified. It is not a theorem derived here.

The additional examples, small calculations, and interactive controls are tutoring aids. They are not presented as additional spoken statements by the professor. Full browser layout verification was unavailable in this workspace; direct script checks and independently rendered SVG review are described in the README.

