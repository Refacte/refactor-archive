# The Day the Examiner Took the Other Chair

*Five mathematicians, one appointment and a question about twenty paths*

“Which part of the paper was yours?”

The candidate told him. He asked whether any of her collaborators would confirm it.

I should like to retain this examiner. I have another use for him on Thursday.

On Thursday he is applying for a job. He has brought along a very handsome report on a piece of collective research. The report takes some pains to explain what the youngest member of the group did. It leaves the reader in very little doubt about what was done by the group. It says that the candidate directed it.

Which part of the paper was his?

## The examination paper

I have invented the appointments. I got the examination paper by making a poor choice of example in [an essay of my own](https://refactor.press/essays/what-the-checker-can-see#two-ways-to-pair-the-paths).

Go three steps east and three north, in any order. Write 0 for east and 1 for north. Count the occasions on which a 1 precedes a 0. Count every such pair. In 001101 the first two ones each have a zero to their right. The last one has none. The score is two.

I want to pair the paths scoring two with those scoring seven. Here are the two lists in dictionary order, 0 before 1.

001101 goes with 101100.

010011 goes with 110010.

I had an uncommonly good illustration of the difference between matching up two lists and seeing why they were the same length. I could get the latter by interchanging east and north. Every one of the nine unlike pairs changes its vote. The score goes from two to seven and the first path goes to 110010. Even the answers came out different.

Look at the other answer to the first question. Read 001101 backwards.

I had managed to put a second proof in the dull column.

Read any path backwards. The unlike steps again reverse their votes. You can do this twice. You can also do it in a rectangle with *a* east steps and *b* north steps. You stay in the very same rectangle and the two scores add to *ab*. Interchanging east and north would leave you with *b* east steps.

A quick improvement to the examination suggests itself. Give the candidate all twenty paths. Insist on every score, including zero and nine. Compare every single answer with the answer given by reading backwards.

The candidate who sorted the lists gets full marks.

## The first bad rectangle

How long can the examiner get away with this?

For each score, put the words in dictionary order. Pair them, in order, with the words of complementary score. The proof by reversal entitles us to do this. The two rules give identical answers on every path precisely when **the shorter side is at most two, or the rectangle is the three-by-three square**.

Here is a way to settle the whole question. Within a list of a given score, does reading backwards preserve dictionary order? If so, the first word goes to the first word of the other list, the second to the second, and so on. One inversion of order suffices to convict the examiner.

With at most one 1 there is at most one word of a given score. With two, the score fixes the sum of their positions. In a word of length n with the ones at i and j, counting from 1 with i less than j, the score is 2n − i − j − 1. Bring the first 1 forward and the second must move back by the same amount. Read from either end and you meet a 1 sooner. So the same word comes later in dictionary order from either end. Exchanging the names of the two letters reverses both orders and gives the result for two zeros as well.

On the three-by-three square the lists for zero and one are singletons. We did two. For three the list is 001110, 010101, 100011. For four it is 010110, 011001, 100101. Read the words in each list backwards, leaving them in their places. They are still in order. That does the other scores too, since reversal undoes itself.

Now allow a fourth zero. Try 0110001 and 1000110. They both score six out of twelve. Reading backwards interchanges them. Matching the list with itself leaves every word where it is.

Prepend as many zeros and append as many ones as you please to both examples. The two scores remain equal. The orders still disagree, since the extra letters are common at either end. Exchange the letters to cover the other orientation. We are through.

If the examiner insists on a square, try 00111001. It comes second among the words scoring six on the four-by-four square. Its partner by rank is 01110010. Its reverse, 10011100, comes third among the words scoring ten. Both answers are right. Sixteen of the seventy paths distinguish the procedures. [Here is a short enumeration](https://refactor.press/assets/essays/other-chair/mathematical-checks.zip).

There is a perversity about the first bad rectangle. The student who tries the one score for which the pairing problem is easiest, the score that can be paired with itself by doing absolutely nothing, exposes the defect in the examination.

## The appointments committee

Five people apply for one job. The first made the table. The second saw reversal. The third proved the result about all rectangles. The fourth found the seven-letter example. The fifth put it into the examination.

I have already done the fifth a considerable injustice. What did she put in?

Suppose the instructions call for a bijection and she rejects a program for returning 01110010. I would keep her away from my examination. Suppose the instructions call for the reverse and she accepts the program after testing it on every path in the original square. I would ask what she had learned from the fourth applicant.

Here is what she actually did. She took a report announcing that a machine had rediscovered a proof. “All twenty answers prove that the machine used reversal.” She gave the authors a program that passed every one of their tests by looking up ranks and made them withdraw the sentence. She left in the sentence announcing a correct answer. She also struck out a sentence of mine. I had inferred from a table that the machine had used a table.

One of the authors might have had excellent reasons for thinking the machine more likely to have used reversal. Which of the twenty answers improved the odds of reversal against matching by rank?

Run the amended test and get the reverse every time. Has the machine discovered reversal? I can put all seventy answers in a file. Give me the rest of your finite examination and a little time alone with it. Alternatively I can compute the function you had in mind by a quite different argument. You are going to have to decide whether you want the answers, a proof the rule works, or some evidence of how the rule came to be used.

I would interview the fifth for a job designing examinations. For a post whose principal business is proving structural theorems I would take a very serious interest in the third. If the fourth merely sent in the two words after the third had published the classification, the fourth might lose quite fairly. That would still be true if the fourth had no academic position and the third had three.

Now give the fourth her date back. She sent the two words on Monday. The proof for arbitrarily large rectangles arrived on Tuesday. Ask the third how he found it.

“I put some zeros at the front of her example and some ones at the back.”

A very short answer. Would you rather he had given a longer one?

## Thursday

Our examiner is the third applicant. The fourth is the woman he examined on Monday morning for a quite different appointment. She says she also sent him the instruction about the zeros and ones.

He remembers the example. He remembers thinking of the extension on the train. His letter writer, a very distinguished mathematician, remembers him explaining the whole proof beautifully at dinner.

I believe all three accounts are quite possible. The train left at four. Look for the letter.

Suppose her dated message contains the two words, the instruction and the observation about the two orders. Suppose it was delivered at noon. It settles a question about her mathematics even if he never opened it. A reply at one thanking her for the extension would settle whether he knew her argument before he got on the train. The dinner guest can still be an excellent witness to the quality of the explanation at dinner.

Change the evidence. Her letter contains just the two words. His notebook contains the extension, dated the previous week and deposited then with a collaborator. I would give him the extension. I would ask her the next question on the examination. She might be better at answering it than he is.

I should also like to know what he was reading the week he made the entry. A notebook can give us an excellent date for the day its owner learned a proof.

And the first applicant? On Saturday she sends us her program. It reads each word backwards. Her paper gave only the table. We had given the second applicant credit for seeing the idea in it. We must now allow for the possibility that two mathematicians saw it. I should be very interested in the date of the program. I shouldn’t be in the least interested in which of the two could get the better dinner guest.

There is a temptation at this point to demand a receipt for every conversation mathematicians have with one another. Imagine the first year of graduate school under this arrangement. Imagine the last year of a very good collaboration. I should prefer to give Thursday’s candidate exactly the latitude he allowed on Monday. Ask the other mathematicians. Let them disagree. Leave a question open if the evidence runs out. If a response in confidence suffices for the director, let it suffice for the student. If neither can get a letter, give both a fresh problem. Doing well today can establish a claim on a job without settling a quarrel about last Tuesday.

Suppose the director asked her to find a second procedure that would pass every test of the first. I hope they have put that question in his letter. There is room for the question in his and the answer in hers.

What I object to is the remarkable capacity of the word *directed* to supply the missing pages of a laboratory notebook.

## One more vacancy

The chairman has a much better answer to [my complaint about changing the examination](https://refactor.press/essays/only-a-proxy) than any I have given him so far.

“We always wanted understanding. Producing a new theorem was once rather expensive evidence of it. Yesterday you showed me how to pass my examination without knowing what I wanted to find out. What on earth did you expect me to do this morning?”

Change it, of course. Now tell me how you filled the vacancy in the group that designs the examinations.

Suppose the group’s report asks for another five years of public support. The first page tells how a dangerous error in the assessment of mathematical discovery was caught. The example is there. So is the cost of announcing the wrong result. The authority to run the next examination is sought on the strength of having known how to correct the last one.

The grant comes through. Our fifth applicant applies for the new post. In the discussion of her file a member asks whether she has any original results. The chairman explains that finding a defect in somebody else’s test is a valuable service to the community.

The vacancy is for someone to devise tests of mathematical discovery. Here is the first page of the application for the grant.

> We discovered that a program using ranks could pass every test we had devised for the rediscovery of reversal.

Here is the letter of recommendation for the woman who thought of the program, wrote it and showed the chairman what followed.

> She was of considerable assistance in checking the examples.

Put the two documents beside one another. Who wrote the first page? The chairman did. He wrote the letter too.

Try an economy in the preparation of letters of recommendation. Copy the sentence out of the application. Change *we discovered* to *she discovered*. Does the chairman wish to make a further amendment?

There is an entirely respectable reason to appoint somebody else. The next examination may require mathematics she cannot do. Let the chairman name it. There is also a very cheap way to get the benefit of a change of standards. The institution puts her discovery in its research proposal and her service in her letter of recommendation.

To distinguish these possibilities I should like to see the file travel a little farther than a prize citation. Show me the original claim, the objection, the revised claim and, with the people’s consent, the account of the work that reached an appointments committee. A committee that gave her the job because of what she found would supply a particularly interesting last page. It would tell the next student what work she could afford to do.

I have [some real documents to put beside my invented ones](https://refactor.press/essays/which-part-of-it-was-service). In one case the college committee voted ten to two in favor of the candidate. I still wanted to know what it had done with his work.

In the meantime I have a suggestion for the chairman writing on the fifth applicant’s behalf. He has an unusually good opportunity to explain exactly what the woman did.

He has already written it once. It got him the grant.

## Related essays

### [Which Part of It Was Service?](https://refactor.press/essays/which-part-of-it-was-service.html)

A grant, a referee and a tenure file. What the documents actually say about the work.

### [What the checker can see](https://refactor.press/essays/what-the-checker-can-see.html)

The original table and two ways of explaining a path.

### [Only a Proxy](https://refactor.press/essays/only-a-proxy.html)

When the standard changes, who pays for the old one?

### [Who Gets the Half Hour?](https://refactor.press/essays/who-gets-the-half-hour.html)

How long does the committee have to find out?
