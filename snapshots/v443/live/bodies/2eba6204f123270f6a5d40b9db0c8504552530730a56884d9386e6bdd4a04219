# What the checker can see

*Discrete construction and the work AI makes visible*

A grid transfer can get the total amount of dye exactly right and erase the answer to a question about one cell. A program can return a valid bijection and leave the symmetry unexplained. Both checks succeed. To go further, we need to know exactly what each check has settled and what question it leaves open.

When a machine can run thousands of trials, two decisions can matter more than any one trial. What should the machine try, and what would a successful trial establish? In Doron Zeilberger’s [*ansatz ansatz*](https://sites.math.rutgers.edu/~zeilberg/Opinion64.html), we pick a focused problem and a plausible form for its answer, then let the computer search within that form. Choosing the test is a further mathematical decision. A passing result certifies the claim the test was built to check.

## Two ways to pair the paths {#two-ways-to-pair-the-paths}

Take the paths that travel east or north from the southwest corner of a three-by-three square to its northeast corner. Write east as 0 and north as 1. Count every pair of positions with a 1 before a 0, whether or not the steps are adjacent. Call the count \(I\). There are two words with \(I=2\), namely 001101 and 010011, and two with \(I=7\), namely 101100 and 110010. Sort each list in lexicographic order and pair the first words, then the second words. The pairing sends 001101 to 101100. A checker can confirm that each word appears exactly once and that each pair has the required counts.

Now reflect the path across the diagonal joining those corners. Each 0 becomes a 1 and each 1 becomes a 0. This sends 001101 to 110010. Each of the nine pairs of unlike steps contributes once to the combined count for the original word and its reflection. Reflect twice and you recover the original path. On a square of any positive integer side length \(m\), the same move therefore pairs count \(k\) with count \(m^2-k\).

The sorted pairing gives a valid answer once the lists have been counted. The reflection explains why their sizes agree and gives a rule that acts on a single path. Who proved the corresponding rank exists at the other end?

Look again at the first pairing. Read 001101 backwards. Read 010011 backwards. Both answers are right there in the sorted list. In fact I could have given you [every pair on every square through side three](https://refactor.press/assets/essays/other-chair/mathematical-checks.zip) and you still couldn’t tell from the answers whether I had sorted the lists or found a second symmetry.

On the four-by-four square try 00111001. Its count is six. Sorting gives 01110010 and reversal gives 10011100. Both have count ten. Better still, ask for a rectangle. Reversal keeps the number of each kind of step and reverses the order of every unlike pair. On an m by n rectangle it exchanges I and mn − I, and it undoes itself. Reflecting across the line that exchanges the axes swaps the side lengths.

[When do sorting and reversal give exactly the same answers?](https://refactor.press/essays/the-day-the-examiner-took-the-other-chair#the-first-bad-rectangle) On every rectangle whose shorter side is at most two, and on the three-by-three square. That last square is the only exception to the cutoff. I had picked it for my example.

Even a program that matches ranks can take one path as input. It can count completions of successive prefixes, find the rank and build the word of that rank on the other side. It still needs the proof that the other side has exactly as many ranks. Reversal proves that as it goes. The interesting distinction survived the discovery that my first table was much cleverer than I had intended.

This small example illustrates a distinction the authors of qtBench encountered in algebraic combinatorics. Pairing Dyck paths by rank within two lists can pass a finite check. The research task asks for a transformation that uses the structure of the path itself. [qtBench, §5 and Appendix A](https://arxiv.org/abs/2610.16555)

## The one number the grid needs {#the-one-number-the-grid-needs}

Divide a ring of circumference one into four equal cells. In one run the concentrations are \((1,0,1,0)\) and in the other they are \((0,1,0,1)\). Shift the grid by half a cell. Each new concentration is the average of two neighboring old ones. The new record contains four halves in both runs. The total mass is one half in each run, and the old first cell holds one quarter in the first run and zero in the second. The record certifies the total and leaves the first-cell mass undetermined. [The original mesh calculation](https://refactor.press/essays/ai-research-and-reliable-numerical-computation#a-rapidly-changing-advantage)

We can find the missing measurement by asking how two old fields with the same record can differ. If their first-cell concentrations differ by \(t\), their second-cell concentrations must differ by \(-t\) to give the same first average. Continuing around the ring forces differences of \((t,-t,t,-t)\). Before discarding the old values, save the sum of the odd-cell concentrations minus the sum of the even-cell concentrations. This number differs by \(4t\) between the two fields. With the new averages and that one number, all four old concentrations are determined.

The averaging rule told us what an extra measurement has to detect. The alternating sum is one way to detect it. On a new grid, repeat the calculation with the new overlap weights. A hidden difference matters if it changes the answer the scientist needs.

A check also depends on the statement it receives. In [the Kakeya formalization](https://refactor.press/essays/the-direction-of-the-arrows#what-the-checker-sees), an impossible geometric hypothesis let a formal implication pass. To pursue the grid question, [see what changes when the mesh or its weights change](https://refactor.press/essays/ai-research-and-reliable-numerical-computation#testing-the-proposed-advantage), or follow [a Poisson problem through finite systems](https://refactor.press/essays/continuity-as-organized-discrete-data#a-continuum-problem-inside-finite-systems). The [broken-circuit calculation](https://refactor.press/calculi/broken-circuits#invent-the-toggle) shows how to build a reversible move that explains why terms cancel.

## Where the status can shift {#where-the-status-can-shift}

Zeilberger called binomial-coefficient identities “a slum squared” while accepting the 1998 Steele Prize for work on them. In the same speech he described how Wilf saw that proofs produced by a computer could yield a second identity, sometimes more interesting than the first. The work’s reputation and its capacity to generate mathematics had come apart. The prize shows that recognition was already changing before generative AI. [Zeilberger’s Steele Prize response](https://sites.math.rutgers.edu/~zeilberg/mamarim/mamarimhtml/steele.html)

AI makes the mismatch harder to ignore. Where the lemmas and proof strategies are already in place, a machine can reproduce familiar steps quickly. In the examples above, finding a reflection or an extra measurement changes what the team can establish. Both choices are elementary to state once found. A hierarchy that treats these choices as implementation after the real thinking gets the order of invention backward. The inversion is that work once ranked below theory can decide what the theory gets to explain. A shift in academic standing would show up in who gets credit, what gets published and whom departments hire. [*Purity, Prestige, and Pettiness*](https://refactor.press/essays/purity-prestige-and-pettiness#craft-and-intellectual-authority)

## A benchmark gap and a choice of modulus {#formalmath-domain-gap}

On FormalMATH, the same prover’s success rate changes sharply across subjects. At Pass@32, with up to 32 sampled proofs per problem, Gödel-Prover scored 17.47 percent on high-school algebra and zero on the benchmark’s high-school discrete mathematics problems. Its 50 percent score came from the separate undergraduate algebra category. Other provers scored above zero on discrete mathematics. The mix of training problems, the available Lean lemmas and tactics, and the problems chosen for each category all bear on the gap. [FormalMATH, Figure 3](https://aclanthology.org/2026.findings-emnlp.579.pdf#page=6) and [the authors’ account of the sampling setup](https://arxiv.org/html/2505.02735v1#S4.SS1)

On the easier 425-problem subset, adding a natural-language solution to Gödel-Prover’s reasoning prompt lowered its Pass@32 from 46.70 to 37.30 percent. In the paper’s worked example, the goal is to rule out integer solutions to \(x^3+y^4=7\). The printed failed attempt works modulo 7. It omits 4 as a fourth-power residue, and even its own lists allow the sums 0 + 0 and 6 + 1, both congruent to 7 modulo 7. Modulo 13, the cube residues are 0, 1, 5, 8, 12 and the fourth-power residues are 0, 1, 3, 9. No pair sums to 7 modulo 13, so the original equation has no integer solution. [FormalMATH, Table 8](https://aclanthology.org/2026.findings-emnlp.579.pdf#page=8) and [Appendix G](https://aclanthology.org/2026.findings-emnlp.579.pdf#page=37)

Both the successful Lean proof and the released reference use modulus 13. The source of the switch to 7 in the printed example remains unclear without the original prompt. Here the choice of modulus is itself an ansatz. We can search for a modulus in which the target residue is absent from the sum of the two residue sets. Once we have such a modulus, the finite check settles the infinite claim. [The released problem and solution](https://huggingface.co/datasets/SphereLab/FormalMATH-All/viewer/default/train?p=1)

## What a Wilf–Zeilberger sketch makes possible {#wilf-zeilberger-guidance}

Xiong and colleagues made the guidance executable. Their system uses symbolic computation to find a Wilf–Zeilberger certificate or recurrence, then turns it into a Lean sketch with explicit obligations such as boundary cases and algebraic identities. On 100 classical identities, their specialized prover solved 12 by direct proving. The combined system solved 34, with 29 through the sketches and five through direct proving. The unmodified Gödel-Prover-V2 solved nine overall with or without a sketch. [Xiong et al., ICML 2026](https://proceedings.mlr.press/v306/xiong26i.html) and [Tables 1 and 2](https://arxiv.org/html/2605.04472v1#S5.SS2)

How many proofs did the sketches buy? Counting the proofs that used them gives 29. Subtracting what the specialized prover could already do gives a net gain of 22 per hundred. With the unmodified prover the corresponding gain was zero. The difference between those gains measures how much the answer to “Did the sketch help?” depended on which prover got it. The expense of training the prover and finding the sketches still belongs on the bill.

On the 46 identities for which the system could generate a sketch, the same collection of subgoals yielded zero complete proofs with the unmodified prover and 29 with the specialized one. Beyond the classical identities, adding the sketch route to specialized direct proving gained one problem on CombiBench and left the Putnam combinatorics total at three. The result gives a concrete case in which a well-chosen form and a prover equipped to work with it make different proofs possible. It leaves open who can find a new form when the old one runs out. [Tables 2 and 3](https://arxiv.org/html/2605.04472v1#S5.SS3)


## What the partnership has to earn {#what-the-partnership-has-to-earn}

In the path example, the ansatz is to look for a reversible operation on one path that exchanges the counts. On the ring, it is to look for a measurement that changes along the alternating direction, so the enlarged record tells apart fields with the same averages. Once either move is known, an agent can start there. Either partner can also spot what the inherited search misses and propose a better one.

A failed check can give the next search a concrete lead. One path sent to the wrong count refutes a proposed rule. Two fields that agree on the recorded values and differ on the required mass show exactly what a proposed set of measurements still misses.

My bet is that a specialist and an agent, working as a centaur team, can sometimes find and justify a change of method sooner than two agents can on the same budget, counting the specialist’s time.

Give both teams the trained prover, the sketch generator and the proofs they produced. Take the first fresh family on which that machinery stalls. Which team can turn the obstruction into a usable certificate, and can a third party run it? We could owe somebody a great deal for inventing the old machinery and have quite poor reasons to hire them for this job.

Give both teams the old construction and its proof. Then change the statistic or the mesh. Can the team show where the old method stops answering the question, choose a better search and give the next investigator a check worth trusting? [The proposed human–AI comparison](https://refactor.press/essays/ai-research-and-reliable-numerical-computation#where-to-concentrate)

## Related essays

### [The Day the Examiner Took the Other Chair](https://refactor.press/essays/the-day-the-examiner-took-the-other-chair.html)

The exact rectangles on which two rules agree, and a committee that has to tell them apart.
