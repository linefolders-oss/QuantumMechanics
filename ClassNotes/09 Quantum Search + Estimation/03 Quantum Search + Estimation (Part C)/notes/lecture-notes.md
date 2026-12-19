# Quantum Search + Estimation · Part C

## 1. Introduction

Imagine a checker that can tell you immediately whether a proposed answer works. It will accept or reject a guess, but it will never tell you how many possible answers pass. How do you decide when a quantum search should stop?

Start with a surprise from the lecture. When **1%** of the initial probability is on good answers, seven complete Grover rounds give about **99.53%** success. Fifteen rounds give only **0.1325%**. Continuing a perfectly working computation can take you away from the answer.

This lesson develops two ideas.

1. **When the number of solutions is unknown**, choose a stopping time at random, measure, check, and widen the range after a failed check. We will prove why this works.
2. **When a useful circuit already exists**, use its own starting state as the mirror. This generalization is called amplitude amplification. We will follow four unequal amplitudes all the way to the output.

The final pages of the slide deck give a third result. A quantum algorithm needs on the order of $\sqrt N$ queries in the one-mark black-box problem. The professor announced that result and stopped the spoken class before its proof. The [slide supplement](#bbbsupp) follows the closing questions.

**How to study.** If kets and angles are new, work through Section 2 with a pencil. At each interactive lesson, predict the next number before using **Next step**. A written example, an offline tool, and a short check address the same idea in different ways. Worked answers are [in a separate file](../practice/answers.md).

**Reading map.** [Foundations](#foundations) · [Classroom questions](#opening) · [Unknown solution count](#unknown) · [Proof of the random stopping rule](#proof) · [Adaptive search](#adaptive) · [Amplitude amplification](#amplify) · [Four-state example](#fourstate) · [Slide supplement](#bbbsupp) · [Formula sheet](#formulas) · [Practice](#practice) · [All tools](#tools)

<a id="foundations"></a>

## 2. Prerequisite Concepts

### 2.1 What is a candidate?

A candidate is one possible answer. With two bits, the four candidates are $00,01,10,11$. We often shorten them to the decimal labels $0,1,2,3$. Thus $|2\rangle$ in the four-label example means $|10\rangle$ on two qubits. Each additional bit doubles the number of possible strings.

| Symbol | Read it as | Example |
|---|---|---|
| $n$ | Number of candidate qubits | $n=4$ |
| $N$ | Number of labels in the full register | $N=2^4=16$ |
| $f(x)$ | The yes or no test on label $x$ | $f(6)=1$ means 6 passes |
| $t$ | Number of labels that pass | $t=4$ |
| $p$ | Chance that a measurement of the prepared state passes | Uniform start gives $4/16=1/4$ |
| $\theta$ | Angle specifying that initial chance | $\sin^2\theta=p$ |
| $k$ | Completed pairs of reflections in one attempt | $k=0$ is allowed |
| $M$ | Number of possible stopping counts | $M=3$ allows $0,1,2$ |

A **qubit** can be prepared with two amplitudes. A register of $n$ qubits has one amplitude per label. The question “which label will I see?” is answered by measurement. The question “does that label pass?” is answered by the checker.

### 2.2 Kets, amplitudes and measurement

Think of a ket as a column of numbers with a name. The order of the entries matters. The two standard one-qubit directions are

$$
|0\rangle=\begin{pmatrix}1\\0\end{pmatrix},\qquad
|1\rangle=\begin{pmatrix}0\\1\end{pmatrix}.
$$

Suppose we have $|\psi\rangle=\frac35|0\rangle-\frac45|1\rangle$. Multiply each column by its coefficient, then add matching entries.

$$
|\psi\rangle=
\begin{pmatrix}3/5\\0\end{pmatrix}
+\begin{pmatrix}0\\-4/5\end{pmatrix}
=\begin{pmatrix}3/5\\-4/5\end{pmatrix}.
$$

The numbers $3/5$ and $-4/5$ are **amplitudes**. Measurement in this basis returns one label. Its probability is the squared magnitude of its amplitude.

$$
P(0)=\left|\frac35\right|^2=\frac9{25},\qquad
P(1)=\left|-\frac45\right|^2=\frac{16}{25}.
$$

The two probabilities sum to $(9+16)/25=1$. The minus sign disappears on squaring. It can still change the result when amplitudes are added or subtracted before the next measurement. Reinforcement and cancellation of amplitudes are called **interference**.

### 2.3 Why conjugates appear in the calculation

A complex number has a real part and an imaginary part. Write $z=a+bi$, where $i^2=-1$. The conjugate $z^*=a-bi$ reverses the imaginary part. Multiplying by the conjugate produces a real, nonnegative value.

$$
\begin{aligned}
z^*z&=(a-bi)(a+bi)\\
&=a^2+abi-abi-b^2i^2\\
&=a^2-b^2(-1)\\
&=a^2+b^2=|z|^2.
\end{aligned}
$$

For example $i^2=-1$, while $i^*i=(-i)i=1$. A probability must be nonnegative. This is why squaring a general complex amplitude without taking its magnitude gives the wrong rule.

To make a **bra** from a ket, turn its column into a row and conjugate each entry. The dagger symbol $^\dagger$ means both operations together. For $|u\rangle=(\alpha,\beta)^T$, with $T$ denoting ordinary transpose,

$$
\begin{aligned}
\langle u|&=(\alpha^*,\beta^*),\\
\langle u|u\rangle
&=(\alpha^*,\beta^*)\begin{pmatrix}\alpha\\\beta\end{pmatrix}\\
&=\alpha^*\alpha+\beta^*\beta\\
&=|\alpha|^2+|\beta|^2.
\end{aligned}
$$

We multiplied the first row entry by the first column entry, did the same for the second pair, then added. The result is the **squared length**. Its square root is the norm $\lVert u\rVert$. A state is normalized when that squared length equals 1, because one of the measurement outcomes must occur.

For $|u\rangle=(1,i)^T/\sqrt2$ we get

$$
\langle u|u\rangle=\frac{1}{2}(1\cdot1+(-i)i)
=\frac{1-i^2}{2}=\frac{1+1}{2}=1.
$$

For two different vectors, $\langle u|v\rangle$ measures their overlap. If it is zero, the vectors are **orthogonal**. For example $\langle0|1\rangle=1\cdot0+0\cdot1=0$. Projecting $|v\rangle$ onto a unit direction $|u\rangle$ keeps the amount $\langle u|v\rangle$ in that direction. The projected vector is $|u\rangle\langle u|v\rangle$.

### 2.4 How gates and tensor products prepare a uniform start

A gate acts by matrix multiplication. A **unitary** gate $U$ satisfies $U^\dagger U=UU^\dagger=I$, where the identity $I$ leaves any column unchanged. The inverse of $U$ is $U^\dagger$. Length stays fixed because

$$
\lVert U|v\rangle\rVert^2
=\langle v|U^\dagger U|v\rangle
=\langle v|I|v\rangle
=\langle v|v\rangle.
$$

The Hadamard gate $H$ gives equal magnitudes to the two entries when its input is a basis state. Work through both rows.

$$
\begin{aligned}
H|0\rangle
&=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}
\begin{pmatrix}1\\0\end{pmatrix}
=\frac1{\sqrt2}\begin{pmatrix}1\cdot1+1\cdot0\\1\cdot1-1\cdot0\end{pmatrix}
=\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}=|+\rangle,\\
H|1\rangle
&=\frac1{\sqrt2}\begin{pmatrix}1\cdot0+1\cdot1\\1\cdot0-1\cdot1\end{pmatrix}
=\frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix}=|-\rangle .
\end{aligned}
$$

A **tensor product**, written $\otimes$, combines two registers. Take each number in the first column and multiply it by the entire second column. Thus $(a,b)^T\otimes(c,d)^T=(ac,ad,bc,bd)^T$. In basis order $00,01,10,11$,

$$
\begin{aligned}
(H\otimes H)|00\rangle
&=(H|0\rangle)\otimes(H|0\rangle)\\
&=\begin{pmatrix}1/\sqrt2\\1/\sqrt2\end{pmatrix}
\otimes\begin{pmatrix}1/\sqrt2\\1/\sqrt2\end{pmatrix}\\
&=\begin{pmatrix}
(1/\sqrt2)(1/\sqrt2)\\
(1/\sqrt2)(1/\sqrt2)\\
(1/\sqrt2)(1/\sqrt2)\\
(1/\sqrt2)(1/\sqrt2)
\end{pmatrix}
=\frac12\begin{pmatrix}1\\1\\1\\1\end{pmatrix}.
\end{aligned}
$$

There are four amplitudes of $1/2$, each giving probability $1/4$. In $n$ qubits a product of $n$ copies of $1/\sqrt2$ gives $1/\sqrt{2^n}=1/\sqrt N$. The notation $H^{\otimes n}$ means applying one Hadamard to every qubit.

**[Open the interactive lesson · Build the four amplitudes](../animations/hadamard-products.html)**

Change either input bit. Apply each Hadamard and follow the four products, their signs and their measurement probabilities.

<details>
<summary>Show the interactive lesson here</summary>

<iframe src="../animations/hadamard-products.html" title="Build the four amplitudes" width="100%" height="940" loading="lazy" style="border:0"></iframe>

</details>

### 2.5 Angles, mirrors and sums

Draw a unit arrow making angle $\phi$ from a horizontal axis. The horizontal coordinate is $\cos\phi$ and the vertical coordinate is $\sin\phi$. If the vertical axis collects the good answers, the success probability is $\sin^2\phi$. At $30^\circ$ the vertical coordinate is $1/2$, so success is $1/4$. At $90^\circ$ it is 1, so success is certain. The coordinates may be negative. Their squares still add to 1.

**Radians** measure angles using arc length on a unit circle. A half turn is $\pi$ radians or $180^\circ$. To convert an angle in radians to degrees multiply by $180/\pi$. For example $\pi/6$ becomes $30^\circ$. The function $\arcsin$ recovers an angle from its sine. On $0\leq\theta\leq\pi/2$ there is exactly one angle with the required nonnegative sine.

A mirror at angle $\alpha$ takes an arrow at $\phi$ to the opposite side at the same distance. Its signed offset is $\phi-\alpha$. Reverse that offset and add the mirror angle back.

$$
\phi'=\alpha-(\phi-\alpha)=2\alpha-\phi.
$$

For a vector version take $|z\rangle=a|u\rangle+|w\rangle$ with $\langle u|w\rangle=0$ and $\langle u|u\rangle=1$. Its along-mirror part is $|u\rangle\langle u|z\rangle=a|u\rangle$. Keep that part and reverse $|w\rangle$.

$$
\begin{aligned}
R_u|z\rangle
&=a|u\rangle-|w\rangle\\
&=2a|u\rangle-(a|u\rangle+|w\rangle)\\
&=(2|u\rangle\langle u|-I)|z\rangle.
\end{aligned}
$$

Finally, $\sum_{k=0}^{M-1}a_k$ means add $a_0$ through $a_{M-1}$. For $M=3$ we add $a_0+a_1+a_2$. Divide by 3 for their average. A ceiling $\lceil2.07\rceil=3$ rounds up, while $\operatorname{round}(2.07)=2$ chooses the nearest integer. We will need both.

**Check Your Understanding · P**

