# Practice set · Part C

[Return to the lesson](../notes/lecture-notes.md) · [Worked answers](answers.md)

Try the questions on paper before opening the answers. Keep unrounded angles until the end. Count the final check separately unless asked to include it.

## Concepts

**1.** A classmate says one coherent query reveals the list of all passing answers. Why is this incorrect?

**2.** Does knowing that exactly one of 16 labels passes tell us which label it is? What useful quantity does it provide?

**3.** Two researchers use the same $k$ and $N$ but obtain very different ideal success probabilities. Give two possible reasons.

**4.** Does amplification correct a physical error that swaps two wires? Explain.

**5.** Why does the same fixed unitary preserve the distance between two states?

## Numerical practice

**6.** For the lecture's clauses evaluate $1000$ and $1011$. Identify the failing clause, if any.

**7.** Let $N=16$ and $t=1$. Find the initial angle, the nearest first-peak integer, and the achieved success.

**8.** With $p=1/4$, calculate success for $k=0,1,2,3$ and the average for $M=4$.

**9.** At $p=0.01$ and $M=3$, find the expected number of phase calls and the success chance. Include verification separately.

**10.** For $p=1/4$, calculate $1/\sin(2\theta)$ and the smallest qualifying integer $M$. Compare the actual average with the guarantee.

**11.** Write all four numerator differences for $M=4$ and identify the surviving term.

**12.** At $p=0.01$, what happens to the window average when $M$ changes from 10 to 20? Use the closed formula.

**13.** List six consecutive values of $m$ and $M$ when $\lambda=6/5$, starting from 1. Assume every check fails and the cap is far away.

**14.** How many qualifying attempts ensure at least 90% success using only the quarter guarantee?

**15.** Take $\psi=(1/2,\sqrt3/4,1/4,1/\sqrt2)^T$ with labels 1 and 2 good. Recompute the overlap with the marked state and the output of one round.

**16.** Suppose a preparation gives $p=0.04$. Find $\theta$, $\kappa$, $k$, the actual success, and the number of forward and inverse preparation calls.

**17.** The good subvector has entries $3i/10$ and $4/10$. Find the good probability, normalized group and conditional probabilities.

**18.** For the slide supplement let $N=14400$. What decision and search lower bounds follow? What is the one-call change when the affected weight is 0.04?

## Applications

**19.** A timetable generator produces a valid schedule on one run in a hundred. What additional resources would be needed for amplitude amplification? How many measured attempts reach two thirds?

**20.** You have been promised at least one mark among 1024 candidates. Derive a fixed window for the sparse case. What should change if there might be no marks?

**21.** A new trial has known success $p=0.8$. Compare direct measurement with one ordinary amplification round.

**22.** A route finder can check a proposed tour against a distance threshold. Why is a square-root saving over checking every tour an incomplete performance claim?

## Multiple choice

**23.** For $M=5$ which range is drawn uniformly? **A** $1,\ldots,5$ · **B** $0,\ldots,4$ · **C** $0,\ldots,5$.

**24.** Which is a valid interpretation of $P(M)\geq1/4$? **A** Every chosen $k$ works at least a quarter of the time · **B** no individual count can fail · **C** the randomized attempt has success at least one quarter under the lemma's conditions.

**25.** Which order implements $R_\psi$ after marking? **A** $A^\dagger$, zero reflection, $A$ · **B** $A$, measurement, $A^\dagger$ · **C** $Z_f$ twice.

**26.** Which allocation maximizes the sum of square roots among these choices? **A** $(1,0,0,0)$ · **B** $(1/2,1/2,0,0)$ · **C** $(1/4,1/4,1/4,1/4)$.

## Optional challenges

**27.** For a one-qubit input with good probability $p$, derive the success after one full round without using angles.

**28.** An experimenter proposes $\lambda=1.5$. Does the one-quarter guarantee alone establish the same convergent expected-cost proof?

[Check your answers](answers.md)
