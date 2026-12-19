# Worked answers · Part C

[Open the practice set](practice_questions.md) · [Return to the lesson](../notes/lecture-notes.md)

## In-lesson checks

### P · Foundations

1. Each factor contributes $1/\sqrt2$, so every product equals $1/2$. Each of the four squares is $1/4$. Four quarters give 1.
2. Transpose alone gives $(1+i^2)/2=(1-1)/2=0$. Conjugating changes the second row entry to $-i$, giving $(1-i^2)/2=1$.
3. The initial offset is $-30^\circ-30^\circ=-60^\circ$. Reverse it and add the mirror angle. The output is $30^\circ+60^\circ=90^\circ$.

### 1 · Costs

1. Four rounds contain four phase calls. The final verification adds one checker call, making five including verification.
2. Yes. For example, five equally likely runs might take $1,1,2,3,8$ attempts. Their sum is 15 and their mean is 3, although one needs eight.

### 2 · The test

1. In $0010$, $x_4=x_2=\overline{x_3}=0$, so $C_3=0$. Changing $x_4$ to 1 fixes the only failed clause.
2. Many different sets of ten labels have the same size. A count gives no list of their identities.
3. The explicit expression shows $x_2$ as a positive literal in all three clauses. Choosing it to be true makes every clause true. Pure black-box access would hide this expression.

### 3 · Two reflections

1. Multiplication by $-1$ changes an amplitude's sign. Its squared magnitude stays the same. Later interference can turn that sign change into a different outcome distribution.
2. The increment is twice the initial angle, or $20^\circ$. Start at $10^\circ$, reach $30^\circ$, then $50^\circ$.

### 4 · A proposed mirror

1. Solve $2\alpha-20^\circ=90^\circ$. Thus $2\alpha=110^\circ$ and $\alpha=55^\circ$.
2. We lack the identities of marked labels and therefore the physical coordinates of their uniform direction. Drawing the desired bisector does not specify how to implement it.

### 5 · Overshooting

1. The marked fraction changes $\theta=\arcsin\sqrt{t/N}$, so the increment $2\theta$ changes. Four marks almost double a small one-mark angle.
2. Measuring the candidate register replaces its coherent superposition with the measured basis state. Starting the next gate from that basis state gives a different experiment.
3. It is a decimal probability. Multiply by 100 to get $0.132456\%$.

### 6 · A random stop

1. The possible counts are $0,1,2,3,4,5$. Only the one drawn is used in that attempt.
2. The choice of count is classical. Each disjoint choice contributes its selection probability times its conditional measurement probability. Adding amplitudes first would describe a different coherent procedure.
3. Since the new average is half the sum of the old average and the new block average, it falls when the new block average is lower.

### 7 · Random-$k$ lemma

1. At $k=3$ the final positive term is $\sin(16\theta)$. The initial negative term is $-\sin0$. The matching $4\theta,8\theta,12\theta$ terms cancel.
2. One 2 comes from rewriting $\sin^2x$ as $(1-\cos2x)/2$. The other comes from dividing the sine difference by $2\sin(2\theta)$.
3. $1/0.2=5$. A window of five suffices. The average is guaranteed. A single drawn count can be much worse.

### 8 · Window size

1. $M=\lceil\sqrt{256}\rceil=16$. The mean count is $(16-1)/2=7.5$ phase calls. Including verification gives an average 8.5 queries.
2. $t/N\leq3/4$ implies $1-t/N\geq1/4$ and $\cos\theta\geq1/2$. That allows $2\sin\theta\cos\theta\geq\sin\theta$.

### 9 · Growing the window

1. $1.44(6/5)=1.728$. Applying the ceiling gives 2. The integer window can stay unchanged after the real number increases.
2. The failure chance is at most $(3/4)^4=81/256$. Success is at least $175/256=0.68359375>2/3$.
3. The expected tail has ratio $(3/4)(6/5)=9/10<1$. Its geometric sum is finite.

### 10 · A general preparation

1. Each failure has probability $3/4$. Both failures have probability $9/16$. At least one pass has probability $1-9/16=7/16$.
2. A measured sample does not give access to the coherent output or an inverse circuit. The reference reflection needs both $A$ and $A^\dagger$.

### 11 · Operator order

1. $Z_f$ acts first. It is followed by $A^\dagger$, $Z_{\mathrm{OR}}$ and $A$.
2. Unitarity gives $AA^\dagger=I$, so the identity in the subtraction can be written $AIA^\dagger$.

### 12 · Group directions