1. What four probabilities follow from the two-qubit uniform state? Why is each amplitude $1/2$?
2. For $(1,i)^T/\sqrt2$, what goes wrong if you transpose without conjugating?
3. A mirror lies at $30^\circ$. Where does it send an arrow at $-30^\circ$?

## 3. Main Lecture Content

<a id="opening"></a>

### 3.1 What exactly do we count?

*Transcript lines 1–48 · Part C page 1 and Part B pages 110–112*

A student asks whether finding an answer early changes the complexity. Imagine 16 numbered envelopes. A checker can tell you whether an envelope holds a valid ticket. If the first envelope passes, that run used one check. If you must plan for every allowed arrangement, you cannot budget on getting lucky.

**Three questions measure different things.**

- **Worst-case query budget.** How many calls can the algorithm make on the hardest allowed input under its stated limit?
- **Success probability.** For each fixed input, how often does the algorithm return a correct result when it is repeated from scratch?
- **Expected cost.** If the number of tries is random, what is the average cost over that randomness for a fixed input? Rare longer runs can occur.

In particular, the later adaptive algorithm has an expected-cost result. The fixed number of rounds for known $t$ is a different guarantee.

A **query** is one use of the agreed checker operation. One Grover round consists of a phase query followed by diffusion. The diffusion is built from known gates. With $k=7$ there are seven phase queries. A final call to verify the measured label brings that count to eight if verification is included.

**Why start at zero?** We need a common, easy starting point so the cost of preparing a useful state is visible. To prepare $|11\rangle$ from $|00\rangle$, apply an $X$ gate on each wire. To prepare $|++\rangle$, apply two Hadamards instead. Being given the final good state at no cost would change the problem.

**Why count queries when a circuit takes time too?** Let $C_f$ be the gate cost of one implemented phase query and $C_D$ that of diffusion. With $n$ initial Hadamards, the cost before measurement is $n+k(C_f+C_D)$. If $C_f=50$, $C_D=20$, $n=4$, and $k=3$, this is $4+3(50+20)=214$ gates for three queries. These are illustrative gate costs. Under the circuit assumptions used in Part B, diffusion costs $O(n)$ elementary gates per round. Query count alone cannot determine the running time.

**Check Your Understanding · 1**

1. How many phase queries and final checks are needed for four complete rounds and one verification?
2. Can a procedure have an average of three tries and sometimes need eight? Explain.

### 3.2 Knowing a test and knowing an answer are different

*Transcript lines 49–159 · Part C page 1*

Suppose a teacher will mark any answer sheet immediately. Knowing that you want a pass tells you the acceptance criterion. It gives you no particular passing sheet. In **unstructured search** the labels can be in any order. The order gives no relationship between nearby labels and their results.

The professor illustrates this with Boolean satisfiability, usually shortened to **SAT**. A variable takes the value 0 for false or 1 for true. The symbol $\lor$ means OR, $\land$ means AND, and a bar above a variable means its opposite. A clause joined by OR passes if at least one part is true. All three clauses must pass together.

Reading the board on PDF page 1 in bit order $x_1x_2x_3x_4$ gives

$$
\begin{aligned}
C_1&=x_1\lor x_2\lor x_3,\\
C_2&=x_3\lor\overline{x_1}\lor x_2,\\
C_3&=x_4\lor x_2\lor\overline{x_3},\\
f(x)&=C_1\land C_2\land C_3 .
\end{aligned}
$$

There are $2\cdot2\cdot2\cdot2=16$ possible assignments. Start with $0010$. The bits give $\overline{x_1}=1$ and $\overline{x_3}=0$.

$$
\begin{aligned}
C_1&=0\lor0\lor1=1,\\
C_2&=1\lor1\lor0=1,\\
C_3&=0\lor0\lor0=0,\\
f(0010)&=1\land1\land0=0.
\end{aligned}
$$

Now change only the final bit, giving $0011$. Clauses 1 and 2 stay the same. Clause 3 becomes $1\lor0\lor0=1$. Therefore $f(0011)=1$. The useful output of a search is the passing string $0011$.

**A check on all 16 assignments.** When $x_2=1$, each clause already contains a true term. The other three bits can be anything, giving $2^3=8$ passing strings. When $x_2=0$ and $x_3=0$, the first two clauses require $x_1=1$ and $x_1=0$ simultaneously. When $x_2=0$ and $x_3=1$, clause 3 requires $x_4=1$ and either value of $x_1$ works. These are $0011$ and $1011$. Altogether $t=8+2=10$.

**[Open the interactive lesson · Test a candidate on the board](../animations/clause-checker.html)**

Compare 0010 with 0011. Then turn on the second bit and watch all three clauses pass.

<details>
<summary>Show the interactive lesson here</summary>

<iframe src="../animations/clause-checker.html" title="Test a candidate on the board" width="100%" height="940" loading="lazy" style="border:0"></iframe>

</details>

This example also answers the question about fair comparisons. We just exploited the visible $x_2$ in every clause. For a black box we may only learn about $f$ by querying it. A better algorithm for an explicitly given formula can exploit its structure. A comparison to brute force alone cannot establish a speedup over the best specialized method. This particular checker is even **dense**, with $10/16$ of the candidates accepted.

**How does the checker become a quantum operation?** A classical call on $x$ returns $f(x)$. The reversible version preserves $x$ and toggles an answer bit $b$ when $f(x)=1$.

$$
O_f|x,b\rangle=|x,b\oplus f(x)\rangle.
$$

Here $\oplus$ is addition modulo 2. Toggling twice restores $b$. A circuit can compute temporary clause results, combine them into the answer, and then run the temporary computations in reverse. This cleanup keeps abandoned work bits from recording the candidate. The actual circuit and its cost depend on $f$.

For the answer qubit $|-\rangle=(|0\rangle-|1\rangle)/\sqrt2$ a flip gives

$$
X|-\rangle=\frac{|1\rangle-|0\rangle}{\sqrt2}
=-\frac{|0\rangle-|1\rangle}{\sqrt2}=-|-\rangle .
$$

An unmarked branch leaves the helper alone. A marked branch gains the minus sign. Thus

$$
O_f(|x\rangle|-\rangle)=(-1)^{f(x)}|x\rangle|-\rangle,\qquad
Z_f|x\rangle=(-1)^{f(x)}|x\rangle.
$$

This is **phase kickback**. One coherent call acts on all the amplitudes in a superposition. A measurement still returns only one label. The advantage depends on preserving the signs for subsequent interference.

**Classroom discussion.** Compare both methods at the same success requirement on every allowed input. A classical randomized method may also use chance. The quantum model permits coherent calls. That assumption must hold for the circuit being considered. A request to revisit a different algorithm was deferred and did not enter this derivation.

**Check Your Understanding · 2**

1. Which clause rules out $0010$? Which bit changes it into $0011$?
2. Why does knowing $t=10$ fail to identify the ten labels in a black-box problem?
3. Why can a classical method use the shared variable in this written example?

### 3.3 Two reflections give one Grover round

*Transcript lines 160–250 · Part C pages 2–4 · Part B pages 64–92*

Start with the uniform state $|v\rangle$. To see what matters, put the marked labels into one group and the others into a second group. For $0<t<N$, define the set $\mathcal G=\{x:f(x)=1\}$ and the two normalized directions

$$
|g\rangle=\frac{1}{\sqrt t}\sum_{x\in\mathcal G}|x\rangle,\qquad
|b\rangle=\frac{1}{\sqrt{N-t}}\sum_{x\notin\mathcal G}|x\rangle.
$$

Their squared lengths are $t(1/t)=1$ and $(N-t)/(N-t)=1$. They share no basis labels, so all products in their inner product vanish. The directions are perpendicular. Split the full sum and insert the missing normalization factors.

$$
\begin{aligned}
|v\rangle
&=\frac1{\sqrt N}\left(\sum_{x\in\mathcal G}|x\rangle+\sum_{x\notin\mathcal G}|x\rangle\right)\\
&=\frac{\sqrt t}{\sqrt N}|g\rangle+\frac{\sqrt{N-t}}{\sqrt N}|b\rangle\\
&=\sin\theta\,|g\rangle+\cos\theta\,|b\rangle .
\end{aligned}
$$

Measuring any one of the $t$ good labels counts as success. Each initially has probability $1/N$, giving $p=t/N$. Hence $\sin\theta=\sqrt{t/N}$ and $\theta=\arcsin\sqrt{t/N}$. We always draw the **bad coordinate horizontally** and the **good coordinate vertically**.

![The arrow starts at 30 degrees, reflects to minus 30 degrees, then reaches the good axis at 90 degrees.](../images/two-reflections.svg)

The phase oracle reverses every marked amplitude. In this plane it sends the good coordinate to its negative and keeps the bad coordinate. This is a mirror at angle zero. The diffusion $D=2|v\rangle\langle v|-I$ uses the fixed initial direction as its mirror.

| Step | Direction from the bad axis | What changed |
|---|---|---|
| Prepare | $\theta$ | The initial good amplitude is $\sin\theta$. |
| Apply $Z_f$ | $2(0)-\theta=-\theta$ | The sign of the good component flips. |
| Apply $D$ | $2\theta-(-\theta)=3\theta$ | The arrow lands the same distance beyond $v$. |
| Apply $Z_f$ again | $-3\theta$ | The bad axis stays fixed. |
| Apply $D$ again | $2\theta-(-3\theta)=5\theta$ | The initial mirror stays fixed too. |

For any current angle $\phi$, the pair gives $2\theta-(-\phi)=\phi+2\theta$. Starting from $\theta$ and adding $2\theta$ exactly $k$ times gives

$$
\phi_k=\theta+2k\theta=(2k+1)\theta,\qquad
P_k=\sin^2((2k+1)\theta).
$$

For instance, with $N=4,t=1$, the starting angle is $30^\circ$. A single round gives $90^\circ$ and probability 1. Another gives $150^\circ$, whose sine is $1/2$, so success returns to $1/4$. The bad coefficient after the first round is $\cos(3\theta)$, which makes the squared lengths sum to 1.

**Check Your Understanding · 3**

1. In the four-label example, how can the oracle change the state while leaving the probability unchanged?
2. With an initial angle of $10^\circ$, what angles do two complete rounds give?

### 3.4 Why can’t we choose a better mirror?

*Transcript lines 251–343 · Part C pages 3–4*

A student proposes reflecting the initial arrow directly into the good direction. This is a sound geometry question. To send $\theta$ to $90^\circ$, solve $2\alpha-\theta=90^\circ$. Add $\theta$ to each side and divide by 2.

$$
\alpha=\frac{90^\circ+\theta}{2}.
$$

For $\theta=30^\circ$, a $60^\circ$ mirror would work. But knowing the angle does not tell us how to build that mirror on the physical labels. With four possible answers and one mark, the angle is $30^\circ$ whether label 0 or label 3 is marked. The good direction is a different column in those two problems.

The oracle supplies one reflection through its action on the marked labels. We can build the other from a preparation we know. These two available operations justify the algorithm. A different reflection needs its own implementation and cost analysis. This explains the limitation of the standard pair without making a universal claim about every modified quantum algorithm.

**Three questions for the lecture.** How can we search with unknown $t$? Can we improve a circuit whose starting distribution is uneven? What prevents a much faster search when there is one hidden mark? The third question returns in the slide supplement.

**Is this quantum error correction?** Amplitude amplification increases the probability of an outcome accepted by $f$ in an ideal computation. Correcting unwanted physical errors requires additional methods. A stronger good amplitude does not by itself repair faulty gates.

