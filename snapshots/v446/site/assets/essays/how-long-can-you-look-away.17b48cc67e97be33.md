# How Long Can You Look Away?

*What an assistant must do before it can promise you an uninterrupted morning*

My opponent’s order to move his transport reached the game in time to be accepted. One frame later the transport was destroyed.

I can follow the sequence in a reconstruction of a game of *StarCraft: Brood War*. I ordered eight of my Dragoons to fire on the transport. Twelve frames later my opponent selected it. Three frames after that, the game accepted his order. When the transport died, its coordinates had yet to change.[1]

Elsewhere in the same game I was relying on my own ability to intervene. I had left two ships at home that could freeze an incoming transport in midair. In [an earlier essay](https://refactor.press/essays/what-is-an-unplayed-move-worth) I asked what that option was worth. I had assumed I would notice the transport, get back in time, select a ship and cast the spell. Meanwhile I was directing an attack at the other end of the map.

I had also built rows of cannons. I have come to appreciate a small courtesy of the cannon. It opens fire without consulting me.

## I have another proof to do

Suppose I give an AI a calculation at nine in the morning. I’d like to wait until noon to tell it which case I need. Until then I have a proof to work on.

“I’ll let you know if I need anything.”

I leave the window open.

Suppose the assistant asks me nothing all morning. Suppose also that I spend those three hours clearing up correspondence. I can put down a letter halfway through a sentence. Halfway through a proof, I might need the better part of an hour just to find out what I had been thinking.

How much time did I get back?

Researchers studying human supervision of robots have measured how long a machine can be left unattended. In one series of experiments they took control away from the operator for specified intervals and supplied other work. On a physical robot, a list of waypoints let the machine carry on longer. Under close supervision, giving it individual turns could yield higher peak performance.[2]

I want to know what work would entitle my assistant to say at nine, **“You can close the window until noon.”**

An idle machine can give me three hours of peace. I’ll also require it to deliver the answer on time.

## The first two hours

Imagine 31 calculations, each taking an hour. One worker does them one at a time. For now, we make appointments on the hour and the worker does whole calculations.

I will ask for one of 31 sums. Each requires 15 of the calculations. Think of each calculation as retrieving an integer from a slow instrument. The integers can vary independently. Omit a required reading and the answer might change. Recording the results, adding them and communicating take no time.

The worker has all 31 formulas from the start and may choose any order for the calculations. Nothing the instruments report tells it which sum I’ll request. Once I name the sum, the worker does exactly the remaining calculations it needs. The answer is due 17 hours after we start.

I can certainly go away for two hours. Even if the worker does nothing, it still has time to do all 15 calculations when I return.

I want a third hour.

At noon there will be just 14 hours left. The worker must have done at least one useful hour of work for **each** possible request. I can give it quite detailed information about how the work overlaps.

Each calculation helps 15 of the 31 requests. Any two distinct calculations help exactly seven of the same requests. Look at the list from the other direction and any two distinct requests require exactly seven of the same calculations.

Do any two calculations. Between them they help \(15+15-7=23\) requests. Eight are still waiting for their first hour of work.

Think of each possible request as a customer. The third calculation has 15 customers. Seven have already benefited from the first calculation. Seven have already benefited from the second. To leave room for all eight untouched customers, those two sets of seven had better be **the very same seven**.

That is a peculiar instruction to give an assistant charged with spreading the benefits of its work as widely as possible.

*Find seven people for whom you can do all three hours of work.*

## Two ways to arrange a morning

Here are two lists with exactly the figures I gave you.

For the first, number both calculations and requests from 1 to 31. Write the numbers in binary. A calculation helps a request if there are an even number of positions in which both have a 1. Zero counts as even.

Do calculations 1, 2 and 3.

Any request that got nothing from 00001 and 00010 ends in 11. Calculation 00011 takes care of it. I can go away until noon.

For the second list, seat the customers in a circle numbered 0 through 30. Calculation 0 helps the customers in the following seats, the nonzero squares modulo 31.

**1, 2, 4, 5, 7, 8, 9, 10, 14, 16, 18, 19, 20, 25, 28**

To get calculation 1, move the pattern one seat clockwise. Continue around the circle.

Do 0 and 1. The seven customers who have benefited twice are 2, 5, 8, 9, 10, 19 and 20. Slide the pattern around to any of the remaining 29 positions. At best it picks up four of those seven. A symmetry of the arithmetic makes this small check sufficient for every possible choice of the first two calculations.[3]

One of the best mornings is 0, 1, 3. It leaves out requests 24, 27 and 30. Three hours away on the circle are out of the question.

Could a fourth hour away help on either list? Every request would now need two hours of progress. Four calculations distribute only 60 hours of credit across the list. I need 62. Any plan that worked for a later return would also work at hour four, since the worker could ignore my answer until the appointed time.

The longest absences I can count on are three hours and two. Two hours I could have had by turning the machine off.

## The excellent average

Suppose the request is drawn uniformly at random, independently of the work done in advance. Whichever three distinct calculations the worker does, on either list, the mean finish is a little over sixteen and a half hours from the start. Even the variance is identical. Even if we specify an entire sequence of distinct calculations in advance, the covariance of progress measured at any two hours before disclosure agrees on both lists.[4]

Where did the differences go?

Call the number of requests that benefited all three times \(t\). The third calculation spent \(14-t\) of its 15 places on old customers. That leaves \(1+t\) new ones out of eight.

How many got exactly two hours? Each of the three pairs has seven customers in common. Cross off the \(t\) who belong to all three in each pair. That leaves \(3(7-t)\).

| Useful hours by noon | Requests | Finish at hour |
|:--|--:|--:|
| 0 | \(7-t\) | 18 |
| 1 | \(3+3t\) | 17 |
| 2 | \(21-3t\) | 16 |
| 3 | \(t\) | 15 |

By hour 17 we can deliver on \(24+t\) requests. By hour 16 we can deliver on \(21-2t\). Keep my three-hour appointment and move the delivery deadline up one hour. Each extra customer served three times now costs me two on-time deliveries.

The binary list allows \(t=3\) or \(7\). The circle allows \(t=2,3\) or \(4\). Let the worker choose the best three calculations afresh for each deadline.

| Delivery deadline | Binary | Circle |
|:--|--:|--:|
| Hour 17 | 31 of 31 | 28 of 31 |
| Hour 16 | 15 of 31 | 17 of 31 |

The circle wins the second comparison. The first winning schedule on the binary list gives some indication why. Seven requests finish at hour 15 and twenty-four at hour 17. **Nobody finishes at hour 16.** To get rid of the last late delivery I had to get rid of the middle.

Perhaps you object to treating an answer an hour late as a complete failure. Charge a dollar per hour late instead. Send each of the 31 requests through a separate copy of the morning. The total bill at the original deadline is \(7-t\) dollars. At the earlier deadline the bill in dollars is

\[
(3+3t)+2(7-t)=17+t.
\]

I still have to reverse my instructions to the worker.

Here is how to tell whether to go looking for those seven people. Write down what a finish at hour 15, 16, 17 or 18 would cost you. Multiply the four prices in order by \(1,-3,3,-1\) and add. That is the change in your total bill per unit increase in \(t\). Those four coefficients annihilate every quadratic in the finishing time. The mean and the variance were bound to miss the difference.

## What do you need to know by eleven?

Give me back the original 17 hours. I still want my morning on the circle.

The worker could ask me one yes-or-no question at nine. Will I want one of 24, 27 or 30?

If I can say no, it does 0, 1, 3. If I say yes, it does 0, 1, 20. Subtract 20 from those three troublesome numbers. The differences 4, 7 and 10 are all on the list of squares.

I can postpone the exact decision until noon. In fact, the answer to the small question won’t affect a stroke of work until eleven. If I can answer at nine, I would prefer to do it then and spare myself the interruption.

There is a difficulty with this otherwise excellent question. I may need the proof I’m about to work on to tell me whether I want 24, 27 or 30.

Try changing the calculations. Suppose we can stop halfway through each one and keep what we have done. Spend half an hour apiece on **0, 1, 2, 3, 5 and 22**. Every request gets at least two halves. I can have the morning without knowing a thing about how the proof will turn out.

Six is sharp. Even with complete freedom to choose where to stop, spreading three hours over five calculations won’t do it.[5]

There is a practical question I would ask before buying this solution. What does it cost to put down an unfinished calculation and pick it up again? Fifteen requests have exactly the hour of credit they need. A minute spent restoring state on one of their required calculations, with all else held fixed, makes the answer late.

## The decision at ten

Allow stops at half-hour intervals, free of charge. At ten o’clock the worker has done half of 0 and half of 1. It can still go either way.

It can finish 0 and 1 by eleven and use my yes or no to pick the last calculation. Or it can spend the next two hours doing the four remaining halves and leave me in peace.

Can it keep both plans open until half past ten?

To finish 0 and 1 by eleven, it would have to spend the next half hour finishing one of them. A whole hour spent on a single calculation leaves room in the morning for at most four others. We’ve just seen that five won’t do. To preserve the guarantee without my answer, it must start a third calculation. It can no longer finish both 0 and 1 by eleven.

**My answer can wait until eleven. The decision to count on getting it has to be made by ten.**

That is the last moment to choose between these two plans. If I promise a reply and need twenty minutes to recover the argument, a third time goes on my calendar. I have to look up by twenty to eleven.

## An answer the worker can afford to miss

Suppose I left instructions at nine to go ahead with the six halves unless I promised a reply by ten. Ten comes and goes in silence. What use could the worker still make of an answer at eleven?

By eleven the worker has completed half of each of 0, 1, 2 and 5. It plans to spend the last hour doing half of 3 and half of 22.

The worker could have left me a standing invitation.

*If you happen to know by eleven that your sum uses calculation 20, tell me. Otherwise I’ll see you at noon.*

With a yes at eleven the worker spends the entire last hour on 20. In silence it carries on as planned.

Whenever I send the message, all sixty minutes of the last hour count toward my sum. The two halves they replace might have contributed sixty minutes, thirty or none. I can never delay the answer by speaking up. Every deadline is still met, even if I close the window at nine and forget the invitation.

What have we given up by making the reply optional?

Suppose I always supply the information at eleven. Across the 15 requests that use 20, the new last hour earns 15 hours of credit. The two halves it replaces would have earned half of seven apiece. We have saved eight hours in total. Three requests save a whole hour and ten save half an hour.

**With all 31 requests equally likely, no yes-or-no question first answered at eleven can do better on average, even if the worker can insist on an answer.**

Take any question and mark the customers who would say yes. Count how many marked customers each calculation helps. The largest count can exceed the smallest by at most eight. Any two calculations have seven customers in common and only eight apiece to call their own.

An hour split among calculations earns a weighted average of these counts. Imagine first following the plan for a *no* in every case. Changing the last hour for the marked customers can gain at most the difference between the largest and smallest counts. That is the eight hours we have already saved.[6]

Try that same question with the original plan of completing 0 and 1 by eleven. Do 20 on yes and 3 on no. It saves the same eight hours in total. But if I fail to reply, the worker has no way to cover all 31 requests. Of these two plans, only the one with four halves can promise to leave me undisturbed.

So the pairwise overlaps that couldn’t tell me whether I could leave the room tell me exactly how much a reply can be worth once I’ve left it.

Try the earlier deadline again. Keep these two mornings fixed for the moment. With my reply, the worker who finished 0 and 1 by eleven delivers 17 answers by hour 16. The worker who did four halves delivers 12.

Which worker got more answers across the line *because I replied*?

Have each worker follow the instructions for *no* in all 31 cases. The first delivers 13 answers by hour 16. The second delivers seven. So my reply brought four more answers in on time for the first worker and **five** for the second.

If I want to know how useful I was, I have to ask how well the work would have gone without me.

For a uniform request, those eight hours amount to a little over fifteen minutes on average. If the answer is already in front of me, I might send it. If it takes twenty minutes to reconstruct my argument, I would like the option of leaving the window closed.

## Can a correct answer make me late?

I would hate to be charged five early deliveries for the privilege of leaving my window closed. We priced two particular mornings. What is the best morning I can buy on each set of terms?

Stay on the circle. Choose a fixed plan in advance, including what to do for each answer. The worker can stop every half hour and resume for free. At eleven it gets one chance to ask a yes-or-no question of its choice. At noon I name the sum. I insist on delivery by hour 17 for every request. How many of the 31 can it deliver by hour 16 if I always answer truthfully at eleven?

The best it can do is **20**.

Now I want the same hour-17 guarantee even if I say nothing. The worker must have one plan for silence that works for everybody. It may coincide with either answer plan. I still count early deliveries on the days I answer. The best it can do is **19**.

Here is a morning that gets all nineteen. By eleven the worker has done half of each of 0, 1, 2 and 12. It asks me whether my sum uses 14.

I want sum 7. I look it up. I know the answer. I say no.

I have just made myself an hour late for the earlier delivery.

| By hour 16 | First four halves | Yes | No | Silence |
| ---: | :--- | :--- | :--- | :--- |
| 20 | 0, 1, 2, 10 | 29, 29 | 6, 30 | — |
| 19 | 0, 1, 2, 12 | 14, 14 | 17, 25 | 5, 22 |
| 18 | 0, 1, 2, 6 | 17, 17 | 3, 22 | 3, 22 |

Each number in a schedule costs half an hour. Ask whether my sum uses the calculation in the *yes* column. If it does, give it the whole hour.

Read the middle line. I can use 0 and 2 from the first four halves. With my *no*, the worker spends the last hour on 17 and 25. I need neither. In silence it would have done halves of 5 and 22. I need both. My answer moved the finish from hour 16 to hour 17.

Eleven customers cross the earlier deadline in the right direction. I cross it in the wrong direction. Two others, 9 and 10, lose time but still make it. The number delivered early rises from nine to nineteen.

Could a better question spare me? It could make somebody else late. **Every plan that gets nineteen while covering silence delays at least three customers when they answer. At least one of them loses the earlier delivery.**

So I ask for one more thing. For each possible sum, answering must get it to me at least as soon as staying silent. The best count is now **18**. The last line gets there with the same kind of standing invitation we tried earlier, this time about 17. I need only send a *yes*. If silence must always mean *no*, eighteen is also the most I can get. Even if I merely ask to keep every delivery that would have made hour 16 in silence, eighteen is the limit.

With a reply, all three lines save the full eight hours across the 31 requests. Their mean finish is exactly \(505/31\) hours. An experiment that measured only the average would put the same price on all three promises. I know my sum is 7. I would like a word with the experimenter.

He has a good reply. Before the worker starts, draw a number uniformly from 0 through 30. Add it to every label in the middle line, question included, going back to zero after 30. Every fixed request now gets the same lottery. My chance of making hour 16 goes from 9 in 31 in silence to 19 in 31 if I answer. I save 8/31 of an hour in expectation. I’d vote for the change.

One morning in 31, on average, the draw puts me in the old seat 7. I voted for the lottery. Did I also vote to make it compulsory to answer once I’ve seen my ticket?

Go back to the original seat numbers. Why don’t the three of us who lose time simply keep quiet?

Try it. Let 7, 9 and 10 keep quiet and have everybody else answer the question about 14. All three of us would have said *no*. Now I get my delivery at hour 16. Nobody else loses one. We are back to twenty.

Look at the worker’s instructions. It must distinguish *yes*, *no* and *I know the answer and decline to tell you*. We have given the worker three distinguishable signals for how to spend the last hour. In the earlier comparison the worker had to earn its score on days when everybody answered. Silence was the accident I wanted insurance against. I’ve just used it to send a message.

In that case I can do better still. Keep the middle line up to eleven and keep its instructions for silence. Give me two buttons marked **3** and **24**. If I press one, spend the last hour on that calculation. Assume for now that I know my sum by eleven. Here is the entire instruction card.

For 4, 5, 8, 11, 17, 22 or 28, press 3. For 1, 2, 3, 18 or 26, press 24. For everything else, go on with the proof.

Nine deliveries were early already. All twelve people who press a button get across the line. **Twenty-one early deliveries, twelve replies, nobody delayed.** Unplug both buttons and everybody still makes hour 17. Give me a third button marked 13 and I can bring in one more customer, number 14.

Could twelve replies cost me thirty-one interruptions?

Here is the exact price in replies. Count how many of the 31 possible requests would send a message. Each reply I allow buys me one more early delivery, starting at nine and stopping at **18 with one button, 21 with two, 22 with as many buttons as I like**. For one button use the last line of the table and invite just the nine customers who cross the line to press 17. For any smaller allowance cross names off the invitation list. A customer who stays silent has to take the ordinary delivery, so I can never gain more than one per reply.

Here are the two experiments side by side. In the first three rows I count what happens when everybody answers. In the last row keeping quiet is itself an instruction.

| Who replies | Best count by hour 16 out of 31 |
|:--|--:|
| Everybody says yes or no | 20 |
| Everybody answers, but silence must still be safe | 19 |
| Everybody answers and nobody does worse than in silence | 18 |
| Silence is a choice, with zero, one, two or three buttons | 9, 18, 21, 22 |

Watch the first four slots. To get all eighteen with just one button I switched mornings to 0, 1, 2, 6. For the two buttons and the third I used 0, 1, 2, 12.

First check the upper bounds for the original yes and no. Fix the first four slots and two possible endings of two slots apiece. For each sum, count the useful halves in each ending. One question can secure the larger count for every sum. *Does the second ending do more for you than the first?* Giving anybody the worse ending cannot bring in another early delivery or protect anybody against delay.

That observation saves a search through all the questions. Two useful halves in the six slots secure hour 17. Four secure hour 16. Test those counts for each pair of endings. To allow silence, find a single ending that gives everybody at least two useful halves including the first four slots. To protect each customer, compare that same silent ending with the better answer for each sum. If silence has to mean *no*, one of the two answer endings must itself work for everybody.

For the buttons the [finite check](https://refactor.press/assets/essays/other-chair/mathematical-checks.zip) gets shorter. Silence must serve everyone by hour 17, so by the six-start argument the worker has begun four distinct calculations at eleven. Try each such four and each silent ending that works. Mark the requests already early. For each button try every pair of half hours, including a whole hour on a fresh calculation. Each job gets at most two halves in all. Idle time can always be filled. Count the union of the marked seats and the seats made early by either button. Each newcomer can use the button that brought him in. Everyone else can keep quiet.

Move two of the four labels to 0 and 1 by the symmetries of the circle, trying all pairs and keeping the least sorted list. This leaves 69 lists and just 30 combinations of a list and a successful silent ending. The largest unions with zero, one and two buttons have sizes 9, 18 and 21. Even if I tell the worker my sum outright at eleven, I need two useful halves in hand by then. At most 22 requests have them in any of those mornings. **A fourth button buys me nothing. The missing half hour is already behind me.**

Order within each part makes no difference. A calculation takes at most two slots in all. Idle slots are allowed. Add the same number to every label modulo 31, or multiply every label by the same nonzero square. The test on differences stays the same. This leaves 116 representative mornings up to eleven, including idle time. The [finite check and a second calculation without the symmetry reduction](https://refactor.press/assets/essays/circle-schedules.0a2929f0044cfec0.zip) give the bounds above. These counts depend on the half-hour stops. The arithmetic of the two lists will tell us what happens when I dispense with the stops and the message together.

## Which field?

Consider an assignment I could give a mathematical assistant using the two lists themselves. Write a matrix for each, with a row for every calculation and a column for every request. Put a 1 wherever the calculation helps the request and a 0 elsewhere. Find the ranks.

“Over which field?”

I would object to an assistant silently choosing the field for me. I would also like it to try one multiplication before interrupting me.

Multiply either matrix by its transpose. The diagonal entries are 15 and all the others are 7. With \(J\) the matrix of ones, we get

\[
MM^{\mathsf T}=8I+7J.
\]

The determinant of this product is \(8^{30}\cdot225\). Both original matrices therefore have rank 31 over every field whose characteristic is different from 2, 3 and 5.

In characteristics 3 and 5 the product has rank 30 and every row of the original matrix sums to zero. Both original ranks are therefore 30.

Only in characteristic two do the answers differ. The binary list has rank **6**, the circle **16**.[7]

We were already doing arithmetic modulo two. Three rows cover every customer precisely when they add up modulo two to the row of all ones. The counting table shows that a cover forces everybody to get either one hour or three. Conversely, if everybody gets an odd number of hours, nobody is left out.

What does full rank over the reals buy me? Let the worker stop anywhere in a calculation and resume for free. How long can I stay away now, with no messages at all?

In \(h\) hours the worker distributes at most \(15h\) hours of useful work across the requests. Each needs at least \(h-2\) hours of progress by my return. Consequently

\[
31(h-2)\leq 15h,\qquad h\leq 31/8.
\]

Spend one eighth of an hour on each of the 31 calculations. Every request gets fifteen eighths of an hour, exactly what it needs. Both lists now give me three hours and fifty-two and a half minutes.

At the limit every inequality has to be an equality. We know the progress on all 31 requests. The matrix is invertible over the reals, so those 31 figures determine exactly how much time went into each calculation. **There is only one allocation that works.** Six starts buy me the morning on the circle. To reach the full limit the worker must start all 31 jobs.

I could have settled the assistant’s question at nine by specifying a field. I would have missed a good reason to work over two of them.

## What did you start?

I would like to run an experiment. Give mathematicians a calculation to delegate and a choice of work to undertake themselves. At random, promise some of them a morning free of any need to reply. The others are on call.

Independently draw the events the assistant will encounter. Some genuinely require an early decision to avoid losing work. On mornings drawn to be quiet, give both groups the same stretch of silence and exactly the same result from the assistant. Identify those mornings in advance. If we simply picked out the sessions that ended without a question, we might select the easier problems or the people who had already anticipated the difficulty.

On the quiet mornings, what did each mathematician choose to start?

Then count all the mornings. Charge for waiting, duplicated work, recovery of the argument, verification and repair. How often did we get **both** pieces of work right by the deadline?[8]

I would try the buttons both ways. In one group the window opens at eleven and asks for a decision. In the other it stays shut unless I open it. Count the glances at the clock and the time spent working out whether I qualify. Twelve replies could cost thirty-one interruptions. And if I only find out at noon which sum I need, I’d like to see who gets the credit for installing the buttons.

I wouldn’t insist that anybody concentrate on one thing for three hours. One of the pleasures of working on two problems is deciding when I’ve had enough of the first one.

In the replay I can find the frame on which my opponent gave the order. I can find the frame on which his ship died. I can’t tell you when he would have had to look up to save it.

On the circle I can say something more precise.

At eleven, with 0 and 1 finished, the worker can still use my answer. It is an hour too late to decide to do without it.

At eleven, with the right four halves in hand, the worker can get as much out of my yes or no as anyone can, on average.

It can also let me finish my proof.

## Notes and sources

1. My *StarCraft: Brood War* replay, reconstructed with [OpenBW-Go](https://github.com/marianogappa/openbw-go). The attack order, selection, move and death occur on frames 12,925, 12,937, 12,940 and 12,941. My opponent’s next right click, at 12,943, has an empty selection. Two missing unit references were flagged elsewhere in the reconstruction. The replay gives us orders and a simulated outcome. It doesn’t record where anybody was looking. Codex assisted with the reconstruction, research, mathematical examples, checks and writing.

2. See [Olsen and Goodrich](https://faculty.cs.byu.edu/~mike/mikeg/papers/OlsenGoodrichPERMIS2003.pdf) on neglect tolerance and [Crandall and colleagues, §§V–VI, especially Fig. 8](https://faculty.cs.byu.edu/~crandall/papers/CGON_SMCa_05.pdf#page=8) on measuring it. [Eric Horvitz, p. 192](https://erichorvitz.com/cc_aij_horvitz.pdf#page=34) proposes studying how future problems can share partial solutions and how attitudes toward risk affect precomputation. [Cohn, Durfee and Singh](https://web.eecs.umich.edu/~baveja/Papers/msdm2012.pdf) consider what to ask and what to do while waiting for a reply.

3. Both lists are classical. See [Snježana Braić, Theorem 6.3](https://hrcak.srce.hr/file/93915#page=13) for the projective and Paley designs. In the binary list one homogeneous binary equation has 16 solutions and two distinct nonzero equations have eight, including zero. Three distinct equations have rank two or three. Drop zero to get the stated counts. On the circle exactly one of a nonzero difference and its negative is a square. Order a pair so its difference is a square, subtract the first label and divide by that difference. This takes the pair to 0 and 1 and preserves the rule. Negating the pattern handles the columns. With 0 and 1 fixed, the 29 remaining positions give six intersections of size two, thirteen of size three and ten of size four. The covering test also has a formulation in terms of closed quadruples of Hadamard rows. Replace zeros by minus ones and adjoin a row and column of ones. The three selected rows must multiply entrywise to the added row. See Orrick on [closed quadruples, §3.1](https://arxiv.org/pdf/math/0507515#page=5) and [the Paley example, p. 19](https://arxiv.org/pdf/math/0507515#page=19).

4. Let \(X(S)\) count useful calculations in a fixed set \(S\) for a uniform request. Its mean is \(15|S|/31\). Counting identical and distinct pairs gives \(31\,\mathbb E[X(S)X(T)]=8|S\cap T|+7|S||T|\). After three jobs the finish time in hours is \(18-X(S)\), with mean \(513/31\) and variance \(672/961\). With a fixed budget, idle slots or repetitions can be replaced by fresh work without delaying any request. The guarantees require no probability model.

5. Suppose at most five jobs were started. If none was completed, every request needs at least two touches. Pad the set to five labels and let \(x\) count the selected labels serving each request. Summing over requests gives \(\sum x=75\) and \(\sum x^2=75+20\cdot7=215\). Thus \(\sum(x-2)(x-5)=0\). Every term is nonpositive, forcing all counts to be two or five. But \(75-62\) isn’t divisible by three. If exactly one job was completed, the 16 requests it missed need at least two touches each from at most four other jobs. Each reaches eight of the 16, forcing four jobs and exactly two touches per request. Their six pairs would then meet 16 times there in total. Each pair meets at least \(7-4=3\) times there, giving at least 18. Finally, if two jobs were completed, the remaining hour must go entirely to work shared by all eight requests they missed. No such job exists.

6. Assume one binary answer arrives at eleven, with no other information until noon. Before eleven both branches do the same work. On each branch the worker may fill the remaining hour with fresh work, so the counts in the proof are averaged with weights summing to one. Across all 31 requests a fixed three hours earns 45 hours of credit. The optimal reply increases that to 53, reducing the mean finish from \(513/31\) to \(505/31\) hours. Randomization cannot improve the bound, which holds for each fixed choice of random coins. Even with mandatory answers the bound is attained by doing 0 and 1, then 20 on yes and 3 on no for the question about 20. All three requests missed by 0, 1, 3 use 20. The earlier question about those three alone saves three hours in total. For the hour-16 comparison, the reply brings requests 3, 14, 25 and 29 across the deadline in the first plan and 3, 8, 14, 25 and 30 in the second. The first plan’s all-no schedule is a reference for counting the gain. It misses the original hour-17 deadline on three requests.

7. Over the integers, \(\det(8I+7J)=8^{30}(8+31\cdot7)\), so reduction is valid even in characteristic 31. In characteristics 3 and 5 a rank-one correction to an invertible matrix loses at most one dimension. In characteristic two the binary rows are the functions \(1+a\cdot x\) on nonzero five-bit vectors. Their sum is the constant one. Subtract it to obtain all linear forms. The constant and five coordinates are independent. For the circle matrix \(R\), exactly one of a difference and its negative is a square, so \(R+R^{\mathsf T}=J-I\). Both Gram products reduce to \(J\). On the 30-dimensional zero-sum subspace the restrictions of \(R\) and its transpose add to the identity and multiply to zero. Their ranks there are equal since both preserve the complementary line of constants and act on it by the identity. Their sum of ranks is therefore both at least and at most 30. Each contributes 15, with one further dimension from the constants.

8. [Leroy and Glomb](https://doi.org/10.1287/orsc.2017.1184) studied the effect of anticipating a difficult return to interrupted work. In [the Sidekick preprint, §§5–6](https://arxiv.org/html/2607.17527v1), an interface improved participants’ spreadsheet scores without a detectable gain on a concurrent arithmetic task. [Lu, Akinola and Mason, Study 2](https://static1.squarespace.com/static/649de331bbc3bf54480c0a3e/t/69c166ed75d4b5292ee7ac87/1774282478508/switching-on-creativity.pdf#page=7) found that scheduled alternation helped participants solve at least one of two puzzles. The comparison for solving both was inconclusive. The experiment proposed here remains to be run.

## Related essays

### [The Idle Shuttle](https://refactor.press/essays/the-idle-shuttle.html)

When can I give an assistant a new assignment and still keep the result of the old one?

### [What Is an Unplayed Move Worth?](https://refactor.press/essays/what-is-an-unplayed-move-worth.html)

Two ships at home and a chess opening raise a question about the price of an option we rarely use.

### [What the checker can see](https://refactor.press/essays/what-the-checker-can-see.html)

How a grid calculation and a bijection can pass their checks while leaving the central question open.

### [Abstraction is no refuge from AI](https://refactor.press/essays/ai-research-and-reliable-numerical-computation.html#testing-the-proposed-advantage)

An experiment on what a specialist contributes to a mathematical research project.
