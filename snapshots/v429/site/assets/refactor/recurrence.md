# Find the quantity that moves on its own

Henry Shin · Refactor · Mathematical companion · November 3, 2026 · Revised November 27, 2026

Derive two weighted differences that move independently. Multiply them to recognize consecutive Fibonacci numbers and recover their steps back to the beginning.

A recurrence can be easy to iterate and still conceal the quantities that evolve independently. We will find one of those quantities by asking what its update would have to look like.



## The coupled update

Work with real sequences satisfying s_{n+1} = s_{n} + s_{n−1} for n ≥ 1. To obtain the next value, we keep two previous values. With s₀ = 0 and s₁ = 1, this gives 0, 1, 1, 2, 3, 5, 8, ….


An ordinary difference gives s_{n+1} − s_{n} = s_{n−1}. That identity exposes the update, but the old sequence remains on the right. Can a modified difference update using only itself?



## Design a quantity

We already store two values, so first try a linear combination of them. A multiple of s_{n−1} alone would update to a multiple of the independently variable s_{n}. For a candidate involving s_{n}, rescaling does not affect whether it updates by scalar multiplication. Normalize that coefficient to one, leaving one unknown weight:


u_{n} = s_{n} − c s_{n−1}.


Substitute the recurrence and then replace s_{n} by u_{n} + c s_{n−1}:


u_{n+1} = (1 − c)s_{n} + s_{n−1}

= (1 − c)u_{n} + (1 + c − c²)s_{n−1}.


We want the rule to work for arbitrary initial values, so the remaining coefficient of s_{n−1} must vanish. This requires 1 + c − c² = 0. The decision to try a linear combination came first; this equation determines which weights make it work.