**Check Your Understanding · 4**

1. If the starting angle is $20^\circ$, what mirror angle would map it directly to $90^\circ$?
2. What information about the physical good direction is missing when we know only $t$?

<a id="unknown"></a>

### 3.5 More solutions can make a fixed stopping count worse

*Transcript lines 344–404 · Part C pages 5–9*

**The obstacle.** If we could see the success curve as the computation ran, we could stop at its first peak. That curve is a calculation made by someone who knows $p$. Measuring the actual register gives a sample. It does not display the curve, its slope, or the remaining angle.

A full measurement after round two leaves the observed basis state. Continuing from that label changes the experiment. To test three rounds in the original experiment we must prepare the initial state again. Ideas such as detecting a decline or damping the motion at the peak would need a way to obtain that information and a description of the resulting operation.

**The million-label example.** Hold the number of rounds fixed at 804. Then $2k+1=2(804)+1=1609$. The input size is $N=2^{20}=1{,}048{,}576=1024^2$.

| Calculation | One marked label | Four marked labels |
|---|---:|---:|
| $\sqrt{t/N}$ | $1/1024$ | $2/1024=1/512$ |
| $\theta$ in radians | 0.000976563 | 0.001953126 |
| $1609\theta$ in radians | 1.571289312 | 3.142580123 |
| Nearby direction | $\pi/2$, toward good | $\pi$, opposite the bad axis |
| $\sin^2(1609\theta)$ | 0.999999757 | 0.0000009751 |
| Nearest first-peak count | 804 | 402 |

Why does the last column almost vanish? If $\delta=3.142580123-\pi\approx0.00098747$, then $\sin(\pi+\delta)=-\sin\delta$. For a very small angle in radians $\sin\delta\approx\delta$. Squaring gives about $9.75\times10^{-7}$. The slide's $10^{-6}$ is a useful approximation. The exact value is positive.

![One budget reaches the good axis for one mark and almost returns to the bad axis for four marks.](../images/same-budget.svg)

**The 1% example.** Here $\theta=\arcsin\sqrt{0.01}=\arcsin(0.1)\approx0.10016742$ radians, or $5.73917^\circ$.

$$
\begin{aligned}
P_7&=\sin^2((2\cdot7+1)\theta)=\sin^2(15\theta)\\
&=\sin^2(86.0876^\circ)\approx0.9953444,\\
P_{15}&=\sin^2((2\cdot15+1)\theta)=\sin^2(31\theta)\\
&=\sin^2(177.9143^\circ)\approx0.00132456 .
\end{aligned}
$$

Multiply each decimal by 100 for percentages. The two runs therefore give approximately $99.5344\%$ and $0.13246\%$. The full calculation uses unrounded angles.

**[Open the interactive lesson · Where should the search stop?](../animations/overshoot.html)**

Try 7 and 15 rounds at 1%. Compare the same 804 rounds for one and four marks. Watch the good coordinate change sign or approach zero.

<details>
<summary>Show the interactive lesson here</summary>

<iframe src="../animations/overshoot.html" title="Where should the search stop?" width="100%" height="940" loading="lazy" style="border:0"></iframe>

</details>

**Check Your Understanding · 5**

1. In the 804-round comparison, which quantity changes the size of one turn?
2. Why does checking after two rounds spoil an attempt to continue the same coherent run?
3. In the 1% example, is $0.00132456$ a probability or a percentage? Convert it.

### 3.6 Randomly choose how long to run

*Transcript lines 405–479 · Part C pages 10–13*

Imagine three folded slips marked 0, 1 and 2. Choose one fairly. That number tells you how many complete rounds to perform **in this attempt**. Measuring after all those rounds produces a candidate. Check the candidate with $f$. If a new attempt is needed, draw again and prepare again.

More generally, choose a positive integer $M$, draw $k$ uniformly from $\{0,1,\ldots,M-1\}$ and perform that experiment. There are exactly $M$ possible counts. The largest is $M-1$. Only **one** count is executed per attempt. If $k=0$, we can measure the initial state and check the result.

For $p=0.01$ and $M=3$, use the same $\theta$ as above.

| Slip $k$ | Final angle | Conditional success $P_k$ | Contribution to the average |
|---:|---:|---:|---:|
| 0 | $\theta$ | 0.0100000000 | $0.0100000000/3$ |
| 1 | $3\theta$ | 0.0876160000 | $0.0876160000/3$ |
| 2 | $5\theta$ | 0.2305536256 | $0.2305536256/3$ |

If you want to verify the middle entry without using an inverse sine, put $s=\sin\theta=0.1$ into $\sin3\theta=3s-4s^3$. This gives $0.3-0.004=0.296$ and $0.296^2=0.087616$. For the last entry, $\sin5\theta=5s-20s^3+16s^5=0.5-0.02+0.00016=0.48016$, whose square is $0.2305536256$.

Since each slip has probability $1/3$, apply the rule “probability of this slip times probability of passing given this slip,” then add the three disjoint cases.

$$
\begin{aligned}
P(3)&=\frac13P_0+\frac13P_1+\frac13P_2\\
&=\frac{0.01+0.087616+0.2305536256}{3}\\
&=\frac{0.3281696256}{3}=0.1093898752 .
\end{aligned}
$$

That is about **10.94%**. The slide rounds the individual percentages to 1.0%, 8.8% and 23.1%, then reports about 11%. Here $P_k$ denotes a fixed count and $P(M)$ denotes the whole randomized attempt.

**Does doubling $M$ double the chance?** Write $B$ for the average of the newly included counts $M,\ldots,2M-1$. Both blocks contain $M$ terms. Adding and dividing by $2M$ gives

$$
P(2M)=\frac{M P(M)+M B}{2M}=\frac{P(M)+B}{2}.
$$

| Starting window | Its average | Doubled window | New average |
|---:|---:|---:|---:|
| 3 | 10.94% | 6 | 35.92% |
| 8 | 51.00% | 16 | 49.00% |
| 10 | 59.56% | 20 | 43.80% |

The first average rises by more than a factor of two. The others fall. The spoken comparison of seven and fifteen can also be read as **last allowed counts**. With that convention the windows contain eight and sixteen counts because zero is included. Their averages are close, with a small difference.

![Discrete success values for one percent and the running average over the first M possible counts.](../images/random-window.svg)

The long-run value near one half has a simple explanation. Over a complete continuous cycle, $\sin^2 x$ and $\cos^2 x$ have the same average because shifting by a quarter turn exchanges them. Since $\sin^2 x+\cos^2 x=1$, their common average is $1/2$. A finite set of discrete steps can miss parts of a cycle. The next proof gives the exact correction.

**[Open the interactive lesson · Choose a stopping count at random](../animations/random-window.html)**

Move M from 3 to 6 and then from 10 to 20. Compare the exact window average with a sample from one run.

<details>
<summary>Show the interactive lesson here</summary>

<iframe src="../animations/random-window.html" title="Choose a stopping count at random" width="100%" height="940" loading="lazy" style="border:0"></iframe>

</details>

**Check Your Understanding · 6**

1. With $M=6$, which counts are possible and how many are executed in a single trial?
2. Why do we average squared amplitudes, instead of averaging the amplitudes first?
3. When will doubling the window decrease the average?

<a id="proof"></a>

### 3.7 The random-$k$ lemma, one line at a time

*Transcript lines 480–648 · Part C pages 14–28*

A lemma is a small result used to establish a larger one. This lemma gives us something we can rely on even when some individual values of $k$ are terrible.

> If $0<\theta<\pi/2$ and the integer $M$ satisfies $M\geq 1/\sin(2\theta)$, drawing $k$ uniformly from $0,\ldots,M-1$ produces a good output with probability **at least one quarter**.

The guarantee belongs to the randomized attempt. A particular drawn $k$ can still have a very low success probability.

#### Part 1 · Where the half comes from

Start by writing out the terms to see the first and last angles.

$$
\begin{aligned}
P(M)
&=\frac1M\sum_{k=0}^{M-1}\sin^2((2k+1)\theta)\\
&=\frac{\sin^2\theta+\sin^2(3\theta)+\cdots+\sin^2((2M-1)\theta)}{M}.
\end{aligned}
$$

The cosine double-angle identity is $\cos(2x)=\cos^2x-\sin^2x$. Substitute $\cos^2x=1-\sin^2x$. Then $\cos(2x)=1-2\sin^2x$, so $2\sin^2x=1-\cos(2x)$. Divide by 2. Using $x=(2k+1)\theta$ gives $2x=(4k+2)\theta$.

$$
\begin{aligned}
P(M)
&=\frac1M\sum_{k=0}^{M-1}\frac{1-\cos((4k+2)\theta)}{2}\\
&=\frac1M\sum_{k=0}^{M-1}\frac12
-\frac1{2M}\sum_{k=0}^{M-1}\cos((4k+2)\theta)\\
&=\frac1M\left(M\cdot\frac12\right)
-\frac1{2M}\sum_{k=0}^{M-1}\cos((4k+2)\theta)\\
&=\frac12-\frac1{2M}\sum_{k=0}^{M-1}\cos((4k+2)\theta).
\end{aligned}
$$

**A student's question.** Does $1/M$ also apply to the constant? Yes. For three choices, $(1/2+1/2+1/2)/3=(3/2)/3=1/2$. The outside factor cancels the number of copies. It does not cancel the remaining cosine sum.

#### Part 2 · Turn the cosine sum into differences

Why multiply by $2\sin(2\theta)$? We want neighboring terms to cancel. Write the sine addition and subtraction formulas and subtract line two from line one.

$$
\begin{aligned}
\sin(x+y)&=\sin x\cos y+\cos x\sin y,\\
\sin(x-y)&=\sin x\cos y-\cos x\sin y,\\
\sin(x+y)-\sin(x-y)&=2\cos x\sin y .
\end{aligned}
$$

Choose $x=(4k+2)\theta$ and $y=2\theta$. Adding gives $x+y=(4k+4)\theta=4(k+1)\theta$. Subtracting gives $x-y=4k\theta$. Since $0<2\theta<\pi$, its sine is positive. We may divide by $2\sin(2\theta)$.

$$
\cos((4k+2)\theta)=
\frac{\sin(4(k+1)\theta)-\sin(4k\theta)}{2\sin(2\theta)}.
$$

For $M=3$ the numerators are

$$
\begin{aligned}
k=0&\quad \sin(4\theta)-\sin(0),\\
k=1&\quad \sin(8\theta)-\sin(4\theta),\\
k=2&\quad \sin(12\theta)-\sin(8\theta).
\end{aligned}
$$

The first positive $\sin(4\theta)$ is removed by the following negative copy. The same happens to $\sin(8\theta)$. Only $\sin(12\theta)-\sin(0)$ survives. This paired cancellation is called **telescoping**.

![Three rows of sine differences with matching terms connected and cancelled.](../images/telescoping.svg)

For any $M$, the final positive term has $k=M-1$, giving $4((M-1)+1)\theta=4M\theta$. The first negative term is zero. All rows have the same denominator. Consequently

$$
\sum_{k=0}^{M-1}\cos((4k+2)\theta)
=\frac{\sin(4M\theta)-\sin0}{2\sin(2\theta)}
=\frac{\sin(4M\theta)}{2\sin(2\theta)} .
$$

**[Open the interactive lesson · Cancel the sine terms](../animations/telescoping.html)**

Follow the equal and opposite boundary terms. After each cancellation, check which two endpoints survive.

