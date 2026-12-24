# Which root expressions can radicals recover?

Henry Shin · Refactor · Mathematical companion · November 27, 2026

For a generic polynomial of degree five or higher, classify the rational functions of its labeled roots that radicals can recover from its coefficients. A commutator on five labels and a monomial search give the two terms in the answer.

From the coefficients of a quintic, a calculator can recover the product of all ten pairwise differences between its roots, up to a choice of square root. Ask for the product of just two specified roots of the general quintic, and no finite nesting of radicals will do. What distinguishes these two requests?




## Ten differences and a pair of roots


Write the roots on five separate slips. The coefficient of \(X^3\) in \(\prod_{i=1}^5(X-x_i)\) is the sum of the ten pair products. The calculator receives that sum. On the slips we can point to the particular summand \(x_1x_2\). If we rename the slips by \(1\mapsto2,\ 2\mapsto3,\ 3\mapsto1\), the summand becomes \(x_2x_3\) while the input stays the same. This change alone does not prove impossibility. A nonzero number already has two square roots.


Look at the ordered product \(D=\prod_{i<j}(x_j-x_i)\). Interchanging two labels negates it. Its square is symmetric, hence computable from the coefficients, and a square root gives either sign. Here is a direct way to compute that square. Let \(p_k=\sum_i x_i^k\) with \(p_0=n\). The matrix with entry \(x_j^i\) in row \(i=0,\ldots,n-1\) and column \(j\) has determinant \(D\). Multiply it by its transpose and take determinants. This gives



\[
\operatorname{Disc}(f)=D^2=\det\bigl(p_{i+j}\bigr)_{0\le i,j<n}.
\]

