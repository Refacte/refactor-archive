# Will the tree use this edge?

Henry Shin · Refactor · Mathematical companion · December 27, 2026

A rule gets the count exactly right and picks the wrong trees. Can we change the code so that it picks the right ones?

On five labelled vertices there are 125 trees. Tell me the degree of each vertex. I can now tell you the chance that 1 and 2 are neighbors without seeing a single edge.

Choose the degrees by picking a three-letter word. Start every degree at one. Add one each time its label appears. For 123 the degrees are 2, 2, 2, 1, 1. We’ll draw a tree uniformly from all trees with those five degrees. The six orders of 123 give all six possibilities.

Try the words 123, 132 and 312 for edge 1–2 in the [interactive web edition](https://refactor.press/refactors/will-the-tree-use-this-edge).

Keep the edge 1–2. Four of the six orders of 123 give a tree with that edge. Four of the six orders also start with 1 or 2.

There’s a promising rule. Look at the first letter.

Try 121. Every order starts with 1 or 2 and every tree has the edge. Try 345. No order starts with 1 or 2 and no tree has the edge. In that case 1 and 2 are leaves. If joined, they’d have a whole component to themselves.

Now try 132. It starts with 1. The edge is missing. Try 312. It starts with 3. There’s the edge.

Why does the rule get the count right? Can we make it pick the right trees?

## What the word remembers

Take a tree on the labels 1 through n. Remove the leaf of smallest label and write down its neighbor. Repeat until two vertices remain. A vertex of degree d loses all but one of its edges to these deletions before it leaves the tree or survives to the final pair. Each of those losses puts its label in the word.

This explains how to go back. With at least two vertices left, the leaves at any stage are exactly the remaining labels missing from the unread word. Take the smallest such label, join it to the first unread letter, then remove that label from consideration and cross off the letter. When the word runs out, join the last two vertices.

Any word works. Each step has a missing label to choose, since there are always two more remaining vertices than unread letters. Read the construction backwards and each step attaches a leaf. We get a tree, and deleting its least leaves recovers the word. This is the Prüfer correspondence.

There are n^{n−2} words. Fixing each degree d_{k} fixes the number of occurrences m_{k} = d_{k} − 1. So the number of trees with those degrees is the number of ways to arrange the letters, (n − 2)! / ∏ m_{k}!. That tells us how many trees there are. How many contain the edge?

## Reserve one slot

Give the edge between distinct vertices i and j weight x_{i}x_{j}. Multiply along a tree. The exponent of each variable records the degree. Write S for the sum of the variables. Summing the weights of all trees gives

T = (∏ x_{k}) S^{n−2}.

The word proves it. Each vertex contributes one compulsory factor and each slot supplies a copy of S. With two vertices we have the single edge and an empty word.

There’s a second way to see the same power. In the [weighted matrix-tree theorem](https://refactor.press/refactors/graph-calculation), delete the last row and column of the Laplacian. The matrix left is S diag(x₁,…,x_{n−1}) − xxᵀ, where the column x omits the last variable. Factor x_{i} from row i. Each remaining column is a column of S times the identity minus a multiple of the all-ones vector. In the determinant expansion, choose that vector twice and the term vanishes. The diagonal term and the single replacements give

S^{n−1} − (S − x_{n}) S^{n−2} = x_{n} S^{n−2}.

Put back the row factors. There’s the compulsory factor for every vertex again.

Now insist on the edge ij, with n ≥ 3. Set its weight aside and contract it. From another vertex k, the two ways to join the merged vertex have total weight x_{k}(x_{i} + x_{j}). To undo the contraction, choose an endpoint for each incident edge independently, then restore ij. The result is connected with n − 1 edges, hence a tree. Each original tree tells us exactly which choices recover it.

Use the formula on one fewer vertex with merged variable x_{i} + x_{j}. The sum of the variables is still S. Restoring the weight of ij gives

T_{ij} = (∏ x_{k}) (x_{i} + x_{j}) S^{n−3}.

Strip off the compulsory factors. The coefficient for our multiplicities now counts words with the first slot reserved for either endpoint. Every position in a uniformly shuffled word is equally likely to hold any particular copy of a letter. Hence, for a uniformly chosen tree with the specified degrees,

P(ij is an edge | all degrees) = (m_{i} + m_{j}) / (n − 2).

We’ve counted two sets of equal size. Ask which member of one set corresponds to 312 in the other, and the coefficient has nothing to say.

## Where the extra letter comes from

Take the tree for 312. It’s the path

4 – 3 – 1 – 2 – 5.

Merge 1 and 2 into a single vertex ★. Give ★ a label bigger than all the others. The path 4 – 3 – ★ – 5 has Prüfer word 3★.

To put the path back together, we need two scraps of information. The edge from 3 went to 1. The edge from 5 went to 2. In order of their neighbors, the choices are 1, 2. We have only one star in the word to write them in.

Put the first choice out front. Put the second in place of the star.

3★   →   1 3★   →   132.

There’s the word that lied to us at the start. It tells the truth about a different tree.

This always works. After contracting ij, the merged vertex has m_{i} + m_{j} incident edges and appears in its Prüfer word exactly one fewer time. List those edges in increasing order of the label at the other end. Record which endpoint each came from. Put the first choice in front of the word and the rest in the star positions from left to right. The letters have precisely the original multiplicities. The new word begins with an endpoint.

To reverse the procedure, take any arrangement beginning with i or j. Copy out every occurrence of those two letters in order. Drop the first letter of the word and turn the remaining occurrences of i and j into stars. Decode this shorter word on the merged vertex set. Use the saved list to split the star’s incident edges in neighbor order, then put back ij.

Here is the entire exchange for our six trees. The four with edge 1–2 have ordinary words 123, 213, 312, 321. In the same order their new words are 213, 123, 132, 231. Each new word starts with an endpoint. We have lost neither a tree nor a word. We have changed which tree goes with which word.

The first-letter rule gives the exact count. To make it identify the trees, we had to change the code.

For the question that led to this example, see [what an applicant could show a committee in five minutes](https://refactor.press/essays/who-gets-the-half-hour.html#the-first-cut-is-a-mathematical-decision) and [how the competition changed](https://refactor.press/essays/the-second-signature.html#the-second-signature).

Reading. The conditional probability and a contraction proof appear in [Bérczi, Király, Liu and Miklós, Packing Tree Degree Sequences, Lemma 5](https://www.informatica.si/index.php/informatica/article/download/2675/1270/0#page=3). See also [Cayley’s tree enumerator](https://math.berkeley.edu/~mhaiman/math172-spring10/matrixtree.pdf) and [Moon on labelled trees](https://www.math.ucla.edu/~pak/hidden/papers/Moon-counting_labelled_trees.pdf#page=11). The invitation to compare proofs came from [Mathathon problem 72](https://github.com/SAIRcompetition/mathathon-judge/blob/4d6098d263275ff1cb0308908a693e776c116f53/problems_original/072-cayleys-formula-a-proof-zoo.md).