<details>
<summary>Show the interactive lesson here</summary>

<iframe src="../animations/telescoping.html" title="Cancel the sine terms" width="100%" height="940" loading="lazy" style="border:0"></iframe>

</details>

#### Part 3 · Why the lower bound is one quarter

Substitute the sum back into the expression from Part 1. Multiplication of the two fractions multiplies their denominators.

$$
\begin{aligned}
P(M)
&=\frac12-\frac1{2M}\cdot\frac{\sin(4M\theta)}{2\sin(2\theta)}\\
&=\frac12-\frac{\sin(4M\theta)}{(2M)(2\sin(2\theta))}\\
&=\frac12-\frac{\sin(4M\theta)}{4M\sin(2\theta)} .
\end{aligned}
$$

The class asked why we need an **upper** bound inside a **lower** bound. If you have ₹50 and spend at most ₹20, you keep at least ₹30. A limit on how much can be taken away gives a minimum for what remains.

1. The numerator has absolute value at most 1 because every sine lies between $-1$ and $1$.
2. The denominator contains $\sin(2\theta)$, which could be very small. The window condition compensates for this. Multiply $M\geq1/\sin(2\theta)$ by the positive quantity $\sin(2\theta)$ to obtain $M\sin(2\theta)\geq1$.
3. Multiply both sides by 4. The entire denominator is at least 4. Therefore the absolute value of the fraction is at most $1/4$.

$$
\left|P(M)-\frac12\right|
=\frac{|\sin(4M\theta)|}{4M\sin(2\theta)}
\leq\frac{1}{4M\sin(2\theta)}
\leq\frac14.
$$

In particular $P(M)\geq1/2-1/4=1/4$. If the sine in the numerator is negative we subtract a negative number and the probability rises above $1/2$. This also shows exactly why the average settles near $1/2$ as $M$ grows for a fixed interior angle.

**Numerical check.** With $p=0.01$, $\sin\theta=0.1$ and $\cos\theta=\sqrt{0.99}$. The double-angle formula gives $\sin(2\theta)=2(0.1)\sqrt{0.99}\approx0.19899749$. Its reciprocal is about $5.02519$. Choose $M=6$. Then $4M\sin(2\theta)\approx4.77594$ and $P(6)\approx0.359191$. The guarantee is 25%, the observed formula gives about 35.92%, and the earlier $M=3$ window was below the required size.

**Check Your Understanding · 7**

1. If $M=4$, which two boundary terms remain before using $\sin0=0$?
2. Where do the two factors of 2 in the denominator originate?
3. If $\sin(2\theta)=0.2$, what is the smallest permitted $M$? Does each individual $k$ now succeed with at least 25% probability?

### 3.8 Choosing a range when the threshold is hidden

*Transcript lines 649–681 · Part C pages 29–33*

The proof seems circular at first. The condition on $M$ contains $\theta$, but our whole problem is that we do not know $\theta$. There are three useful choices.

**Known probability.** If $p$ is known, we can choose $\lceil1/\sin(2\theta)\rceil$ directly. We can also aim at the first peak using Section 3.15. When $p=0.01$, choosing a fixed $k=7$ gives about 99.53%, whereas choosing uniformly from $0,\ldots,5$ gives about 35.92%. The randomized method is most useful when the peak is hidden.

**A fixed safe range.** Suppose $1\leq t\leq3N/4$. Let $p=t/N$, so $1-p\geq1/4$ and $\sqrt{1-p}\geq1/2$. Compute

$$
\begin{aligned}
\sin(2\theta)
&=2\sin\theta\cos\theta\\
&=2\sqrt p\sqrt{1-p}\\
&\geq2\sqrt p\cdot\frac12=\sqrt p .
\end{aligned}
$$

Both sides are positive. Taking reciprocals reverses the inequality.

$$
\frac1{\sin(2\theta)}\leq\frac1{\sqrt p}
=\sqrt{\frac Nt}\leq\sqrt N.
$$

Thus $M=\lceil\sqrt N\rceil$ is sufficient. If $t>3N/4$, a fresh uniform sample succeeds with probability greater than $3/4$. A simple initial uniform check is always possible, even when we cannot tell which regime we are in.

**What does a fixed range cost?** The average of the integers $0,\ldots,M-1$ is $(M-1)/2$. Pairing the first and last, the second and second-last, and so on gives the same pair sum $M-1$. Equivalently, twice the full sum is $M(M-1)$. Divide by $2M$ to get the average. One verification costs one additional query.

For $N=2^{20}$ the fixed window is $M=1024$, giving 511.5 phase queries on average, plus one check. This is the same cost per attempt for $t=1$ and $t=1000$. Yet $\sqrt{N/1000}\approx32.38$. We would like to benefit from many solutions before committing to a large window.

**Endpoints.** If $t=N$, every label passes a direct check. If $t=0$, no label can pass and the positive-solution search could run forever. The lemma excludes both endpoints because $\sin(2\theta)=0$ there. A time limit can report “no verified answer within this budget.” It cannot by itself certify that no solution exists.

**Check Your Understanding · 8**

1. For $N=256$, what is the fixed safe window and the expected number of phase calls in one attempt?
2. Which step in the safe-range proof uses $t\leq3N/4$?

<a id="adaptive"></a>

### 3.9 Widen the range after a failed check

*Transcript lines 682–777 · Part C page 34*

Try a small range first. If the result is good, stop. If it fails, enlarge the range and give the next fresh attempt a chance to run longer. The checker tells us when we have succeeded. The algorithm never needs to estimate $t$.

1. Set the real number $m=1$ and choose the growth factor $\lambda=6/5=1.2$.
2. Set the integer window $M=\lceil m\rceil$. Draw a fresh $k$ uniformly from $0,\ldots,M-1$.
3. Prepare $|v\rangle$ again, run $k$ complete Grover rounds, measure $x$, and check $f(x)$.
4. If $f(x)=1$, return this exact label.
5. Otherwise set $m\leftarrow\min(\lambda m,\sqrt N)$ and repeat from step 2. At the cap continue using fresh attempts if a solution is promised and the budget allows.

![A failed verification widens the next window and returns to a fresh preparation. A pass returns the checked candidate.](../images/adaptive-loop.svg)

**Keep $m$ and $M$ separate.** Multiply the underlying real number by $6/5$, then take a ceiling for the next draw. Repeated integer windows are possible. Here is one illustrative trace for $N=64,t=1$. The outcomes are chosen to show the procedure. The algorithm sees only the check results.

| Attempt | $m$ | $M$ | Drawn $k$ | Check | Cumulative phase calls plus checks |
|---:|---:|---:|---:|---|---:|
| 1 | 1 | 1 | 0 | Fail | $0+1=1$ |
| 2 | 1.2 | 2 | 1 | Fail | $1+1+1=3$ |
| 3 | 1.44 | 2 | 0 | Fail | $3+0+1=4$ |
| 4 | 1.728 | 2 | 1 | Fail | $4+1+1=6$ |
| 5 | 2.0736 | 3 | 2 | Pass | $6+2+1=9$ |

Here $1/\sin(2\theta)=1/[2(1/8)\sqrt{63/64}]=32/\sqrt{63}\approx4.03$. The lemma certainly applies from $M=5$ onward. The trace succeeds at $M=3$. The threshold is sufficient, so earlier success is entirely possible.

**[Open the interactive lesson · Grow a search window after failure](../animations/adaptive-search.html)**

Follow m, M, the random count, and each verified result. Replay an attempt or change the seed for a different run.

<details>
<summary>Show the interactive lesson here</summary>

<iframe src="../animations/adaptive-search.html" title="Grow a search window after failure" width="100%" height="940" loading="lazy" style="border:0"></iframe>

</details>

**How many tries are enough?** Once each fresh attempt succeeds with probability at least $1/4$, its chance of failing is at most $3/4$. Multiply the conditional failure bounds. Subtract from 1 for the probability of at least one success in $r$ such attempts.

$$
\Pr(\text{all fail})\leq(3/4)^r,\qquad
\Pr(\text{at least one pass})\geq1-(3/4)^r.
$$

| Qualifying attempts $r$ | Guaranteed success of at least one |
|---:|---:|
| 1 | 25% |
| 2 | $1-9/16=43.75\%$ |
| 3 | $1-27/64=57.8125\%$ |
| 4 | $1-81/256\approx68.36\%$ |
| 16 | About 98.998%, just under 99% |
| 17 | About 99.248% |

The lecturer's “about 99%” remark is intuition about repeated attempts. Multiplying a window by ten does not alone imply that percentage. Count the attempts for which the probability bound applies. The algorithm can also succeed earlier.

#### Why the expected number of calls is small

The professor sketches a geometric series. The following extra steps make the expected-cost argument explicit. Use $1\leq t\leq3N/4$ and write $L=1/\sin(2\theta)$. We just proved $L\leq\sqrt{N/t}\leq\sqrt N$. Each attempt costs at most $(M-1)+1=M$ queries including verification.

**Before crossing the threshold.** Ignore the cap temporarily and let $J$ be the first index for which $\lambda^J\geq L$. The cap cannot prevent reaching $L$. For $J>0$, $\lambda^{J-1}<L$ gives $\lambda^J<\lambda L$. For $J=0$, the starting window already suffices.

Let $S=1+\lambda+\cdots+\lambda^{J-1}$. Write $\lambda S=\lambda+\lambda^2+\cdots+\lambda^J$. Subtract the first line from the second. Interior terms cancel, leaving $(\lambda-1)S=\lambda^J-1$. Hence

$$
S=\frac{\lambda^J-1}{\lambda-1}<\frac{\lambda L}{\lambda-1}.
$$

For $m\geq1$, $\lceil m\rceil\leq m+1\leq2m$, so integer rounding costs at most a constant factor. At $\lambda=6/5$ the last quotient is $6L$. Earlier trials can cost more than the final trial, but their sum is bounded by a fixed multiple of its scale.

**After crossing the threshold.** To reach the $j$th extra attempt, the previous $j$ qualifying attempts must all have failed. That has probability at most $(3/4)^j$. Its cost if reached is at most $2\lambda L\lambda^j$, since the real window at crossing is at most $\lambda L$ and grows at most geometrically. Multiply cost by reach probability and add.

$$
\begin{aligned}
\text{Expected cost from crossing}
&\leq2\lambda L\sum_{j=0}^{\infty}(3\lambda/4)^j,\\
3\lambda/4&=3(6/5)/4=9/10,\\
1+0.9+0.9^2+\cdots&=\frac1{1-0.9}=10.
\end{aligned}
$$

To see the last equality, multiply the sum by 0.9 and subtract. Every term except the first cancels in the limit since $0.9^j$ tends to zero. Together the two parts cost $O(L)=O(\sqrt{N/t})$ **in expectation**. Big $O$ hides a constant multiplier independent of $N$ and $t$. An unlucky run can continue past the threshold.

**Why $6/5$?** It grows faster than 1 and still makes $3\lambda/4<1$. The same proof works for $1<\lambda<4/3$, including 1.1. A growth factor barely above 1 makes the early stage slow. A much larger factor makes late failures expensive. The lecture's informal “any factor above one” needs this qualification for the displayed proof.

**Classroom question about approximate answers.** A verified answer passes the exact test $f(x)=1$. The probability describes how often we get such an answer. A failure comes with no general promise that the rejected label was close.

**Check Your Understanding · 9**

