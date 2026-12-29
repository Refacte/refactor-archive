# The Inattentive Reader

*Luzin, Kats and Gantmacher on the length of a proof*

Nikolai Luzin wrote a paper called *A few remarks on the preceding article by A. Kats*. In the [volume in which I read it](https://djvu.online/file/nBv8b4tUpQOiH), the remarks begin on page 260 and end on page 266. To read the preceding article one turns to page 267.

It ends on page 269.

I have now given the reader very nearly all the information against the effects of which Luzin wished to protect himself.

## Two objects

On the last day of 1931 a young mathematician, Arnold Kats, sent the naval engineer and mathematician Alexei Krylov a short algebraic derivation of a transformation of Krylov’s. Krylov showed it to Luzin, who had been working on the subject himself.

I recommend reading [Luzin’s three letters to Krylov](https://refactor.press/essays/the-inattentive-reader/evidence#the-preceding-article) in order. In the first, a note written at a meeting, he thinks he can tell from one of the formulas that the author is young or inexperienced. He asks to take the paper home. He remembers what a first success does to a young man. Perhaps it ought to be printed somewhere. He would prefer somewhere a little way from the Academy of Sciences.

By April the young man has acquired one of the less agreeable distinctions of a promising author. A very busy man owes him a note. Luzin apologizes to Krylov for the delay.

On 10 January 1933, from ward 30 of the Kremlin Hospital, he sends the note. He thinks the paper can certainly be printed. As a young man he had been particularly afraid of writing into a void, of being unable to interest a single living soul. He would like Kats to have the pleasure of a reply in print. Should Krylov think Kats would take offense at the polemic, by all means leave out Luzin’s note and print Kats alone.

In composing the note, he says, he had two objects. One was to answer Kats. The other was “to defend myself in the eyes of the inattentive reader.”

He supplies the reader’s comment. See how simply it comes out. What need was there for N. N. Luzin to write so much and so obscurely?

The theorem is quite safe. The inattentive reader believes it. He is revising his estimate of what it took to prove it.

## Two and a half pages

We are unusually well placed to decide whether the reader was inattentive. We have the two papers and Luzin’s own arithmetic.

Two and a half pages, says Luzin. That was what the formal proof had cost him, induction and all. He gives [the page numbers, 925 to 927](https://www.mathnet.ru/php/getFT.phtml?jrnid=im&paperid=5247&what=fullt#page=23), in his first paper. It is this part of the work, he thinks, that Kats has done. For the rest he suggests the analogy of a man who has taken the trouble to prove the convergence of a series and is shown how very quickly one can write down the series.

Here is a way of doing Kats’s calculation that will allow us to see just how good the analogy is.

Take a square matrix \(A\) of order \(n\), say \(n\geq 3\). We want to solve \(\det(A-tI)=0\). The unknown occurs all along the diagonal. Kats will put it in the first column. Take the first row of the identity matrix, call it \(q\), and make a matrix \(K\) of the rows

\[
q,\quad qA,\quad qA^2,\quad\ldots,\quad qA^{n-1}.
\]

Multiply \(A-tI\) on the left by \(K\). Add \(t\) times the first row of the product to the second row, then \(t\) times the new second row to the third, and so on. The first two rows we end up with are

\[
qA-tq,\qquad qA^2-t^2q.
\]

Row \(i\) is \(qA^i-t^iq\). Since \(q=(1,0,\ldots,0)\), Kats has got the whole of his unknown into the first column. He has kept the determinant of order \(n\). Luzin, who allowed an arbitrary starting row, had given himself an extra row and column.

The determinant we have just made is

\[
D\det(A-tI),\qquad D=\det K.
\]

Every step of the derivation is good when \(D=0\). In that event our new equation is satisfied by every number in the world.

One can be quite unfair to Kats here. In [Luzin’s own account of formula (2)](https://refactor.press/essays/the-inattentive-reader/evidence#two-difficulties-in-the-printing), Kats stipulates that \(D\) be different from zero. The difficulty is that having stipulated this he goes on to prescribe every entry of \(D\).

## The missing six

Luzin asks whether we know even one case in which the prescription will work. I think we ought to allow Kats one line for the purpose. Take the matrix with ones just above the diagonal and zeros everywhere else. The rows we write down are the successive rows of the identity matrix.

This disposes of the question in every order. It is an exceedingly modest question.

Will it work on the matrix I give you? Here is one of Luzin’s.

\[
A=\begin{pmatrix}3&1&-1\\-1&5&1\\-2&2&4\end{pmatrix}.
\]

I have a small confession to make about the lower left corner. The reply to Kats as printed has \(-1\). With that entry I get the roots \(3,3,6\). Luzin says they are \(2,4,6\). I get a different first entry in \(qA^2\), too. I have taken the \(-2\) from [the differential equations in Luzin’s own paper of 1932](https://www.mathnet.ru/php/getFT.phtml?jrnid=im&paperid=5147&what=fullt#page=29). It gives his three roots and reproduces both his calculations in the reply.

The first row of the identity matrix is a particularly unfortunate choice here. Put \(u=(0,1,1)^{\mathsf T}\). Then \(Au=6u\). The first coordinate of \(u\) is zero. How many times shall we multiply zero by six before we can tell what we have been multiplying by?

With this choice every row \(qA^j\) kills \(u\). The determinant vanishes. There is nevertheless a perfectly good relation between the rows,

\[
qA^2=6qA-8q.
\]

It gives us the polynomial \(t^2-6t+8\). We get two and four. We lose six. These are the roots of the shorter relation. The determinant equation itself has told us nothing. Change just the starting row to \((1,1,1)\) and the determinant is 64. All three roots turn up. With the other reading of the disputed entry the two determinants are zero and 50. The discrepancy can do Luzin very little harm. The six is invisible to Kats either way.

Now let \(q=(a,b,c)\) and go back to the matrix with the \(-2\). Here is the part of Luzin’s work I should be sorry to lose.

\[
D=8(a+c)(a+b)(b+c).
\]

It is a little map of the places from which a root disappears. Stand on the plane \(a+c=0\) and you lose the root \(2\). On \(a+b=0\) you lose \(4\). On \(b+c=0\) you lose \(6\). Stand on the intersection of two of the planes and you lose both the corresponding roots. [The calculation](https://refactor.press/essays/the-inattentive-reader/evidence#three-planes) takes about as much room as the map.

It would be poor economy to save the space by telling the reader to stand somewhere else.

## The last page

Luzin raises two objections in his reply. How do we know that the multiplier is ever any good? How do we know that Kats has got Krylov’s transformation and hasn’t happened on another one that does the same trick with the unknown?

At the end of the reply he disposes of both objections himself. He tells us precisely where to look in his own paper to see how Kats’s choice fits into Krylov’s method. He is emphatic about the merit of the young man’s work. He thinks some of the reasons for being confident of it have to be looked for outside it.

There is a temptation at this point to put that very good reply into the wrong envelope.

In 1936 Sergei Sobolev told an Academy commission that Luzin had written to Felix Gantmacher that his paper was too good for a journal and to the journal that it was rather like a school exercise. I have [discussed the evidence for those letters elsewhere](https://refactor.press/essays/which-part-of-it-was-service#a-very-consistent-recommendation). I have found neither letter. The correspondence about Kats will not tell us what moved Luzin to write to Gantmacher. The best candidate for the work is another short treatment of Krylov’s problem. Luzin himself said that Gantmacher had done it much more simply. He also said he had wanted to keep to Krylov’s elementary methods.

In writing about the affair I offered a possible economy to anybody who wanted a short proof. Assume you can start with a vector whose successive images give a basis. What a lot of interesting work you can save that way.

I had better mention who told me where to look for what happens when you can’t.

Gantmacher did. He supplied the page number. It was the last page of his short congress paper. Whether he sent the journal the same text is still open.

In [a footnote to his Theory of Matrices](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/gantmacher1.pdf#page=110) he sends us to [page 48 of his congress contribution](https://refactor.press/essays/the-inattentive-reader/evidence#page-48) for a particularly handsome result. Take the first dependence among the successive vectors. We got \(t^2-6t+8\) that way. Which monic polynomials can we get by varying the starting vector?

Every monic divisor of the minimal polynomial of the matrix. Even when **there is nowhere to stand** from which we can get the characteristic polynomial. Include the zero vector for the divisor 1.

Here is the argument in modern dress. I know where Gantmacher referred the reader. I have yet to see the four pages themselves.

Write \(m\) for the polynomial of least degree, monic, that kills the matrix. Use columns now, transposing the matrix if we want to follow the same rows as before. Pick a vector \(w\) whose own least polynomial is \(m\). A generator of the last block in invariant factor form will do. It need only generate that block. To get the divisor \(d\), put \(h=m/d\) and start with \(v=h(A)w\). Then

\[
p(A)v=0\iff m\mid ph\iff d\mid p.
\]

In the last step we cancel the polynomial \(h\). That gives \(d\). Conversely every vector is killed by \(m\), so its least polynomial divides \(m\).

Luzin had himself worked out [how to prescribe the surviving roots](https://refactor.press/essays/the-inattentive-reader/evidence#whose-theorem) in the case where the determinant vanishes for every start. He left a question about their multiplicities which Khlodovskii answered in 1933. What interests me in Gantmacher’s reference is precisely how far into the old work it takes us. We have arrived at the part we were going to accuse a short proof of leaving out.

A good objection to one short paper can make a very bad report on the next.

## Five pages later

Here is an elementary precaution I neglected. Follow a second reference in the opposite direction.

On page 263 of their [book on computational linear algebra](https://refactor.press/essays/the-inattentive-reader/evidence#two-directions-of-credit), Dmitry Faddeev and Vera Faddeeva send the reader, among other places, to Gantmacher’s congress paper for the algebra of Krylov’s method. Five pages later they come to the very result for which Gantmacher sent us to page 48. They tell us who showed that we could have any divisor we pleased.

Luzin and Khlodovskii.

They have even given the result the two men’s names on page 87. There need be no dispute about priority here. I should be very pleased to be able to send a student to one paper for a theorem and to another for a beautiful way of getting it. I should find it rather awkward if, on the strength of the first reference, I had recommended against the publication of the second.

Let us see what the second author had to work with. [Luzin himself gives us the three page numbers](https://www.mathnet.ru/php/getFT.phtml?jrnid=im&paperid=5147&what=fullt#page=28). On page 743 the roots are distinct. Choose the ones you wish to lose. On page 1076 there may be repeated roots, but somebody can still get the whole characteristic polynomial. Choose also how many copies of each root you wish to lose. On page 1080 nobody can get the whole polynomial. How many copies may you keep?

Work over a field in which the characteristic polynomial splits. For a given root look down the sizes of its Jordan blocks. The multiplicity in the characteristic polynomial is their sum. In the minimal polynomial it is the largest of them. Luzin can give you any positive number up to that largest size, or leave the root out altogether. On the very next page he says [what is missing from his theorem](https://www.mathnet.ru/php/getFT.phtml?jrnid=im&paperid=5147&what=fullt#page=17). Can some choice he has failed to think of give you more?

Count the words we spent on that question above. Every vector is killed by \(m\). The rest is division with remainder.

I have been doing the accounting a little in my own favor. How much did it cost me to pick \(w\)?

## Finding the first vector

Try the coordinate vectors in turn. Write \(m_i\) for the least polynomial of \(e_i\). A polynomial kills the matrix if and only if it kills every coordinate vector. Hence \(m\) is the least common multiple of the \(m_i\).

Take any irreducible factor \(P\) of the answer \(d\) we want. Suppose it occurs in \(d\) to exactly the power \(k\). There must be some \(m_i\) containing at least that many copies. Put

\[
u_P=(m_i/P^k)(A)e_i.
\]

The cancellation we used before tells us that the least polynomial of \(u_P\) is exactly \(P^k\). Add the vectors so obtained, one for each distinct factor of \(d\).

There is a small pleasure in proving that nothing has been lost in the addition. Suppose \(f\) kills the sum. Apply \((d/P^k)(A)\). Everybody else disappears. What is left tells us that \(P^k\) divides \(f(d/P^k)\). All \(k\) copies must come out of \(f\). Do this for each factor. Since \(d\) itself kills the sum, we have our answer.

We have even found the vector I borrowed from the theory of invariant factors. Ask for \(d=m\). For \(d=1\) the sum is empty. We have had no occasion to put the matrix in canonical form. [We can even dispense with factoring the polynomials](https://refactor.press/essays/the-inattentive-reader/evidence#without-factoring).

How did Gantmacher do it at the congress? I don’t know. I can tell you where to find the trick about making everybody else disappear. [On page 181 of Gantmacher](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/gantmacher1.pdf#page=96). In the book he has split up the space first. We have split up the polynomials.

I have another use for the trick.

[Luzin remarks in a footnote on page 752](https://www.mathnet.ru/php/getFT.phtml?jrnid=im&paperid=5132&what=fullt#page=18) that one can surely dispense with the excursion into projective geometry and give a purely algebraic proof of his uniqueness theorem. Nine pages later, on the way to [inequality (239)](https://www.mathnet.ru/php/getFT.phtml?jrnid=im&paperid=5132&what=fullt#page=27), he observes that certain subspaces meet two at a time only at the origin. He adds their dimensions.

I can draw three distinct lines through the origin in a plane.

The dimensions in Luzin’s argument really do add. His spaces belong to distinct roots. In a relation between vectors from them, apply the powers belonging to all the other roots. They kill the other terms and act invertibly on the one we kept. This supplies the missing reason. [The uniqueness he wanted](https://refactor.press/essays/the-inattentive-reader/evidence#three-lines-in-a-plane) comes very cheaply too.

It seems a pity to ask of a shorter argument only how much paper it saves. This one tells us where the longer argument could have used another sentence.

## Luzin’s last four pages

Having subjected Gantmacher to a rather close inquiry about four pages I thought I would try my hand at [four pages of Luzin, 1099 to 1102](https://www.mathnet.ru/php/getFT.phtml?jrnid=im&paperid=5147&what=fullt#page=35). Here are his last two examples. He attributes the first to Mandelstam and the second to Krylov.

\[
\begin{pmatrix}2&1&1\\1&2&1\\1&1&2\end{pmatrix}
\qquad
\begin{pmatrix}5&30&-48\\3&14&-24\\3&15&-25\end{pmatrix}.
\]

Luzin says the spatial picture will be the same. Subtract the identity from the first matrix. Add it to the second. Look along the rows of what remains.

In either case we have a matrix \(C=\alpha I+cuv\), where \(u\) is a column and \(v\) a row. In the first case \(\alpha=c=1\) and both vectors consist of ones. In the second,

\[
\alpha=-1,\quad c=3,\quad
u=\begin{pmatrix}2\\1\\1\end{pmatrix},\quad v=(1,5,-8).
\]

Go back to starting rows. Here is the calculation for both examples.

\[
qC=\alpha q+c(qu)v.
\]

On the plane \(qu=0\) the row is multiplied by \(\alpha\). On the line through \(v\) it is multiplied by \(\alpha+cvu\), which in both examples is \(4\alpha\). The line is outside the plane except at the origin. Every row is the sum of a row on the plane and one on the line.

Stand on either, away from the origin, and you get its root alone. Stand anywhere else and you get both roots, once each. There is no way of getting the second copy of the root belonging to the plane. You may have as many directions in the plane as you like. Multiplication by the same number will never get you off the first one you choose.

The attentive reader may find [two difficulties in checking the arithmetic](https://refactor.press/essays/the-inattentive-reader/evidence#the-last-two-examples). On page 1100 I need a third subscript where a second occurs twice. On page 1102 I need \(-29\) where I read \(29\). Both final equations come out right.

Have I saved four pages? I have saved a good deal of elimination. I have kept Luzin’s picture. I should particularly like to keep the word he puts in quotation marks on page 1099.

Keep both roots, once apiece. We have lost a copy of a root. This is the case Luzin calls “normal”.

He had already [worked out both examples in 1931](https://www.mathnet.ru/php/getFT.phtml?jrnid=im&paperid=5247&what=fullt#page=49). He could tell you then that the determinant vanished everywhere. What he tells you a year later is what you can still get out of the rows when it does.

At the beginning of this inquiry the question was how to get an equation of the full degree. At the end Luzin is at pains to explain why he has spent so much time on the cases of degeneration. In practice, he says, it is exceedingly important to reduce equations of high degree to equations of lower degree.

If I give you the cubic, you can tell me that every motion satisfies a certain differential equation of order three. For the first coordinate in Krylov’s example Luzin gets

\[
x''+5x'+4x=0.
\]

Will you insist on the third derivative? Which additional initial value do you propose to prescribe?

## Three little pages

On [3 July 1936](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=256) *Pravda* reported that the **results** of Luzin’s series, occupying 160 pages, would fit easily on three little pages. In [an account of the meeting at Moscow University](https://refactor.press/essays/the-inattentive-reader/evidence#how-many-pages) the young mathematician has done in three pages what Luzin wrote in 160.

I have found a man who can get four pages into three. On [11 July](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=137) Luzin explained to the commission what exceptional experience it had taken to condense the work of his pupil Mikhail Suslin into three pages. He was claiming the labor of writing them.

[Suslin’s note](https://archive.org/download/comptesrendusheb164acad/comptesrendusheb164acad.pdf#page=92) begins part way down page 88. On page 91 there is room for the beginning of the next paper. I see no difficulty about Luzin’s arithmetic. I am very much interested in his estimate of the labor.

I can get the results about losing roots onto considerably less paper than that. Every monic divisor of \(m\). I have room left for the proof. I have also left myself quite a number of things to explain.

[Which starts give which divisors?](https://refactor.press/essays/the-inattentive-reader/evidence#which-starts) Give me two blocks of size two at the root 2. Now break the second block into two blocks of size one. The characteristic polynomial has not changed. The minimal polynomial has not changed. My list of answers has not changed. The determinant is zero everywhere in both examples. Yet the starts giving just \(t-2\), together with the origin, have grown from a plane into a space of dimension three.

Even if I tell you the answer for **every** starting row, you cannot in general tell me the sign of Luzin’s multiplier. [Try turning a quarter turn the other way](https://refactor.press/essays/the-inattentive-reader/evidence#the-sign-of-a-turn).

I can hear the objection. If my short proof is any good, why don’t I go on a little longer and get the multiplier too?

[Here it is](https://refactor.press/essays/the-inattentive-reader/evidence#the-whole-multiplier), down to the sign and the constant in Luzin’s formula (140). I have used the elementary divisors which he was using himself. It takes surprisingly little room. I should be just as unwilling to assert that Gantmacher left it out as to tell you that I have seen it on page 47.

Luzin himself asked [whether his calculation could be considerably simplified](https://refactor.press/essays/the-inattentive-reader/evidence#what-would-go-faster). He thought the answer was no. The calculation was that of the multiplier. Have I contradicted him? Try using my formula to find the roots of an equation. Look at the first thing I ask you to give me.

There is a much better comparison to be made than the one in the newspaper. Give the two authors the same problem. Allow them the same books. Make each of them say what he is entitled to assume when he starts. Then, when they have finished, give their readers a problem neither author has worked out.

Here is one for the reader. Work in a finite field in which the characteristic polynomial splits. Write on a slip of paper the least polynomial of your starting row. Do this for every row, including zero. Shuffle the slips. I have taken away the matrix, the rows and even the information about which row gave which answer.

Can you recover the sizes of **all** the Jordan blocks?

Pick a root. Count the slips whose answers divide the first power of its factor, then the second, and so on. Include the slip marked 1 every time. We are counting the rows killed by each power. Take logarithms to the base equal to the number of elements of the field. We have the dimensions of the successive kernels. Each block at our root contributes one new dimension at each step until we have used up its size. So the increase at the fifth step, for instance, is the number of blocks of size at least five.

We can put the matrix back together up to similarity. [We can even do without the assumption about splitting](https://refactor.press/essays/the-inattentive-reader/evidence#the-shuffled-slips).

This is an old calculation about Jordan blocks. What I should like to ask the referee is how early in the course he can now set the exercise.

## The cost of a simplification

The man who has spent a year finding out where the exceptions are is an excellent person to ask whether the author of a short proof has overlooked any. He may be the only person who knows where to look.

In the case of Kats we can even read what the expert feared a misunderstanding would cost him. The precaution he took was to write an argument we can examine, then offer to withdraw it. I wish all conflicts of interest left us so much to go on.

Suppose, in another case, he looks. Suppose he finds that the young man has taken care of the lot.

Yesterday the exceptions were an excellent reason why the old paper had to be long. Today the fact that the old paper covered every one of them is an excellent reason why the new paper contains no new theorem. If he had missed a case he could have been sent away for missing it. Having missed none, he can be sent away for repeating the old result.

I can think of excellent reasons for declining a short proof. It may take a year to learn the machinery that makes it short. Luzin was quite right to ask for an accounting. But if the objection is that the author proves exactly the same theorem, I should like to know how the referee proposes to measure the saving. I had thought we should have to hold the theorem still.

It is sometimes suggested that the difficulty can be met by requiring the author to explain what his proof contributes to our understanding. I have a little difficulty about the pronoun. One of the people whose understanding of the matter has least to gain from the new proof is the man who did the work the hard way. He understood it already. He is also very likely to be the referee.

“He understood it already.” I have been a little rash. I should like to have asked Luzin about the three lines.

Ask him a different question. *What can your next student now afford to take as the starting point of his own work?* Ask him to put the two starting points down on paper. He may be able to give an admirable answer to that question too. Let somebody else decide what the difference is worth.

I know a very good way of recording a simplification in a joint paper. Put both names at the head of the paper. In the [first sentence](https://doi.org/10.4064/fm-25-1-559-560) tell us who proposed the method and who supplied the simplified presentation. The method in this instance was Pyotr Novikov’s. The simplified presentation was Nikolai Luzin’s.

That sentence was very good of them. It enables the inattentive reader to learn something about the proof which the attentive reader could never have discovered by studying it.

## Related essays

### [Which Part of It Was Service?](https://refactor.press/essays/which-part-of-it-was-service.html#a-very-consistent-recommendation)

The two letters reported by Sobolev and the single recommendation they have in common.

### [What a New Proof Makes Possible](https://refactor.press/essays/what-a-new-proof-makes-possible.html)

What is easier to do once we have the second proof?

### [What the Examiners Remembered](https://refactor.press/essays/what-the-examiners-remembered.html)

The judges of a prize discover the advantages of keeping the correspondence.
