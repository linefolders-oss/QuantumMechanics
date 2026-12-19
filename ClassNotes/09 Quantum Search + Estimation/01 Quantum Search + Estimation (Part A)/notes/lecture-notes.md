# Quantum Search: From Oracles to Grover Search and Amplitude Amplification

## Contents

- [Introduction and source scope](#1-introduction)
- [Prerequisite mathematics](#2-prerequisite-concepts)
- [Main lecture content](#3-main-lecture-content)
- [Phase kickback](#36-phase-kickback-obtaining-the-phase-oracle-from-a-bit-oracle)
- [Reflections](#37-reflections-keeping-one-component-and-reversing-the-rest)
- [Grover geometry](#311-one-grover-iteration-two-reflections-make-a-rotation)
- [Stopping and query costs](#313-choosing-the-stopping-time-and-counting-the-cost)
- [Unknown numbers of solutions](#315-part-c-searching-when-the-number-of-solutions-is-unknown)
- [General amplitude amplification](#316-amplitude-amplification-replace-the-uniform-start-by-a)
- [BBBV lower bound](#318-the-bbbv-lower-bound-why-generic-search-needs-n-queries)
- [Formula reference](#4-important-formulas)
- [Glossary](#6-glossary)
- [Practice and answers](#7-practice-questions)
- [Quick revision](#8-final-revision-notes)
- [All interactive tools](#9-interactive-learning)

## 1. Introduction

Imagine a collection of numbered boxes. Some boxes contain a valid answer. You can ask a checker about one box, but it gives you only **yes** or **no**. How can you find a yes box without inspecting almost every box?

This is the problem behind Grover search. The quantum method does not read out all answers at once. It changes **probability amplitudes** so that a final measurement is more likely to produce a valid answer.

The central sequence is:

1. Prepare a quantum state containing all candidate labels.
2. Change the sign of the amplitudes of valid candidates.
3. Apply a carefully chosen reflection.
4. Repeat the two operations an appropriate number of times.
5. Measure and check the candidate you obtain.

We will build every ingredient before combining them. Later, we will study how to proceed when the number of solutions is unknown, generalize the method to a nonuniform starting state, and explain the lower bound on unstructured quantum search.

### How these notes use your sources

The supplied text file is titled **01 Quantum Search + Estimation (Part A)**. Its teaching content ends after the construction of the diffusion operator and its circuit, before the lecture break. Sections **3.1–3.9** follow that transcript's teaching order. The rest of Part B and all of Part C are developed from the slides, in their order, and are explicitly identified as slide-based continuation. There is no supplied transcript for those later explanations.

The Part B PDF has **133 PDF pages**, including progressive reveals and handwritten working. Part C has **87 PDF pages**. PDF page numbers below mean actual file pages, not the printed slide number, which sometimes repeats or jumps. Classroom audio checks and break arrangements have been omitted because they do not teach the subject.

Read a little, work an example on paper, then open the relevant animation. All animations work offline and display their own calculations. The arrows in the geometric animations are coordinates in a mathematical state space; they are **not physical paths followed by a particle**.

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
\|1\rangle=\begin{pmatrix}0\\1\end{pmatrix}.$$

For example:

$$|\psi\rangle=\frac35|0\rangle+\frac45|1\rangle
=\begin{pmatrix}3/5\\4/5\end{pmatrix}.$$

The first entry belongs to label 0; the second belongs to label 1. The notation is useful because it keeps the labels visible even when a register has many entries.

For two qubits:

$$|00\rangle=\begin{pmatrix}1\\0\\0\\0\end{pmatrix},\quad
\|01\rangle=\begin{pmatrix}0\\1\\0\\0\end{pmatrix},\quad
\|10\rangle=\begin{pmatrix}0\\0\\1\\0\end{pmatrix},\quad
\|11\rangle=\begin{pmatrix}0\\0\\0\\1\end{pmatrix}.$$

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

### 3.1 From structured oracle problems to unstructured search

**Source:** transcript opening teaching discussion; Part B, PDF pages 2–11.

An **oracle** is a specified operation we may query. Think of a checker whose internal working is hidden. A query is one use of that checker. The cost model counts these uses separately from other operations.

Earlier examples in the lecture recap have special patterns. In Bernstein–Vazirani, the rule is f(x)=s·x mod 2, where s is an unknown bit string. Here the dot means “multiply matching bits, add the products, then keep the remainder after dividing by 2.” For s=(1,0,1), querying e₁=(1,0,0) gives:

$$f(e_1)=(1\cdot1+0\cdot0+1\cdot0)\bmod2=1.$$

Similarly f(e₂)=0 and f(e₃)=1. Classical basis queries recover the three bits separately; the quantum algorithm uses one oracle query to recover s. For general n, this comparison is n versus 1 queries, not an exponential separation.

The recap also mentions Simon's hidden-XOR relation: paired labels have the same value when they differ by a fixed bit string s. Its quantum query advantage comes from that promise. The prior period-finding topic is mentioned only as another structured example; it is not developed in this lecture.

Grover asks what remains possible when we do **not** assume a helpful relation between the yes labels. “Unstructured” does not mean the function changes randomly on every query. The function is fixed: the same classical input receives the same output every time. We simply have no usable promise about how the marked labels are arranged.

**Why this matters:** recognizing an answer can be easy even when finding one is difficult. Grover uses the recognizer coherently to improve the chance of finding a recognized answer.

**Common mistake:** saying a superposition lets us read the answer to every query simultaneously. A measurement still gives one label; interference is essential.

**Check Your Understanding — A**

1. In what sense is an unstructured function still deterministic?
2. For s=(0,1,1), what do the three classical basis queries return?

### 3.2 Defining the search problem and the SAT example

**Source:** transcript search definition and satisfiability discussion; Part B, PDF page 12.

The formal setting is:

$$f:\{0,1\}^n\to\{0,1\},\qquad N=2^n,$$

$$\mathcal M=\{x:f(x)=1\},\qquad t=|\mathcal M|.$$

The arrow says that f takes an n-bit candidate and returns one bit. The braces describe a set; |𝓜| counts its members. A candidate is **marked**, **good**, or a **solution** when f(x)=1. Our goal is to output any one such x. Initially, the search discussion assumes t≥1.

For n=3, suppose the marked labels are 010 and 111. Then N=8, 𝓜={010,111}, and t=2. Uniform sampling has success probability t/N=2/8=1/4.

#### Why binary search does not apply

In a sorted list, a comparison tells us which half to discard. A yes/no query to the unstructured checker concerns one complete candidate. A no at label 010 does not tell us whether 000–001 or 011–111 contain the solutions. There is no ordering information to exploit.

#### Boolean satisfiability, slowly

A Boolean variable is true (1) or false (0). The symbol ∨ means OR, ∧ means AND, and ¬ means NOT. A **literal** is a variable or its negation. A **clause** is an OR of literals. A conjunctive normal form formula is an AND of clauses.

For example:

$$F(x_1,x_2,x_3)=(x_1\lor x_2\lor\neg x_3)
\land(\neg x_1\lor x_2).$$

Try assignment (0,0,1). The first clause is 0∨0∨0=0. The second is 1∨0=1. The AND is 0∧1=0, so this assignment fails.

Try (0,1,1). The first clause is 0∨1∨0=1. The second is 1∨1=1. Their AND is 1, so this assignment succeeds.

We can define f(x)=F(x): checking an assignment means evaluate every clause and AND the results. The search problem asks us to find an assignment that passes. With n variables there are 2ⁿ assignments. This is a useful application of the oracle model, but a quantum implementation must actually build a coherent reversible checker. Its gate cost is not automatically free.

[Open the search and SAT explorer](../animations/search-and-sat.html). Switch assignments to see every clause evaluated; run the classical search to see why a query answers only one candidate question.

<details>
<summary>Optional embedded preview</summary>

<iframe src="../animations/search-and-sat.html" title="the search and SAT explorer" width="100%" height="1100" style="border:0;" loading="lazy"></iframe>

</details>

**Important takeaway:** the checker defines what counts as good; it does not supply a good candidate for free.

**Check Your Understanding — B**

1. For 5 variables and 3 satisfying assignments, what are n, N, t, and the uniform success probability?
2. Does evaluating one complete assignment reveal whether half the remaining assignments work?
3. What is the difference between a literal and a clause?

### 3.3 What classical search can do

**Source:** transcript classical discussion; Part B, PDF pages 13–21.

Start with the promise that exactly one of N positions is marked. A deterministic procedure makes no random choices. In the worst case, its first N−1 distinct queries all return 0. It can then infer that the last position is marked. Before that, at least two unqueried positions remain possible, so it cannot be certain.

This explains N−1 queries for **identifying** a position under the exactly-one promise. If the output must itself be checked, one may make one more query. The introductory slide's N−t+1 table counts a procedure that actually encounters a marked value. The one-query difference does not change the Θ(N) conclusion for t=1, but the promise and verification convention should be stated.

#### Success with a limited budget

Suppose the unique marked position is uniformly distributed over N labels. After q distinct queries, there are two ways to succeed:

1. The mark was in the queried set: probability q/N.
2. It was not: probability (N−q)/N. After all no answers, a final guess among the N−q unqueried labels is correct with probability 1/(N−q).

For q<N:

$$P(\text{success})\leq\frac qN+
\frac{N-q}{N}\frac1{N-q}
=\frac qN+\frac1N=\frac{q+1}{N}.$$

The extra 1 comes from the final guess. The upper bound is also immediate for algorithms that repeat queries: repeating cannot reveal a new position. Once q≥N−1, the trivial probability ceiling 1 applies.

For N=8 and q=2:

$$P\leq\frac28+\frac68\frac16=\frac38.$$

Now allow random choices inside the algorithm. Fix a particular outcome of all its random coins; it becomes a deterministic procedure and obeys the same bound. Averaging that inequality over the random coins still gives (q+1)/N. Randomness does not remove the lower bound.

If an algorithm must succeed with probability at least 2/3 for every possible marked position, its average success over a uniform position is at least 2/3. Therefore:

$$\frac{q+1}{N}\geq\frac23
\quad\Longrightarrow\quad q+1\geq\frac{2N}{3}
\quad\Longrightarrow\quad q\geq\frac{2N}{3}-1.$$

This is Ω(N), not 2^(N/3). The latter is a speech-to-text corruption of “two thirds of N.” For N=12, the bound is q≥8−1=7.

#### Several marked candidates

If there are t marked labels, an independent uniform guess succeeds with probability p=t/N. The probability that r independent guesses all fail is (1−p)ʳ. Hence:

$$P(\text{at least one success})=1-(1-t/N)^r.$$

The expected number of trials until success is 1/p=N/t. One way to see this is to let E be that expectation: the first trial always costs 1; with probability 1−p we start over, so E=1+(1−p)E, giving pE=1 and E=1/p.

**Common mistakes:** mixing the worst-case certainty requirement with average success; forgetting the final guess; confusing n with N; using binary search without a sorted-order promise.

**Check Your Understanding — C**

1. With N=10 and q=3, what is the maximum average success under the unique-mark model?
2. Why does randomizing the query order not evade the bound?
3. If one quarter of all candidates are good, what is the expected number of independent uniform trials?

### 3.4 A reversible bit oracle

**Source:** transcript oracle discussion; Part B, PDF pages 23–26.

A many-to-one map |x⟩→|f(x)⟩ would erase which x was supplied. For example, if f(00)=f(01)=0, two different orthogonal inputs would become the same output. A unitary preserves inner products and cannot do that.

Instead, keep the input and use an answer qubit:

$$O_f|x\rangle|b\rangle=|x\rangle|b\oplus f(x)\rangle.$$

The symbol ⊕ means XOR, or addition modulo 2:

| b | f(x) | b ⊕ f(x) |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

The first register stays x. When f(x)=0, the answer bit stays unchanged. When f(x)=1, it flips. With b=0, the final answer bit is f(x).

For x=11, b=1, and f(11)=1:

$$|11\rangle|1\rangle\longmapsto
\|11\rangle\|1\oplus1\rangle=\|11\rangle\|0\rangle.$$

Apply the same oracle again:

$$|x\rangle|b\oplus f(x)\rangle\longmapsto
\|x\rangle\|b\oplus f(x)\oplus f(x)\rangle
=|x\rangle|b\rangle,$$

because a bit XOR itself is 0. Thus O_f²=I. On basis states this operation is a permutation, so its linear extension is unitary.

For the small function f(x)=x on a one-bit input, the two-register basis order is 00,01,10,11. The oracle matrix is:

$$O_f=\begin{pmatrix}
1&0&0&0\\0&1&0&0\\0&0&0&1\\0&0&1&0
\end{pmatrix}.$$

For input |10⟩=(0,0,1,0)ᵀ, the four row products are 0,0,0,1, so the output is |11⟩. For |11⟩ the output is |10⟩. The other two labels stay fixed. This is the controlled-X pattern.

**Why we need this:** a function checker must be made into a coherent operation before it can act on a superposition. The quantum algorithm assumes access to that operation; its construction is a separate engineering cost.

[Open the reversible oracle animation](../animations/bit-oracle.html). Choose x and b, apply the oracle twice, and compare the restored registers. Switch to the superposition view to see the same rule applied term by term.

<details>
<summary>Optional embedded preview</summary>

<iframe src="../animations/bit-oracle.html" title="the reversible oracle animation" width="100%" height="1100" style="border:0;" loading="lazy"></iframe>

</details>

**Common mistake:** treating the bit oracle's answer flip as a phase flip. They are different actions. The next sections show how to turn one into the other.

**Check Your Understanding — D**

1. If b=1 and f(x)=0, what is the answer bit after one query? After two?
2. Why does retaining x help make the function evaluation reversible?

### 3.5 A phase oracle marks signs, not probabilities

**Source:** transcript phase-oracle discussion; Part B, PDF pages 23–31.

The phase oracle uses this rule:

$$Z_f|x\rangle=(-1)^{f(x)}|x\rangle.$$

If f(x)=0, the factor is (−1)⁰=1. If f(x)=1, it is (−1)¹=−1. Therefore the oracle negates marked amplitudes while leaving other amplitudes unchanged.

Take N=4 with 11 marked. Start with:

$$|v\rangle=\tfrac12|00\rangle+\tfrac12|01\rangle
+\tfrac12|10\rangle+\tfrac12|11\rangle.$$

After one phase query:

$$Z_f|v\rangle=\tfrac12|00\rangle+\tfrac12|01\rangle
+\tfrac12|10\rangle-\tfrac12|11\rangle.$$

The probability of every label is still 1/4. The sign carries information that must be converted into a difference in output amplitudes through interference.

**Analogy:** marking an entry with a sign is useful only if a later process responds to that sign. A direct Z-basis measurement squares its magnitude and loses that distinction.

#### Computing the overlap exactly

An overlap is an inner product, not itself a distance. For the uniform state:

$$\langle v|Z_f|v\rangle
=\frac1N\sum_{y,x}(-1)^{f(x)}\langle y|x\rangle.$$

All terms with y≠x vanish because different basis states are orthogonal. Only matching labels survive:

$$\langle v|Z_f|v\rangle
=\frac1N\sum_x(-1)^{f(x)}.$$

There are N−t unmarked terms equal to +1 and t marked terms equal to −1. Thus:

$$\langle v|Z_f|v\rangle
=\frac{(N-t)-t}{N}=1-\frac{2t}{N}.$$

For a single mark among N=100 labels, this overlap is 0.98. The state vectors are close in this choice of phase. Their Euclidean difference has norm:

$$\|Z_f|v\rangle-|v\rangle\|^2
=t\left|\frac{-1-1}{\sqrt N}\right|^2
=t\frac4N=\frac{4t}{N},$$

$$\|Z_f|v\rangle-|v\rangle\|=2\sqrt{t/N}.$$

This is the distance between the displayed vectors, not a phase-independent physical distance: globally opposite vectors describe the same quantum state. The small-t regime is the intended use of the “barely moves” observation.

**Important takeaway:** signs can affect later measurements even when the probabilities immediately after the sign change are identical.

**Check Your Understanding — E**

1. If a marked amplitude is 1/4, what are its amplitude and probability after the phase oracle?
2. Compute ⟨v|Z_f|v⟩ when N=16 and t=2.

### 3.6 Phase kickback: obtaining the phase oracle from a bit oracle

**Source:** transcript kickback proof and ancilla cleanup; Part B, PDF pages 32–38.

An **ancilla** is a helper register. Prepare its qubit in:

$$|-\rangle=\frac{|0\rangle-|1\rangle}{\sqrt2}.$$

Why this state? A bit flip acts on it as:

$$X|-\rangle=\frac{|1\rangle-|0\rangle}{\sqrt2}
=-\frac{|0\rangle-|1\rangle}{\sqrt2}=-|-\rangle.$$

So an X on this helper changes its sign without changing its physical state. The oracle applies an X precisely on branches where f(x)=1.

#### Expand the calculation

Use linearity: an operation on a sum is the sum of its actions on each term.

$$O_f\bigl(|x\rangle|-\rangle\bigr)
=\frac1{\sqrt2}\left(O_f|x\rangle|0\rangle
-O_f|x\rangle|1\rangle\right)$$

$$=\frac1{\sqrt2}\left(|x\rangle|0\oplus f(x)\rangle
-|x\rangle|1\oplus f(x)\rangle\right).$$

If f(x)=0, the answer bits are 0 and 1:

$$\frac{|x\rangle|0\rangle-|x\rangle|1\rangle}{\sqrt2}
=|x\rangle|-\rangle.$$

If f(x)=1, the answer bits are 1 and 0:

$$\frac{|x\rangle|1\rangle-|x\rangle|0\rangle}{\sqrt2}
=-|x\rangle\frac{|0\rangle-|1\rangle}{\sqrt2}
=-|x\rangle|-\rangle.$$

Both cases combine into:

$$O_f|x\rangle|-\rangle=(-1)^{f(x)}|x\rangle|-\rangle.$$

For a superposition, apply the same identity to every branch:

$$\sum_x\alpha_x|x\rangle|-\rangle
\longmapsto
\left(\sum_x(-1)^{f(x)}\alpha_x|x\rangle\right)\otimes|-\rangle.$$

The helper factors out. It is not entangled with the candidate register in this construction. The remaining action on the candidate register is exactly the desired phase oracle.

#### Why the sign is useful rather than merely global

On one fixed input |x⟩, the sign can be global. Across a superposition of inputs with different f(x), only some branches acquire it. For f(0)=0 and f(1)=1:

$$\frac{|0\rangle+|1\rangle}{\sqrt2}|-\rangle
\longmapsto
\frac{|0\rangle-|1\rangle}{\sqrt2}|-\rangle.$$

There is now a relative minus between candidate branches. The helper remains the same. This is the sense in which the phase is “kicked back.” It is an algebraic consequence of X|−⟩=−|−⟩, not an extra physical force.

#### Preparing and cleaning the helper

Starting with helper |0⟩, apply X then H: |0⟩→|1⟩→|−⟩. After the query, apply H then X: |−⟩→|1⟩→|0⟩.

| Stage | Candidate register | Helper |
|---|---|---|
| Start | ∑αₓ\|x⟩ | \|0⟩ |
| X on helper | unchanged | \|1⟩ |
| H on helper | unchanged | \|−⟩ |
| O_f | ∑(−1)^f(x)αₓ\|x⟩ | \|−⟩ |
| H on helper | unchanged | \|1⟩ |
| X on helper | unchanged | \|0⟩ |

The cost is one bit-oracle query, two X gates, and two H gates. Returning helpers to a standard state is a useful reusable-circuit convention. Here we could already ignore the unchanged, unentangled |−⟩ helper mathematically; no measurement is necessary for cleanup.

![Phase kickback circuit](../images/phase-kickback-circuit.svg)

[Open the phase-kickback animation](../animations/phase-kickback.html). Step through X, H, the oracle, H, X. Compare helper preparations |0⟩, |+⟩, and |−⟩ to see why the minus state matters.

<details>
<summary>Optional embedded preview</summary>

<iframe src="../animations/phase-kickback.html" title="the phase-kickback animation" width="100%" height="1100" style="border:0;" loading="lazy"></iframe>

</details>

**Precision about access:** we have shown the conversion from a bit oracle to a phase oracle. An arbitrary uncontrolled phase oracle alone does not automatically give a bit oracle: f and 1−f produce phase oracles differing only by a global sign. The lecture's later verification step assumes access to the original checker.

**Check Your Understanding — F**

1. Show explicitly why X|−⟩=−|−⟩.
2. Why can a sign that is global for one fixed x become relative across a superposition?
3. How many function-oracle queries does the helper preparation and cleanup require?

### 3.7 Reflections: keeping one component and reversing the rest

**Source:** transcript reflection explanation and 3D question; Part B, PDF pages 39–45.

Imagine an arrow and a mirror line through the origin. The arrow's component along the mirror line stays the same; its perpendicular component reverses. We want an operator that does this to state-vector components.

Let |u⟩ be a unit vector. Split any |ψ⟩ as:

$$a=\langle u|\psi\rangle,\qquad
\|w\rangle=\|\psi\rangle-a\|u\rangle,\qquad
\|\psi\rangle=a\|u\rangle+\|w\rangle.$$

The coefficient a is a projection amplitude; it may be complex. It is not generally a normalization factor. The two pieces a|u⟩ and |w⟩ need not individually have length 1.

Check that w is perpendicular to u:

$$\langle u|w\rangle
=\langle u|\psi\rangle-a\langle u|u\rangle
=a-a\cdot1=0.$$

Now define:

$$R_u=2|u\rangle\langle u|-I.$$

Act on the along-u part:

$$R_u|u\rangle
=2|u\rangle\langle u|u\rangle-|u\rangle
=2|u\rangle-|u\rangle=|u\rangle.$$

Act on the perpendicular part:

$$R_u|w\rangle
=2|u\rangle\langle u|w\rangle-|w\rangle
=0-|w\rangle=-|w\rangle.$$

By linearity:

$$R_u|\psi\rangle=a|u\rangle-|w\rangle.$$

That is exactly the reflection we wanted. Let P=|u⟩⟨u|. Since P²=P and P†=P:

$$R_u^\dagger=R_u,\qquad
R_u^2=(2P-I)(2P-I)=4P^2-4P+I=I.$$

So this reflection is unitary and reverses itself.

#### Numerical examples

With u=(1,0) and ψ=(3/5,4/5), the inner product is a=3/5. Then au=(3/5,0), w=(0,4/5), and the reflected vector is (3/5,−4/5). The norm stays 1 because 9/25+16/25=1.

For a tilted line, choose u=(3/5,4/5) and ψ=(1,0). The projector and reflection matrices are:

$$|u\rangle\langle u|
=\begin{pmatrix}9/25&12/25\\12/25&16/25\end{pmatrix},$$

$$R_u=\begin{pmatrix}18/25-1&24/25\\24/25&32/25-1\end{pmatrix}
=\begin{pmatrix}-7/25&24/25\\24/25&7/25\end{pmatrix}.$$

Multiplying by ψ=(1,0) gives (−7/25,24/25). Its norm squared is (49+576)/625=1. Alternatively a=3/5, au=(9/25,12/25), w=(16/25,−12/25), and au−w gives the same result.

#### The student's 3D question

Let u=(1,0,0) and ψ=(1,2,2)/3. Its norm is √(1+4+4)/3=1. The coefficient is a=1/3. The perpendicular component is w=(0,2/3,2/3). It has both y and z entries, but it is still one vector orthogonal to u. The output is (1,−2,−2)/3.

In a larger space, “perpendicular” is a whole subspace, not just one other axis. R_u reverses every component in that subspace. The familiar mirror-line picture is an exact geometric interpretation on a real two-dimensional plane; it should not be confused with a general drawing of all complex amplitudes on one ordinary plane or with a Bloch sphere.

![Reflection decomposition](../images/reflection-decomposition.svg)

[Open the reflection explorer](../animations/vector-reflection.html). Move the mirror and input arrow. Read a, au, w, and au−w, and watch the reflection preserve length.

<details>
<summary>Optional embedded preview</summary>

<iframe src="../animations/vector-reflection.html" title="the reflection explorer" width="100%" height="1100" style="border:0;" loading="lazy"></iframe>

</details>

**Check Your Understanding — G**

1. Why must u have unit norm in the formula 2|u⟩⟨u|−I?
2. Reflect (4/5,3/5) about u=(1,0).
3. Must w be a normalized quantum state?

### 3.8 The diffusion operator and the change-of-basis construction

**Source:** transcript diffusion construction; Part B, PDF pages 46–51.

Grover's second operation reflects about the initial uniform state:

$$D=2|v\rangle\langle v|-I,\qquad
\|v\rangle=H^{\otimes n}\|0^n\rangle.$$

It keeps the component along v and negates the component perpendicular to v. The name **diffusion** is conventional; the mathematical action here is a reflection.

To build it, first describe an easier reflection about |0ⁿ⟩:

$$Z_{\mathrm{OR}}=2|0^n\rangle\langle0^n|-I.$$

This notation refers to a phase pattern related to the Boolean OR of the input bits. It is not the XOR symbol ⊕, and it does not write an OR result into a new qubit.

Write Hₙ=H^⊗n. Because Hₙ†=Hₙ and Hₙ²=I:

$$\langle v|=\langle0^n|H_n,$$

$$D=2H_n|0^n\rangle\langle0^n|H_n-I,$$

$$D=2H_n|0^n\rangle\langle0^n|H_n-H_nIH_n,$$

$$D=H_n(2|0^n\rangle\langle0^n|-I)H_n
=H_nZ_{\mathrm{OR}}H_n.$$

The rightmost operation acts first. In a left-to-right circuit, apply Hₙ, then Z_OR, then Hₙ.

**Intuition:** change coordinates so that the reference direction v becomes 0ⁿ, perform the simple reflection there, then change back. For an arbitrary input state, the first Hₙ does not necessarily turn that entire input into 0ⁿ. It turns the reference direction v into 0ⁿ; the conjugated operation still reflects every possible input correctly.

For one qubit, v=|+⟩. Then 2|+⟩⟨+|−I equals X:

$$2\cdot\frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}
-\begin{pmatrix}1&0\\0&1\end{pmatrix}
=\begin{pmatrix}0&1\\1&0\end{pmatrix}.$$

This does not mean diffusion always swaps individual bits. It is a useful one-qubit check of the formula.

**Check Your Understanding — H**

1. In HₙZ_ORHₙ, which operation acts first?
2. Why can we replace I by HₙIHₙ while factoring the expression?

### 3.9 Constructing Z_OR from standard gates

**Source:** transcript final circuit discussion; Part B, PDF pages 48 and 52–59.

Apply Z_OR to a computational basis vector. If x=0ⁿ:

$$Z_{\mathrm{OR}}|0^n\rangle
=2|0^n\rangle\underbrace{\langle0^n|0^n\rangle}_{1}-|0^n\rangle
=|0^n\rangle.$$

If x≠0ⁿ, the inner product ⟨0ⁿ|x⟩ is zero:

$$Z_{\mathrm{OR}}|x\rangle=0-|x\rangle=-|x\rangle.$$

For two qubits its matrix is diag(1,−1,−1,−1). It keeps 00 and negates 01,10,11.

#### Why the proposed simple gates fail

Applying Z only to the second qubit negates 01 and 11 but misses 10. Applying Z to both qubits negates 01 and 10, but on 11 the two minus signs multiply to +1. Neither produces the required pattern. CNOT changes a basis label rather than simply adding the desired sign, so it is not the whole answer either.

#### The multi-controlled Z construction

A multi-controlled Z on n qubits gives a minus sign only to 1ⁿ. For n=3 this is CCZ. Surround it with X gates on every qubit:

$$C=X^{\otimes n}\,C^{n-1}Z\,X^{\otimes n}.$$

Follow |000⟩ through the three layers:

$$|000\rangle\xrightarrow{X^{\otimes3}}|111\rangle
\xrightarrow{CCZ}-|111\rangle
\xrightarrow{X^{\otimes3}}-|000\rangle.$$

For |001⟩:

$$|001\rangle\longmapsto|110\rangle\longmapsto|110\rangle
\longmapsto|001\rangle.$$

The middle gate does nothing in the second example because not all bits are 1. The same argument holds for every nonzero original label: after the first X layer, at least one bit is 0. Therefore C negates only 0ⁿ.

$$C=I-2|0^n\rangle\langle0^n|=-Z_{\mathrm{OR}}.$$

There is a global minus difference. If this circuit is used as the uncontrolled diffusion step in Grover search, the difference gives only an overall sign after each iteration. The final measurement probabilities are unchanged. However, replacing an operation inside a **controlled** operation requires care: a sign applied to only one control branch can become relative.

![Zero-state reflection circuit](../images/zero-state-reflection.svg)

[Open the diffusion-circuit animation](../animations/diffusion-circuit.html). Choose any three-bit input and step through both X layers and CCZ. Compare the implemented sign with the ideal Z_OR sign.

<details>
<summary>Optional embedded preview</summary>

<iframe src="../animations/diffusion-circuit.html" title="the diffusion-circuit animation" width="100%" height="1100" style="border:0;" loading="lazy"></iframe>

</details>

#### Gate cost and a correction to the closing exercise

The two X layers use 2n X gates. A multi-controlled Z can be decomposed with a suitable universal elementary gate set and suitable ancillary workspace using O(n) elementary gates. This workspace assumption matters. Combined with the two H layers, diffusion has O(n) extra gates under those assumptions and needs no query to the problem-specific f.

The transcript suggests building a multi-controlled Z from copies of a two-qubit controlled-Z alone. That gate set is insufficient for a general multi-controlled Z. In particular, CZ gates are diagonal and commute; repeating them only combines pairwise phase patterns, whereas CCZ requires a phase conditional on three bits jointly. A correct decomposition uses additional gates, for example a Toffoli-based compute/uncompute construction, with a universal elementary decomposition of those gates. We do not assume CZ-only synthesis.

**End of the supplied transcript:** the professor now announces the break. The phase oracle and diffusion ingredients have been constructed, but their combined search behavior is left for the continuation.

**Check Your Understanding — I**

1. What sign does ideal Z_OR give to 101? What sign does the X–CCZ–X circuit give it?
2. Why do two separate Z gates fail on input 11?
3. Does the diffusion construction require a query to f?

### 3.10 Slide-based continuation: good and bad directions

**Source:** Part B, PDF pages 60–67. This and the following continuation sections are based on slides, not an additional supplied transcript.

We have N coordinates, but Grover's uniform start lets us collect them into just two directions. Assume 0<t<N. Define:

$$|g\rangle=\frac1{\sqrt t}\sum_{x\in\mathcal M}|x\rangle,
\qquad
\|b\rangle=\frac1{\sqrt{N-t}}\sum_{x\notin\mathcal M}\|x\rangle.$$

The slides call these |A⟩ and |B⟩. We use g and b to avoid confusing the good state with the algorithm A introduced later. They are normalized uniform superpositions **within** the good and bad groups.

For N=4 with only 11 marked:

$$|g\rangle=|11\rangle,\qquad
\|b\rangle=\frac{\|00\rangle+\|01\rangle+\|10\rangle}{\sqrt3}.$$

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

**Check Your Understanding — J**

1. For N=8 and t=2, find the coefficients of g and b in v.
2. Why does the good-group amplitude differ from each individual marked amplitude?

### 3.11 One Grover iteration: two reflections make a rotation

**Source:** Part B, PDF pages 68–92.

The vertical axis is g; the horizontal axis is b. Therefore coordinates are ordered **(bad coefficient, good coefficient)**. The starting vector has coordinates (cos θ,sin θ) and makes angle θ above the bad axis.

One Grover iteration is:

$$G=DZ_f.$$

Z_f acts first. It changes (cos θ,sin θ) to (cos θ,−sin θ), a reflection through the horizontal bad axis. Its angle becomes −θ.

Next, D reflects about the original starting direction v at angle θ. The incoming arrow at −θ is 2θ below this mirror. Its reflected image is 2θ above the mirror, at θ+2θ=3θ.

The net change is from θ to 3θ, a rotation by 2θ. The good probability changes from sin²θ to sin²3θ. It increases on the initial approach to the first peak; it does not increase indefinitely.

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

**Check Your Understanding — K**

1. What are the starting, post-oracle, and post-diffusion angles?
2. For θ=10°, what is the angle after two complete iterations?
3. Is the good axis one basis string when several candidates are marked?

### 3.12 Three revealing fractions of marked candidates

**Source:** Part B, PDF pages 93–99.

#### One quarter marked: one iteration is perfect

If t/N=1/4, then sinθ=1/2, so θ=30°. One iteration gives 3θ=90°. The good probability is sin²90°=1. This works for N=4,t=1 and for N=16,t=4: the fraction determines the angle.

#### Half marked: the usual iterations do not improve the probability

If t/N=1/2, θ=45°. The angles after k iterations are 45°,135°,225°,315°,…. Every angle is an odd multiple of 45°, with sin² equal to 1/2. Thus P_k=1/2 for every integer k. Two independent samples and verification succeed with probability 1−(1/2)²=3/4.

#### More than half marked: direct sampling is already effective

If t/N>1/2, a uniform candidate works with probability above 1/2. Repeating r fresh guesses has failure probability below 2^(−r). At t/N=3/4, θ=60°; one Grover iteration goes to 180°, giving probability zero. In this example the standard unmodified iteration makes the result worse.

**What this teaches:** larger solution sets do not justify blindly keeping an iteration count chosen for a smaller set. The success oscillates as the angle keeps turning. Plots commonly show repeating peaks; on integer k the sequence need not have an exact integer period for every θ.

For N=1024,t=1, θ≈0.031255 radians. The first peak occurs near k=25. By k=50 the success is close to zero again. An algorithm must choose its stopping time.

**Check Your Understanding — L**

1. For N=64,t=16, how many complete iterations give certainty?
2. Why is “more iterations always help” false?
3. For t=N/2, what succeeds more reliably: one unmodified Grover run or two checked independent samples?

### 3.13 Choosing the stopping time and counting the cost

**Source:** Part B, PDF pages 100–121.

We want the first near-vertical arrow, where the angle is close to π/2. Solve first for a real-valued iteration count κ:

$$ (2\kappa+1)\theta=\frac\pi2,$$
$$2\kappa+1=\frac\pi{2\theta},\qquad
2\kappa=\frac\pi{2\theta}-1,$$
$$\kappa=\frac\pi{4\theta}-\frac12.$$

Take the nearest nonnegative integer k=round(κ). Either nearest integer is acceptable at a tie. Rounding changes κ by at most 1/2, so:

$$|(2k+1)\theta-\pi/2|
=2\theta|k-\kappa|\leq\theta.$$

Let the angular error be δ. Then P_k=sin²(π/2+δ)=cos²δ. Since |δ|≤θ≤π/2:

$$P_k\geq\cos^2\theta=1-\sin^2\theta=1-t/N.$$

This is a **lower bound**, not an equality for the actual achieved probability. For t/N=1/4 the bound is 3/4, while one iteration actually gives 1.

For a small marked fraction, θ≈√(t/N), so:

$$k\approx\frac\pi4\sqrt{N/t}.$$

For an exact upper bound, sinθ≤θ implies θ≥√(t/N). Also k≤κ+1/2=π/(4θ). Hence:

$$k\leq\frac\pi{4\theta}\leq\frac\pi4\sqrt{N/t}.$$

#### A numerical example

For N=2²⁰=1,048,576 and t=1:

$$\theta=\arcsin(1/1024)\approx0.000976562655,$$
$$\kappa\approx803.7476,\qquad k=804.$$

Then the angle is (2·804+1)θ=1609θ≈1.5712893 radians and P_k≈0.999999757. The extra few decimal places are not a new rule: always use the exact θ to compute a probability.

#### The complete procedure

1. Prepare v=Hₙ|0ⁿ⟩.
2. Repeat k times: phase oracle, then diffusion.
3. Measure the candidate register in the computational basis.
4. Use the original checker to verify the measured candidate.

![Grover search circuit](../images/grover-circuit.svg)

Each iteration uses one function query. Verification uses one more, for k+1 queries. The extra gates cost O(kn+n) with the stated workspace assumptions for diffusion. Actual run time additionally includes the gate cost of implementing each oracle. A query bound is not a complete hardware resource estimate.

For SAT with n variables, N=2ⁿ, so this generic search gives a scale 2^(n/2) times implementation factors when solutions exist. This remains exponential in n. The handwritten assertion “ETH is false” should not be taken as a consequence: the standard Exponential Time Hypothesis is a classical subexponential-time claim, and Grover's bound is both quantum and still exponential. No such refutation has been established here.

For a large starting success fraction, the bound 1−t/N alone may be below the desired 2/3. Use direct checked samples or a constant number of fresh verified trials. We do not infer that the rounded single run guarantees 2/3 for every possible fraction.

**Check Your Understanding — M**

1. Why do we round κ rather than simply run forever?
2. If k=7, how many function queries include final verification?
3. Does the bound P≥1−t/N mean the achieved probability must equal 1−t/N?

### 3.14 A second view: inversion about the mean

**Source:** Part B, PDF pages 122–133.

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

The Grover animation shows this mean as a dashed line. Change N from 4 to 16 and compare the numbers above with the displayed amplitude table.

**Check Your Understanding — N**

1. What mean is used: amplitudes or squared amplitudes?
2. If the mean is 0.2 and an amplitude is −0.1, what does diffusion produce?
3. Why does the N=16 example not give certainty after just one iteration?

### 3.15 Part C: searching when the number of solutions is unknown

**Source:** Part C, PDF pages 1–34.

The stopping rule uses θ, and θ depends on t. What if t is unknown? Choosing a fixed count for one solution can fail when there are more solutions.

For N=2²⁰, k=804 nearly perfectly finds one marked item. If there are actually four, θ is almost twice as large. The same 1609θ final angle is now close to π rather than π/2, and success is approximately 9.75×10⁻⁷. There are more answers, yet the poorly chosen fixed budget almost always misses them.

#### Randomize the stopping count, then verify

Choose an integer k uniformly from 0,…,M−1. Prepare a fresh uniform state, apply k complete Grover iterations, measure, and verify. A new attempt uses a fresh state and a fresh random k.

For p=t/N=0.01, the success probabilities at k=0,1,2 are approximately 1%,8.7616%,23.0553%. With M=3, each count has probability 1/3, so average success is about 10.939%, or roughly 11%. Doubling M does not generally double success, because added counts can be near peaks or troughs.

#### The random-k lemma, with every algebraic step

For 0<θ<π/2, define the average:

$$P_M=\frac1M\sum_{k=0}^{M-1}\sin^2((2k+1)\theta).$$

Use sin²z=(1−cos2z)/2:

$$P_M=\frac1M\sum_{k=0}^{M-1}
\left[\frac12-\frac12\cos((4k+2)\theta)\right].$$

The M copies of 1/2 add to M/2, and dividing by M leaves 1/2:

$$P_M=\frac12-\frac1{2M}
\sum_{k=0}^{M-1}\cos((4k+2)\theta).$$

We need the cosine sum. The sine addition formulas give:

$$\sin(x+y)-\sin(x-y)=2\cos x\sin y.$$

Indeed the two sin x cos y terms cancel, while the two cos x sin y terms add. Put x=(4k+2)θ and y=2θ:

$$\sin(4(k+1)\theta)-\sin(4k\theta)
=2\cos((4k+2)\theta)\sin2\theta.$$

Since sin2θ>0 on the assumed interval, divide by 2sin2θ:

$$\cos((4k+2)\theta)
=\frac{\sin(4(k+1)\theta)-\sin(4k\theta)}{2\sin2\theta}.$$

Now add. For M=3 the numerator terms are:

$$[\sin4\theta-\sin0]
+[\sin8\theta-\sin4\theta]
+[\sin12\theta-\sin8\theta].$$

Everything in the middle cancels, leaving sin12θ. Such a sum is called **telescoping**. For general M:

$$\sum_{k=0}^{M-1}\cos((4k+2)\theta)
=\frac{\sin4M\theta-\sin0}{2\sin2\theta}
=\frac{\sin4M\theta}{2\sin2\theta}.$$

Substitute into the average:

$$P_M=\frac12-\frac1{2M}
\frac{\sin4M\theta}{2\sin2\theta}
=\frac12-\frac{\sin4M\theta}{4M\sin2\theta}.$$

The 4 in the denominator has two sources: a factor 2 from the sine-squared identity and a factor 2 from the sine-difference identity.

If M≥1/sin2θ, then Msin2θ≥1. Also sin4Mθ≤1. Therefore the subtracted term is at most 1/4, so:

$$P_M\geq\frac12-\frac14=\frac14.$$

If the numerator sine is negative, the average is above 1/2, which also satisfies the bound. The lemma guarantees at least 1/4, not exactly 1/4.

#### Choosing M

If p is known, compute θ=arcsin√p and choose M=⌈1/sin2θ⌉. The ceiling ⌈z⌉ means the smallest integer at least z. For p=0.01:

$$\sin2\theta=2\sqrt{p(1-p)}=2\sqrt{0.0099}\approx0.198997,$$
$$1/\sin2\theta\approx5.02519,\qquad M=6.$$

The exact formula gives average success about 0.359191, which exceeds 1/4.

For 1≤t≤3N/4, p≤3/4 and:

$$\frac1{\sin2\theta}
=\frac1{2\sqrt p\sqrt{1-p}}
\leq\frac1{\sqrt p}=\sqrt{N/t}\leq\sqrt N,$$

because 1−p≥1/4 implies 2√(1−p)≥1. Thus a fixed M=⌈√N⌉ is sufficient on that range. It can be wasteful when t is large.

#### Grow the range only after failure

The slides use this adaptive procedure:

1. Set the real-valued range parameter m=1.
2. Set M=⌈m⌉ and choose k uniformly from 0,…,M−1.
3. Prepare a fresh uniform state and apply k iterations.
4. Measure and verify. If valid, stop.
5. Otherwise set m=min((6/5)m,√N) and repeat.

This grows slowly enough to avoid paying too much for late unsuccessful attempts. Let M* be the scale at which the lemma's threshold is reached. Before that threshold, the geometric growth has total cost proportional to M*: the sum 1+λ+λ²+⋯+λʲ equals (λ^(j+1)−1)/(λ−1), with λ=6/5 fixed.

After the threshold, each fresh attempt fails with probability at most 3/4. The r-th later attempt has cost growing at most proportionally to λʳ and is reached with probability at most (3/4)ʳ. Its expected contribution is bounded by a constant times M*((3/4)λ)ʳ. Here (3/4)(6/5)=9/10<1, so the geometric tail sums to a finite constant times M*. Ceilings and verification add only constant factors.

Consequently the expected query cost is O(√(N/t)) on the range 1≤t≤3N/4 stated in the slides. For denser solution sets, checked uniform sampling already has success above 3/4 per trial. A simple way to make an implementation work efficiently across both regimes is to add a fresh checked uniform sample to each attempt; this is an explicit supplemental option, not an extra step printed in the slide algorithm.

If t=0, no verification can pass. The unbounded repeat-until-success procedure does not halt. A finite search that finds nothing cannot automatically certify that no solution exists. The positive-solution promise and any stopping policy must be specified.

[Open the unknown-solutions explorer](../animations/unknown-solutions.html). Compare the exact finite average with the lemma; run fresh attempts and watch the growing range. A single trial may fail even after the lemma threshold—the guarantee is probabilistic.

<details>
<summary>Optional embedded preview</summary>

<iframe src="../animations/unknown-solutions.html" title="the unknown-solutions explorer" width="100%" height="1100" style="border:0;" loading="lazy"></iframe>

</details>

**Check Your Understanding — O**

1. Why can a budget chosen for t=1 fail badly for t=4?
2. Where do the two factors of 2 in the random-k denominator come from?
3. Why is the growth factor 6/5 compatible with a failure probability at most 3/4?

### 3.16 Amplitude amplification: replace the uniform start by A

**Source:** Part C, PDF pages 35–74.

Grover starts with a uniform distribution over labels. Suppose instead a reversible algorithm A already prepares a useful, nonuniform candidate state:

$$|\psi\rangle=A|0^n\rangle.$$

Measuring this state gives a good output with probability p>0. We also need access to A†=A⁻¹ and a coherent good-output checker. These are real assumptions: an already measured black-box procedure is not automatically a usable coherent A.

**Why we need this:** a useful candidate generator can give some answers higher initial weight. We want to improve its success without replacing that starting distribution by a uniform one.

Group the original amplitudes into their normalized good and bad parts:

$$|g\rangle=\frac{\Pi_g|\psi\rangle}{\sqrt p},\qquad
\|b\rangle=\frac{(I-\Pi_g)\|\psi\rangle}{\sqrt{1-p}},$$

$$|\psi\rangle=\sqrt p|g\rangle+\sqrt{1-p}|b\rangle
=\sin\theta|g\rangle+\cos\theta|b\rangle.$$

These group states are generally **not uniform**. The formulas assume 0<p<1; p=1 already succeeds, and p=0 cannot be amplified by these iterations.

#### A complete nonuniform example from the slides

The printed starting state is:

$$|\psi\rangle=\frac12|0\rangle+\frac{\sqrt3}{4}|1\rangle
+\frac14|2\rangle+\frac1{\sqrt2}|3\rangle,$$

with good labels 1 and 2. The coefficient √3/4 means (√3)/4, not √(3/4). Check the four probabilities:

$$1/4,\quad3/16,\quad1/16,\quad1/2,$$

which add to 4/16+3/16+1/16+8/16=1. Good probability is p=3/16+1/16=1/4.

Normalize the good component by dividing by √p=1/2:

$$|g\rangle=\frac{(\sqrt3/4)|1\rangle+(1/4)|2\rangle}{1/2}
=\frac{\sqrt3}{2}|1\rangle+\frac12|2\rangle.$$

The bad weight is 1−p=3/4, whose square root is √3/2:

$$|b\rangle=\frac{(1/2)|0\rangle+(1/\sqrt2)|3\rangle}{\sqrt3/2}
=\frac1{\sqrt3}|0\rangle+\sqrt{\frac23}|3\rangle.$$

The last coefficient follows from (1/√2)(2/√3)=2/√6=√(2/3). Reconstructing ψ gives (1/2)g+(√3/2)b, with the four original coefficients recovered.

#### The two operations

First flip the sign of the good component:

$$Z_g=I-2\Pi_g,\qquad
Z_g|\psi\rangle=-\sin\theta|g\rangle+\cos\theta|b\rangle.$$

Second, reflect about the **original** ψ:

$$R_\psi=2|\psi\rangle\langle\psi|-I.$$

Use the same change-of-basis construction as before:

$$R_\psi=A(2|0^n\rangle\langle0^n|-I)A^\dagger
=AZ_{\mathrm{OR}}A^\dagger.$$

To verify, expand the product as 2A|0ⁿ⟩⟨0ⁿ|A†−AA†. The first term is 2|ψ⟩⟨ψ|; the second is I. In circuit order, apply A†, then Z_OR, then A. Each round is:

$$Q=R_\psi Z_g.$$

There are no measurements between rounds. The invariant good–bad plane and matrix calculation are the same as in Grover, with √p replacing √(t/N). Thus:

$$Q^kA|0^n\rangle=
\sin((2k+1)\theta)|g\rangle+
\cos((2k+1)\theta)|b\rangle,$$

$$P_k=\sin^2((2k+1)\theta),\qquad
\theta=\arcsin\sqrt p.$$

For the printed example p=1/4, θ=30°. One round reaches 90° and the final state is g. Its outcome probabilities are 3/4 for label 1, 1/4 for label 2, and zero for 0 and 3. Amplification preserves the original relative amplitudes within the good group; it does not make the good labels equally likely.

For p=0.01, selected iteration counts give approximately:

| k | Angle in degrees | Good probability |
|---|---:|---:|
| 0 | 5.74 | 1.00% |
| 1 | 17.22 | 8.76% |
| 3 | 40.17 | 41.62% |
| 5 | 63.13 | 79.57% |
| 7 | 86.09 | 99.53% |
| 9 | 109.04 | 89.35% |

Small variations from the slides' integer percentages come from rounding. Too many rounds again overshoot.

For known p, choose k=round(π/(4θ)−1/2). The proof from Section 3.13 gives P_k≥1−p and k≤π/(4√p). Each round calls Z_g, A†, and A; state preparation uses one additional A. Counting A and A† invocations separately gives 2k+1 such uses. The total is O(1/√p), compared with O(1/p) independent repetitions for constant success.

The single-run bound 1−p guarantees at least 2/3 when p≤1/3. When p is larger, direct repeated checked preparation already achieves constant success in a constant number of calls. At p=1/2 the unmodified rotation gives probability 1/2 at every integer k; do not claim a single rounded run always meets the 2/3 target.

[Open the amplitude-amplification animation](../animations/amplitude-amplification.html). Start with the printed nonuniform example, then vary p. Notice that the good-label probability ratio remains 3:1 while their total probability rises and falls.

<details>
<summary>Optional embedded preview</summary>

<iframe src="../animations/amplitude-amplification.html" title="the amplitude-amplification animation" width="100%" height="1100" style="border:0;" loading="lazy"></iframe>

</details>

**Check Your Understanding — Q**

1. Why do we need A† as well as A?
2. In the printed example, what are p and the normalized good state?
3. After successful amplification of this example, are labels 1 and 2 equally likely?

### 3.17 The next-lecture preview

**Source:** handwritten Part C, PDF page 75.

The professor lists counting, minimum finding, and element distinctness as future applications. In plain language, these ask how many answers there are, which item is smallest, and whether any items repeat. The supplied material does not develop those algorithms. This preview should not be mistaken for a completed amplitude-estimation or quantum-counting lesson merely because the uploaded filenames contain “Estimation.”

### 3.18 The BBBV lower bound: why generic search needs √N queries

**Source:** Part C, PDF pages 76–87.

An upper bound shows an algorithm exists. A **lower bound** shows that every algorithm in a specified model needs at least some amount of a resource. Grover gives an O(√N) query upper bound for one marked item. The Bennett–Bernstein–Brassard–Vazirani (BBBV) argument shows an Ω(√N) lower bound.

**Intuition:** a correct algorithm must respond differently to an empty input and to a mark at any possible address. Each query can change only the part of the quantum state addressing the mark. One normalized state cannot put a large amount of weight at every address simultaneously. We compare the final separation required for correctness with the separation that T queries can create.

#### Step 0: specify the promise and the query circuit

The hidden input is either all zeros, called 0ᴺ, or exactly one 1 at position i, called eᵢ. The algorithm must answer NO on the empty input and YES on every one-mark input with probability at least 2/3.

The most general unitary-query circuit can be written as fixed operations U₀,U₁,…,U_T with T oracle calls interleaved. A query acts on address j, answer bit b, and workspace w:

$$O_f|j,b,w\rangle=|j,b\oplus f(j),w\rangle.$$

The U operations are independent of the hidden input. The workspace can be large. Classical randomness or intermediate measurements do not evade this model: one may coherently store the random choices or measurement outcomes in extra workspace and defer the final readout. No restriction to Grover-shaped circuits is being assumed.

On empty input the oracle is I. On one mark at i it is Oᵢ. Let φ(k) be the empty-run state just before query k+1, after the same preceding fixed operations, and ψᵢ(k) the corresponding marked-run state. At the final comparison use k=T. Define:

$$D_i(k)=\|\,|\psi_i(k)\rangle-|\phi(k)\rangle\,\|.$$

Both runs begin with the same state, so Dᵢ(0)=0. A common unitary preserves this distance because its conjugate transpose times itself is I.

#### Step 1: correctness requires constant final separation

Let P be the projector corresponding to the final YES answer. Write a=‖Pψᵢ(T)‖ and b=‖Pφ(T)‖. The YES probabilities are a² and b². Correctness gives a²≥2/3 and b²≤1/3, hence:

$$\frac13\leq|a^2-b^2|.$$

The reverse triangle inequality says |‖u‖−‖v‖|≤‖u−v‖. Apply it to the projected vectors:

$$|a-b|\leq\|P(\psi_i(T)-\phi(T))\|
\leq\|\psi_i(T)-\phi(T)\|=D_i(T).$$

The second inequality holds because an orthogonal projector cannot increase length. Since 0≤a,b≤1, we also have a+b≤2. Thus:

$$|a^2-b^2|=|a-b|(a+b)\leq2D_i(T).$$

Combine the lower and upper bounds:

$$\frac13\leq2D_i(T)\quad\Longrightarrow\quad D_i(T)\geq\frac16.$$

This is true for every i, not merely an average address.

#### Step 2: bound the change caused by one query

At address i, Oᵢ applies X to the answer qubit. Recall X|+⟩=|+⟩ and X|−⟩=−|−⟩. So only the component with address i **and** answer state |−⟩ changes sign.

Let Πᵢ project onto that component, with any workspace. Algebraically Πᵢ=|i⟩⟨i|⊗|−⟩⟨−|⊗I_work. Split the empty-run state:

$$v_i=\Pi_i|\phi(k)\rangle,\qquad
u_i=(I-\Pi_i)|\phi(k)\rangle,$$

$$|\phi(k)\rangle=u_i+v_i,\qquad
O_i|\phi(k)\rangle=u_i-v_i.$$

Subtract the before vector from the after vector: (uᵢ−vᵢ)−(uᵢ+vᵢ)=−2vᵢ. Let mᵢ(k)=‖vᵢ‖², the affected squared weight. Then:

$$\|(O_i-I)|\phi(k)\rangle\|
=2\|v_i\|=2\sqrt{m_i(k)}.$$

The square root matters. If mᵢ=1/16, the query effect is 2(1/4)=1/2, not 2/16.

#### Step 3: compare the two evolving runs through an intermediate state

Insert Oᵢφ(k) between Oᵢψᵢ(k) and φ(k), then use the triangle inequality:

$$\|O_i\psi_i(k)-\phi(k)\|
\leq\|O_i\psi_i(k)-O_i\phi(k)\|
+\|O_i\phi(k)-\phi(k)\|.$$

The first term equals Dᵢ(k), because Oᵢ is unitary. The second equals 2√mᵢ(k). The next common U preserves distances, giving:

$$D_i(k+1)\leq D_i(k)+2\sqrt{m_i(k)}.$$

Starting with zero distance and adding this inequality over all T queries:

$$D_i(T)\leq2\sum_{k=0}^{T-1}\sqrt{m_i(k)}.$$

This is the **hybrid argument**: compare marked and empty runs via one carefully chosen intermediate state. The comparison arrows are not extra operations the algorithm performs.

#### Step 4: one normalized state has a limited total weight

For a fixed k, all mᵢ(k) are computed from the **same empty-run state** φ(k). Their projected components are mutually orthogonal. Consequently:

$$\sum_{i=1}^{N}m_i(k)\leq1.$$

The sum may be below 1 because some answer-qubit weight lies in |+⟩ and is unaffected. This is why we may add the budgets across addresses; using a different unrelated state for each address would not justify this inequality.

We need a bound on ∑√mᵢ, not on ∑mᵢ. Cauchy–Schwarz says (∑aᵢbᵢ)²≤(∑|aᵢ|²)(∑|bᵢ|²). Use aᵢ=1 and bᵢ=√mᵢ:

$$\sum_i\sqrt{m_i(k)}
\leq\sqrt{\sum_i1^2}\sqrt{\sum_im_i(k)}
\leq\sqrt N.$$

For N=4, concentrated weights (1,0,0,0) give ∑√mᵢ=1. Equal weights (1/4,1/4,1/4,1/4) give 4(1/2)=2=√4. Spreading weight helps the summed budget but cannot make it exceed √N.

#### Step 5: add over addresses and queries

Sum the hybrid bound over i:

$$\sum_iD_i(T)
\leq2\sum_i\sum_{k=0}^{T-1}\sqrt{m_i(k)}
=2\sum_{k=0}^{T-1}\sum_i\sqrt{m_i(k)}
\leq2T\sqrt N.$$

But correctness requires Dᵢ(T)≥1/6 at all N addresses:

$$\sum_iD_i(T)\geq\frac N6.$$

Therefore the same total separation obeys both:

$$\frac N6\leq\sum_iD_i(T)\leq2T\sqrt N,$$

$$T\geq\frac{N}{12\sqrt N}=\frac{\sqrt N}{12}.$$

The numerical constant is deliberately loose. The significant conclusion is T=Ω(√N).

#### From decision back to search

Suppose a search algorithm uses S queries and finds the marked address with probability at least 2/3 when one exists. Run it and verify its output with one extra query. On an empty input, verification always says no. On a marked input, it says yes with probability at least 2/3. This creates an (S+1)-query decision algorithm. Hence:

$$S+1\geq\sqrt N/12,\qquad S\geq\sqrt N/12-1.$$

Thus unstructured search requires Ω(√N) queries, matching Grover's O(√N) scale. For N=144, this loose decision inequality only says T≥1; it is not a tight small-N prediction. Its purpose is asymptotic scaling.

![BBBV separation budget](../images/bbbv-budget.svg)

[Open the BBBV budget explorer](../animations/bbbv-budget.html). Redistribute a fixed weight among addresses and compare ∑√mᵢ with √N. The display illustrates the inequalities; it is not a simulation proving a particular T-query algorithm exists.

<details>
<summary>Optional embedded preview</summary>

<iframe src="../animations/bbbv-budget.html" title="the BBBV budget explorer" width="100%" height="1100" style="border:0;" loading="lazy"></iframe>

</details>

**Limits of the conclusion:** the proof concerns black-box unstructured access and bounded-error success. It does not prohibit faster algorithms that exploit a specific problem's additional structure. It also does not say the number of elementary gates or seconds equals the number of queries.

**Check Your Understanding — R**

1. Why must the final states for an empty input and a marked input be separated?
2. Which component changes under a one-mark bit oracle?
3. Where is Cauchy–Schwarz used, and what does it bound?

## 4. Important Formulas

| Formula | Meaning and when to use it |
|---|---|
| N=2ⁿ | Number of n-bit candidate labels. |
| P(x)=\|αₓ\|² | Computational-basis probability of one label. |
| ∑\|αₓ\|²=1 | Normalization; check before interpreting amplitudes as a state. |
| O_f\|x,b⟩=\|x,b⊕f(x)⟩ | Reversible checker; x is retained. |
| Z_f\|x⟩=(−1)^f(x)\|x⟩ | Sign marking; immediate probabilities do not change. |
| O_f\|x⟩\|−⟩=(−1)^f(x)\|x⟩\|−⟩ | Phase kickback from a bit oracle. |
| R_u=2\|u⟩⟨u\|−I | Reflection about a unit reference vector u. |
| a=⟨u\|ψ⟩, w=ψ−au | Along-reference coefficient and perpendicular component. |
| D=2\|v⟩⟨v\|−I=HₙZ_ORHₙ | Grover diffusion about the uniform starting state. |
| Z_OR=2\|0ⁿ⟩⟨0ⁿ\|−I | Keep zero label; negate all other basis labels. |
| sin²θ=t/N | Initial good probability for uniform Grover search. |
| G=DZ_f | One iteration: rightmost operation acts first. |
| P_k=sin²((2k+1)θ) | Success after k complete iterations. |
| k=round(π/(4θ)−1/2) | Stop nearest the first peak when θ is known. |
| P_k≥1−t/N | Bound for the rounded uniform-search count; not exact equality. |
| k≤(π/4)√(N/t) | Uniform-search query upper bound before verification. |
| αₓ→2ᾱ−αₓ | Diffusion as reflection of amplitudes about their arithmetic mean. |
| P_M=1/2−sin(4Mθ)/(4Msin2θ) | Exact uniform random-k average, for 0<θ<π/2. |
| M≥1/sin2θ ⇒ P_M≥1/4 | Random-k lemma; M is a range size, not the actual sampled k. |
| ψ=A\|0ⁿ⟩, sin²θ=p | General amplitude-amplification setup. |
| Q=AZ_ORA†Z_g | One amplitude-amplification round. |
| O(1/√p) | Coherent A/A† and checking cost for constant success. |
| Dᵢ(k+1)≤Dᵢ(k)+2√mᵢ(k) | Hybrid bound on the distance added by one query. |
| ∑ᵢ√mᵢ(k)≤√N | Total per-query bound from normalization and Cauchy–Schwarz. |
| N/6≤∑ᵢDᵢ(T)≤2T√N | Required separation versus available separation. |
| T≥√N/12 | Loose BBBV decision bound; establishes Ω(√N). |

## 5. Key Concepts Summary

An oracle query checks a candidate coherently. A bit oracle preserves the input and XORs f(x) into an answer bit. Preparing that answer bit in |−⟩ makes the same query apply a relative sign to marked candidate branches.

A sign change alone does not change the immediate basis probabilities. Diffusion reflects the state about its original uniform direction and turns the relative signs into different amplitudes. In the good–bad plane, the oracle and diffusion are two reflections whose product rotates the state by 2θ.

After k rounds the success probability is sin²((2k+1)θ). Stop near the first peak. Continuing past it can reduce success. Unknown solution counts can be handled by random stopping counts and fresh verified attempts over an adaptively growing range.

Amplitude amplification uses the same geometry for a general coherent preparation A, replacing Hₙ by A and using A† to construct the starting-state reflection. The good and bad group states inherit A's amplitudes; they need not be uniform.

BBBV proves that a general black-box quantum algorithm cannot create enough distinguishability at every possible marked address with asymptotically fewer than √N queries. This explains the optimal quadratic query improvement for unstructured search.

## 6. Glossary

| Term | Simple meaning | Why it matters |
|---|---|---|
| Oracle | A specified operation that answers a function query | Defines what information is accessible. |
| Query complexity | Number of oracle uses | The principal resource counted here. |
| Candidate register | Qubits encoding a candidate label | Holds the search input. |
| Ancilla | A helper qubit or register | Enables reversible checking and kickback. |
| Amplitude | A possibly complex coefficient of a basis state | Its squared magnitude gives probability. |
| Computational basis | The bit-string basis | Measurement returns one of these labels. |
| Bra | Conjugate-transposed ket | Needed for correct complex inner products. |
| Projector | Operator that keeps a component in a subspace | Defines the good part and reflection axes. |
| Unitary | Length-preserving, reversible gate | Describes coherent ideal circuit operations. |
| Global phase | Common magnitude-one factor on the entire state | Does not alter state predictions. |
| Relative phase | Phase difference between components | Can change interference. |
| Phase kickback | Conditional action on an eigenstate becomes a branch phase | Converts the bit oracle into sign marking. |
| Orthogonal | Having zero inner product | Separates independent group directions. |
| Diffusion | Reflection about the initial uniform state | Combines with sign marking to rotate amplitudes. |
| Inversion about the mean | α→2ᾱ−α | Coordinate description of diffusion. |
| Marked state | A candidate for which f(x)=1 | A valid search output. |
| Invariant plane | A two-dimensional span preserved by the operations | Makes a large-register calculation geometric. |
| Overshoot | Rotating past the useful peak | Explains the need to stop. |
| Coherent | No intermediate readout destroys the needed superposition | Required for amplitude amplification. |
| A† | Conjugate transpose and inverse of a unitary A | Builds reflection about A's starting state. |
| Telescoping sum | Sum whose interior terms cancel | Evaluates the random-k average. |
| Expected cost | Average resource use over random outcomes | Appropriate for adaptive repeated attempts. |
| Lower bound | Resource requirement for every method in a model | Establishes the limitation of generic search. |
| Hybrid argument | Comparison through intermediate states | Bounds the distance accumulated per query. |
| Cauchy–Schwarz | Inequality controlling an inner-product sum | Limits total affected amplitude across addresses. |

## 7. Practice Questions

First answer the checks at the ends of the teaching sections. Then work the mixed set in [practice_questions.md](../practice/practice_questions.md). It includes conceptual, numerical, application, and multiple-choice questions.

All answers, including answers to each **Check Your Understanding**, are in a separate [worked answer section](../practice/answers.md). Try the questions before opening it. Use the [offline concept quiz](../animations/concept-quiz.html) for immediate feedback on common misconceptions.

## 8. Final Revision Notes

Before calculating, write down n, N, t or p, the basis order, and what one query means.

- Candidate probabilities are squared magnitudes. Negative amplitudes are allowed.
- A bit flip changes a label; a phase flip changes a sign.
- With helper |−⟩, a bit-oracle call produces (−1)^f(x) on candidate branches.
- A reflection 2|u⟩⟨u|−I requires normalized u; its perpendicular component changes sign.
- Grover's axes are good and bad group states. They are not automatically single bit strings.
- Oracle first, diffusion second: θ→−θ→3θ.
- After k rounds: angle (2k+1)θ; good probability sin² of that angle.
- Exact stopping uses θ=arcsin√(t/N). The √(N/t) estimate is a small-fraction approximation to the iteration count.
- Rounded-run success is at least 1−t/N, not always exactly that value.
- Verification adds one query. Oracle implementation and diffusion gates also have a cost.
- Random-k averaging needs a finite range M; independent attempts must prepare fresh states.
- General amplification needs A, A†, and a coherent checker. Within-group amplitude ratios are preserved.
- BBBV combines a required constant gap for each address with a per-query total budget O(√N).
- Grover is optimal for unstructured **query access**. This does not settle every structured computational problem.

## 9. Interactive Learning

Every file below is self-contained HTML with inline styles, JavaScript, and SVG. No internet connection, package installation, CDN, or server is required. Open a file in your browser after extracting the ZIP. A renderer that blocks local HTML can still display these links; open them in a normal browser.

| Learning tool | What to explore |
|---|---|
| [Search and SAT](../animations/search-and-sat.html) | Complete assignments, clause evaluation, fixed yes/no answers, and classical query counts. |
| [Reversible bit oracle](../animations/bit-oracle.html) | XOR, input preservation, inverse-by-repetition, and a superposition. |
| [Phase kickback](../animations/phase-kickback.html) | Helper preparation, conditional phase, and cleanup. |
| [Vector reflection](../animations/vector-reflection.html) | Projection a, perpendicular component w, and the reflected vector. |
| [Diffusion circuit](../animations/diffusion-circuit.html) | X–CCZ–X, the zero-state sign pattern, and the global-sign difference. |
| [Grover search](../animations/grover-search.html) | Signed amplitudes, the mean, two reflections, and the stopping peak. |
| [Unknown solutions](../animations/unknown-solutions.html) | Random k, its exact average, the lemma threshold, and growing ranges. |
| [Amplitude amplification](../animations/amplitude-amplification.html) | A nonuniform start, good/bad profiles, and amplified probabilities. |
| [BBBV budget](../animations/bbbv-budget.html) | Normalized address weights, square roots, and the summed separation inequalities. |
| [Concept quiz](../animations/concept-quiz.html) | Questions with explanations, including common phase and stopping errors. |

The SVG diagrams embedded throughout the notes are local vector images in `images/`. They remain sharp when zoomed. Every tool has a direct link. Optional embedded previews appear in collapsible sections for Markdown viewers that allow local frames. Use the standalone link if your viewer blocks an embedded preview.

## Appendix: Source Coverage and Corrections

### Coverage map

| Source material | Main coverage in these notes |
|---|---|
| Part A transcript, lines 35–192 | Context, structured-oracle recap, fixed functions, quadratic search objective; Sections 3.1–3.2. |
| Transcript, lines 193–260 | Formal search, SAT and assignment verification; Section 3.2. |
| Transcript, lines 261–395 | Classical certainty, limited queries, random guesses, lower bound; Section 3.3. |
| Transcript, lines 396–460 | Unitarity, reversible XOR oracle, applying it twice; Section 3.4. |
| Transcript, lines 461–542 | Phase oracle, four labels, unchanged probabilities, overlap; Section 3.5. |
| Transcript, lines 543–650 | Kickback, global versus relative phase, preparation and cleanup; Section 3.6. |
| Transcript, lines 651–767 | Reflection, projection, orthogonal component, 3D question; Section 3.7. |
| Transcript, lines 768–850 | Uniform state, parallel H gates, factorization of diffusion; Section 3.8. |
| Transcript, lines 851–1001 | Failed simple gate proposals, multi-controlled Z, global sign, costs, closing recap; Section 3.9. |
| Part B, PDF pages 60–92 | Good/bad states, geometry, matrix multiplication, k iterations; Sections 3.10–3.11. |
| Part B, PDF pages 93–121 | Fractions, overshoot, stopping proof and resource count; Sections 3.12–3.13. |
| Part B, PDF pages 122–133 | Mean inversion and hand calculations; Section 3.14. |
| Part C, PDF pages 1–34 | Unknown t, random-k proof, range selection and adaptive search; Section 3.15. |
| Part C, PDF pages 35–74 | General amplification, weighted example, A† reflection, costs; Section 3.16. |
| Part C, PDF page 75 | Future applications announcement; Section 3.17. |
| Part C, PDF pages 76–87 | Full BBBV argument and decision-to-search conversion; Section 3.18. |

### Corrections applied

- “Face oracle,” “cat,” “resistor,” “head amount,” “set,” and “exhort” are corrected to phase oracle, ket, register, Hadamard, SAT, and XOR where the context establishes the intended word.
- The number of candidates N is distinguished from the number of qubits n throughout.
- The recap's blanket “exponential” description is qualified: Bernstein–Vazirani has n-versus-one query complexity.
- The classical bound is 2N/3−1, not an exponential expression.
- Inner product is called overlap, while vector distance is a separate quantity.
- The reflection coefficient ⟨u|ψ⟩ is a projection amplitude, not generally a normalization factor.
- Ideal closed-circuit unitary gates are distinguished from measurement and general noisy quantum processes.
- The necessary bit-to-phase conversion is proved without claiming an unconditional reverse conversion from an uncontrolled phase oracle.
- An unentangled unchanged ancilla can be ignored mathematically; cleaning it to zero is a useful circuit convention rather than a universal necessity before any register can be disregarded.
- X–multi-controlled-Z–X implements −Z_OR. The sign equivalence is stated for uncontrolled use, with the controlled-use distinction explained.
- Multi-controlled-Z decomposition is not claimed to use copies of CZ alone. The O(n) gate statement includes a suitable gate-set and workspace assumption.
- The phase oracle is a reflection about the bad axis on the invariant plane, not generally a rank-one reflection about the uniform bad vector throughout the full space.
- The printed nonuniform example uses coefficient (√3)/4; normalization resolves the ambiguous handwritten form.
- The rounded stopping probability is bounded below by 1−p; it is not asserted equal to that bound or at least 2/3 for all p in one run.
- The handwritten ETH remark does not follow from Grover search. The notes distinguish classical hypotheses, quantum bounds, and exponential versus subexponential scaling.
- Later counting, minimum-finding, and element-distinctness algorithms are identified as previews rather than invented lecture content.

The explanations, small examples, and interactive controls are teaching additions. They are not presented as extra spoken statements by the professor.