1. If $m=1.44$ before a failure and the cap is far away, what are the next real $m$ and integer $M$?
2. Why do four qualifying attempts exceed two-thirds success?
3. Which expression makes $6/5$ a convenient choice for this expectation proof?

<a id="amplify"></a>

### 3.10 From uniform search to any coherent preparation

*Transcript lines 778–824 · Part C pages 35–36*

Imagine a program that proposes timetables. Only some timetables satisfy all scheduling constraints. A clever program may favor plausible schedules. Throwing that initial distribution away would lose its work. Amplitude amplification uses the state the program actually prepares.

The resources in this ideal model are a unitary circuit $A$, its inverse $A^\dagger$, and a coherent checker for $f(x)=1$. The circuit starts with all its registers zero and prepares $|\psi\rangle=A|0^n\rangle$. If there are extra work qubits they belong to the preparation too. The checker may look only at the output part. Applying the inverse requires retaining the information needed to undo the computation. An ordinary program that only supplies measured samples does not automatically provide these operations.

For a circuit that applies $U_1$ followed by $U_2$, we write $A=U_2U_1$. The inverse is $A^\dagger=U_1^\dagger U_2^\dagger$. Acting on $A$ it gives $U_1^\dagger(U_2^\dagger U_2)U_1=U_1^\dagger I U_1=I$. Thus we invert each gate and reverse the order.

**Baseline with repeated measurements.** Suppose one independent run succeeds with probability $p$. The probability of failure is $1-p$. For $r$ independent fresh runs, multiplying the failure probabilities and taking the complement gives

$$
P_{\mathrm{repeat}}(r)=1-(1-p)^r.
$$

For a target of $2/3$, we want $(1-p)^r\leq1/3$. A logarithm tells us the exponent needed to obtain a given number. Taking natural logarithms brings $r$ down as a multiplier. For $0<p<1$, $\ln(1-p)<0$, so dividing by it reverses the inequality.

$$
\begin{aligned}
r\ln(1-p)&\leq\ln(1/3),\\
r&\geq\frac{\ln(1/3)}{\ln(1-p)}.
\end{aligned}
$$

For $p=0.01$, this quotient is about 109.31. Round up to **110** independent runs. The familiar rule “roughly $1/p$” gives a scale. For small $p$, $-\ln(1-p)$ is close to $p$, producing an approximate requirement of $\ln(3)/p$. The goal is to reach a fixed success such as $2/3$ with only $O(1/\sqrt p)$ uses of the preparation and its inverse.

**Check Your Understanding · 10**

1. With $p=1/4$, what is the success probability of two fresh measured attempts?
2. Why is a service that returns only a measured sample insufficient for this construction?

### 3.11 One round of amplitude amplification

*Transcript lines 825–869 · Part C page 37*

Let $Z_{\mathrm{good}}=Z_f$ change the sign on good labels and preserve every other amplitude. This operation supplies the first mirror. For the second mirror, keep the portion along the **original** $|\psi\rangle$ and reverse the perpendicular portion. Section 2.5 gives its matrix. We can build the reflection even when nobody has listed every amplitude of $\psi$.

First take the dagger of the preparation. The dagger reverses the order of the factors, so $(A|0^n\rangle)^\dagger=\langle0^n|A^\dagger$. Substitute both the ket and the bra.

$$
\begin{aligned}
R_\psi
&=2|\psi\rangle\langle\psi|-I\\
&=2(A|0^n\rangle)(\langle0^n|A^\dagger)-I\\
&=2A|0^n\rangle\langle0^n|A^\dagger-AIA^\dagger\\
&=A(2|0^n\rangle\langle0^n|-I)A^\dagger\\
&=A Z_{\mathrm{OR}}A^\dagger .
\end{aligned}
$$

The third line uses $AIA^\dagger=AA^\dagger=I$. The fourth simply factors out the $A$ on the left and $A^\dagger$ on the right. $Z_{\mathrm{OR}}$ preserves $|0^n\rangle$ and gives every other basis vector a minus sign.

$$
Q=R_\psi Z_f=A Z_{\mathrm{OR}}A^\dagger Z_f.
$$

Read the operation on the right first. Prepare once with $A$. Each round uses $Z_f$, then $A^\dagger$, then $Z_{\mathrm{OR}}$, then $A$. After $k$ rounds the state is $Q^k A|0^n\rangle$. Measure and verify. No measurement is inserted between those coherent rounds.

![The circuit prepares the state once, repeats the four operations inside Q, then measures and checks.](../images/amplification-circuit.svg)

**Check Your Understanding · 11**

1. Which operator acts first in $A Z_{\mathrm{OR}}A^\dagger Z_f$?
2. Which identity justifies pulling $A$ and $A^\dagger$ outside the subtraction?

### 3.12 Build the two group directions from the actual amplitudes

*Transcript lines 870–916 · Part C pages 38–43*

The professor returns to the picture to explain what “good” and “bad” mean when the entries are unequal. Write the prepared state as $|\psi\rangle=\sum_x\alpha_x|x\rangle$. Split its entries into two columns, keeping the original amplitudes in their original positions.

$$
|u_g\rangle=\sum_{f(x)=1}\alpha_x|x\rangle,\qquad
|u_b\rangle=\sum_{f(x)=0}\alpha_x|x\rangle.
$$

The two columns have no shared nonzero entries, so $\langle u_g|u_b\rangle=0$. Their sum is the original state. The good column has squared length $p=\sum_{f(x)=1}\lvert\alpha_x\rvert^2$. The bad column has squared length $1-p$. To make the axes unit length, divide each by its own length.

$$
|g\rangle=\frac{|u_g\rangle}{\sqrt p},\qquad
|b\rangle=\frac{|u_b\rangle}{\sqrt{1-p}} .
$$

For example $\langle g|g\rangle=\langle u_g|u_g\rangle/p=p/p=1$. Likewise $\langle b|b\rangle=(1-p)/(1-p)=1$. Multiplying the lengths back in gives

$$
|\psi\rangle=\sqrt p\,|g\rangle+\sqrt{1-p}\,|b\rangle
=\sin\theta\,|g\rangle+\cos\theta\,|b\rangle.
$$

In this expression $0<p<1$. At $p=1$ we already succeed. At $p=0$ the good projection is zero and the usual two reflections cannot create good amplitude from this start. The phases and relative amplitudes inside each nonempty group are contained in the definitions of the unit vectors. That is why the outer coefficients can be real even when entries inside the columns are complex.

Applying the checker gives

$$
\begin{aligned}
Z_f|\psi\rangle
&=\sin\theta\,Z_f|g\rangle+\cos\theta\,Z_f|b\rangle\\
&=-\sin\theta\,|g\rangle+\cos\theta\,|b\rangle .
\end{aligned}
$$

Every good label is multiplied by the same minus sign. This is the reflection in the bad axis of **this** plane. The group directions depend on $A$ and $f$. An arbitrary vector in the full register need not lie in their span.

**Classroom questions.** Grover's algorithm is a special case of amplitude amplification with $A=H^{\otimes n}$. The preparation may otherwise be any available unitary with an accessible inverse and coherent test. The promise supplies the circuit. It need not supply a printed description of all its output amplitudes.

**Check Your Understanding · 12**

1. A good subvector has squared length 0.09. What must you divide its entries by to make a unit vector?
2. When is the initial probability guaranteed to equal $t/N$? How can it differ for a general $A$?

<a id="fourstate"></a>

### 3.13 Work the professor's four-state example

*Transcript lines 917–956 · Part C pages 44–46*

The good labels are 1 and 2. Use basis order $0,1,2,3$. The printed state on page 44 is

$$
|\psi\rangle=\frac12|0\rangle+\frac{\sqrt3}{4}|1\rangle
+\frac14|2\rangle+\frac1{\sqrt2}|3\rangle .
$$

**Read the radical carefully.** The printed coefficient means take the square root of 3 and then divide by 4. The handwriting and speech can suggest putting the 4 inside the root. Check normalization to decide.

$$
\begin{aligned}
\left(\frac{\sqrt3}{4}\right)^2&=\frac3{16},\\
\langle\psi|\psi\rangle&=\frac14+\frac3{16}+\frac1{16}+\frac12
=\frac{4+3+1+8}{16}=1.
\end{aligned}
$$

If the coefficient were $\sqrt{3/4}$, its square would be $3/4=12/16$. The sum would be $(4+12+1+8)/16=25/16$. That version is inconsistent with the other entries. We use the normalized printed version.

| Label | Role | Amplitude before | Probability before | Amplitude after $Z_f$ |
|---:|---|---:|---:|---:|
| 0 | Bad | $1/2$ | $4/16$ | $1/2$ |
| 1 | Good | $\sqrt3/4$ | $3/16$ | $-\sqrt3/4$ |
| 2 | Good | $1/4$ | $1/16$ | $-1/4$ |
| 3 | Bad | $1/\sqrt2$ | $8/16$ | $1/\sqrt2$ |

The total good probability is $3/16+1/16=1/4$. Two of four labels are good, yet they carry just one quarter of the probability. The good length is $\sqrt{1/4}=1/2$. The bad length is $\sqrt{3/4}=\sqrt3/2$. Normalizing each subvector separately gives

$$
\begin{aligned}
|g\rangle
&=\frac{(\sqrt3/4)|1\rangle+(1/4)|2\rangle}{1/2}\\
&=\frac{\sqrt3}{2}|1\rangle+\frac12|2\rangle,\\
|b\rangle
&=\frac{(1/2)|0\rangle+(1/\sqrt2)|3\rangle}{\sqrt3/2}\\
&=\frac1{\sqrt3}|0\rangle+\frac{2}{\sqrt6}|3\rangle
=\frac1{\sqrt3}|0\rangle+\sqrt{\frac23}|3\rangle.
\end{aligned}
$$

Check each normalized group. The good probabilities are $3/4+1/4=1$. The bad probabilities are $1/3+2/3=1$. Multiplying by the group lengths reconstructs all four original amplitudes. In particular $(\sqrt3/2)\sqrt{2/3}=\sqrt2/2=1/\sqrt2$.

After marking, let $|z\rangle=Z_f|\psi\rangle$. It has the same probabilities as before. The next section shows how the reflection changes them.

**[Open the interactive lesson · Amplify four unequal amplitudes](../animations/weighted-state.html)**

Step from preparation to sign flip to reflection. Compare signed bars with probabilities and watch the ratio between labels 1 and 2.

<details>
<summary>Show the interactive lesson here</summary>

<iframe src="../animations/weighted-state.html" title="Amplify four unequal amplitudes" width="100%" height="940" loading="lazy" style="border:0"></iframe>

</details>

**Check Your Understanding · 13**

1. Why is the probability of a good answer $1/4$ even though half the labels are good?
2. Which two entries change sign? What does measuring immediately after that step do to their probabilities?
3. What are the two normalized good amplitudes and their squared magnitudes?

### 3.14 Undo, reflect, and redo

*Transcript lines 957–1010 · Part C pages 47–62 · Part B pages 46–59*

The short instruction “undo $A$” can sound as though we erase all the progress. The important point is which vector is being transformed. The inverse sends the **reference** $|\psi\rangle$ to $|0^n\rangle$. It need not send the **current** state $|z\rangle=Z_f|\psi\rangle$ to zero. It expresses the current vector in coordinates where the reference is easy to recognize.

