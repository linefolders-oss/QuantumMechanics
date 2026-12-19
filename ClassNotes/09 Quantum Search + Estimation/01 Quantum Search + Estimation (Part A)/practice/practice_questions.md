# Practice Questions

Read the main notes first. Work on paper, then consult [the worked answers](answers.md). Use exact expressions before rounding. Unless stated otherwise, a query is one call to the supplied reversible checker, and any final verification is counted separately.

## Conceptual questions

1. Explain why an unstructured search oracle can be deterministic even though the search algorithm uses random choices or quantum measurement.
2. Why is |x⟩→|f(x)⟩ generally not a valid closed-system unitary gate? How does the standard bit oracle avoid that problem?
3. Explain the difference between a global minus on a whole state and a minus applied only to marked terms.
4. Why does Grover search need both a phase oracle and diffusion? What would happen if we measured immediately after just the phase oracle?
5. In the reflection decomposition ψ=au+w, what are a and w? Which of u, au, and w must be normalized?
6. Why is the good–bad picture two-dimensional even when the candidate register contains many qubits? What initial-state property is being used?

## Numerical problems

7. There is one uniformly hidden mark among N=15 candidates. An algorithm makes q=4 classical queries and then guesses. What is its maximum average success? How many queries are necessary for average success at least 2/3?
8. Let u=(1,0) and ψ=(5/13,12/13). Calculate a, au, w, and R_uψ. Check the output norm.
9. For N=4 with 10 marked, calculate one Grover round by inversion about the mean. Use the basis order 00,01,10,11.
10. For N=16,t=1, compute θ, the rounded first-peak count k, the success probability after that k, and the total query count including verification.
11. For N=64,t=16, calculate θ and the good probability after k=0,1,2 complete iterations. Explain the change.
12. Let p=0.01 and M=3. Calculate the average random-k success by explicitly averaging k=0,1,2. Does the lemma's threshold apply at M=3? What integer M is sufficient?
13. Use the nonuniform state (1/2,√3/4,1/4,1/√2), with good labels 1 and 2. Compute its good probability, its normalized good and bad states, and its output probabilities after one amplification round.
14. In a BBBV query, the affected weight at a particular address is m_i=1/25. What is the norm of the one-query change? If four address weights are each 1/4, what is ∑√m_i?

## Application and explanation

15. A candidate generator succeeds with p=10⁻⁴. Compare the expected number of independent checked trials with the approximate first-peak amplification count. Name the extra capabilities needed for the quantum comparison.
16. A student says: “I used the number of rounds for one marked item, so more marked items must make the same run easier.” Give a counterexample or a geometric explanation.
17. A developer has only a phase-oracle operation and cannot call a bit checker. Is it automatically legitimate to append a verification bit query? Explain the access assumption.
18. A search finds nothing after a finite number of random attempts. Does that prove t=0? Explain why or why not.
19. Explain why the standard X–CCZ–X circuit may replace Z_OR in an uncontrolled Grover iteration, but a controlled version needs the sign checked separately.
20. Why does a query-complexity bound not directly predict execution time on a real device?

## Multiple choice

21. For t=N/2, the standard Grover success probability after any integer number of rounds is:
    A. 0. B. 1/2. C. 1. D. It increases with k.
22. A state has amplitudes (1/2,1/2,1/2,−1/2). Its amplitude mean is:
    A. 0. B. 1/4. C. 1/2. D. 1.
23. A general amplification round is, with the rightmost operation first:
    A. A†Z_ORAZ_g. B. AZ_ORA†Z_g. C. Z_gA alone. D. Measurement then A.
24. The lower-bound conclusion T≥√N/12 is:
    A. A loose necessary query bound. B. A construction attaining that T.
    C. A runtime bound in seconds. D. A statement ruling out all structured speedups.

## Longer worked tasks

25. Derive the random-k formula from the sine-squared identity and a telescoping sum. Identify the origins of both factors of 2.
26. Reconstruct the BBBV proof in five sentences: required separation, affected component, hybrid comparison, normalization budget, final inequality. Write the mathematical inequality beside each sentence.
27. The lecture's proposed CZ-only construction of a multi-controlled Z is incomplete. Explain the missing gate-set assumption without assuming CZ is a native three-qubit operation.

[Return to the main notes](../notes/lecture-notes.md)
