# What a prime sum remembers

*Two sums agree on every interval beyond 3. How accurately can you recover their totals?*

Make two lists of primes. In the first put the primes congruent to 3 modulo 4. Copy the list, then strike the first entry from the copy. Give each prime \(p\) weight \((\log p)/p\).

Let \(A(x)\) and \(B(x)\) be the total weights up to and including \(x\). For every \(x\ge y\ge 3\),

\[A(x)-A(y)=B(x)-B(y).\]

Even an exact account of every such interval leaves open which list you have. A single balance settles it. For every \(x\ge 3\),

\[A(x)-B(x)=\frac{\log 3}{3}.\]

Now try the exercise with less information. Suppose both totals have main term \(\tfrac12\log x\). Could both errors be \(o(\log x)\)? Could both be \(o(1)\)? Which question changes if we let each list have its own additive constant?

The distinction occurs in [Tao’s 2014 Lemma 4 and Exercise 5](https://terrytao.wordpress.com/2014/11/23/254a-notes-1-elementary-multiplicative-number-theory/#cauchy). Here the interval is \(y<p\le x\). In the lemma it is \(y\le n<x\). Take \(y>3\) and either convention gives the same comparison of the two lists. A related example in [exact summation](https://refactor.press/essays/continuity-as-organized-discrete-data#finite-proofs-of-infinite-obligations) needs an initial value even after we know that every successive difference vanishes.

The calculation through §1 needs only remainders and limits. For §2 it helps to know how [Dirichlet characters enter Euler products](https://refactor.press/essays/what-a-new-proof-makes-possible#when-a-method-branches-and-returns). Sections 2 and 3 test the claim for the original list alone. Section 4 gives the corrected estimate. For the public comments and the scope of the correction search, see the [dated record](https://refactor.press/essays/only-a-proxy/sources#corrections). The [accompanying essay](https://refactor.press/essays/only-a-proxy) asks what such a check can establish about a writer.

## The exact claim

In [Tao’s post](https://terrytao.wordpress.com/2026/10/19/a-sketch-of-the-proof-of-non-existence-of-siegel-zeroes/), search for **power saving** and **classical shape**. Both remarks explicitly refer to the numbered display (1). The first follows the two links to OpenAI. The second follows the discussion of Pescador and Barreto. The original display is

\[S_D(x)=\sum_{\substack{p\le x\\(D/p)=-1}}\frac{\log p}{p}=\tfrac12\log x+o(\log x).\]

This is correct for fixed nonsquare integer \(D\). The first remark replaces the remainder by \(O(|D|^{O(1)}x^{-1/8+o(1)})\). The second gives decay of the form \(\exp(-c\sqrt{\log x})\) in the range \(|D|\leq\exp(c\sqrt{\log x})\) for an absolute \(c>0\). Each would imply, for every fixed allowed \(D\),

\[R_D(x):=S_D(x)-\tfrac12\log x\longrightarrow 0.\]

Every fixed \(D\) eventually falls in the second range. Allowing implied constants to depend on \(D\) does not help. An additive constant is compatible with \(o(\log x)\) and incompatible with either replacement if it is nonzero.

[Theorem 1.1 of the 7/8 manuscript, p. 4](https://github.com/openai/math/blob/adc7f1241b42e322a6451854ab7e4b4c146bf78a/preprints/The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf) states a zero-free half-plane. See also the [repository copy](https://github.com/openai/math/blob/main/preprints/The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf). [Corollary 1.2 of the 11/12 manuscript, p. 2](https://raw.githubusercontent.com/openai/math/main/preprints/The-Quasi-Riemann-Hypothesis-October-5-2026/paper2.pdf#page=2) concerns an ordinary prime count. Tao supplies the asserted consequence for the weighted sum. The [third manuscript](https://github.com/openai/math/blob/main/preprints/Uniform-exclusion-of-Landau-Siegel-zeros-October-1-2026/paper.pdf) is the subject of most of his exposition. The objection below leaves both the coarse inequality he uses there and the original zero-free statements intact. This is a check of an implication. It does not certify those manuscripts.

## 1. A finite change

Using the Kronecker symbol at 2, for any positive integer \(m\), replacing \(D\) by \(Dm^2\) leaves the symbol unchanged at primes not dividing \(m\). At primes dividing \(m\) the new symbol is zero. For the examples below both discriminants are even, eliminating any convention at 2. Thus for \(D=-4\), \(m=3\) and \(x\geq3\),

\[R_{-4}(x)-R_{-36}(x)=\frac{\log 3}{3}.\]

Tao explicitly allows nonsquare integers, with a restriction to fundamental discriminants presented as optional. The identity is exact for every such \(x\). It disproves the universal claim even if all the world's zero-free conjectures are granted. By itself it does not tell us which constant is nonzero. The next two arguments decide that.

## 2. A fundamental discriminant, with no numerical input

For \(D=-4\), the primes are precisely those congruent to 3 modulo 4. Let \(\beta(s)\) be the Dirichlet beta function, the \(L\)-function of the nonprincipal character modulo 4. For real \(s>1\) define

\[F(s)=\sum_{p\equiv3\pmod4}\frac{\log p}{p^s}.\]

If \(R_{-4}(x)=C+o(1)\), partial summation yields, for \(u\) decreasing to zero,

\[F(1+u)=u\int_1^\infty S_{-4}(x)x^{-1-u}\,dx=\frac1{2u}+C+o(1).\]

For the error, split the integral at a large fixed cutoff. The initial part tends to zero because of the factor \(u\). The tail is bounded by the supremum of the absolute error beyond the cutoff since the weight has integral at most one there. The contradiction argument needs only the proposed value \(C=0\).

Use the [Euler products for Dirichlet functions](https://dlmf.nist.gov/25.15#E2) and [the zeta function](https://dlmf.nist.gov/25.2#iv). Subtract the character-weighted logarithmic derivative series from the ordinary von Mangoldt series. At primes 1 modulo 4 every term cancels. At primes 3 modulo 4 the odd powers survive with coefficient two. Remove the powers of 2 and the odd powers of degree at least three. This gives

\[2F(s)=-\frac{\zeta'}{\zeta}(s)+\frac{\beta'}{\beta}(s)-\frac{\log 2}{2^s-1}-2\sum_{p\equiv3\pmod4}\frac{\log p}{p^s(p^{2s}-1)}.\]

The last sum converges absolutely at 1. Use the [Laurent expansion of zeta](https://dlmf.nist.gov/25.2#E4) and subtract \(1/u\) to obtain

\[2C=-\gamma+\frac{\beta'(1)}{\beta(1)}-\log 2-2\sum_{p\equiv3\pmod4}\frac{\log p}{p(p^2-1)}.\]

Now \(\beta(1)=\pi/4\) by the arctangent series. The derivative series starts with \((\log 3)/3-(\log 5)/5\). The magnitudes decrease to zero uniformly for real \(s\geq1\), justifying the alternating bound at the endpoint. Therefore

\[\frac{\beta'(1)}{\beta(1)}\leq\frac{4\log3}{3\pi}<\log2.\]

Hence \(C<0\). In particular \(C=0\) is impossible even for this one fundamental discriminant. No computation or AI result is needed.

## 3. A check against the literature

[Languasco and Moree, equation (4)](https://arxiv.org/pdf/2406.16547v2#page=2) and [Table 1](https://arxiv.org/pdf/2406.16547v2#page=19) give a useful independent comparison. Mind the denominator and the sign. Their constant for this progression is

\[\gamma(4,3)=\lim_{x\to\infty}\left(\tfrac12\log x-\sum_{\substack{p\le x\\p\equiv3\pmod4}}\frac{\log p}{p-1}\right).\]

The table gives \(0.283640277148\ldots\). Since the weight in Tao’s sum is smaller, the required constant satisfies

\[C_{-4}=-\gamma(4,3)-\sum_{p\equiv3\pmod4}\frac{\log p}{p(p-1)}.\]

In particular the first term of the corrected sum alone puts \(C_{-4}\) below \(-0.4667\). This also establishes the existence of the limit. For precisely the weight Tao uses, see [Tianyu Zhao, §1.3, p. 4](https://arxiv.org/pdf/2411.18903v2#page=4). The definition of the error term explicitly subtracts a progression-dependent constant.

## 4. What the stronger input would give

Write \(\theta_D(t)\) for the sum of \(\log p\) over the same primes up to \(t\), and set \(E_D(t)=\theta_D(t)-t/2\). Summation by parts gives

\[S_D(x)=\frac{\theta_D(x)}x+\int_1^x\frac{\theta_D(t)}{t^2}\,dt.\]

Whenever the error integral converges, put

\[C_D=\frac12+\int_1^\infty\frac{E_D(t)}{t^2}\,dt.\]

The corrected identity is exact.

\[S_D(x)=\tfrac12\log x+C_D+\frac{E_D(x)}x-\int_x^\infty\frac{E_D(t)}{t^2}\,dt.\]

For fixed \(D\) the classical quantitative prime number theorem in arithmetic progressions already suffices for convergence. See [Kedlaya, §11](https://kskedlaya.org/ant/chapter-11.html) and [the 2021 derivation for a single progression](https://math.stackexchange.com/questions/4331238/what-is-the-error-term-in-mertens-first-theorem-for-arithmetic-progressions#4336505).

If we assume the cited 7/8 theorem, a convenient conditional version for \(x\geq2\) is

\[S_D(x)=\tfrac12\log x+C_D+O\!\left(x^{-1/8}\log^2(2|D|x)\right).\]

To see the rate, take half the difference of the ordinary and primitive quadratic character prime sums. The primitive conductor is at most \(4|D|\). Adjust the primes dividing \(2D\) and remove higher prime powers. These corrections to the unweighted logarithmic sum cost at most \(O(\log(2|D|)+\sqrt{x}\log^2(2x))\). In the [ordinary explicit formula](https://kskedlaya.org/ant/chapter-10.html) and [its character counterpart](https://kskedlaya.org/ant/chapter-11.html), truncate at height comparable to \(x\). The functional equation and the assumed zero-free half-plane put all nontrivial zeros in the closed strip from \(1/8\) to \(7/8\). Unit-interval zero counts then bound the sum of \(1/|\rho|\) up to this height by \(O(\log^2(2|D|x))\), including the low zeros. This gives \(E_D(x)=O(x^{7/8}\log^2(2|D|x))\). Substitution into the exact identity proves the displayed conditional estimate.

There are two natural repairs. Estimate the difference from the limiting constant, or estimate the increment \(S_D(2x)-S_D(x)\), where the constant cancels. In a less precise informal discussion a speaker might intend the former. The display to which the post refers does neither. Tao’s [2014 Lemma 4](https://terrytao.wordpress.com/2014/11/23/254a-notes-1-elementary-multiplicative-number-theory/#cauchy) explains the general interval-to-total distinction. The lemma alone would allow the possibility that \(C_D=0\).

## 5. Numerical reproduction

The [accompanying standard-library Python file](https://refactor.press/assets/essays/only-a-proxy/check-constant.py.txt) checks the two residue conditions by enumerating squares at small primes and sums both progressions independently to ten million. It also computes the limit by two convergent series. The numbers below are the balances after subtracting half the logarithm.

| Cutoff | \(D=-4\) | \(D=-36\) | Difference |
| ---: | ---: | ---: | ---: |
| 1,000 | −0.558862 | −0.925066 | 0.366204 |
| 10,000 | −0.566968 | −0.933172 | 0.366204 |
| 100,000 | −0.566907 | −0.933111 | 0.366204 |
| 1,000,000 | −0.566481 | −0.932685 | 0.366204 |
| 10,000,000 | −0.566804 | −0.933008 | 0.366204 |

For the faster series use \(\beta(s)=4^{-s}(\zeta(s,1/4)-\zeta(s,3/4))\). The [Hurwitz zeta derivative at zero](https://dlmf.nist.gov/25.11#E18), the [functional equation](https://dlmf.nist.gov/25.15#E5) for the primitive odd character modulo 4 and [gamma reflection](https://dlmf.nist.gov/5.5#ii) give

\[\frac{\beta'(1)}{\beta(1)}=\gamma+2\log2+3\log\pi-4\log\Gamma(1/4).\]

For example, the logarithmic derivative at zero is \(-\log4+2\log\Gamma(1/4)-2\log\Gamma(3/4)\). The completed function \((4/\pi)^{(s+1)/2}\Gamma((s+1)/2)\beta(s)\) is symmetric about \(1/2\). Its logarithmic derivatives at zero and one cancel, giving the stated formula.

With the prime-power correction from §2 summed to \(N=2{,}000{,}000\), the estimate for \(C_{-4}\) is \(-0.56673729660897\). The omitted positive series, which must be subtracted, is bounded by integrating \((\log t)/t^3\) and allowing for the factor \(1/(1-N^{-2})\). This gives an upper bound of \((\tfrac12\log N+\tfrac14)/(N^2-1)\), below \(1.9\cdot10^{-12}\). The bound controls truncation only. Floating-point roundoff is independent. The sign proof in §2 avoids both issues.