**Follow the four amplitudes directly.** To reflect $z$ we need the overlap $c=\langle\psi|z\rangle$. All entries here are real. Multiply matching entries, including their signs.

$$
\begin{aligned}
c&=\frac12\frac12
+\frac{\sqrt3}{4}\left(-\frac{\sqrt3}{4}\right)
+\frac14\left(-\frac14\right)
+\frac1{\sqrt2}\frac1{\sqrt2}\\
&=\frac4{16}-\frac3{16}-\frac1{16}+\frac8{16}
=\frac8{16}=\frac12 .
\end{aligned}
$$

The reflection is $2c|\psi\rangle-|z\rangle$. Here $2c=1$, so the output is simply $\psi-z$. Subtract every entry.

$$
\begin{aligned}
R_\psi|z\rangle
&=\begin{pmatrix}
1/2-1/2\\
\sqrt3/4-(-\sqrt3/4)\\
1/4-(-1/4)\\
1/\sqrt2-1/\sqrt2
\end{pmatrix}
=\begin{pmatrix}0\\\sqrt3/2\\1/2\\0\end{pmatrix}
=|g\rangle .
\end{aligned}
$$

The probabilities are now $0,3/4,1/4,0$. The chance of **some** good answer is 1. Label 1 occurs three times as often as label 2 in the ideal distribution. The original ratio $3/16$ to $1/16$ has survived. Certainty of success still permits different correct outcomes.

![The oracle reverses the signs of the two good amplitudes. The second mirror removes both bad amplitudes.](../images/unequal-amplitudes.svg)

**A small matrix example to see inside the circuit.** This extra example uses one qubit with label 1 good. Set $c=\cos\theta$ and $s=\sin\theta$ for this calculation. Use the real unitary preparation and its transpose

$$
A=\begin{pmatrix}c&-s\\s&c\end{pmatrix},\qquad
A^\dagger=\begin{pmatrix}c&s\\-s&c\end{pmatrix},\qquad
Z_{\mathrm{OR}}=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.
$$

Multiplying $A$ by $(1,0)^T$ gives $(c,s)^T$. The oracle changes that to $(c,-s)^T$. With $\theta=30^\circ$, $c=\sqrt3/2$ and $s=1/2$. Apply the next three matrices in circuit order.

$$
\begin{aligned}
A^\dagger\begin{pmatrix}c\\-s\end{pmatrix}
&=\begin{pmatrix}c\cdot c+s(-s)\\-s\cdot c+c(-s)\end{pmatrix}
=\begin{pmatrix}3/4-1/4\\-\sqrt3/4-\sqrt3/4\end{pmatrix}
=\begin{pmatrix}1/2\\-\sqrt3/2\end{pmatrix},\\
Z_{\mathrm{OR}}\begin{pmatrix}1/2\\-\sqrt3/2\end{pmatrix}
&=\begin{pmatrix}1(1/2)+0(-\sqrt3/2)\\0(1/2)-1(-\sqrt3/2)\end{pmatrix}
=\begin{pmatrix}1/2\\\sqrt3/2\end{pmatrix},\\
A\begin{pmatrix}1/2\\\sqrt3/2\end{pmatrix}
&=\begin{pmatrix}
(\sqrt3/2)(1/2)-(1/2)(\sqrt3/2)\\
(1/2)(1/2)+(\sqrt3/2)(\sqrt3/2)
\end{pmatrix}\\
&=\begin{pmatrix}\sqrt3/4-\sqrt3/4\\1/4+3/4\end{pmatrix}
=\begin{pmatrix}0\\1\end{pmatrix}.
\end{aligned}
$$

**[Open the interactive lesson · Follow a state through the inverse circuit](../animations/undo-reflect-redo.html)**

Step through the two rows of each matrix product. Compare the marked input with the reference passing through the same mirror.

<details>
<summary>Show the interactive lesson here</summary>

<iframe src="../animations/undo-reflect-redo.html" title="Follow a state through the inverse circuit" width="100%" height="940" loading="lazy" style="border:0"></iframe>

</details>

**What realizes the zero-state sign pattern?** For multiple qubits, apply $X$ to all wires, change the sign of the all-ones string with a multi-controlled $Z$, then undo the $X$ layer. Only the original all-zero string gains a minus. That circuit implements $I-2|0^n\rangle\langle0^n|=-Z_{\mathrm{OR}}$. This differs by an overall minus from the convention above. For an ordinary uncontrolled search, the common sign leaves measurement probabilities unchanged. A controlled version must account for the relative phase. The construction uses two layers of $n$ bit flips plus the multi-controlled operation.

**The same result by geometry.** A $30^\circ$ start goes to $-30^\circ$ under the sign flip. The mirror at $30^\circ$ gives $2(30^\circ)-(-30^\circ)=90^\circ$. Another complete round adds $60^\circ$, producing $150^\circ$ and success $1/4$. The first round was the right place to stop.

| Feature | Uniform Grover search | General amplitude amplification |
|---|---|---|
| Prepare | $H^{\otimes n}$ | $A$ |
| Initially good | $p=t/N$ | $p=\sum_{f(x)=1}\lvert\alpha_x\rvert^2$ |
| Mark | $Z_f$ | $Z_f$ |
| Reflect | $H^{\otimes n} Z_{\mathrm{OR}}H^{\otimes n}$ | $A Z_{\mathrm{OR}}A^\dagger$ |
| Small-$p$ round scale | $(\pi/4)\sqrt{N/t}$ | $(\pi/4)/\sqrt p$ |

**Check Your Understanding · 14**

1. What is $A^\dagger|\psi\rangle$? What is $A^\dagger Z_f|\psi\rangle$ in the one-qubit example?
2. After perfect amplification in the four-label example, why will repeated runs sometimes return label 2?
3. Starting at $30^\circ$, what probability follows a second full round?

### 3.15 When to stop and how many calls to count

*Transcript lines 1011–1047 · Part C pages 63–74*

Take any state in our plane with coordinates $(\cos\phi,\sin\phi)$ in the order bad, good. The oracle takes $\phi$ to $-\phi$ and the second mirror sends that to $2\theta+\phi$. Starting at $\theta$, the angle after one round is $3\theta$ and after two is $5\theta$. If it is $(2k+1)\theta$ after $k$ rounds, adding $2\theta$ gives $(2(k+1)+1)\theta$ next time. This establishes the pattern for every integer $k\geq0$.

$$
Q^kA|0^n\rangle
=\sin((2k+1)\theta)|g\rangle+\cos((2k+1)\theta)|b\rangle .
$$

Every good amplitude is multiplied by the same group coefficient. If $|g\rangle=\sum_{x\in\mathcal G}g_x|x\rangle$, then $\sum_{x\in\mathcal G}|g_x|^2=1$. Therefore

$$
P_k=\sum_{x\in\mathcal G}|\sin((2k+1)\theta)g_x|^2
=\sin^2((2k+1)\theta)\sum_{x\in\mathcal G}|g_x|^2
=\sin^2((2k+1)\theta).
$$

**Read the slide's angle table using $p=0.01$.** Calculate the angle with full precision and round for display at the end.

| $k$ | $2k+1$ | Angle in degrees | Success |
|---:|---:|---:|---:|
| 0 | 1 | 5.74 | 1.00% |
| 1 | 3 | 17.22 | 8.76% |
| 3 | 7 | 40.17 | 41.62% |
| 5 | 11 | 63.13 | 79.57% |
| 7 | 15 | 86.09 | 99.53% |
| 9 | 19 | 109.04 | 89.35% |

**Aim for the first peak.** Temporarily allow a real count $\kappa$ to hit the target exactly. Divide by $\theta$, subtract 1 and divide by 2.

$$
\begin{aligned}
(2\kappa+1)\theta&=\pi/2,\\
2\kappa+1&=\pi/(2\theta),\\
2\kappa&=\pi/(2\theta)-1,\\
\kappa&=\frac{\pi}{4\theta}-\frac12,\qquad
k=\operatorname{round}(\kappa).
\end{aligned}
$$

Use radians with this formula. With $\theta=\arcsin(0.1)$ we get $\kappa\approx7.340854$ and $k=7$. At an exact tie either nearest count gives the same success. Choosing the smaller count saves work.

**What does rounding cost?** The largest change from rounding to a nearest integer is $1/2$. Let $\delta$ be the angular miss. Subtract the target equation and factor out $2\theta$.

$$
\begin{aligned}
|\delta|&=|(2k+1)\theta-\pi/2|\\
&=|(2k+1)\theta-(2\kappa+1)\theta|\\
&=2\theta|k-\kappa|\leq2\theta(1/2)=\theta.
\end{aligned}
$$

Cosine is even, and decreases from 1 to 0 between $0$ and $\pi/2$. Thus

$$
P_k=\sin^2(\pi/2+\delta)=\cos^2\delta
\geq\cos^2\theta=1-\sin^2\theta=1-p.
$$

This is a **lower bound** for the rounded count. For $p=1/4$ it gives $3/4$, while the achieved value is 1. For $p=0.01$ the bound is 99% and the achieved value is about 99.53%.

**Where the square root saving comes from.** In radians, $\sin\theta\leq\theta$ for nonnegative angles here. One way to see this on a unit circle is that a vertical displacement cannot exceed the arc length traveled. Since $\sin\theta=\sqrt p$, we have $\theta\geq\sqrt p>0$. Take reciprocals and use the upper rounding error.

$$
k\leq\kappa+\frac12
=\frac{\pi}{4\theta}
\leq\frac{\pi}{4\sqrt p}.
$$

**Reaching the stated $2/3$ goal.** For $p\leq1/3$ the bound already suffices. For $1/3<p\leq1/2$ it gives at least $1/2$. For $p>1/2$, direct measurement succeeds with probability above $1/2$. In either remaining case two fresh checked attempts are enough, since $1-(1-1/2)^2=3/4$. With $p=1/2$ the ordinary coherent rounds alone keep success at $1/2$ for all integer $k$. Distinguish repeating a check from adding coherent rounds.

| Resource for one checked attempt | Count | At $p=0.01$, $k=7$ |
|---|---:|---:|
| Initial preparation and forward calls to $A$ | $k+1$ | 8 |
| Calls to $A^\dagger$ | $k$ | 7 |
| Good-state phase queries | $k$ | 7 |
| Zero-state reflections | $k$ | 7 |
| Final classical checks | 1 | 1 |

At 1% the coherent strategy uses 15 forward or inverse preparation calls in total, plus the separate checker and reflection costs. The baseline uses 110 measured preparations to reach two thirds. A comparison of 7 rounds with 110 preparations counts different units. Neither alone measures wall-clock time.

**[Open the interactive lesson · Count preparations and checks](../animations/cost-comparison.html)**

Compare several starting probabilities. Read the rounded count, forward and inverse calls, and the independent attempts needed for two thirds.

<details>
<summary>Show the interactive lesson here</summary>

<iframe src="../animations/cost-comparison.html" title="Count preparations and checks" width="100%" height="940" loading="lazy" style="border:0"></iframe>

</details>

**Check Your Understanding · 15**

1. At $p=0.01$, why are seven rounds counted as eight forward applications of $A$?
2. Is the success after rounding necessarily $1-p$? Give a counterexample.
3. At $p=1/2$, how do you reach at least $2/3$ without changing the reflection phases?

### 3.16 Closing questions and the next lecture

*Transcript lines 1048–1117 · Part C page 75*

