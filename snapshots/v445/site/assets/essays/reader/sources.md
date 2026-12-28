# The preceding article and the missing one

*The correspondence, two readings of a matrix and the search for Gantmacher’s manuscript. Companion to [The Inattentive Reader](https://refactor.press/essays/the-inattentive-reader).*

## The preceding article

**The article by Kats is in print. Turn to pp. 267–269.** Luzin’s reply immediately precedes it, on pp. 260–266. The letter explaining his two objects is on pp. 237–238. All three texts appear in N. S. Ermolaeva’s edition of the correspondence of N. N. Luzin and A. N. Krylov, *Историко-математические исследования*, 31 (Moscow, Nauka, 1989), pp. 203–272. See also her introduction, especially p. 200.

[Read the volume online](https://djvu.online/file/nBv8b4tUpQOiH) · [Download the DjVu](https://pyrkov-professor.ru/Portals/0/Mediateka/IMI/istorikomatematicheskie_issledovaniya_1989_no31.djvu) · [Series index](https://pyrkov-professor.ru/default.aspx?ArticleId=70&tabid=195). In the scan, add one to the printed page number. Use the page images for the mathematics. Optical character recognition is particularly unreliable here.

### Who wrote to whom

Read letters 16–18, pp. 236–238. The editor assigns the undated note to early 1932. On 27 April 1932 Luzin apologizes for the delay. On 10 January 1933 he sends the accompanying note and proposes that it be left out if Kats would be offended. His phrase on p. 238 is **«защитить себя в глазах невнимательного читателя»**. The imagined complaint that follows it is Luzin’s own composition. Nobody has to have made it. He also tells Krylov that he has raised a question of uniqueness and distinguishes his intuition about it from a solution.

[The departmental history at the Polytechnic](https://mc.spbstu.ru/istoriya_kafedry_v_licah/) and p. 236 n. 2 identify A. M. Kats (Кац, also Katz) as Arnold Moiseevich Kats, 1909–1953. For the article see *Алгебраическое преобразование «векового уравнения» в форму, предложенную А. Н. Крыловым*. It ends with his name and the date 31.XII.31. His covering letter asks Krylov to consider the derivation and give his opinion, according to the editor. A decision by a journal in the 1930s is a separate matter. I have no such decision.

### Two collections

In the Leningrad Branch of the Academy Archive, **759/4/37** is the reference for Luzin’s letters and enclosure. For Kats use **759/3/109**, leaf 1 for the letter, leaves 2–3 for the manuscript. Compare p. 203, p. 236 n. 2, p. 266 n. 1 and p. 272, reference 22. These are edited transcriptions. The editor describes the treatment of spelling and slips on p. 203. See the [Krylov collection](https://aran.kaisa.ru/object/438413463).

The Moscow catalogue separately lists [a letter and manuscript, 606/3/25](https://isaran.ru/delo/56610/), six leaves, and [Luzin’s remarks, 606/1/318](https://isaran.ru/delo/56571/), five leaves. The second entry carries the supplied date [1931]. It would be useful to collate the texts before identifying those remarks with the enclosure dated 1933. Neither of these hits for the right subject is a hit for Gantmacher.

## Two difficulties in the printing

**The condition.** On p. 236 Luzin explicitly reads Kats’s (2) as D ≠ 0. See also p. 265. In the 1989 printing on p. 268 the determinant in (2) appears to duplicate the one in (3), spectral parameter and all, and ends with an equality to zero. The reconstruction in the essay uses Kats’s (4), (7) and (11) on pp. 267 and 269 for the rows of the multiplier, Luzin’s account of the condition and the worked example. Kats writes the parameter as the square of a letter. I call the square t. On p. 269 he describes the equations as equivalent. The determinant identity alone would give no such assurance at D = 0.

**The entry.** The lower left entry on p. 265 reads −1. With every other entry as printed, put x in its place. The characteristic polynomial is (t − 6)((t − 3)² + x + 1). The first component of (1,1,1)A is 2 + x. Either the three stated roots or the zero in that component in the footnote forces x = −2. The [1932 system of differential equations, p. 1093](https://www.mathnet.ru/php/getFT.phtml?jrnid=im&paperid=5147&what=fullt#page=29), supplies it independently. Use the differential equations themselves. There is a mark in the determinant printed below them whose history I do not know.

- With −1, the last row of K for the first coordinate is (9,6,−6). For the sum of the coordinates the next two rows are (1,8,4) and (−9,49,23). The determinants are 0 and 50.
- With −2, the corresponding rows are (10,6,−6), (0,8,4) and (−16,48,24). The determinants are 0 and 64. These are the arrays of p. 265. Compare [pp. 1094–1096](https://www.mathnet.ru/php/getFT.phtml?jrnid=im&paperid=5147&what=fullt#page=30).

The discrepancy is real. Where it entered the record is an open question. The first row misses the root 6 in both readings.

## Three planes

Let the columns of P be (1,0,1), (1,1,0) and (0,1,1), written vertically. For the −2 matrix they are right eigenvectors for 2, 4 and 6. Multiply K on the right by P. The column for 2 becomes (1,2,4) multiplied by a + c. The other two become (1,4,16) multiplied by a + b and (1,6,36) multiplied by b + c. The Vandermonde determinant is 16 and det P = 2. This gives the coefficient 8 in the essay.

For a polynomial p, the three entries of q p(A)P are (a + c)p(2), (a + b)p(4) and (b + c)p(6). Thus the first relation has exactly the roots whose coefficients survive. The three planes are already in [Luzin, pp. 1095–1096](https://www.mathnet.ru/php/getFT.phtml?jrnid=im&paperid=5147&what=fullt#page=31). He even chooses (1,1,−1) to lose two roots at once. Try it. Only four survives.

### How special is the first coordinate?

Very special if the coordinates are fixed. Quite general if one is free to choose them. Complete any nonzero row q to an invertible matrix S having q for first row. Put B = SAS⁻¹. The first row of Bʲ is qAʲS⁻¹. Thus the Krylov matrix for the first coordinate of B is the Krylov matrix for q and A multiplied on the right by S⁻¹. Both succeed or both fail. See the change of coordinates at the top of Luzin’s p. 1093. This explains how little it costs to *allow* a different starting row. It does nothing to *find* a good one.

Read [Luzin 1931, pp. 925–928, (57) through (64)](https://www.mathnet.ru/php/getFT.phtml?jrnid=im&paperid=5247&what=fullt#page=23), beside Kats. Luzin borders a determinant and carries out the successive row additions in order n + 1. Kats can stay in order n. Compare Luzin’s distinction between the formal argument and the work of investigating the multiplier on pp. 262–264 of the 1989 volume. On p. 266 he expressly answers his two objections by recognizing a particular case of (57). The question whether every substantially different way of moving the unknown has been excluded is much larger.

## Page 48

**Gantmacher’s own reference reaches further than the page counts.** It connects a theorem on the cases of failure with the last page of a particular publication. It supplies no title for the submission to the journal.

**Ф. Р. Гантмахер. «К алгебраическому анализу метода акад. А. Н. Крылова преобразования векового уравнения».** An English rendering is *On the algebraic analysis of Academician A. N. Krylov’s method for transforming the secular equation*.

The Second All-Union Mathematical Congress met in Leningrad on 24–30 June **1934**. Volume II, *Секционные доклады*, appeared in **1936**. The contribution occupies pp. **45–48**. The [obituary’s coauthors](https://www.mathnet.ru/rus/rm6001) include Lyusternik, Pontryagin and Sobolev. Their bibliography identifies a publication. It offers no fresh testimony about what was in the letters. The dates are easily confused since [the bibliography in Gantmacher’s obituary, p. 155, item 4](https://www.mathnet.ru/php/getFT.phtml?jrnid=rm&paperid=6001&what=fullt#page=7), files the work under the congress year. Compare the [Russian State Library record](https://search.rsl.ru/ru/record/01005138984), the [1952 survey, item 17 on p. 30](https://www.mathnet.ru/php/getFT.phtml?jrnid=rm&paperid=8301&what=fullt#page=14) and the [1948 Soviet mathematical bibliography](https://djvu.online/file/D5I8vazgC67o5).

I found [a record of a digitized volume](https://gpntb.dlibrary.org/ru/nodes/4209-trudy-vtorogo-vsesoyuznogo-matematicheskogo-sezda-t-2-sektsionnye-doklady-m-1936) and [a second entry](https://gpntb.dlibrary.org/ru/nodes/3770-trudy-vtorogo-vsesoyuznogo-matematicheskogo-sezda-t-2-sektsionnye-doklady-m-l-1936) for the same library resource, **ГПНТБ России, Resource-4496**. Its old document resolver did not resolve during this investigation. The Russian State Library lists copies **FB W 6/242**, **FB W 349/33**, **FB W 6/257**. I could not inspect the actual four pages. A copy request should include the final line of the contribution, its headings, notes and contents entry, where another publication or a destination might be specified.

The [contemporary review, *Успехи математических наук* 1936, no. 2, p. 302](https://www.mathnet.ru/php/getFT.phtml?jrnid=rm&paperid=9159&what=fullt), says volume II mixed full presentations and summaries of already published work with publication references. The [1999 annotations, pp. 217–218](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=218), describe contributions of the expanded-abstract type. The review prevents treating that description as a rule for every article. A. M. Danilevsky even describes Gantmacher’s treatment as exhaustive in [*Sbornik* itself, 1937, p. 169 n. 4](https://www.mathnet.ru/php/getFT.phtml?jrnid=sm&paperid=5564&what=fullt#page=1). His article was [received 3 May 1935](https://www.mathnet.ru/php/getFT.phtml?jrnid=sm&paperid=5564&what=fullt#page=3). Its receipt date cannot date the footnote.

Two checks on mistaken identity matter. Gantmacher’s publication on Krull’s elementary divisors is a separate item in both his bibliography and his book. And a [1935 *Sbornik* article by Gantmacher and Krein](https://www.mathnet.ru/rus/sm6427) concerns determinants and Kellogg kernels. The journal did publish other work bearing his name. A report on a paper signed by Gantmacher in this period must be checked for the coauthor and the actual subject.

In [*Теория матриц*, chapter VII, §8, p. 194, n. 1, reference 81б](https://djvu.online/file/9RBsN3mYxlxaq), Gantmacher points to **p. 48** for a result about the choice of the initial vector. In the English edition, compare [p. 208, n. 22](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/gantmacher1.pdf#page=110) with [p. 356, item 168](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/gantmacher1.pdf#page=184). [Page 203, nn. 16–17](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/gantmacher1.pdf#page=107) gives the context for the algebraic treatments. The two editions transmit the same author’s testimony. For the date of Krylov’s work use the 1931 journal record. The date 1937 in the running text on English p. 203 and Russian p. 190 is erroneous.

Jörg Liesen and Zdeněk Strakoš describe going back to the original in the [preface to *Krylov Subspace Methods*, p. viii](https://api.pageplace.de/preview/DT0400.9780191630323_A23590086/preview-9780191630323_A23590086.pdf#page=9). Read [§2.2, p. 19 and n. 1](https://api.pageplace.de/preview/DT0400.9780191630323_A23590086/preview-9780191630323_A23590086.pdf#page=36). They trace the terminology of the vector’s minimal polynomial and its degree, the grade, to the congress paper. The page reference for the divisor result comes from Gantmacher himself. I make no claim for the form of the proof he gave there.

### Six divisors

Take a two by two Jordan block with 2 on the diagonal and 1 above it. Adjoin scalar blocks 2 and 3. On a column (a,b,c,d), the operator acts by (2a + b, 2b, 2c, 3d). The characteristic polynomial is (t − 2)³(t − 3). The minimal polynomial is (t − 2)²(t − 3).

In the least polynomial of the vector, the exponent of t − 2 is two if b is nonzero, one if b is zero but a or c is nonzero, and zero otherwise. The exponent of t − 3 is one precisely when d is nonzero. All six choices occur. The divisor argument in the essay works over any field. In the last invariant factor block the successive vectors generated by the first basis vector form a basis of that block, and the first relation is its defining monic polynomial. The other invariant factors divide it. This is why one can realize the minimal polynomial without a cyclic vector for the whole space.

[Download both checks and their results](https://refactor.press/assets/essays/reader/verification.zip). They use integer and rational arithmetic. One checks the two printed examples and the three planes. The other tests all 625 integer vectors with coordinates between −2 and 2 against all six divisors and an independent rank calculation. The proof for arbitrary vectors is in [the essay](https://refactor.press/essays/the-inattentive-reader#the-last-page).

### Whose theorem?

Now compare [Luzin, 1932, part III, theorem IV‴, pp. 1080–1081](https://www.mathnet.ru/php/getFT.phtml?jrnid=im&paperid=5147&what=fullt#page=16). In the case in which the determinant of the Krylov columns vanishes identically, he obtains prescribed selections of roots with multiplicities up to the largest elementary-divisor exponents. Over a splitting field this is the realizability direction for nonconstant monic divisors of m. His argument at that point assumes an invertible operator. He discusses the extension in [§23 and on p. 1092](https://www.mathnet.ru/php/getFT.phtml?jrnid=im&paperid=5147&what=fullt#page=28).

Luzin explicitly leaves open whether larger multiplicities can occur. I. N. Khlodovskii [restates that question in 1933](https://www.mathnet.ru/php/getFT.phtml?jrnid=im&paperid=5057&what=fullt#page=1) and answers it negatively in [theorem IV, p. 1102](https://www.mathnet.ru/php/getFT.phtml?jrnid=im&paperid=5057&what=fullt#page=26). This chronology matters for any priority claim.

The match goes beyond a shared topic. A central result on the exceptional cases, which one might suspect a short paper of evading, is exactly what Gantmacher later referred readers to his last page for. That supports substantial overlap. It cannot show that he covered the whole geometry in Luzin’s series, used the proof above, or submitted the same wording to either journal.

The [1952 survey, p. 29](https://www.mathnet.ru/php/getFT.phtml?jrnid=rm&paperid=8301&what=fullt#page=13), helps distinguish the two directions. It also credits the scope of Luzin’s geometrical analysis. A classification in terms of the roots can be excellent mathematics while leaving a numerical analyst who needs to find the roots with a great deal to do. See [Danilevsky’s opening page](https://www.mathnet.ru/php/getFT.phtml?jrnid=sm&paperid=5564&what=fullt#page=1), especially the difference between the question in the body of the text and the compliment in note 4.

## The letters about Gantmacher

The place to begin is [printed p. 185 of the Russian documentary edition](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=186), edited by S. S. Demidov and B. V. Levshin, St Petersburg, 1999. On 13 July 1936 Lazar Lyusternik asks Luzin about an adverse report attributed to Luzin by Gantmacher. Where a title should appear the edition prints **«…»**. The [editor’s note 24 on p. 241](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=242) explicitly says the work is difficult to identify.

This is a real gap in the record. In [her account of the typescript, p. 211](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=212), N. S. Ermolaeva explains that commission members filled some missing titles in after transcription, sometimes imperfectly. Others remained blank. We cannot assume a title was deliberately suppressed, that Lyusternik failed to say it, or that the original leaf necessarily contains one.

**Luzin himself gives us a way to test the identification.** He regards the work as secondary, considers *Matematicheskii Sbornik* a journal of a different order, and says he favored publishing the paper in full in *Izvestiya*. He gives a reason. He and Krylov had published there, and he wanted the work together. That detail checks out on the very problem at issue. See [Krylov’s original paper, 1931, no. 4, pp. 491–539](https://www.mathnet.ru/rus/im5215), and [Luzin’s treatment, no. 7, pp. 903–958](https://www.mathnet.ru/rus/im5247). On [p. 191](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=192) he expressly acknowledges that Gantmacher did the work on Krylov’s problem much more simply. He contrasts the symbolic methods Gantmacher used with his own deliberate adherence to Krylov’s elementary manner of exposition. The two passages occur in the same hearing, several pages apart. He never identifies the title in the first by pointing to the second.

On [15 July, p. 208](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=209), Sergei Sobolev describes two letters about one article. In the account given to Gantmacher, the journal was beneath the work. In the account given to the journal, the work was beneath the journal. Sobolev expressly withdraws the exact disparaging adjective he had just used about the journal. Krylov restates the distinction. Bernstein’s general assent comes as the speakers return to the wording of the draft. Neither says he examined both letters. The exchange followed a discussion of how to document the charges. The page supplies no exhibit numbers, dates or facsimiles.

There are two particularly easy errors to make. Luzin answered the question about the adverse report two days before that discussion. His answer cannot be represented as a confession to sending the flattering letter. And the order in which Sobolev tells the story cannot date either document. [Yury Neretin, §8.16, pp. 125–127](https://www.mat.univie.ac.at/~neretin/misc/luzin/luz-bolvanka.pdf#page=125), finds the testimony credible. His suggestion that the letters were probably still available in 1936 remains an inference.

### The second journal

A. K. Sushkevich’s *Основы высшей алгебры*, third edition, has a section on the transformation of Krylov and Luzin. It credits the Odessa mathematician Gantmacher with a substantial simplification of Luzin’s investigations. Then comes this [footnote, §171, digital p. 313, n. 85](https://sheba.spb.ru/vuz/osnovy-valgebry-1937.pdf#page=313).

> Работа Гантмахера печатается в «Известиях Академии наук СССР».

In English, Gantmacher’s paper is in press in *Izvestiya* of the USSR Academy of Sciences.

That footnote joins two facts which would otherwise be much easier to separate. It names the specific mathematics in the body of the text and the venue named by Luzin in the note. The textbook is a source outside the commission record. We do not know where Sushkevich got his information. The [preface](https://sheba.spb.ru/vuz/osnovy-valgebry-1937.pdf#page=5) is dated 30 September 1935. The [colophon](https://sheba.spb.ru/vuz/osnovy-valgebry-1937.pdf#page=468) records production on 28 January 1937 and approval for printing on 26 May 1937. The available copy is a digital retypesetting. The date of the preface cannot establish when that note was written.

The [1936 account of the Moscow University meeting](https://www.mat.univie.ac.at/~neretin/misc/luzin/sobranie.html) attributes the connection between the short solution and the refusal to Lev Pontryagin. It says the attempt to publish in *Izvestiya* failed too. Pavel Aleksandrov objected to sending the work to Luzin for review. See the [reprint on pp. 274–275](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=274). This is an unsigned report of speeches during a campaign against Luzin. Pontryagin’s [later recollection of his speech, near note 25](https://ega-math.narod.ru/LSP/ch2.htm), describes his attack on deference to authority. It does not authenticate either letter.

Both accounts make sense if publication was expected and fell through. A stale bibliographical prediction would also fit. The footnote alone establishes neither acceptance nor delivery of a manuscript to *Izvestiya*. In [Math-Net’s journal archive](https://www.mathnet.ru/php/archive.phtml?jrnid=im&option_lang=rus&wshow=contents) the sequence jumps from 1935 to 1937. A check of the indexed issues for 1932–35 and 1937 found no Gantmacher paper on Krylov in that run. The search would miss an unindexed acknowledgment, just such a notice as the Moscow account appears to allege.

The prediction of publication makes Luzin’s defense of a genuine alternative venue more credible. It also makes it much more worthwhile to look for the actual manuscript among the second journal’s unpublished submissions.

### A very short paper with two names

In [*Fundamenta Mathematicae* 25 (1935), pp. 559–560](https://doi.org/10.4064/fm-25-1-559-560), N. Lusin and P. Novikoff begin by assigning the method to Novikoff and the simplified presentation to Lusin. Compare [the account read on 9 July, p. 110, item III](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=111), and [p. 222 n. 5](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=223). Item IV raises a dispute about a different, Paris publication. See [Luzin’s answer, pp. 135–136](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=136). The joint paper gives us a particularly economical way to state the division of labor in that instance. It creates no obligation to put the author of an independent later proof on the original paper.

On [11 July, p. 136](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=137), speaking of Suslin’s work, Luzin makes the case for the experience it takes to compress a great deal of mathematics into three pages. He is claiming the labor of drafting. Three is his figure. [The printed note](https://refactor.press/essays/the-thirty-six) occupies four pages. On [pp. 144–145](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=145) he defends the length of first treatments and insists on his priority for a theorem without saying which one. I would not supply the name of a theorem for him.

## The missing packet

The [3 July 1936 *Pravda*, p. 2](https://pravda36.wordpress.com/wp-content/uploads/2018/08/pravda-1936-181.pdf#page=2) had already circulated the story of 160 pages reduced to three. The recurrence of that comparison in the hearings has limited independent force. A [contemporary report from the Mathematical Institute, reprinted p. 259](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=259), includes Gantmacher among the speakers in early July. It gives no text of his intervention.

On [9 July, p. 111](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=112), N. P. Gorbunov refers to a packet of documents from mathematicians and includes Gantmacher among the names. [On the next page](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=113) Lyusternik speaks of a three-page treatment received by Luzin. Otto Schmidt immediately says he too wrote a three-page treatment and left it unpublished. A length alone will not identify a manuscript.

The decisive source note is [p. 228, nn. 76 and 78](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=229). The editors explicitly say they did not have the material Gorbunov presented. Two notes later they identify the three-page result mentioned on 9 July as Gantmacher’s. Those editors still declined to fill in the title in the exchange of 13 July. The distinction between recognizing the result and identifying the submitted work is already present in the apparatus.

The packet could have included a signed statement, a quotation or a copy. The reference to a name proves none of those. The edition’s [Appendix XXII](http://theor.jinr.ru/~kuzemsky/delo-luzina.pdf#page=294) concerns transmission of the decision. It does not establish that the packet was sent with it. The surviving trail permits neither an assertion that the letters were destroyed nor one that both were produced in evidence.

### What would settle it

**What would settle the matter?** A dated *Sbornik* report naming the paper or unmistakably describing its results would identify the submission far more securely. A second copy with matching registration details could establish a transfer. Matching the actual text to the congress contribution would require comparing the statements, notation, sequence of proof and revisions. The allegation of two incompatible judgments still requires the author’s letter or comparably direct evidence of its contents. A short proof, a professional interest and a subsequent change of venue cannot do that work on their own.

## The archive search

In the Russian references, **ф.** identifies a collection, **оп.** its inventory, **д.** a file, and **л.** a leaf. An inventory image shows a description. It does not show every item in a file. All references below are to the Moscow Archive of the Russian Academy of Sciences unless otherwise specified.

### The two journals

- [503/1/3, scan 2](https://isaran.ru/opis/preview2/771359/) *Izvestiya*, unpublished manuscripts, 1934–40, volume II, Г–К, classification 673. Search Гантмахер. Check title, first and last leaves, annotations, receipt stamp, covering letter and evidence of return.

- [503/1/6 and 1](https://isaran.ru/opis/1372/) Abstracts of submitted articles and reports respectively, 1934–40. Look for a matching docket number and any reference to a previous submission. Check 6 even if the manuscript was returned.

- [486/1/6 and 3, scan 2](https://isaran.ru/opis/preview2/769444/) *Sbornik* reports, 8 January–26 December 1935 and 8 January–16 June 1934. Check under both the author and the referee. The 1934 file’s last listed date precedes the congress by eight days. Do not assume that it covers the second half of 1934.

- [486/1/9, scan 3](https://isaran.ru/opis/preview2/765411/) and [486/1/2](https://isaran.ru/opis/preview2/769444/) Reports dated 2 January–7 December 1936 and 6 March–16 June 1933. Start with the pre-hearing portion of 1936. Check 1933 if the early submission hypothesis survives. A report could have preceded the talk.

The [*Izvestiya* collection](https://isaran.ru/funds/169/) begins in 1934 even though the separate mathematical series began in 1937. Its minutes start only in October 1937. The [*Sbornik* collection](https://isaran.ru/funds/153/) has 25 files across the period. In neither inventory did I find a named entry confirming the document. The 1935 *Sbornik* file is a search priority because it offers much more date coverage than 1934. The submission year remains unknown.

### The missing packet and the congress

- **606/2/29** contains [85 leaves of commission materials](https://isaran.ru/delo/55284/), including statements and correspondence. **606/2/33** contains [Gorbunov’s 38 leaves of working notes, 7–11 July](https://isaran.ru/delo/55290/). Request enclosures and internal lists. [606/2/32](https://isaran.ru/delo/55289/) is the transcript to check for any marginal insertion on 13 July. The editors used parts of this collection, so calling file 29 the lost packet would go beyond the evidence.
- **383/1/38а** appears in a [handwritten addition, image 14](https://isaran.ru/opis/preview2/780199/), following the [cross-reference on image 13](https://isaran.ru/opis/preview2/779349/). The 118 leaves cover local committee and staff meetings and supporting materials. Ask whether a record of the early July meeting survives with Gantmacher’s own account. **462/1(1936)/20** covers [Academy division publications and reactions to the *Pravda* article](https://isaran.ru/opis/preview2/776174/). It is a weaker lead.
- **383/1/12** lists [228 leaves of abstracts submitted for the 1934 congress](https://isaran.ru/opis/preview2/779600/). Adjacent files 11 and 13 contain the program and other records, and a stenographic report. [File 14](https://isaran.ru/opis/preview2/775366/) contains the minutes. Any Gantmacher entry would establish a text or a title in June 1934, two years before the printed volume. Check the [full inventory viewer](https://isaran.ru/bookreader/opis/684/) for the later leaves.

### Where a letter to the author might survive

An editorial report might survive in the journal’s files. A private reassurance sent to an author has a different history. A commission enclosure, the recipient’s papers, or the sender’s retained copy may be its only trace.

The searches covered all 792 file descriptions in [Luzin’s three inventories](https://isaran.ru/funds/260/) and 1,439 in [Schmidt’s three inventories](https://isaran.ru/funds/163/). No item-level identification of either letter emerged. Two apparent hits in Luzin’s collection concern a different dispute over automatic regulators, [606/1/326](https://isaran.ru/delo/56576/) and [606/3/82](https://isaran.ru/delo/56668/). The [14 leaves in 606/2/66](https://isaran.ru/delo/55220/) include correspondence with the editors of *Izvestiya* and other publications. [606/2/38](https://isaran.ru/delo/55299/) is an eleven-leaf draft explanation by Luzin in July 1936.

[Schmidt’s 496/3/227](https://isaran.ru/delo/125577/) lists five letters from Luzin between 1926 and 1949. [496/3/107](https://isaran.ru/delo/125455/) includes a letter attributed to editorial secretary A. F. Bermant on 5 February 1935. The subjects require inspection. The [inventory cross-reference under Gantmacher](https://isaran.ru/opis/1034/?t1_per_page=400) leads to a 1940 item.

Gantmacher’s [autobiographical account, pp. 56–57](https://mfti-biology.com/docs/OniSozdavaliFiztech_Karlov.pdf#page=57), places him in Odessa until November 1934 and in Moscow for doctoral work in December. Search both addresses. His [Academy personnel entry, 411/21/197](https://isaran.ru/opis/preview2/777164/), covers later employment, 1938–43. A list of works there could supply a title. I found no publicly searchable comprehensive recipient-side correspondence collection. The [St Petersburg catalogue](https://aran.kaisa.ru/) did not return the sought item under the surname or its Russian inflections.

See also [the two letters and the editorial affiliations](https://refactor.press/essays/which-part-of-it-was-service/evidence#the-two-letters). The references to archive inventories are finding aids. The page references in the essays are to printed editions. Where a PDF opens a page early or late, use the printed number.
