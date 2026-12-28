# What the checker can see

*Discrete construction and the work AI makes visible*

A grid transfer can get the total amount of dye exactly right and erase the answer to a question about one cell. A program can return a valid bijection and leave the symmetry it was meant to explain a mystery. In both cases the successful check tells us something precise. The interesting work begins when we ask what else we needed to learn.

When a machine can run thousands of trials, two decisions can matter more than any one trial. What should the machine try, and what would a successful trial establish? Doron Zeilberger called the first kind of inquiry the [*ansatz ansatz*](https://sites.math.rutgers.edu/~zeilberg/Opinion64.html). The second asks what the checker gives us reason to believe.

## Two ways to pair the paths {#two-ways-to-pair-the-paths}

Take the paths across a three-by-three square that travel only east or north. Write east as 0 and north as 1, and count the pairs of steps in which a 1 precedes a 0. Call the count \(I\). There are two words with \(I=2\), namely 001101 and 010011, and two with \(I=7\), namely 101100 and 110010. Sort each list and pair the first words, then the second words. The pairing sends 001101 to 101100. A checker can confirm that each word appears exactly once and that each pair has the required counts.

Now reflect the path across the diagonal of the square. Each 0 becomes a 1 and each 1 becomes a 0. This sends 001101 to 110010. Each of the nine pairs of unlike steps contributes once to the combined count for the original word and its reflection. The second reflection returns the original path. On a square of any side length \(m\), the same move therefore pairs count \(k\) with count \(m^2-k\).

The sorted pairing gives a valid answer once the lists have been counted. The reflection explains why their sizes agree and gives a rule that acts on a single path. This small example illustrates a distinction the authors of qtBench encountered in algebraic combinatorics. Pairing Dyck paths by rank within two lists can pass a finite check. The research task asks for a transformation that uses the structure of the path itself. [qtBench, §5 and Appendix A](https://arxiv.org/abs/2610.16555)

## The one number the grid needs {#the-one-number-the-grid-needs}

Divide a ring of circumference one into four equal cells. In one run the concentrations are \((1,0,1,0)\) and in the other they are \((0,1,0,1)\). Shift the grid by half a cell. Each new concentration is the average of two neighboring old ones. The new record contains four halves in both runs. The total mass is one half in each run, and the old first cell holds one quarter in the first run and zero in the second. The record certifies the total and leaves the first-cell mass undetermined. [The original mesh calculation](https://refactor.press/essays/ai-research-and-reliable-numerical-computation#a-rapidly-changing-advantage)

We can find the missing measurement by asking how two old fields with the same record can differ. If their first-cell concentrations differ by \(t\), their second-cell concentrations must differ by \(-t\) to give the same first average. Continuing around the ring forces differences of \((t,-t,t,-t)\). Before discarding the old values, save the sum of the odd-cell concentrations minus the sum of the even-cell concentrations. This number differs by \(4t\) between the two fields. With the new averages and that one number, all four old concentrations are determined.

The averaging rule itself told us what to measure. On a new grid, repeat the calculation with the new overlap weights. A hidden difference matters if it changes the answer the scientist needs.

## Where the status can shift {#where-the-status-can-shift}

Zeilberger called binomial-coefficient identities “a slum squared” while accepting the 1998 Steele Prize for work on them. In the same speech he described how Wilf saw that proofs produced by a computer could yield a second identity, sometimes more interesting than the first. The work’s reputation and its capacity to generate mathematics had come apart. The prize shows that recognition was already changing before generative AI. [Zeilberger’s Steele Prize response](https://sites.math.rutgers.edu/~zeilberg/mamarim/mamarimhtml/steele.html)

AI makes the mismatch harder to ignore. The familiar steps of a proof can become easier to reproduce, while inventing a move on a path or a measurement on a mesh can determine whether the investigation advances at all. Those decisions can look like implementation from far away. Up close they are where the new mathematics happens. That is the inversion in research leverage. A shift in academic standing would mean recognizing such work in credit, publication and appointments. [*Purity, Prestige, and Pettiness*](https://refactor.press/essays/purity-prestige-and-pettiness#craft-and-intellectual-authority)

## What the partnership has to earn {#what-the-partnership-has-to-earn}

In the path example, the ansatz is to look for an operation on one path that exchanges the counts. On the ring, it is to look for a measurement that detects precisely the difference the transfer erased. Once either move is known, an agent can start there. Either partner can also spot what the inherited search misses and propose a better one.

My bet is that a specialist and an agent, working as a centaur team, can sometimes find and justify that change sooner than two agents can on the same budget, counting the specialist’s time. Give both teams the old construction and its proof. Then change the statistic or the mesh. Can the team show where the old method stops answering the question, choose a better search and give the next investigator a check worth trusting? [The proposed human–AI comparison](https://refactor.press/essays/ai-research-and-reliable-numerical-computation#where-to-concentrate)