**What would a practical example look like?** The professor invited the class to look for candidate sets and tests. For the timetable example, a candidate might specify one room for each of three exams. If each exam has four room choices, there are $4^3=64$ assignments before constraints. A checker could reject a room that is too small or double-booked. Before predicting speed, count the cost of producing a candidate, checking it coherently and undoing temporary calculations. Also ask whether the constraints let a classical method rule out whole groups at once.

**Could this help the travelling salesman problem?** A candidate is a complete tour. For a fixed distance limit, the checker can ask whether the tour is valid and shorter than that limit. Even if candidate testing becomes cheaper in the query model, finding the shortest tour requires an optimization method. For four cities, fixing the first city gives $3\cdot2\cdot1=6$ orders of the others. For many cities this number grows very rapidly. The meaningful comparison includes specialized classical methods that exploit structure.

**Minimum finding and element distinctness.** On $[8,3,6,3]$, minimum finding asks for the smallest value, 3, or an index attaining it. Element distinctness asks whether there is any repeated value. Here 3 occurs twice. The professor previewed a square-root query scale for minimum finding and a later connection between distinctness and quantum walks. The algorithms were left for a future class.

**Can the eigenvalues of the Grover operation tell us the count?** The spoken answer points toward counting. Here is a short bridge to that idea. An eigenvalue $\lambda$ satisfies $Qu=\lambda u$ for some nonzero direction $u$. On the good–bad plane our ideal round is a rotation by $\gamma=2\theta$. Its matrix has rows $(\cos\gamma,-\sin\gamma)$ and $(\sin\gamma,\cos\gamma)$. Put $c=\cos\gamma$ and $s=\sin\gamma$. Try the complex vector $(1,-i)^T$.

$$
\begin{pmatrix}c&-s\\s&c\end{pmatrix}
\begin{pmatrix}1\\-i\end{pmatrix}
=\begin{pmatrix}c+is\\s-ic\end{pmatrix}
=(c+is)\begin{pmatrix}1\\-i\end{pmatrix}.
$$

The second entry follows from $-i(c+is)=-ic-i^2s=s-ic$. Conjugating gives the other eigenvalue $c-is$. Using $e^{i\gamma}=\cos\gamma+i\sin\gamma$, the two eigenvalues are $e^{\pm2i\theta}$. For the uniform start, knowing the angle gives $t=N\sin^2\theta$. For instance $N=16$ and $\theta=30^\circ$ give $t=16(1/2)^2=4$. An estimated phase usually gives an estimate of the count. A full counting circuit was outside this class.

**Does the state leave the Bloch sphere?** The diagram uses two fixed orthonormal directions in a potentially large register. The arrow has squared length $\cos^2\phi+\sin^2\phi=1$. Neither operation creates components outside their span. We can treat the span as one effective qubit, but these drawings use its real amplitudes as coordinates. The usual Bloch sphere uses a different angle convention. For a real superposition $\cos\phi|b\rangle+\sin\phi|g\rangle$, the Bloch coordinates in that effective basis are $(\sin2\phi,0,\cos2\phi)$. For $\phi=30^\circ$, the Bloch polar angle is $60^\circ$. The arrow drawing and the Bloch picture describe the same normalized state in different coordinates.

**Check Your Understanding · 16**

1. What would a fixed-threshold tour checker answer? What optimization question would still remain?
2. Why does changing the total good probability leave the conditional probability ratios among the good labels alone?
3. For $N=64$ and $\theta=30^\circ$ in uniform search, how many labels are marked?

<a id="bbbsupp"></a>

### 3.17 Slide supplement · Why a square-root number of queries is necessary

*Part C pages 76–87. The lecture announced this question near lines 326–338. The following argument is from the additional slides.*

The Bennett, Bernstein, Brassard and Vazirani bound is usually called **BBBV**. Grover gives an upper bound by exhibiting an algorithm. A lower bound asks how little information any allowed algorithm could get away with collecting.

#### The decision problem

Imagine eight hidden switches. You are promised either that all are off, written $0^N$, or that exactly one unknown switch $i$ is on, written $e_i$. The answer is NO in the empty case and YES in every one-mark case. We require at least $2/3$ success on **each** promised input.

With zero queries the two computations are identical. If the algorithm says YES with probability $q$, it succeeds with probability $q$ on a marked input and $1-q$ on the empty one. These cannot both be at least $2/3$. The proof extends that intuition to many queries by tracking the distance between two runs.

The query model uses an address $j$, an answer bit $b$, and working storage $w$. A query performs

$$
O_f|j,b,w\rangle=|j,b\oplus f(j),w\rangle.
$$

The empty oracle is $I$. The one-mark oracle $O_i$ flips the answer bit only at address $i$. Every other gate can be a complicated unitary but must be independent of the hidden input. The general order is $U_0$, query, $U_1$, query, and so forth through $U_T$, followed by a common measurement.

Write $|\phi(k)\rangle$ for the empty run and $|\psi_i(k)\rangle$ for the run with mark $i$, at matching times after $k$ queries and the same associated fixed gates. At $k=0$ both have the same state after $U_0$. Define

$$
D_i(k)=\lVert |\psi_i(k)\rangle-|\phi(k)\rangle\rVert,\qquad D_i(0)=0.
$$

This is ordinary vector distance. A common unitary preserves the distance because $U\psi-U\phi=U(\psi-\phi)$ and $U$ preserves norms.

#### Step 1 · A correct answer requires a gap

Let $P$ project onto the YES outcomes. Projection keeps the YES part of a vector. Set $a=\lVert P\psi_i(T)\rVert$ and $b=\lVert P\phi(T)\rVert$. The two YES probabilities are $a^2\geq2/3$ and $b^2\leq1/3$. They differ by at least $1/3$.

Why can the probability difference be at most twice the vector distance? For vectors $u,v$, the triangle inequality gives $\lVert u\rVert\leq\lVert u-v\rVert+\lVert v\rVert$. Move the last term to the left, then swap $u$ and $v$ for the opposite sign. Combining gives the reverse triangle inequality. Apply it to the projected vectors.

$$
|a-b|\leq\lVert P(\psi_i(T)-\phi(T))\rVert
\leq\lVert\psi_i(T)-\phi(T)\rVert=D_i(T).
$$

Projection cannot increase length because $\lVert v\rVert^2=\lVert Pv\rVert^2+\lVert(I-P)v\rVert^2$ and the second term is nonnegative. Each projected length is at most 1, so $a+b\leq2$. Factor the difference of squares.

$$
\frac13\leq|a^2-b^2|=(a+b)|a-b|\leq2D_i(T).
$$

Divide by 2 to obtain **$D_i(T)\geq1/6$ for every $i$**. This bound is deliberately loose.

#### Step 2 · One query has a limited effect

At address $i$, the answer-qubit operation is $X$. Section 3.2 showed $X|-\rangle=-|-\rangle$. Adding the two basis states instead of subtracting them gives $X|+\rangle=(|1\rangle+|0\rangle)/\sqrt2=|+\rangle$. Only the address-$i$, answer-$|-\rangle$ component changes. The workspace may be anything.

Let $\Pi_i$ select that component. At the time of query $k+1$, use the **empty** state as a common reference for every possible address. Put $v=\Pi_i|\phi(k)\rangle$, $u=(I-\Pi_i)|\phi(k)\rangle$, and $m_i(k)=\lVert v\rVert^2$. This $m_i(k)$ is a probability weight. It is separate from the earlier adaptive window $m$.

$$
\begin{aligned}
|\phi(k)\rangle&=u+v,\\
O_i|\phi(k)\rangle&=u-v,\\
(O_i-I)|\phi(k)\rangle&=(u-v)-(u+v)=-2v,\\
\lVert(O_i-I)|\phi(k)\rangle\rVert&=2\lVert v\rVert=2\sqrt{m_i(k)} .
\end{aligned}
$$

For $m_i(k)=1/16$, the affected amplitude length is $1/4$. Flipping from $+1/4$ to $-1/4$ changes that coordinate by a distance $1/2$. That is the source of both the square root and the factor 2.

**[Open the interactive lesson · What can one query change?](../animations/query-distance.html)**

Move the affected weight and compare the length of the changed component with the distance after a sign reversal.

<details>
<summary>Show the interactive lesson here</summary>

<iframe src="../animations/query-distance.html" title="What can one query change?" width="100%" height="940" loading="lazy" style="border:0"></iframe>

</details>

We now compare the **two different runs**. Insert a helpful intermediate point $O_i\phi(k)$ by adding and subtracting it. The next common gate preserves distance, so it can be omitted in this line.

$$
\begin{aligned}
D_i(k+1)
&=\lVert O_i\psi_i(k)-\phi(k)\rVert\\
&=\lVert O_i\psi_i(k)-O_i\phi(k)+O_i\phi(k)-\phi(k)\rVert\\
&\leq\lVert O_i(\psi_i(k)-\phi(k))\rVert+
\lVert(O_i-I)\phi(k)\rVert\\
&=D_i(k)+2\sqrt{m_i(k)} .
\end{aligned}
$$

This is the **hybrid argument**. The intermediate point is a mathematical comparison. It costs the algorithm no extra query. Starting with $D_i(0)=0$, the first inequality gives $D_i(1)\leq2\sqrt{m_i(0)}$. The second adds at most $2\sqrt{m_i(1)}$. After $T$ queries,

$$
D_i(T)\leq2\sum_{k=0}^{T-1}\sqrt{m_i(k)} .
$$

#### Step 3 · All possible addresses share one normalized state

At each fixed $k$, the address components of the common empty-run state are orthogonal. The sum of all selected weights satisfies $\sum_i m_i(k)\leq1$. The inequality permits some weight in the answer-$|+\rangle$ directions.

For $N=4$, compare the two allocations in the slide.

| Weights | Sum of weights | Sum of square roots |
|---|---:|---:|
| $1,0,0,0$ | 1 | $1+0+0+0=1$ |
| $1/4,1/4,1/4,1/4$ | 1 | $4(1/2)=2$ |

![Four equal weights give a larger sum of square roots than the same total weight concentrated on one address.](../images/query-weights.svg)

For general $N$, Cauchy–Schwarz says the absolute inner product of two vectors is at most the product of their lengths. Use a vector of $N$ ones and a vector of the $N$ square roots. Their entries are nonnegative.

$$
\begin{aligned}
\sum_i\sqrt{m_i(k)}
&=\sum_i1\cdot\sqrt{m_i(k)}\\
&\leq\sqrt{\sum_i1^2}\sqrt{\sum_i(\sqrt{m_i(k)})^2}\\
&=\sqrt N\sqrt{\sum_i m_i(k)}
\leq\sqrt N .
\end{aligned}
$$

A short way to check this special case is to put $r_i=\sqrt{m_i(k)}$ and let $\bar r=(\sum_i r_i)/N$. Expanding a sum of squares gives $0\leq\sum_i(r_i-\bar r)^2=\sum_i r_i^2-2\bar r\sum_i r_i+N\bar r^2=\sum_i r_i^2-N\bar r^2$. Substitute the mean, multiply by $N$ and take square roots to obtain $\sum_i r_i\leq\sqrt{N\sum_i r_i^2}$.

Sum the distance bounds over the possible marked addresses, then interchange two finite sums.

$$
\begin{aligned}
\sum_i D_i(T)&\leq 2\sum_i\sum_{k=0}^{T-1}\sqrt{m_i(k)}\\
&=2\sum_{k=0}^{T-1}\sum_i\sqrt{m_i(k)}
\leq2T\sqrt N .
\end{aligned}
$$