1. Divide by the length $\sqrt{0.09}=0.3$. Dividing by the squared length would give a vector with the wrong norm.
2. Equal-magnitude amplitudes guarantee probability $1/N$ for every candidate. With a general preparation we sum the actual good squared magnitudes, which may be larger or smaller than $t/N$.

### 13 · Four labels

1. The two good probabilities add to $3/16+1/16=1/4$. Counting good labels alone ignores the unequal weights.
2. Labels 1 and 2 change sign. Their immediate probabilities remain $3/16$ and $1/16$.
3. Divide the good subvector by $1/2$. The amplitudes become $\sqrt3/2$ and $1/2$, with squares $3/4$ and $1/4$.

### 14 · Reflection through the preparation

1. $A^\dagger A|0^n\rangle=|0^n\rangle$. In the one-qubit example the marked vector gives $(1/2,-\sqrt3/2)^T$ after $A^\dagger$, since its two coordinates become $c^2-s^2$ and $-2sc$.
2. Both labels count as successes. Their conditional probabilities are $3/4$ and $1/4$, so label 2 still has one quarter of the outcomes.
3. Two rounds give $(2\cdot2+1)30^\circ=150^\circ$. Its sine is $1/2$ and the probability is $1/4$.

### 15 · Costs and the target

1. There is one $A$ before the rounds and one forward $A$ inside each of seven rounds. Inverse calls add another seven uses of the circuit in reverse.
2. At $p=1/4$, the bound gives $3/4$ and one round actually gives 1.
3. Prepare and check two independent runs, stopping if the first succeeds. The chance both fail is $1/4$, so at least one succeeds with probability $3/4$.

### 16 · Closing questions

1. The checker decides whether a particular tour is valid and below the supplied threshold. It leaves the problem of locating the minimum possible tour cost.
2. The evolving good part is a single scalar times the same normalized vector. Squaring gives a common scale factor that cancels when conditioning on a good result, provided its probability is positive.
3. $t=N\sin^2\theta=64(1/2)^2=64/4=16$.

### 17 · Additional slides

1. The YES gap is bounded above by $2D_i(T)$. If it is at least $1/3$, divide $1/3\leq2D_i(T)$ by 2 to get $D_i(T)\geq1/6$.
2. The component's length is $\sqrt{1/9}=1/3$. Reversing it moves the tip by twice that length, or $2/3$.
3. Only one common normalized state lets us sum disjoint weights and conclude their total is at most 1. Picking a different reference for every address would discard that shared restriction.

## Three predictions from Section 7

1. The set $0,\ldots,M-1$ contains exactly $M$ choices. Adding $M$ makes $M+1$ equally likely choices, changing the average and the query count.
2. In the slide's four-state example the passing labels weigh $3/16$ and $1/16$. Their combined weight is $4/16$.
3. A proposed search answer can be checked with one additional query, turning search into a decision procedure. A decision lower bound therefore constrains search.

## Worked practice solutions

### Concepts

**1.** A classmate says one coherent query reveals the list of all passing answers. Why is this incorrect?

A query transforms many amplitudes coherently, but a computational-basis measurement of the candidate register returns one label. To extract useful information, interference must first move probability onto the desired outputs.

**2.** Does knowing that exactly one of 16 labels passes tell us which label it is? What useful quantity does it provide?

There are 16 possible positions. The count fixes $p=1/16$ for uniform preparation and hence $\theta=\arcsin(1/4)$. It allows a stopping calculation while leaving the address unknown.

**3.** Two researchers use the same $k$ and $N$ but obtain very different ideal success probabilities. Give two possible reasons.

Changing $t$ changes the initial angle for uniform search. Also, a general preparation may assign different weights to the accepted set even at fixed $t$. In both situations $\sin^2((2k+1)\theta)$ changes through $\theta$.

**4.** Does amplification correct a physical error that swaps two wires? Explain.

Amplification uses a specified coherent preparation, its inverse and a checker. An unwanted swap can change the state or even which label is checked. Increasing the ideal probability of acceptable outcomes offers no general correction of that unintended operation.

**5.** Why does the same fixed unitary preserve the distance between two states?

Factor the difference as $Uu-Uv=U(u-v)$. Square its length to obtain $(u-v)^\dagger U^\dagger U(u-v)=(u-v)^\dagger(u-v)$. Taking the nonnegative square root recovers the old distance.

### Numerical practice

**6.** For the lecture's clauses evaluate $1000$ and $1011$. Identify the failing clause, if any.

