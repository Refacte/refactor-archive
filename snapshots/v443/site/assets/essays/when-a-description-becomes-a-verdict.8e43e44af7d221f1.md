# When a Description Becomes a Verdict

*Expertise, explanation, and the scope of judgment*

## 1. The extra conclusion

A proof is described as technical. An exposition begins with elementary material. A theory reformulates something already known. These can be useful descriptions. Sometimes even “merely” is warranted: a claimed innovation really is a standard construction once its notation has been unpacked.

The difficulty begins when the description is asked to settle a further question. Familiar ingredients are treated as settling what their arrangement contributes. An elementary beginning becomes a measure of an inquiry’s reach. A known conclusion becomes a reason to overlook what another proof explains.

No intellectual life can dispense with abbreviated judgments. Attention is finite, expertise is unevenly distributed, and much of what we learn comes from trusting someone who has already done the work. A useful judgment compresses an examination that others cannot always repeat. The question is what must survive that compression. A journal can keep all ten papers it selected and still owe an eleventh author a correction.

## 2. Enough for which question?

Ask whether an eigenvalue list determines what happens when a transformation is applied repeatedly. Start with the identity and look for a change that preserves the eigenvalues but accumulates under iteration. [Adding the second coordinate to the first](https://refactor.press/#a-reconstruction-example) does this: the transformation sends \((x,y)\) to \((x+y,y)\), leaving the second coordinate available to add again. Its triangular matrix has the same eigenvalues, 1 and 1, as the identity. Those eigenvalues also correctly determine that both transformations have determinant one and are invertible.

The list does not determine their behavior under iteration. Starting from \((0,1)\), the first stays at \((0,1)\); the second reaches \((n,1)\) after n applications. The eigenvalue list has forgotten a distinction that matters to this question.

There is no fault in the list for omitting it. Useful descriptions routinely omit information. Their adequacy depends on the inference we want to draw. A richer account can be necessary for one purpose and wasteful for another.

This gives a test: if a description determines an answer, cases it cannot distinguish must agree on that answer. A disagreement identifies a limit of the description. Agreement in a few cases does not establish its general adequacy; that requires an argument that the answer depends only on what the description retains.

A description can also provide evidence for an answer without determining it. Its force then depends on how reliably the retained features bear on the question. The strength of the judgment should reflect what remains uncertain.

“No new theorem” can answer a legitimate question about a paper’s results. It leaves open whether a different argument [provides a search procedure, a stronger estimate, or an error calculation](https://refactor.press/essays/what-a-new-proof-makes-possible.html). The [Local Lemma example](https://refactor.press/essays/what-a-new-proof-makes-possible.html#from-existence-to-a-procedure) shows what it takes to turn an existence proof into a procedure. Those gains need demonstration. Their presence may justify a place in a textbook while remaining insufficient for a research journal.

## 3. What the arrangement does

A description can preserve individual answers while losing the relationships among them. Suppose we know the integral homology groups of two spaces and what a map between the spaces does to them. Do we know what it does to integral cohomology?

The universal coefficient theorem makes this distinction exact. It recovers integral cohomology groups from integral homology through a short exact sequence. The sequence respects maps of spaces—it is natural—and splits as abelian groups. Its splittings cannot in general be chosen to respect those maps.

To test that limitation, look for a map whose homology action vanishes while its cohomology action does not. Torsion offers a small place to try: multiplication by an integer greater than one has zero kernel over the integers but a nonzero cokernel. Realize that calculation by attaching one cell. Form \(X\) by attaching an \((n+1)\)-cell to \(S^n\) by a degree-\(m\) map, with \(n\geq1\) and \(m>1\). Collapsing \(S^n\) gives \(q:X\to S^{n+1}\). The reduced cellular chain complex of \(X\) has boundary \(\mathbb Z\xrightarrow{m}\mathbb Z\) in degrees \(n+1\) and \(n\). Its only nonzero reduced integral homology is therefore \(\mathbb Z/m\mathbb Z\) in degree \(n\). The sphere has reduced homology only in degree \(n+1\), so \(q\) induces zero on reduced homology, just as a constant map \(c\) does.

On top cellular chains, however, \(q\) is the identity. Dualizing gives the identity on top cochains; taking cohomology reduces integers modulo \(m\). In degree \(n+1\), the two pullbacks from \(\mathbb Z\) to \(\mathbb Z/m\mathbb Z\) satisfy

\[
q^*(1)=1\bmod m,\qquad c^*(1)=0.
\]

The homology maps cannot distinguish these two maps; cohomology does.[^1]

Homology thus determines the cohomology groups up to isomorphism, while its induced maps do not determine the induced cohomology maps. A list of abstract groups can be a complete answer to one question and an inadequate input to the next. Eilenberg and Mac Lane made compatibility with induced maps an explicit object of study.[^2] Recovering each answer and recovering how the answers vary together are different achievements.

This example distinguishes three comparisons: agreement of the resulting groups, agreement of induced maps, and agreement of the constructions producing them. A claim of equivalence needs to specify which of these is intended.

A comparison of methods also needs consistent assumptions. Prerequisites, available operations, and the examples being tested must be stated on both sides. A favorable example does not establish general superiority, while one counterexample can refute a universal claim.

Enough information can still be difficult to use. Two equivalent accounts may differ in how readily a reader can locate a dependence or apply a construction. That explanatory gain must be considered alongside the definitions, translations, and machinery required to use the account.

A test can lose even the distinction between an invertible map and a noninvertible one. In [Geoffroy Horel’s correction of a stability proof](https://refactor.press/essays/algebraic-k-theory-record/credit#where-the-reader-has-to-look), Betti realization turns a noninvertible map into an isomorphism. Tom Bachmann spotted the error. The counterexample invalidated a step in the proof and left the original claim open. Horel proved a version for étale motives.

## 4. What recognition knows

Expertise often makes this comparison almost immediate. A specialist may recognize a theorem under different notation, notice that an alleged extension follows from a standard argument, or locate a fatal counterexample. A brief judgment can contain years of relevant experience. Requiring every assessment to begin from first principles would squander that competence.

Nor is explicit explanation a perfect measure of knowledge. People can recognize a pattern reliably before articulating every cue. Research on intuitive expertise locates its reliability in learnable regularities and opportunities for practice and feedback; felt certainty alone is a poor test.[^3]

Recognizing a false step, recognizing an old theorem, and assessing what a new organization explains are different tasks. Familiarity can guide all three, but success at one does not automatically settle another. “These moves are standard” becomes a strong objection to a claimed conceptual gain when the comparison shows that the gain is standard too.

The author therefore needs a usable entrance: a question, a relevant antecedent, and a worked difference. “You have missed the architecture” is no substitute. A critic who supplies the missing reference may have identified exactly what the author needed to learn. The comparison must be capable of changing what either party claims.

How much would you give the critic in [the dispute about the Hilbert matrix](https://refactor.press/essays/purity-prestige-and-pettiness#triviality-before-understanding)? Point out that replacing one row adds a matrix of rank at most one and you have given the speaker a lead. Multiply the altered matrix on the right by the original inverse and you have made a reduction. The product is the identity except in the changed row, so its determinant is the diagonal entry in that row. Multiply by the original determinant to get the answer. With the [explicit Hilbert formulas](https://nhigham.com/2020/06/30/what-is-the-hilbert-matrix/), that is an exact finite sum. If an exact finite sum was wanted, the critic can go home. If the point was to discover why a family of such sums simplifies, the talk may be just beginning. [Zeilberger’s recollection](https://sites.math.rutgers.edu/~zeilberg/Opinion29.html) leaves us too little of the problem to award either man the last word.

## 5. Reasons for stopping

A reader may reasonably stop because a contribution looks unlikely to repay further attention. A journal may decline a correct paper because other submissions better serve its aims. Such decisions need not wait until every question about the work is settled.

The distinction is between having enough reason to act and having enough reason for a particular assertion. Declining a full review does not establish that a paper has no explanatory value. A relevant antecedent can support a specific claim of redundancy; its force comes from the comparison.

Mathematical publishing guidelines differ on whether editors owe reasons for nonacceptance.[^4] Whenever a substantive reason is given, its scope can remain precise: “The claimed theorem follows from this result under these hypotheses”; or “The comparison is informative, but the journal requires new research results.”

When a claim of redundancy fails, the correction belongs in the account of the work even if the publication decision stands. A venue’s reason for declining a contribution and a description of what that contribution contains must each answer to its own evidence.

Suppose a small journal can send ten papers out for review and usually chooses nine well worth the trouble. An author outside the ten receives two devastating lines telling her that her result follows from a theorem of a celebrated predecessor. She replies with an example covered by her theorem and excluded by a hypothesis of its supposed predecessor. This defeats the stated application. There may still be a reduction, and ten better papers.

Now follow the two lines. Must anyone who wants to keep them show how the theorem applies? Does the correction go to everyone who received the verdict? If the mistake cost the paper a place, reopen the decision. If the ten places were well assigned, correct the record anyway. An expert can be wrong in perfect good faith. Watch what happens when the expert’s conjecture circulates as a finding and the author’s counterexample comes back to her with a request for more documentation.

## 6. Keeping the boundary visible

A useful assessment locates the claim, identifies the comparison, and makes clear how it bears on the purpose. An exact counterexample may suffice; a judgment about explanatory gain may require reconstructing more of the argument.

An assessment can state what was checked: the hypotheses of a cited theorem, the equivalence between two constructions, or the behavior of a proposed procedure on a counterexample. That makes the scope of the conclusion available to another reader.

An assessment becomes a status practice when an evaluator’s standing carries a conclusion that the examination did not establish. The [accounts of premature triviality](https://refactor.press/essays/purity-prestige-and-pettiness.html#triviality-before-understanding) make the cost concrete. A researcher must supply the missing comparison and repair an impression already treated as a judgment.

## Notes and sources

[^1]: Allen Hatcher, [Algebraic Topology](https://pi.math.cornell.edu/~hatcher/AT/ATch3.pdf) (2002), §3.1, Theorem 3.2, pp. 195–196, and exercise 11(a), p. 205. The quotient \(q\) and a constant map agree on all integral homology maps, including degree zero. If the UCT splittings were natural, the induced cohomology map would be determined by the homology maps, contradicting this example. The sequence itself is natural; special cases can split naturally.

[^2]: Samuel Eilenberg and Saunders Mac Lane, “[General Theory of Natural Equivalences](https://people.math.osu.edu/cogdell.1/6112-Eilenberg%26MacLane-www.pdf),” Transactions of the American Mathematical Society 58 (1945), 231–294, especially the introduction, pp. 235–236. Their motivation joins conceptual organization with specified mathematical uses, including passage to limits.

[^3]: Daniel Kahneman and Gary Klein, “[Conditions for Intuitive Expertise: A Failure to Disagree](https://bear.warrington.ufl.edu/brenner/mar7588/Papers/kahneman-klein-2009.pdf),” American Psychologist 64 (2009), 515–526, especially pp. 520–524. Their synthesis concerns conditions for intuitive skill and its limits; it supplies no direct measurement of mathematical refereeing.

[^4]: Compare IMU/CEIC, [Best Current Practices for Mathematics Journals](https://www.mathunion.org/fileadmin/CEIC/bestpractice/Best_Current_Practices_for_Journals.pdf) (June 2021), §§1.1.1–1.1.2 and 1.3.2, with the appendix to the [AMS Guidelines for Journal Editors](https://www.ams.org/sec-guidelines-jrl-editors). IMU recommends communicating grounds and permits brief editorial justifications; the AMS appendix does not oblige editors to give a rationale for nonacceptance. These recommendations do not settle a universal procedural entitlement.

## Related essays

### [What a New Proof Makes Possible](https://refactor.press/essays/what-a-new-proof-makes-possible.html#what-the-connection-between-proofs-reveals)

A comparison of two proofs that identifies an approximation, its error and the conditions for equality.

### [Mathematical Life in the Age of AI](https://refactor.press/essays/mathematical-life-in-the-age-of-ai.html#a-hearing-before-a-verdict)

The consequences of allowing an early assessment to decide how much of a contribution will be heard.

### [When Accountability Stops Being Reciprocal](https://refactor.press/essays/when-accountability-stops-being-reciprocal.html#making-judgment-answerable)

From what warrants a judgment to the conditions under which people can contest its use.

### [Abstraction is no refuge from AI](https://refactor.press/essays/ai-research-and-reliable-numerical-computation.html#earning-reliability)

Why a computed residual, a learned approximation and an error guarantee answer different questions.

### [Purity, Prestige, and Pettiness](https://refactor.press/essays/purity-prestige-and-pettiness.html#triviality-before-understanding)

Premature triviality and the cost of letting professional standing outrun the comparison actually made.

## Further mathematical reading

Tensorgami archive · optional further reading

### [Fourier, Symmetry, and Reconstruction](https://refactor.press/notes/fourier-symmetry-and-reconstruction.html#section-12-3)

Continue the identity-and-shear example into the circle transform, where a thickened spectral point records the nilpotent action concealed by equal eigenvalues.