Step 1 requires at least $1/6$ for each of the $N$ addresses. Put the two bounds on the very same total and divide by the positive number $2\sqrt N$.

$$
\frac N6\leq\sum_i D_i(T)\leq2T\sqrt N,\qquad
T\geq\frac{N}{12\sqrt N}=\frac{\sqrt N}{12}.
$$

For $N=2304$, $\sqrt N=48$, and this proof rules out fewer than four decision queries. It does not assert that four queries suffice. The constant 12 comes from the loose estimates. The key point is the growth with $\sqrt N$.

**[Open the interactive lesson · Share one query across addresses](../animations/query-budget.html)**

Move from concentrated to equal weights. Compare the sum of square roots with its bound and check the decision inequality.

<details>
<summary>Show the interactive lesson here</summary>

<iframe src="../animations/query-budget.html" title="Share one query across addresses" width="100%" height="940" loading="lazy" style="border:0"></iframe>

</details>

**From decision back to search.** Suppose a search has a budget of $S$ queries and returns the marked label with probability at least $2/3$ on every one-mark input. Apply it and use one query to verify its proposed answer. For the empty input no proposed label can pass. For a one-mark input it passes with probability at least $2/3$. The resulting decision procedure costs $S+1$ queries. Hence $S+1\geq\sqrt N/12$, or $S\geq\sqrt N/12-1$.

In asymptotic notation this one-mark search needs $\Omega(\sqrt N)$ queries. Grover supplies $O(\sqrt N)$, so the scaling is $\Theta(\sqrt N)$. This proof treats the stated empty-versus-one-mark promise. A problem with extra exploitable structure requires its own analysis.

**Check Your Understanding · 17**

1. Why must a separation of $1/3$ in YES probabilities force at least $1/6$ of vector distance in this proof?
2. What is the change caused by flipping a component whose squared length is $1/9$?
3. Why must all the $m_i(k)$ in a single sum come from the same empty run?

<a id="formulas"></a>

## 4. Important Formulas

| Relation | When to use it |
|---|---|
| $N=2^n$ | Count all bit strings in an $n$-qubit register. |
| $p=\sum_{f(x)=1}\lvert\alpha_x\rvert^2$ | Add the probabilities of the passing labels. With equal magnitudes this is $t/N$. |
| $\theta=\arcsin\sqrt p$ | Convert an initial probability into its angle from the bad axis. |
| $Z_f\lvert x\rangle=(-1)^{f(x)}\lvert x\rangle$ | Change the sign of each good amplitude. |
| $R_\psi=2\lvert\psi\rangle\langle\psi\rvert-I=A Z_{\mathrm{OR}}A^\dagger$ | Reflect through the normalized reference prepared by $A$. |
| $Q=R_\psi Z_f$ | One round. Perform the rightmost operation first. |
| $\phi_k=(2k+1)\theta$ and $P_k=\sin^2\phi_k$ | Predict success after $k$ complete rounds. |
| $\kappa=\pi/(4\theta)-1/2$ | Aim at the first peak for known $p>0$. Round to a nearest integer $k$. |
| $P_k\geq1-p$ and $k\leq\pi/(4\sqrt p)$ | Guarantees for that rounded count. |
| $P(M)=M^{-1}\sum_{k=0}^{M-1}P_k$ | Average over a uniformly chosen stopping count. |
| $P(M)=1/2-\sin(4M\theta)/(4M\sin(2\theta))$ | Exact finite average when $0<p<1$. |
| $M\geq1/\sin(2\theta)\Rightarrow P(M)\geq1/4$ | Sufficient window for the random-$k$ lemma. |
| $M=\lceil m\rceil$ and $m\leftarrow\min(6m/5,\sqrt N)$ | Use the integer window to draw. Grow the real one after failure. |
| $\mathbb E[k]=(M-1)/2$ | Expected phase queries in one fixed-window attempt. Add one for a final check. |
| $1-(1-p)^r$ | Chance of at least one success after $r$ independent measured attempts. |
| $D_i(k+1)\leq D_i(k)+2\sqrt{m_i(k)}$ | One-query increase in the distance bound. |
| $N/6\leq\sum_i D_i(T)\leq2T\sqrt N$ | Combine the required separation and the available query budget. |
| $T\geq\sqrt N/12$ and $S\geq\sqrt N/12-1$ | Slide proof for decision and the resulting search lower bound. |

## 5. Key Concepts Summary

The checker tells us when a candidate passes. A coherent phase call tags those candidates with a sign. A reflection about the prepared state converts the sign pattern into a change in the probability of the good group.

If the starting probability is known, aim near the first peak. If the marked count in uniform search is unknown, randomly choose a round count from an expanding range. Use a fresh preparation and a verified measurement in each attempt. If you already have a useful coherent preparation, use its own reflection so that the relative amplitudes within the good group survive.

The additional slides explain the limit of a black-box search. An algorithm must create enough separation for every possible hidden address. A single normalized query state limits how much separation it can create in total.

## 6. Glossary

| Term | Plain meaning | Why it matters |
|---|---|---|
| Basis label | A possible classical measurement result | It identifies the proposed answer. |
| Amplitude | A signed or complex coefficient | Interference acts on these coefficients. |
| Norm | The length of a vector | A quantum state has unit length. |
| Conjugate transpose | Swap rows and columns and conjugate the entries | It turns a ket into a bra and inverts a unitary. |
| Oracle | A specified operation giving access to a test | Its uses define query cost. |
| Coherence | Preserving phase relationships while computing | The two reflections rely on them. |
| Projector | An operation keeping only the part in a chosen subspace | It isolates good, bad or YES components. |
| Reflection | Keep a chosen direction and reverse the perpendicular part | Two such steps produce a rotation in the plane. |
| Overshoot | Going past a high-success angle | A longer run can reduce success. |
| Window | The possible stopping counts in an attempt | $M$ counts the choices. |
| Uniform draw | Give all allowed choices equal weight | Each $P_k$ receives weight $1/M$. |
| Telescoping | An adjacent positive and negative term cancel | A long sum becomes two boundary terms. |
| Conditional probability | Chance of an event given a stated condition | Fixing $k$ and averaging over $k$ answer different questions. |
| Expected cost | Average cost over the algorithm's random choices | It allows occasional long runs. |
| Invariant plane | A span the operations keep the state inside | Two coordinates describe the evolving state. |
| Amplitude amplification | Use a coherent test and a preparation's reflection to raise success | It also applies to nonuniform starts. |
| Hybrid argument | Insert an intermediate state to compare two runs | It bounds how much one query can change the gap. |
| $O,\Omega,\Theta$ | Asymptotic upper, lower and matching growth bounds | They compare how required resources grow. |

<a id="practice"></a>

## 7. Practice Questions

Start with the following three predictions. What goes wrong if the stopping rule uses $k=M$? How can two good labels have a combined probability of $1/4$? Why can a proof about a YES or NO question constrain a search algorithm?

Use the [complete practice set](../practice/practice_questions.md), then check the [worked answers and all in-lesson checks](../practice/answers.md). The opening predictions are answered there too.

**[Open the interactive lesson · Review the lecture](../animations/concept-quiz.html)**

Choose an answer for each question. Read the explanation, revisit a previous question, or reset for another attempt.

<details>
<summary>Show the interactive lesson here</summary>

<iframe src="../animations/concept-quiz.html" title="Review the lecture" width="100%" height="940" loading="lazy" style="border:0"></iframe>

</details>

## 8. Final Revision Notes

1. **Prepare.** Identify the candidate labels, the test $f$, and the actual starting distribution.
2. **Translate.** Take the square root of the good probability to get the good length. Take arcsine to get $\theta$.
3. **Rotate.** The oracle flips signs. The fixed second mirror turns the pair into a $2\theta$ advance.
4. **Stop.** For known $p$, use a nearest first-peak integer. For unknown $t$, draw $k<M$, measure and verify. Enlarge the window only after a failure.
5. **Count.** One amplified attempt with $k$ rounds uses $k+1$ forward preparations, $k$ inverses, $k$ phase checks and one final verification.
6. **Prove.** In the averaging lemma, convert squares to cosines and cosines to sine differences. In the lower bound, combine a required probability gap with a shared weight limit.

**Three numbers to remember.** At 1%, the three-choice average is 10.94%, the six-choice average is 35.92%, and the seven-round fixed success is 99.53%. Always say whether the number describes a window or a fixed count.

<a id="tools"></a>

## 9. Interactive Learning

| Interactive lesson | What to try |
|---|---|
| [Build the four amplitudes](../animations/hadamard-products.html) | Change either input bit. Apply each Hadamard and follow the four products, their signs and their measurement probabilities. |
| [Test a candidate on the board](../animations/clause-checker.html) | Compare 0010 with 0011. Then turn on the second bit and watch all three clauses pass. |
| [Where should the search stop?](../animations/overshoot.html) | Try 7 and 15 rounds at 1%. Compare the same 804 rounds for one and four marks. Watch the good coordinate change sign or approach zero. |
| [Choose a stopping count at random](../animations/random-window.html) | Move M from 3 to 6 and then from 10 to 20. Compare the exact window average with a sample from one run. |
| [Cancel the sine terms](../animations/telescoping.html) | Follow the equal and opposite boundary terms. After each cancellation, check which two endpoints survive. |
| [Grow a search window after failure](../animations/adaptive-search.html) | Follow m, M, the random count, and each verified result. Replay an attempt or change the seed for a different run. |
| [Amplify four unequal amplitudes](../animations/weighted-state.html) | Step from preparation to sign flip to reflection. Compare signed bars with probabilities and watch the ratio between labels 1 and 2. |
| [Follow a state through the inverse circuit](../animations/undo-reflect-redo.html) | Step through the two rows of each matrix product. Compare the marked input with the reference passing through the same mirror. |
| [Count preparations and checks](../animations/cost-comparison.html) | Compare several starting probabilities. Read the rounded count, forward and inverse calls, and the independent attempts needed for two thirds. |
| [What can one query change?](../animations/query-distance.html) | Move the affected weight and compare the length of the changed component with the distance after a sign reversal. |
| [Share one query across addresses](../animations/query-budget.html) | Move from concentrated to equal weights. Compare the sum of square roots with its bound and check the decision inequality. |
| [Review the lecture](../animations/concept-quiz.html) | Choose an answer for each question. Read the explanation, revisit a previous question, or reset for another attempt. |

### Source and notation notes

The section labels use physical PDF page numbers, counting repeated reveals. The opening questions and the closing discussion are taken from the transcript. Part B supplies the background on mirrors, oracle calls, and the zero-state circuit. The 87 pages of Part C include the handwritten opening, pages 2–4 for the recap, pages 5–34 for unknown counts, pages 35–73 for amplification, pages 74–75 for the recap and future topics, and pages 76–87 for the slide supplement. Repeated invitations to speak, connection checks and scheduling were omitted.

The audio transcription changes symbols in several places. Here $N$ counts labels, $t$ counts marks, $M$ counts possible stops, and the last stop is $M-1$. The amplitude is $\sin\theta$ and its probability is $\sin^2\theta$. Claims of equality in the spoken bounds are interpreted using the inequalities derived on the slides. The normalization check in Section 3.13 resolves the ambiguous square root. The cost proof, one-qubit matrix calculation, classroom practice, and eigenvalue calculation provide extra detail for independent study.