At $1000$, the clauses give $1\lor0\lor0=1$, $0\lor0\lor0=0$, and $0\lor0\lor1=1$. The second clause fails. At $1011$, $x_1=1$ passes clause 1, $x_3=1$ passes clause 2, and $x_4=1$ passes clause 3. The checker returns 1.

**7.** Let $N=16$ and $t=1$. Find the initial angle, the nearest first-peak integer, and the achieved success.

The good length is $\sqrt{1/16}=1/4$. Thus $\theta=\arcsin(1/4)=0.2526802551$ radians. Then $\kappa=\pi/(4\theta)-1/2=2.60826884$ and $k=3$. The final angle is $7\theta$ and $\sin^2(7\theta)=0.96131897$, above the bound $15/16=0.9375$.

**8.** With $p=1/4$, calculate success for $k=0,1,2,3$ and the average for $M=4$.

The initial angle is $30^\circ$. The four angles are $30^\circ,90^\circ,150^\circ,210^\circ$. The squared sines are $1/4,1,1/4,1/4$. Their sum is $7/4$. Divide by four to get $7/16=0.4375$.

**9.** At $p=0.01$ and $M=3$, find the expected number of phase calls and the success chance. Include verification separately.

The possible counts are 0, 1, 2. Their average is $(0+1+2)/3=1$. Verification adds one call, giving two on average. Success is $(0.01+0.087616+0.2305536256)/3=0.1093898752$.

**10.** For $p=1/4$, calculate $1/\sin(2\theta)$ and the smallest qualifying integer $M$. Compare the actual average with the guarantee.

Here $\theta=30^\circ$, so $\sin(2\theta)=\sin60^\circ=\sqrt3/2$. The reciprocal is $2/\sqrt3\approx1.1547$. The smallest integer is 2. The average of $1/4$ and 1 is $5/8=0.625$, above $1/4$.

**11.** Write all four numerator differences for $M=4$ and identify the surviving term.

Put $s_j=\sin(4j\theta)$. The expression is $(s_1-s_0)+(s_2-s_1)+(s_3-s_2)+(s_4-s_3)$. The matching $s_1,s_2,s_3$ cancel. The result is $s_4-s_0=\sin(16\theta)-0$. The denominator for the cosine sum remains $2\sin(2\theta)$.

**12.** At $p=0.01$, what happens to the window average when $M$ changes from 10 to 20? Use the closed formula.

Use $\theta=\arcsin0.1$ and $\sin2\theta=0.19899749$. For $M=10$, $1/2-\sin(40\theta)/(40\sin2\theta)=0.59562468$. For $M=20$, $1/2-\sin(80\theta)/(80\sin2\theta)=0.43798158$. The extra block contains lower probabilities and reduces the average.

**13.** List six consecutive values of $m$ and $M$ when $\lambda=6/5$, starting from 1. Assume every check fails and the cap is far away.

Multiply the real value by 1.2 each time. This gives $1,1.2,1.44,1.728,2.0736,2.48832$. The ceilings are $1,2,2,2,3,3$. Feeding an already rounded result back into the multiplication would change the sequence.

**14.** How many qualifying attempts ensure at least 90% success using only the quarter guarantee?

Solve $(3/4)^r\leq0.10$. Taking logs gives $r\geq\ln(0.10)/\ln(0.75)\approx8.004$. Eight leave failure $0.1001129$, just above 10%. Nine leave $0.0750847$, so nine suffice.

**15.** Take $\psi=(1/2,\sqrt3/4,1/4,1/\sqrt2)^T$ with labels 1 and 2 good. Recompute the overlap with the marked state and the output of one round.

The marked state is $z=(1/2,-\sqrt3/4,-1/4,1/\sqrt2)^T$. The overlap is $1/4-3/16-1/16+1/2=1/2$. Thus $2\langle\psi|z\rangle\psi-z=\psi-z=(0,\sqrt3/2,1/2,0)^T$. The probabilities sum to $3/4+1/4=1$.

**16.** Suppose a preparation gives $p=0.04$. Find $\theta$, $\kappa$, $k$, the actual success, and the number of forward and inverse preparation calls.

$\sqrt p=0.2$, so $\theta=\arcsin(0.2)=0.20135792$. The real count $\pi/(4\theta)-1/2$ is about $3.40051$, giving $k=3$. Success is $\sin^2(7\theta)\approx0.97421006$. There are four forward calls including the initial one and three inverse calls.

**17.** The good subvector has entries $3i/10$ and $4/10$. Find the good probability, normalized group and conditional probabilities.