Choose the ordinary difference c = 1. Starting with s₀ = 0 and s₁ = 1 gives u₁ = 1. The proposed rule multiplies u by 1 − c = 0 at every step. [Try another weight in the web edition](https://refactor.press/refactors/recurrence#design-a-quantity).

| n | Actual uₙ = sₙ − sₙ₋₁ | Predicted uₙ |
| --- | --- | --- |
| 2 | 0 | 0 |
| 3 | 1 | 0 |


Why does the first prediction in the table agree even at an unsuccessful weight? On the step from n = 1 to n = 2, the remaining input is multiplied by s₀ = 0, so every weight passes. On the next step s₁ = 1 exposes the coefficient. This is why we asked for a rule that works for arbitrary initial values.



## Two independent motions

The two possible weights are φ = (1 + √5)/2 and ψ = (1 − √5)/2. They satisfy φ + ψ = 1 and φψ = −1.


Use both weights:


u_{n} = s_{n} − φs_{n−1}, u_{n+1} = ψu_{n},

v_{n} = s_{n} − ψs_{n−1}, v_{n+1} = φv_{n}.


The new quantities each follow a one-step multiplication rule. We can recover the old value because φ − ψ = √5 ≠ 0:


s_{n} = (φv_{n} − ψu_{n})/(φ − ψ).


With the initial values above, u₁ = v₁ = 1. Repeated multiplication and reconstruction therefore give


s_{n} = (φⁿ − ψⁿ)/√5.


The closed formula arrives after we have explained the independent motions. For arbitrary initial values, only the starting values of u and v change.



## Recover the two stored values

The difference of the two new quantities recovers the previous value:


s_{n−1} = (v_{n} − u_{n})/(φ − ψ).


Together with the formula for s_{n}, this gives an inverse change of coordinates on the two stored values. In matrix language, these are coordinates that diagonalise the update. Each coordinate was found by requiring its dependence on the other one to disappear.



## What the two motions predict

For the Fibonacci initial values, the φ-motion grows while the ψ-motion decays and alternates in sign. The formula therefore gives an exact error estimate for keeping only the growing term:


|s_{n} − φ^{n}/√5| = |ψ|^{n}/√5 < 1/2 (n ≥ 0).


Since s_{n} is an integer, it is the nearest integer to φ^{n}/√5. A formula for the dominant motion has become an exact recovery rule because the discarded motion has a bound.


The same update can behave quite differently for other initial data. If s₀ = 1 and s₁ = ψ, then v₁ = 0: the growing motion is absent, and s_{n} = ψ^{n} tends to zero. The two multipliers describe the available motions; the new coordinates of the initial data tell us which ones actually occur.



## Recognize a Fibonacci pair

Suppose someone hands you the pairs (34, 21) and (68, 42). They have exactly the same ratio. Which of them could the Fibonacci sequence have visited, starting with (1, 0)? Write the current term first, so one update sends (x, y) to (x + y, x).


Each of the two quantities we found has its own multiplier, so we know how their product moves. Its multiplier is φψ = −1. When we multiply the quantities themselves, the square roots disappear.


Q(x, y) = (x − φy)(x − ψy) = x² − xy − y².


At (1, 0) we get Q = 1. Every pair visited from that seed therefore has |Q| = 1. At (34, 21) the calculation gives 1156 − 714 − 441 = 1. Doubling both entries multiplies all three terms by four. Thus (68, 42) gives Q = 4 and the Fibonacci sequence skips it.


Could a pair pass the test by accident? Take integers x ≥ y ≥ 0 with |Q| = 1. When y > 0, we must have x ≤ 2y. Indeed, x > 2y would give Q = x(x − y) − y² > y² ≥ 1. That inequality tells us we can undo a step and still have an ordered pair of nonnegative integers.


(x, y) → (y, x − y), with 0 ≤ x − y ≤ y.


This backward step changes the sign of Q and reduces the sum of the entries from x + y to x. Sooner or later the second entry must be zero. Then |Q(x, 0)| = x² = 1 forces x = 1. Reversing the steps gives the whole history from (1, 0). An ordered pair of nonnegative integers occurs as consecutive Fibonacci terms precisely when |x² − xy − y²| = 1.


Try the descent on (34, 21). Its successive predecessors are (21, 13), (13, 8), (8, 5), (5, 3), (3, 2), (2, 1), (1, 1), and finally (1, 0). Starting from (68, 42) doubles each pair in that history and ends at (2, 0). The ratio concealed which seed produced the pair. The product of the two modes preserved enough information to answer that question for the Fibonacci seed.


[Step backward through a pair in the web edition](https://refactor.press/refactors/recurrence#fibonacci-pair-checker).
Andrew Adler works through the same backward step for the positive integer solutions in [Problem 4 of his December 2009 solutions](https://personal.math.ubc.ca/~adler/problems/sol-12-09.pdf#page=4).



## When separation needs more

For s_{n+1} = A s_{n} + B s_{n−1}, the same experiment gives


u_{n+1} = (A − c)u_{n} + (Ac − c² + B)s_{n−1}.


Thus the weight condition is c² − Ac − B = 0. Distinct roots let us recover two independent quantities. A repeated root does not give two independent coordinates; the reconstruction step reveals exactly where this version of the method stops. Over the real numbers the roots may also require complex coordinates.


For example, s_{n+1} = 2s_{n} − s_{n−1} has only the weight c = 1. The first difference is constant, so s_{n} = s₀ + n(s₁ − s₀): the sequence is affine in n, including the constant case.


We can also see this loss of independent coordinates as a limit. For a real parameter δ ≠ 0, the recurrence with A = 2, B = δ² − 1 has multipliers 1 ± δ. With s₀ = 0 and s₁ = 1,


s_{n} = ((1+δ)^{n} − (1−δ)^{n})/(2δ).


For each fixed n, expanding the numerator shows that this tends to n as δ → 0. The sequence has a regular limit even though the inverse coordinate change divides by a vanishing separation. Near a repeated root, errors in the separated coordinates can be amplified by that division. Exact decoupling and accurate numerical reconstruction are separate questions.


Keeping the previous term s_{n−1} alongside the ordinary difference s_{n} − s_{n−1} gives an update that also works at δ = 0. For small nonzero δ, these variables let us investigate how accurately we can recover a term. Follow the calculation in [What should you store when two modes merge?](https://refactor.press/refactors/when-two-modes-merge.html)



## Further refactors

In [Compute Hofstadter G by shifting Fibonacci digits](https://refactor.press/refactors/hofstadter-g.html), a sequence value chooses the index of the next lookup. Writing that index as a sum of Fibonacci numbers makes the nested calculation possible one digit at a time.


[A subgroup becomes a machine](https://refactor.press/refactors/words-to-machine.html) makes a different kind of change: expressions become paths and a local folding rule produces a finite test.


[The archived Fourier study](https://refactor.press/notes/fourier-symmetry-and-reconstruction.html#fourier:section) develops quantities that transform simply under permutations, then uses their products to recover polynomial roots. [How far can a change of coordinates go?](https://refactor.press/refactors/coordinate-repair.html) explores a correction that succeeds once and then meets a provable obstruction.



### Sources and another route

This is the standard diagonalization method for a second-order recurrence, derived here by finding the linear quantities first. Gilbert Strang’s [lecture on diagonalization and powers of a matrix](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-22-diagonalization-and-powers-of-a/) develops the matrix formulation. Herbert S. Wilf’s [generatingfunctionology](https://www2.math.upenn.edu/~wilf/DownldGF.html), second edition (1994), §1.3, reaches the Fibonacci formula by a generating function instead. Comparing the routes shows the same two multipliers as eigenvalues in one description and reciprocals of poles in the other.
