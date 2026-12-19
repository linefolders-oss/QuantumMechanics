# Part B — Practice Questions

Work these after the in-note checks. Show amplitudes before converting them into probabilities. Unless stated otherwise, use ideal gates and count final verification separately. [Worked answers](answers.md) are in a separate file.

## Concepts and explanations

1. Explain the difference between the full unmarked subspace and the single uniform bad vector b.
2. With only label 3 marked, does (1/2,1/2,0,1/√2) lie in the fixed uniform good–bad plane? Justify using its coordinates.
3. Why does defining a normalized good vector for analysis not give an algorithm for preparing it?
4. A student says: “The amplitudes must sum to one, so increasing one amplitude decreases the others.” Correct the normalization statement and explain what actually remains fixed.
5. Does knowing that t=4 tell us which four labels are marked? What useful information does it provide?
6. Explain why the good probability is the square of the group coefficient, whereas a particular good label has an additional factor 1/t in uniform Grover search.

## Calculations

7. Reproduce the weighted counterexample with mark 2: ψ=(1/4,1/3,1/4,√(55/72)). Compute the projection coefficient onto uniform b, the four components of w, and the outputs Z_fψ and R_bψ. Check ⟨b|w⟩=0.
8. Mark 3 and use ψ=(|0⟩+|1⟩+|3⟩)/√3. Compute ⟨b|ψ⟩ and compare the unmarked coordinate 2 after Z_f and R_b.
9. Three bad coordinates have equal amplitude c, and the good amplitude is √(2/3). Solve for a positive c that normalizes the state.
10. With N=8 and good labels {1,6}, write g, b, and the expansion of v into g and b. What is the amplitude of label 6 in the expanded v?
11. In coordinates (bad,good), write the oracle matrix and the diffusion matrix at θ=30°. Multiply them in the Grover order and apply the product to (cos30°,sin30°).
12. For an illustrative angle θ=15°, calculate the angles and good probabilities after zero, one, and two complete rounds.
13. With N=64,t=16, calculate θ and the good probability after k=0,1,2 rounds.
14. With N=16,t=8, show why every integer k gives probability 1/2. How many independent checked samples are enough for success at least 3/4?
15. With N=16,t=12, compare zero-round success, one-round success, and the probability that two independent uniform samples find at least one good label.
16. For N=16,t=1, compute θ, κ, the rounded k, and actual success. Compare actual success with 1−t/N.
17. For N=1024, compare the best first-peak counts for t=1 and t=4. Evaluate the t=4 success if k=25 is mistakenly used.
18. A circuit uses n=6 candidate qubits and k=4 complete rounds. Count initial H gates, diffusion H gates, diffusion X gates, abstract multi-controlled-Z gates, and function queries including final verification.
19. For N=16 with one mark, calculate the mean after sign marking and both resulting amplitude values after diffusion. Check the final norm and marked probability.
20. Repeat the N=4,t=1 exercise with label 2 marked. Use coordinate order 0,1,2,3.

## Applications and careful reasoning

21. Two good labels are equally likely in a successful output. After two fresh successful runs, what is the probability that both labels have been seen? Explain why this is not a guarantee.
22. The second mirror is drawn at α=22.5°, and the post-oracle arrow is at −45°. Calculate the reflected angle. What is still missing before this becomes an implementable search algorithm?
23. Explain why X on one candidate qubit does not generally exchange good and bad candidates for an arbitrary f.
24. If the candidate count increases by a factor of 100 at fixed small t, compare the classical N/t and quantum √(N/t) growth factors.
25. For n Boolean variables, express the one-mark Grover query scale in terms of n. Is it polynomial in n? Does it automatically include the formula-checking circuit cost?

## Multiple choice

26. Which is the correct statement for the rounded first-peak count?
    A. P always equals 1−t/N.
    B. P is at least 1−t/N.
    C. Every integer k has P≥1−t/N.
27. Diffusion sends an amplitude α to:
    A. 2ᾱ−α, with ᾱ the amplitude mean.
    B. 2ᾱα.
    C. The mean of all probabilities.
28. Which statement is justified by Part B?
    A. An efficient unknown-t stopping procedure has been fully derived.
    B. A research-paper title in the transcript establishes a new theorem.
    C. Known-t Grover search has a derived integer stopping rule, and later topics are announced separately.

## Optional reasoning challenge

29. Let b=(|0⟩+|1⟩+|3⟩)/√3, with mark 2, and let w=(|0⟩−|1⟩)/√2. Show that Z_fw=w and R_bw=−w. Explain why the opposite signs on this single input do not alone produce a physically distinguishable state, yet the operators can act differently on a superposition of directions.

[Return to the main notes](../notes/lecture-notes.md)