The squared magnitudes are $9/100$ and $16/100$. Their sum is $25/100=1/4$ and the length is $1/2$. Dividing by $1/2$ gives $3i/5,4/5$. Their conditional probabilities are $9/25$ and $16/25$. The factor $i$ remains in the first amplitude.

**18.** For the slide supplement let $N=14400$. What decision and search lower bounds follow? What is the one-call change when the affected weight is 0.04?

$\sqrt{14400}=120$. The decision bound gives $T\geq120/12=10$. Including one verification in the reduction gives $S\geq10-1=9$. A component of weight $0.04$ has length $0.2$, so reversal moves it by $0.4$.

### Applications

**19.** A timetable generator produces a valid schedule on one run in a hundred. What additional resources would be needed for amplitude amplification? How many measured attempts reach two thirds?

We need a coherent circuit for the generator, its inverse, retained work registers and a coherent validity checker. With independent measured runs, $1-0.99^r\geq2/3$ gives $r\geq109.311$, so use 110. Seven coherent rounds would give about $99.53\%$ in the stated ideal model, using 15 forward and inverse preparation calls together.

**20.** You have been promised at least one mark among 1024 candidates. Derive a fixed window for the sparse case. What should change if there might be no marks?

For $1\leq t\leq3N/4$, take $\lceil\sqrt{1024}\rceil=32$. The mean count is $31/2=15.5$ phase calls per trial. With a possible empty instance impose an explicit budget or use a suitable decision procedure. Finite failed attempts alone do not prove emptiness.

**21.** A new trial has known success $p=0.8$. Compare direct measurement with one ordinary amplification round.

Direct measurement succeeds with probability 0.8. Write $s=\sqrt{0.8}$. Then $\sin3\theta=s(3-4s^2)=s(3-3.2)=-0.2s$. Its square is $0.04(0.8)=0.032$. Direct measurement works far better here.

**22.** A route finder can check a proposed tour against a distance threshold. Why is a square-root saving over checking every tour an incomplete performance claim?

The predicate answers whether one candidate passes. Finding the shortest distance also requires handling optimization. A fair comparison must account for constructing valid candidates, checking reversibly, and the performance of classical algorithms that exploit the route structure.

### Multiple choice

**23.** For $M=5$ which range is drawn uniformly? **A** $1,\ldots,5$ · **B** $0,\ldots,4$ · **C** $0,\ldots,5$.

**B.** Zero is a legitimate count. There are five possible choices through 4. Including 5 as well would produce six choices.

**24.** Which is a valid interpretation of $P(M)\geq1/4$? **A** Every chosen $k$ works at least a quarter of the time · **B** no individual count can fail · **C** the randomized attempt has success at least one quarter under the lemma's conditions.

**C.** The probability is a weighted sum over the draw and the measurement. A small conditional probability for one count can coexist with a large overall average.

**25.** Which order implements $R_\psi$ after marking? **A** $A^\dagger$, zero reflection, $A$ · **B** $A$, measurement, $A^\dagger$ · **C** $Z_f$ twice.

**A.** The algebraic expression $A Z_{\mathrm{OR}} A^\dagger$ acts on a column from right to left. The inverse changes coordinates before the zero reflection and $A$ restores them.

**26.** Which allocation maximizes the sum of square roots among these choices? **A** $(1,0,0,0)$ · **B** $(1/2,1/2,0,0)$ · **C** $(1/4,1/4,1/4,1/4)$.

**C.** The sums are $1$, $2/\sqrt2=\sqrt2$ and $4/2=2$. This also reaches the Cauchy–Schwarz bound $\sqrt4$ for total weight 1.

### Optional challenges

**27.** For a one-qubit input with good probability $p$, derive the success after one full round without using angles.

Split $\psi$ into orthogonal unnormalized parts $u_b+u_g$. Marking gives $z=u_b-u_g$, so $\langle\psi|z\rangle=(1-p)-p=1-2p$. The output $2(1-2p)\psi-z$ has good part $[2(1-2p)+1]u_g=(3-4p)u_g$. Squaring its length gives $p(3-4p)^2$. This gives 1 at $p=1/4$ and zero at $p=3/4$.

**28.** An experimenter proposes $\lambda=1.5$. Does the one-quarter guarantee alone establish the same convergent expected-cost proof?

The cost multiplier times the upper bound on failure is $1.5(3/4)=1.125$. The series of these upper bounds does not converge. This proof is inconclusive for that choice. Divergence of an upper bound by itself says nothing definitive about the actual cost.

[Return to practice](practice_questions.md) · [Return to the lesson](../notes/lecture-notes.md)