Newton’s identities give the power sums from the coefficients. Any reordering can be made by a sequence of swaps. Each swap negates \(D\). When the roots are distinct, \(D\ne0\), so all sequences giving the same reordering must have the same parity. An *even* reordering uses an even number of swaps and preserves \(D\). An *odd* one changes \(D\) to \(-D\). Take the roots of \(X^5-4X+2\) and add up \(x_2x_3^2x_4^3x_5^4\) over all 120 orderings. The power sums give the total. The discriminant lets us separate the 60 even terms from the 60 odd ones. Their sums are \(-10+2\sqrt{-13259}\) and \(-10-2\sqrt{-13259}\). [Work through the 60-term calculation](https://refactor.press/refactors/which-root-expressions-can-radicals-recover#worked-targets).


**What the calculator receives.** Let \(x_1,\ldots,x_n\) be independent variables. An equality of rational expressions in them means a polynomial identity after clearing denominators. For a concrete interpretation, choose complex values for the \(x_i\) at which no nonzero polynomial with algebraic coefficients vanishes. Each radical instruction can then choose an actual complex number. In the proof we can hold roots of unity fixed while permuting the \(x_i\). The inputs are the coefficients of the monic polynomial \(f(X)=\prod_i(X-x_i)\). Its coefficient of \(X^{n-k}\) is \((-1)^ke_k\), where \(e_k\) sums the products of all \(k\)-element subsets of the roots.


A *radical program* starts with these coefficients and rational constants. Each instruction adds, subtracts, multiplies, divides by a nonzero value, or chooses one complex \(m\)th root of an earlier value, for an integer \(m\ge2\). Our target \(H\) is a quotient of polynomials in the labeled roots with rational coefficients. At each extraction the calculator stores one chosen root. Every later use of that register reads the same value. We call \(H\) *recoverable* if some finite program with such choices returns \(H\) at the given ordering of the roots. Another ordering may require different choices.


**The answer for \(n\ge5\).** Exactly the functions \(H=A(e)+B(e)D\) are recoverable, where \(A\) and \(B\) are rational functions of the elementary symmetric polynomials with rational coefficients. A program may introduce deeply nested auxiliary surds. If its output is rational in these independent roots, the same output can be recovered using arithmetic in the coefficients and at most one square root. When \(B=0\), arithmetic alone suffices. When \(B\ne0\), an odd reordering changes the output, so arithmetic in the coefficients alone cannot give it.


Doron Zeilberger’s *Ansatz Ansatz* starts by choosing a form in which a computer can search for an answer. What form could work here? A finite search through candidate radical formulas needs cutoffs on depth and root order. Failure below those cutoffs leaves longer formulas and higher roots open. Instead, search for a word in label permutations whose effects on radical branches cancel. Then assign unknown coefficients to monomials and see which coefficients must agree when those permutations act. The first search explains the obstruction. The second finds the expression that survives it. [Zeilberger on the Ansatz Ansatz](https://sites.math.rutgers.edu/~zeilberg/Opinion64.html).





## A rehearsal with four roots


To see how a group appears in an actual radical recipe, take \(X^4+pX^2+qX+s\) with distinct roots \(a,b,c,d\) and \(q\ne0\). There are three ways to separate four names into two pairs. Since the four roots sum to zero, the two sums within a pairing are negatives of each other. Record one sum for each pairing, \(u=a+b,\ v=a+c,\ w=a+d\). Adding and subtracting these quantities recovers every root.



\[
\begin{aligned}2a&=u+v+w,&2b&=u-v-w,\\2c&=-u+v-w,&2d&=-u-v+w.\end{aligned}
\]

For the product, substitute \(b+c+d=-a\) into \((a+b)(a+c)(a+d)\). The terms in \(a^3\) cancel, leaving \(abc+abd+acd+bcd=-q\). Write \(U=u^2,V=v^2,W=w^2\). Expanding their sum gives \(a^2+b^2+c^2+d^2=-2p\). Pair the formulas for \(2a,2b\), then those for \(2c,2d\), to get the second symmetric sum.



\[
16s=16abcd=(U-V-W)^2-4VW=(U+V+W)^2-4(UV+UW+VW).
\]

Thus \(UV+UW+VW=p^2-4s\), and \(UVW=(uvw)^2=q^2\). The three squares are roots of the resolvent cubic



\[
Z^3+2pZ^2+(p^2-4s)Z-q^2=0.
\]

Solve this cubic by radicals. For any assignment of its three roots to \(U,V,W\), square-root extraction gives eight sign choices. Exactly four satisfy \(uvw=-q\). [Derivation of the cubic and the quartic formulas](https://refactor.press/notes/fourier-symmetry-and-reconstruction#ferrari:section).


The permitted sign changes are the identity and the three flips of a pair. Flipping \(u,v\) and then \(u,w\) flips \(u\) twice, leaving the flip of \(v,w\). Each flip undoes itself. These four operations form the *Klein four-group* \(V_4\). Now interchange \(v,w\), flip \(u,v\), and interchange \(v,w\) again. The result is the flip of \(u,w\). Reordering the squares permutes the three nonidentity sign changes.


The flips can send the formula for \(a\) to any of the four formulas. Permuting \(u,v,w\) fixes the formula for \(a\) and permutes the other three in all six ways. These give all \(4\cdot6=24\) ways to permute the four root formulas. For the generic quartic, each also preserves the rational identities among its roots. Particular numerical roots can satisfy extra identities that a reordering would violate. The notation \(S_4=V_4\rtimes S_3\) records the composition rule. Each operation is a sign change followed by a reordering, and the reordering determines which pair the next flip acts on.


The quartic already shows why the degree hypothesis matters. The square \(U=(a+b)^2\) is recoverable from the cubic. The even cycle \((a\,b\,c)\) sends it to \((b+c)^2=(a+d)^2=W\). These squares differ because \(U-W=(b-d)(a-c)\) and the roots are distinct. What can a fifth label do that four cannot?





## Find a move a radical cannot record


For a nonzero radical \(r^m=t\), any two answers differ by multiplication by a number \(\lambda\) with \(\lambda^m=1\). Once \(t\) and the roots of unity are held fixed, branch multipliers commute. Suppose two reversible changes of labels act on \(r\) by multipliers \(\lambda,\mu\). Apply one change, then the other, and compare with applying them in reverse order. To measure the difference, follow one sequence by the inverse of the other. On \(r\) the multiplier is \(\lambda\mu\lambda^{-1}\mu^{-1}=1\). On the labels, the same four instructions may still move something. Write \([u,v]=uvu^{-1}v^{-1}\), applying the rightmost instruction first. This word is a *commutator*.


One commutator cancels the multipliers at one extraction. To repeat the argument at every extraction, we want a class of moves in which each move is itself a commutator of two members of the class. Every commutator is even, since each factor and its inverse have the same parity. A three-cycle is the shortest nonidentity cycle of even parity. Try that class. Represent a cycle by an oriented triple of labels, enumerate every ordered pair, and keep the pairs whose commutator moves exactly three labels.



Ordered pairs of three-cycles whose commutator is a three-cycle

| Labels | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Pairs | 0 | 0 | 120 | 720 | 2,520 | 6,720 | 15,120 |


Ask the search for one prescribed output. Its first answer on five labels for \((1\,2\,3)\) is \(u=(1\,2\,4)\), \(v=(1\,3\,5)\). Follow \(v^{-1},u^{-1},v,u\) in that order. Label 1 follows \(1\to5\to5\to1\to2\). Label 2 follows \(2\to2\to1\to3\to3\). Label 3 follows \(3\to1\to4\to4\to1\). Labels 4 and 5 return to their starting positions. Thus \([(1\,2\,4),(1\,3\,5)]=(1\,2\,3)\).


The cycle type of the commutator depends only on how many labels the cycles share. The *support* of a cycle is the set of labels it moves. If the supports meet just at \(h\), conjugating \(v\) by \(u\) replaces the label \(h\) in its cycle by \(u(h)\). Composing that edited cycle with \(v^{-1}\) leaves precisely the cycle \((h\ u(h)\ v(h))\). Disjoint supports commute. Equal supports give powers of one cycle and also commute. With two labels in common, \([(1\,2\,3),(1\,2\,4)]=(1\,2)(3\,4)\). Reversing either orientation gives a conjugate of the inverse commutator, hence the same cycle lengths. This exhausts the possible overlaps. On any set of five labels, choose the common point in five ways, the other two points of the first support in six ways, and one of two orientations for each cycle. That proves the count \(120\binom n5\) for every \(n\). [The one-point overlap calculation](https://refactor.press/refactors/bochert-bound#three-moved-points).


Rename the five letters in the witness. Every prescribed three-cycle is the commutator of two three-cycles once two spare labels are available. Every even permutation is a product of three-cycles. To see this, pair its swaps. Identical swaps cancel, overlapping swaps give a three-cycle, and disjoint swaps obey \((a\,b)(c\,d)=(a\,c\,b)(a\,c\,d)\). The even permutations form the *alternating group* \(A_n\). For \(n\ge5\), we have proved that its commutators generate it. A group with this property is called *perfect*, and the identity is written \([A_n,A_n]=A_n\). We also know how to write each generator as a commutator, using two labels outside its support. [Stillwell’s five-label obstruction, p. 27](https://doi.org/10.2307/2325119).





## Follow every instruction, including the auxiliary surds


The label calculation leaves one question open. If the calculator takes \(r=\sqrt{e_1}\), how do we rename \(r\)? A fraction in the \(x_i\) cannot square to \(x_1+\cdots+x_n\). In the numerator and denominator of a squared fraction the exponent of that linear factor is even. In \(e_1\) it is one. A proof that simply renames the \(x_i\) inside every intermediate value cannot handle this instruction.


Use two records. The *calculator* has its coefficient inputs and its completed registers. The *proof’s scratchpad* starts with the independent root labels and contains every rational function of them. Each time the calculator writes a register, enter its value on the scratchpad too, and allow arithmetic with it. We may give the scratchpad the finitely many roots of unity needed by the program and hold them fixed. Then all the multipliers for a nonzero radical are among the fixed constants. Relabeling the independent variables initially preserves every arithmetic identity and fixes all the calculator’s inputs.


**Induction rule for \(n\ge5\).** After each instruction, every even permutation acts consistently on the entire scratchpad, composes according to its label permutation, and fixes every register the calculator has produced. Addition, subtraction, multiplication and permissible division carry the assertion forward. For an \(m\)th root, factor \(m\) into primes. If the selected value is \(r\) with \(r^{ab}=t\), choose \(r^a\) as the intermediate \(b\)th root and \(r\) as the subsequent \(a\)th root. Thus it suffices to handle \(r^p=t\) with \(p\) prime. A zero radicand gives zero. For a nonzero radicand, inspect the scratchpad immediately before extraction.



### The selected value already occurs there


For any even relabeling \(\sigma\), its action on \(r\) was determined before this instruction. It fixes \(t\), so \(\sigma(r)=\lambda_\sigma r\) with \(\lambda_\sigma^p=1\). Each \(\lambda_\sigma\) is one of the fixed numerical roots of unity. It follows by applying two relabelings that their multipliers multiply. The four multipliers of a commutator cancel. The five-label calculation writes each three-cycle as just such a commutator inside the even relabelings. Consequently every even permutation fixes \(r\). This includes \(r=D\) on choosing a square root of the discriminant. Odd permutations exchange its two signs.



### The selected value is new


Let \(\zeta\) be a primitive \(p\)th root of unity. The roots of \(T^p-t\) are \(r,\zeta r,\ldots,\zeta^{p-1}r\). If this polynomial had a proper monic factor with earlier scratchpad coefficients and degree \(0<d<p\), its constant term would be \(\pm\zeta^j r^d\) for some \(j\), the signed product of that factor’s roots. This would put \(r^d\) on the earlier scratchpad. Since \(r^p=t\) is already there and \(d,p\) are coprime, choose integers \(a,b\) with \(ad+bp=1\). Then \((r^d)^a t^b=r\) would already be there. Thus \(T^p-t\) has no proper factor with coefficients on the earlier scratchpad. [Skopenkov’s prime-binomial lemma (Lemma 6)](https://arxiv.org/html/1508.03317).


Every value obtainable at this stage has a unique expansion
\(b_0+b_1r+\cdots+b_{p-1}r^{p-1}\) with each \(b_j\) on the earlier scratchpad.
Reduce products by replacing \(r^p\) with \(t\). For a nonzero denominator \(Q(r)\), the Euclidean algorithm gives polynomials \(U,V\) with \(UQ+V(T^p-t)=1\), so \(U(r)\) is its inverse. A nonzero reduced list cannot vanish at \(r\), by the same irreducibility. These facts give existence and uniqueness for quotients as well as polynomials.


Extend \(\sigma\) by changing each \(b_j\) to \(\sigma(b_j)\) and holding the new symbol \(r\) fixed. The list is unique, and the multiplication rule uses only \(t\), which \(\sigma\) fixes. Hence the rewrite is well defined and preserves arithmetic. Its inverse rewrites the coefficients back. Two rewrites still compose correctly. If the first extraction is \(r=\sqrt{e_1}\), two lists \((a,b)\) and \((c,d)\) multiply to \((ac+bd\,e_1,ad+bc)\). Relabeling commutes with this multiplication because it fixes the only quantity used to reduce the product, \(e_1\).


When the last register equals a rational function \(H\) of the original roots, its image under each relabeling was already determined at the start. The induction proves that every even relabeling fixes \(H\). For \(x_1x_2\), the moving cycle \((123)\) therefore certifies impossibility. For any individual root \(x_i\), choose a three-cycle that moves \(i\). This rules out even a program allowed to return whichever root its branch choices produce. To get a decision procedure, we must still construct every rational target that passes the invariance test.





## Search the monomials for the missing sign


At total degree \(d\), write the monomial ansatz with rational coefficients \(c_\alpha\) to be determined.



\[
H_d(x)=\sum_{\alpha_1+\cdots+\alpha_n=d}c_\alpha x_1^{\alpha_1}\cdots x_n^{\alpha_n}.
\]

Invariance under a three-cycle equates the coefficients of the exponent lists before and after the relabeling. Connect two lists whenever a three-cycle takes one to the other. The equations say exactly that the coefficients are constant on each connected component. There is one free coefficient per component. Can the arrangements of a single exponent pattern form two components, so that an odd permutation can change the answer?


A repeated exponent defeats the attempt. Swap its two positions. This odd permutation leaves the monomial unchanged, so composing with it realizes the same rearrangement with opposite parity. For example, the assignments of \((0,0,1,2,3)\) give 60 distinct monomials. An even permutation can reach each of the same 60 that an odd permutation can reach. With \((0,1,2,3,4)\), every permutation gives a different assignment. The 120 monomials split into 60 even and 60 odd images.



[Which relabelings give the same monomial?](https://refactor.press/refactors/which-root-expressions-can-radicals-recover#root-expression-orbits)


The least possible sum of \(n\) distinct nonnegative exponents is \(0+1+\cdots+(n-1)=\binom n2\). Up to ordering, the unique pattern attaining it is \((0,1,\ldots,n-1)\). The GAP companion searches in increasing degree, looking for an odd image missing from the even component. It finds the first splits at degrees \(3,6,10,15\) for \(n=3,4,5,6\), with \(3,12,60,360\) monomials per component, respectively. The repeated-exponent argument proves the degree bound for every \(n\). The split already exists at \(n=3\). It is the separate commutator search that forces every radical program to respect the even component starting at \(n=5\).


Let \(E\) be the sum over even permutations of \(M=x_1^0x_2^1\cdots x_n^{n-1}\), and \(O\) the sum over odd permutations. The identity permutation contributes \(+M\) to \(E-O\). The whole signed sum is the determinant of the matrix with entries \(x_j^i\) from the opening calculation, so \(E-O=D\). One can also discover the product formula here. The difference changes sign on each swap, hence vanishes when \(x_i=x_j\). Each \(x_j-x_i\) divides it. Those pairwise distinct factors already exhaust its degree. The coefficient of \(M\) is \(+1\) in both the signed sum and the product of differences, which fixes the sign. The search has produced the Vandermonde product from a table of unknown coefficients. The same divisibility argument shows that every polynomial of this degree that changes sign under each swap is a scalar multiple of \(D\). Symmetric orbit sums still contribute at this degree.





## Turn the ansatz into a decision procedure


Take any even-invariant rational expression \(H\), and interchange labels 1 and 2 by the move \(\tau\). Every odd permutation gives the same second value \(\tau H\), because two odd permutations differ by an even one. The average of the two values is symmetric. Their half-difference changes sign under each odd move, exactly as \(D\) does. Divide the half-difference by \(D\), obtaining a second symmetric quantity. Consequently the entire ansatz for a recoverable rational target has two terms.



\[
H=A(e)+B(e)D,\qquad A=\frac{H+\tau H}{2},\qquad B=\frac{H-\tau H}{2D}.
\]

These formulas determine \(A,B\) uniquely. The two possible values \(A+BD\) and \(A-BD\) satisfy the same equation \((Y-A)^2=B^2\operatorname{Disc}(f)\). This gives a quadratic over the coefficients for any accepted target and a single value when \(B=0\). Conversely, compute \(A,B\) from the coefficients and choose the branch of \(\sqrt{\operatorname{Disc}(f)}\) giving \(D\). The resulting arithmetic program produces \(H\). Thus for \(n\ge5\) the even-permutation test is both necessary and sufficient. A value such as \(\sqrt{e_1}\) can be computed and used freely along the way. The conclusion concerns the final value whenever it is rational in the root labels. [Romagny’s theorem on polynomials invariant under even permutations](https://imag.umontpellier.fr/~romagny/notes/FTAF.pdf).



### How to put a symmetric answer back into the coefficients


For a symmetric polynomial, order the monomials lexicographically with \(x_1\) first. Its leading monomial has weakly decreasing exponents \(a_1,\ldots,a_n\). If two adjacent exponents increased, swapping them would give a larger monomial with the same coefficient. The product \(e_1^{a_1-a_2}e_2^{a_2-a_3}\cdots e_{n-1}^{a_{n-1}-a_n}e_n^{a_n}\) has precisely that leading monomial with coefficient 1. Multiply this product by the coefficient of the leading term and subtract. The new leading monomial is smaller. Only finitely many monomials have degree at most the original degree, so the process terminates. For a symmetric fraction \(P/Q\), take as a common denominator the product of all permuted copies of \(Q\), including \(Q\) itself. Both the new numerator and the new denominator are symmetric polynomials, to which the same algorithm applies.



1. **Test.** Apply the three-cycles to \(H\). Compare each image with \(H\) by cross-multiplying the denominators and expanding. A nonzero difference supplies a certificate of impossibility, consisting of the cycle and the two distinct rational functions. One orientation of each triple suffices, since a cycle and its inverse fix the same functions.
2. **Recover.** If every test passes, use the displayed average and divided difference, rewrite the two symmetric functions in terms of the polynomial’s coefficients, and compute \(D^2\) from the coefficients. One square-root choice finishes the job.

This first version uses \(\binom n3\) identity tests. We can reduce that to \(n-2\). Test only the cycles \(s_j=(1\,2\,j)\) for \(3\le j\le n\). For distinct \(i,j\ge3\), conjugation gives \(s_j^{-1}s_i s_j=(j\,1\,i)\). This supplies every three-cycle through label 1, allowing inverses. Any remaining three-cycle satisfies



\[
(i\,j\,k)=(1\,i\,j)(1\,j\,k).
\]

A function fixed by the tested cycles is fixed by their products and inverses, so it passes the full test. This is the version used by the GAP companion. A single polynomial expansion can still be large. The direct construction above can use \(n!\) copies of a denominator. For an accepted fraction in lowest terms, two relabelings of its denominator suffice. We will see how this works when we [take the reciprocal of a sum](https://refactor.press/refactors/which-root-expressions-can-radicals-recover#reciprocal-of-the-orbit-sum).



### A target that fails in one step


Take \(H=x_1x_2+x_3x_4\) on independent roots. The cycle \((123)\) gives \(x_2x_3+x_1x_4\). Subtract the image from \(H\) and factor to obtain \((x_1-x_3)(x_2-x_4)\), a nonzero polynomial. The same cycle and difference certify rejection in every degree \(n\ge5\).


With four roots, the same target is recoverable. Subtract the four cross-pair terms from the sum of all six pair products to get \(ab+cd=e_2-(a+b)(c+d)\). Shift each root by subtracting \(e_1/4\), so the shifted roots sum to zero. Their first pair has sum \(u=a+b-e_1/2\), and the second has sum \(-u\). Thus \(ab+cd=e_2-e_1^2/4+u^2\). The cubic from the quartic rehearsal gives \(u^2\) from the shifted coefficients. In the rehearsal itself, \(e_1=0\), so the answer is simply \(p+U\). A fifth independent root never appears in the target \(x_1x_2+x_3x_4\), yet it changes the coefficient inputs and supplies the second spare label the commutator proof needs. [Conrad on the three quartic pairing sums, equation (3.5)](https://kconrad.math.uconn.edu/blurbs/galoistheory/cubicquartic.pdf#page=5).


The 60-term sum from the opening passes the test. How do we find its value from the coefficients of \(X^5-4X+2\)?





## Recover a 60-term sum without solving the quintic


Let \(x_1,\ldots,x_5\) be the roots of \(f(X)=X^5-4X+2\), in a chosen order. Start with the monomial \(x_2x_3^2x_4^3x_5^4\). Sum it over the 60 even permutations of the five labels and call the result \(E\). Sum it over the 60 odd ones and call the result \(O\). For example, the three-cycle \((123)\) contributes \(x_3x_1^2x_4^3x_5^4\) to \(E\). The swap \((12)\) contributes \(x_1x_3^2x_4^3x_5^4\) to \(O\).


In the determinant with columns \((1,x_i,x_i^2,x_i^3,x_i^4)\), the even permutations carry a plus sign and the odd ones a minus sign. Thus \(E-O=D\), the product of the ten pairwise differences. To recover \(E\), we need \(S=E+O\) and one choice of \(\sqrt{D^2}\). Both \(S\) and \(D^2\) can be computed from the coefficients even though no individual root of this quintic can be expressed by radicals over the rationals. [Proof for the five individual roots](https://refactor.press/refactors/which-root-expressions-can-radicals-recover#proof-for-one-root).



### Replace the 120-term expansion by a collision count


Write \(I(k_1,\ldots,k_m)\) for the sum of \(x_{i_1}^{k_1}\cdots x_{i_m}^{k_m}\) over all ordered, pairwise distinct indices. Set \(I()=1\). With five roots, \(S=I(1,2,3,4)\). Once those four positions have been filled there is exactly one unused label for the exponent zero.


Let the index for exponent \(a\) range over all five labels, including those already used. This gives \(p_a I(b_1,\ldots,b_m)\). An illegal assignment puts the new index in one of the already occupied slots. If it lands in slot \(j\), its powers multiply and that slot acquires exponent \(a+b_j\). The old slots were distinct, so a bad assignment has only one offending slot. Subtract each collision precisely once.



\[
I(a,\mathbf b)=p_a I(\mathbf b)-\sum_{j=1}^{m} I(b_1,\ldots,b_j+a,\ldots,b_m).
\]

Every call on the right has one fewer slot. Its one-slot value is \(I(k)=p_k\). This works with repeated exponents too, as the slots remain distinguishable. For three slots the recurrence reads



\[
I(a,b,c)=p_ap_bp_c-p_{a+b}p_c-p_{a+c}p_b-p_{b+c}p_a+2p_{a+b+c}.
\]

Newton’s identities give \(p_1=p_2=p_3=0,\ p_4=16,\ p_5=-10\). For instance the fourth identity uses four times the coefficient \(-4\), and the fifth uses five times the constant \(2\). Multiplying each root equation by higher powers and summing gives \(p_k=4p_{k-4}-2p_{k-5}\) for \(k>5\). The entire ledger through degree ten is



\[
(p_0,p_1,\ldots,p_{10})=(5,0,0,0,16,-10,0,0,64,-72,20).
\]

Take \(a=1\) in the four-slot recurrence. The first term vanishes because \(p_1=0\). The three possible collisions give \(I(3,3,4)=40\), \(I(2,4,4)=40\) and \(I(2,3,5)=-60\). In the last sum, only \(-p_5p_5=-100\) and \(2p_{10}=40\) contribute. Thus \(S=-40-40+60=-20\).



#### Derive the power-sum instructions from the coefficients


Write \(f(X)=X^n+a_1X^{n-1}+\cdots+a_n\) and set \(F(z)=z^nf(1/z)\). Reading the coefficients in reverse order gives \(F(z)=1+a_1z+\cdots+a_nz^n\). Factoring \(f\) first gives \(F(z)=\prod_i(1-x_i z)\). Since \(F(0)=1\), division by \(F(z)\) is valid in formal power series. Differentiate the product and divide by \(F(z)\). Each factor contributes a geometric series, giving



\[
-z F'(z)/F(z)=\sum_i \frac{x_i z}{1-x_i z}=\sum_{k\ge1}p_k z^k.
\]

Multiplying by \(F(z)\) and equating the coefficient of \(z^k\) gives \(p_k+a_1p_{k-1}+\cdots+a_{k-1}p_1=-k a_k\) for \(1\le k\le n\). For \(k>n\), \(p_k+a_1p_{k-1}+\cdots+a_np_{k-n}=0\). Entry \(k\) uses only entries already computed. Only finitely many coefficients of the formal series are needed for a given target.




### Find the two possible values


At each root, \(f'(x_i)=\prod_{j\ne i}(x_i-x_j)\). Multiplying these five identities gives \(D^2\) with sign \((-1)^{10}=+1\). Also \(x_i f'(x_i)=5x_i^5-4x_i=16x_i-10\), and \(\prod x_i=-2\). Thus an evaluation of the original polynomial suffices.



\[
D^2=\frac{\prod_i(16x_i-10)}{-2}=\frac{16^5}{2}f(5/8)=-16\cdot13259.
\]

Since \(E=(S+D)/2\), the original 60-term target is one of the two exact values



\[
\boxed{-10+2\sqrt{-13259},\qquad -10-2\sqrt{-13259}.}
\]

The coefficients give the unordered pair. The chosen order of the roots determines which value is called \(E\). An odd reordering exchanges them. Both satisfy \(Y^2+20Y+53136=0\). The collision recurrence determined \(E+O\) from the coefficients. The discriminant gives \((E-O)^2\). Together those computations answer the question about the 60 monomials without recovering any of the five roots.



#### Check the discriminant with the same power-sum ledger


In the opening determinant, entry \((i,j)\) uses the sum of the two indices. Substitution gives



\[
D^2=\det\begin{pmatrix}5&0&0&0&16\\0&0&0&16&-10\\0&0&16&-10&0\\0&16&-10&0&0\\16&-10&0&0&64\end{pmatrix}=-212144.
\]

This check needs sums only through \(p_8\). The collision calculation for \(E+O\) went two degrees further.




### Take the reciprocal of \(1+E\)


Suppose the requested value is \(1/(1+E)\). An odd reordering changes the denominator to \(1+O\). Multiply the numerator and denominator by \(1+O\). The new denominator \(N=(1+E)(1+O)\) is symmetric. As a polynomial in five independent roots it has degree 20. Multiplying over all 120 reorderings would give \(N^{60}\), of degree 1200, because 60 reorderings give each factor.


On the roots of our quintic, the quadratic for \(E,O\) gives \(E+O=-20\) and \(EO=53136\). Here \(N\) evaluates to \(1-20+53136=53117\), and the reciprocal is



\[
\frac{1}{1+E}=\frac{1+O}{N}=\frac{-9-D/2}{53117}.
\]

What made two factors enough? Go back to independent roots and write a recoverable fraction in lowest terms. Every even reordering fixes its denominator, as we can see from the numerator and denominator together.



#### Why two copies of the denominator suffice


Write the accepted fraction as \(H=P/Q\), canceling common polynomial factors first. Assume \(P\ne0\), since the zero target needs no calculation. Let \(s\) be a three-cycle. Since \(sH=H\), the reduced fractions \(P/Q\) and \((sP)/(sQ)\) are equal. Unique factorization of polynomials over the rationals makes two such pairs equal up to a common nonzero rational scalar \(c\). Thus \(sP=cP\) and \(sQ=cQ\). Applying the same move three times gives \(c^3=1\). The only rational possibility is \(c=1\). Every even permutation therefore fixes \(P\) and \(Q\) individually.


Interchange labels 1 and 2 by \(\tau\). Odd relabelings exchange \(Q\) with \(\tau Q\), so \(N=Q\,(\tau Q)\) is symmetric. Put the two images of \(H\) over this denominator. Their sum and difference give



\[
A=\frac{P(\tau Q)+(\tau P)Q}{2N},\qquad B=\frac{C/D}{2N},\qquad C=P(\tau Q)-(\tau P)Q.
\]

Each swap negates \(C\), so \(C\) vanishes when the two swapped variables agree. Every difference \(x_j-x_i\) therefore divides \(C\). The factors for distinct pairs are relatively prime, so their product \(D\) divides \(C\) as well. The quotient \(C/D\) is symmetric. Both numerators and the common denominator can now go through the leading-monomial algorithm above.


If \(H\) is symmetric under *all* relabelings, even the second copy of \(Q\) is unnecessary. A swap has order two, so its scalar on a reduced pair is \(1\) or \(-1\). A scalar of \(-1\) would make the same root difference divide both \(P\) and \(Q\), contrary to cancellation. Thus each polynomial is already symmetric.






## Change one exponent in the 60-term sum


Keep the quintic \(X^5-4X+2\) and replace the last exponent in \(x_2x_3^2x_4^3x_5^4\) by \(k\). Call the even and odd sums \(E_k\) and \(O_k\). For every \(k\ge4\), the five exponents \(0,1,2,3,k\) are distinct. On independent variables the even and odd sums therefore have disjoint sets of monomials. The permutations fixing \(E_k\) form exactly the alternating group \(A_5\). When we evaluate the sums on these five particular roots, can the two answers coincide?


Try \(k=6\). At each root, \(x^6=4x^2-2x\). In the determinant for \(E_6-O_6\), the last row is a combination of two rows already present, so the difference is zero. Now try \(k=8\). The same root equation gives \(x^8=4x^4-2x^3\). The cubic row is already present, but the fourth-power row completes the original Vandermonde determinant. This time the difference is \(4D\).


For any exponent, divide \(X^k\) by the quintic and call the coefficient of \(X^4\) in the remainder \(c_k\). Only that term survives in the last row. To compute the total, use the collision sum \(S_k=I(1,2,3,k)\). The two numbers determine the answer.



\[
E_k-O_k=c_kD,\qquad E_k=(S_k+c_kD)/2.
\]

The collision recurrence gives \((S_0,\ldots,S_4)=(0,0,-128,112,-20)\). The five initial values of \(c_k\) are \(0,0,0,0,1\). Multiplying \(x^5=4x-2\) by \(x^k\) in the last slot gives the same update for both sequences. For \(a=S\) or \(a=c\),



\[
a_{k+5}=4a_{k+1}-2a_k\qquad(k\ge0).
\]

For example, \(S_6=4(-128)-2(0)=-512\), while \(S_8=4(-20)-2(112)=-304\). Keep one ordering of the five roots throughout the table, so that \(D\) has the same sign in each row.



Three exponents on the same quintic

| \(k\) | Total \(S_k\) | Difference \(E_k-O_k\) | Even sum \(E_k\) |
| --- | --- | --- | --- |
| 4 | \(-20\) | \(D\) | \(-10+D/2\) |
| 6 | \(-512\) | \(0\) | \(-256\) |
| 8 | \(-304\) | \(4D\) | \(-152+2D\) |



[Try the exponent calculation in the web edition](https://refactor.press/refactors/which-root-expressions-can-radicals-recover#change-one-exponent)


Try exponents 3 and 6 in the recurrence. At \(k=3\), the two cubic powers can be swapped without changing the monomial. This pairs the even terms with the odd ones before we use any root equation. The same argument works at \(k=0,1,2\), each of which repeats an earlier exponent. At \(k=6\) the exponents are all distinct. Here it takes the quintic’s own equation to make the sums equal.


Since \(S_k\) and \(c_k\) are integers and \(D^2=-212144\), the even sum is rational exactly when the two sums coincide. Among exponents \(k\ge4\), this happens at just \(5,6,7,10,11,15\). From \(k=16\) onward, an odd reordering always changes the value.


Classical Galois theory records the two values in the quadratic \((Y-E_k)(Y-O_k)\), called a *resolvent*. Its discriminant is \((E_k-O_k)^2=c_k^2D^2\). At \(k=6\) the quadratic becomes \((Y+256)^2\). The determinant has picked out the one coefficient to track across the whole family. To prove the list of exceptions, we need every zero of \(c_k\). [Fieker and Klüners on computing with resolvents, Lemma 3.1](https://arxiv.org/pdf/1211.3588#page=4). [What a New Proof Makes Possible](https://refactor.press/essays/what-a-new-proof-makes-possible#from-existence-to-a-procedure).



### Why the list of six exceptions is complete


Multiply the recurrence for \(c_k\) by powers of \(z\) and collect coefficients. The initial values leave one term in the numerator.



\[
\sum_{k\ge0}c_k z^k=\frac{z^4}{1-4z^4+2z^5}.
\]

Expand the denominator’s reciprocal as a geometric series in \(4z^4-2z^5\). To contribute to \(c_{4+m}\), choose \(a\) factors of \(4z^4\) and \(b\) of \(-2z^5\), with \(4a+5b=m\). There are \(\binom{a+b}{a}\) such choices. Every contribution has the same sign because \(b\) has the same parity as \(m\). Thus \(c_{4+m}\ne0\) precisely when \(m\) is a sum of fours and fives, including the empty sum. Below 12, the missing totals are \(1,2,3,6,7,11\). The next four totals \(12,13,14,15\) are all attainable, and adding fours gives every later total. Add the initial exponent 4 to the six missing totals to get the list.






## Can radicals recover a root when the coefficients are fixed?


An identity among particular roots can do more than make two sums equal. It can also give a radical recipe for an individual root. The generic proof used independent variables, so a fixed polynomial requires its own argument.


Start with a trial form for a root, \(X=u+u^{-1}\) with \(u\ne0\), and ask which equations it can solve. Multiplying \(u^k+u^{-k}\) by \(X\) gives the sum for exponent \(k+1\) plus the sum for exponent \(k-1\). Set \(P_0=2,\ P_1=X\) and \(P_{k+1}=XP_k-P_{k-1}\). Then \(P_k(u+u^{-1})=u^k+u^{-k}\) by induction. For example the recurrence gives \(P_2=X^2-2\) and \(P_3=X^3-3X\).


At degree five, \(P_5=X^5-5X^3+5X\). Asking for \(P_5(X)=3\) produces the quintic \(X^5-5X^3+5X-3=0\). To solve it, write \(v=u^5\). Then \(v+v^{-1}=3\), so \(v^2-3v+1=0\). In any degree \(n\ge1\), the equation \(P_n(X)=3\) reduces to this same quadratic with \(v=u^n\), followed by an \(n\)th root.


For the quintic take the positive real value \(u=\sqrt[5]{(3+\sqrt5)/2}\) and choose a primitive fifth root of unity \(\zeta\) as a branch of the fifth root of 1. The five roots, for \(j=0,\ldots,4\), are \(\zeta^j u+\zeta^{-j}u^{-1}\). To see why they are distinct, observe that if \(w_1+w_1^{-1}=w_2+w_2^{-1}\), then \((w_1-w_2)(1-1/(w_1w_2))=0\). The five numbers \(\zeta^j u\) are distinct and all have modulus \(u>1\), so no two are reciprocals. [The irreducible quintic with an explicit solution](https://refactor.press/notes/fourier-symmetry-and-reconstruction#section-9-3).


Return to \(X^5-4X+2\), the quintic used for the 60-term sum. Its individual roots present a different problem. Suppose a radical recipe returned even one root. We can break its extractions into prime steps and arrange that the conjugate of each available number is also available. At the first step where the quintic factors, multiplying the chosen radical by a primitive root of unity would cycle all five roots. Complex conjugation would then fix either one root or all five. Yet the signs of \(f\) at \(-2,-1,0,1,2\) give a sign change in each of three disjoint intervals, and \(p_2=0\) rules out five real roots. The proof below follows the two operations on the same five labels.



  

### A fixed quintic whose roots admit no radical expression


  Take \(f(X)=X^5-4X+2\). Suppose a finite recipe starting from rational numbers produces one root \(\alpha\). Then \(X-\alpha\) divides \(f\) with coefficients the calculator can write down. We will examine the first instruction that makes any proper factor possible.



  

#### Count the real roots and test the coefficients


  At \(-2,-1,0,1,2\), the values of \(f\) are \(-22,5,2,-1,26\). There is a root in each of \((-2,-1),(0,1),(1,2)\). Newton’s identities gave \(p_2=\sum_{i=1}^5 x_i^2=0\). If all five roots were real, their squares would have positive sum, since \(f(0)=2\) excludes zero. Nonreal roots occur in conjugate pairs. Thus the three intervals account for every real root. For an independent check, \(f'(X)=5X^4-4\) has only two real zeros, so Rolle’s theorem permits at most three real roots.


  The polynomial is irreducible over the rationals by Eisenstein’s criterion at 2. Indeed, in a factorization into two monic polynomials of positive degree, both would have integer coefficients by Gauss’s lemma. Modulo 2 their product would be \(X^5\), so each would be a positive power of \(X\) and both constant terms would be even. Their product would be divisible by 4, whereas the constant term of \(f\) is 2. Irreducibility makes \(f\) coprime to its derivative, so its five roots are distinct. The remaining two form a nonreal conjugate pair.



  

#### Prepare the recipe for complex arithmetic


  Break the extractions into prime-degree steps. Let \(N\) be a multiple of those primes, and give the calculator a primitive \(N\)th root of unity \(\eta\) before it begins. Its starting coefficients are now all quotients of rational polynomials in \(\eta\). We must check that the quintic stays irreducible with these additional coefficients.


  Let \(m\) be the least-degree monic rational polynomial vanishing at \(\eta\). It divides \(X^N-1\), so each root of \(m\) is a power of \(\eta\). Replacing \(\eta\) by any such root preserves precisely the same rational polynomial identities, by division by \(m\). The replacement has order \(N\) as well, so a power of it recovers \(\eta\). These reversible substitutions commute because their exponents multiply. Complex conjugation is one of them, sending \(\eta\) to \(\eta^{-1}\).


  A coefficient fixed by all these substitutions is rational. The Euclidean algorithm writes it as a polynomial value \(g(\eta)\) with rational coefficients. A fixed value equals the average of \(g\) over all roots of \(m\). That average is a symmetric polynomial expression in the roots of a rational monic polynomial and therefore rational.


  Suppose \(f\) had a proper monic irreducible factor at this starting point. Multiply all its distinct images under the substitutions. These images are distinct monic irreducible factors of \(f\), so their product divides \(f\). Every substitution fixes the product. Its coefficients are rational, and rational irreducibility forces the product to equal \(f\). Its factors have equal degrees and 5 is prime, so they must be five linear factors in one orbit. The substitutions would then carry any one root to all the others. Since they commute with conjugation, all five images of a real root would be real. We counted three. The quintic is still irreducible when the recipe begins.


  Write \(c(z)=\overline z\). The starting constants are closed under conjugation. Conjugation respects arithmetic. At a radical instruction we must also account for the conjugate of the selected root. Before a nonreal extraction \(r^p=a\), insert the positive real \(p\)th root \(s\) of \(a\overline a\). Then \(s=|r|^2\), so \(\overline r=s/r\). A real extraction already supplies its own conjugate. Skip instructions whose values can already be formed from earlier numbers.



  

#### The first factor must rotate through all five roots


  Consider the first remaining step \(r^p=a\) after which \(f\) factors. Let \(F\) consist of all numbers that can be formed by arithmetic from the earlier registers and starting constants, and take a primitive \(p\)th root of unity \(\zeta\) from the starting supply. A proper monic factor of \(T^p-a\) over \(F\), with degree \(0<d<p\), would have constant term \(\pm\zeta^k r^d\), a signed product of roots. This puts \(r^d\) in \(F\). Together with \(r^p=a\), Bézout’s identity would put \(r\) in \(F\) too. Thus \(T^p-a\) is irreducible over \(F\).


  Polynomial division and the Euclidean algorithm now write each new number uniquely as \(b_0+b_1r+\cdots+b_{p-1}r^{p-1}\) over \(F\). The rotation \(\tau\) replaces \(r\) by \(\zeta r\). It fixes each coefficient \(b_j\) and sends the term \(b_jr^j\) to \(b_j\zeta^jr^j\). Uniqueness shows that \(\tau\) fixes a number precisely when it belongs to \(F\).


  Choose a proper monic irreducible factor of \(f\) after this step. It has \(p\) distinct rotations. Indeed, a nonidentity power of \(\tau\) generates all \(p\) rotations. If such a power fixed the factor, every coefficient of the factor would lie in \(F\). The product of the distinct rotations divides \(f\) and is fixed by \(\tau\). Since \(f\) was irreducible over \(F\), this product equals \(f\). Thus 5 equals \(p\) times the factor degree. Our first factorization would consist of five linear factors, all carried into one another by a fifth-root rotation.



  

#### Follow the root in (0, 1)


  Call that real root \(x_0\) and number the five roots \(x_j=\tau^j(x_0)\) modulo 5. If \(r\) is real, \(c\tau c\) sends \(r\) to \(\zeta^{-1}r\). If \(r\) is nonreal, follow the three operations using the earlier real number \(s=|r|^2\).


  
\[
r\xrightarrow{\,c\,}\frac{s}{r}\xrightarrow{\,\tau\,}\frac{s}{\zeta r}\xrightarrow{\,c\,}\zeta r.
\]

  Because \(c\) carries \(F\) into itself and \(\tau\) fixes \(F\), the composite \(c\tau c\) fixes every earlier coefficient. Its action on \(r\) therefore determines it everywhere. In the real case \(c\tau c=\tau^{-1}\), and in the nonreal case \(c\tau c=\tau\). With any starting root, if conjugation sends its label \(0\) to \(b\), it must send label \(j\) to \(b-j\) or \(b+j\), respectively. Our starting root lies in \((0,1)\), so \(c(x_0)=x_0\) and \(b=0\). The first rule fixes only 0, exchanging 1 with 4 and 2 with 3. The second fixes all five labels. A first factorization would give one or five real roots. The actual count of three rules it out, even when the recipe asks for only one root. [Skopenkov’s prime-degree argument, pp. 7–8](https://arxiv.org/pdf/0804.4357#page=7).


  **A second way to use two real roots.** At the same hypothetical first factorization, every new number has five coordinates over \(F\). The powers \(1,x_0,x_0^2,x_0^3,x_0^4\) are independent over \(F\), because \(f\) was irreducible there. They therefore give another basis for those five coordinates. Choose a second real root \(x_*\) and a nonidentity power \(\rho\) of \(\tau\) carrying \(x_0\) to \(x_*\). In the new basis there is a unique polynomial \(h\) of degree at most four over \(F\) such that \(h(x_0)=x_*\). Conjugating gives \(\overline h(x_0)=x_*\), so uniqueness makes every coefficient of \(h\) real.


  Apply \(\rho\) to \(h(x_0)=\rho(x_0)\). It fixes the coefficients of \(h\), hence \(h(\rho(x_0))=\rho^2(x_0)\). Repeating gives all five roots by iterating one real polynomial from a real starting value. They would all be real, contradicting the nonreal pair. The two endings illustrate Kronecker’s theorem in degree five. For an irreducible polynomial over the rationals of odd prime degree, if even one root is expressible by radicals, either exactly one root is real or every root is real. Brzeziński and Stevens give the power-basis preliminaries in §2 and this argument in §3, Case I. [Brzeziński and Stevens, equation (2), p. 10](https://arxiv.org/pdf/2406.14221#page=10). [Skopenkov, Mathematics via Problems, §8.4.G](https://old.mccme.ru/circles/oim/algebra_eng.pdf#page=156).





### An integer polynomial in every degree


For a fixed integer example in every degree, Nart and Vila proved that every permutation of the roots of \(X^n-X-1\) preserves all their rational polynomial relations for \(n\ge2\). Selmer had proved irreducibility. It follows that for every \(n\ge5\), none of the roots of this particular polynomial is expressible by radicals over the rationals. Identifying its permitted permutations is the extra arithmetic input. [Selmer’s irreducibility theorem](https://journals.msp.org/mscand/article/download/2841/2840/2872#page=3). [Nart and Vila’s publication record](https://portalrecerca.uab.cat/en/publications/equations-of-the-type-xnaxb-with-absolute-galois-group-sn/). [Conrad’s account, Theorem 2.1](https://kconrad.math.uconn.edu/blurbs/gradnumthy/galoisselmerpoly.pdf).



#### Why the five-label test applies to this numerical family


To apply the five-label argument, we must also hold fixed the roots of unity used by a proposed program. Collect them as powers of one primitive \(N\)th root \(\eta\). A relabeling of the roots of the polynomial extends to expressions involving \(\eta\). Apply the relabeling to the coefficients of the least-degree monic polynomial for \(\eta\) over the rational expressions in the roots. Send \(\eta\) to any root of the resulting polynomial. That polynomial still divides \(T^N-1\). Division with remainder preserves identities under this substitution, so the image again has order \(N\) and is a power of \(\eta\) from which we can recover \(\eta\).


Two such extensions act on \(\eta\) by raising it to powers, and their exponents commute. Their commutator therefore fixes \(\eta\). On the polynomial roots it still performs the commutator of the two original relabelings. For \(n\ge5\) this gives every three-cycle with \(\eta\) fixed. The resulting substitutions compose consistently because their values on the roots and on \(\eta\) determine them. The register induction now rules out a radical expression for each individual root of \(X^n-X-1\).






## Run the searches and follow the proofs


The GAP program enumerates pairs of three-cycles and searches successively higher degrees for the first monomial orbit that splits. It verifies the signed orbit sum as a polynomial and checks the numerical quintic by exact arithmetic. Run it from the directory containing the downloaded file. [Download the GAP program](https://refactor.press/assets/refactor/root-expression-lab.g).



```text
gap -q root-expression-lab.g
```

At the GAP prompt, test your own rational function of the independent root variables. The first call below returns the moving cycle \((123)\) and the image \(x_2x_3\). The second returns the symmetric part \(1/(1+e_1)\) and alternating coefficient zero.



```text
x := List([1..5], i -> Indeterminate(Rationals,i));;
ClassifyRootExpression(x, x[1]*x[2]);
ClassifyRootExpression(x, 1/(1+Sum(x)));
```

For an accepted input, the program returns \(A,B\) in the supplied root variables. To write them in the polynomial’s coefficients, use the leading-monomial procedure above. For a rejected input the program returns the moving cycle and the image of \(H\). Subtract that image from \(H\) to obtain the nonzero difference. The download also checks the two-factor calculation for \(1/(1+E)\), both on independent roots and on the numerical quintic.


For the numerical quintic \(X^5-4X+2\), enter `FixedQuinticOrbitData(6);` to obtain the total \(-512\) and the coefficient \(0\) of \(D\) in the difference. Replace 6 by any nonnegative integer to run the same calculation at that exponent.


The obstruction to solving the general equation by radicals is the Abel–Ruffini theorem. The sources below give precedents for the five-label argument, the role of the discriminant, and the separate obstruction for a fixed quintic. The two searches find the commutator and the first monomial orbit that splits. The proofs explain why both patterns persist as the number of labels grows.



- Doron Zeilberger proposes choosing a form for the expected answer, using computation to discover a formula within it, and then seeking a proof. Harold M. Edwards develops the classical theory of equations from an algorithmic reading of Galois’s memoir on solvability by radicals. [Zeilberger, Opinion 64](https://sites.math.rutgers.edu/~zeilberg/Opinion64.html). [Edwards, The Algorithmic Foundations of Galois’s Theory](https://link.springer.com/chapter/10.1007/978-3-030-98558-5_7).
- John Stillwell gives the five-letter commutator on p. 27. Arkadiy Skopenkov discusses the well-definedness of the substitutions in Remark 12 and gives an elementary account of auxiliary radicals. His Lemma 6 proves the prime-binomial irreducibility used in the coefficient-list calculation. [Stillwell, Galois Theory for Beginners](https://doi.org/10.2307/2325119). [Skopenkov, A short elementary proof of the insolvability of the equation of degree 5](https://arxiv.org/html/1508.03317).
- Michael Rosen explains the role of the discriminant and accounts for radicals outside the rational functions of the roots in §§5–6. Matthieu Romagny gives the normal form for polynomials fixed by even permutations and explains how the coefficient ring affects it. Our calculations take place in characteristic zero. [Rosen, Niels Hendrik Abel and Equations of the Fifth Degree](https://doi.org/10.1080/00029890.1995.12004609). [Romagny, The fundamental theorem of alternating functions](https://imag.umontpellier.fr/~romagny/notes/FTAF.pdf).
- For \(k\ge4\), the determinant quotient \((E_k-O_k)/D\) also has a classical name. It is the complete homogeneous symmetric polynomial of degree \(k-4\) in the five roots, the sum of all monomials of that degree with coefficient 1. Jacobi’s determinant identity gives this identification directly. [Jacobi’s formula in Weighted means of B-splines, positivity of divided differences, and complete homogeneous symmetric polynomials, equation (4)](https://arxiv.org/pdf/2001.01658#page=2).
- Skopenkov gives \(X^5-4X+2\) as an example for an exact calculator allowing complex radicals. Juliusz Brzeziński and Jan Stevens compare proofs of the prime-degree real-root obstruction, including the issue of reducible radical steps. [Skopenkov’s fixed-quintic proof](https://arxiv.org/pdf/0804.4357#page=7). [Brzeziński and Stevens, On unsolvable equations of prime degree](https://arxiv.org/html/2406.14221v3#S3).
