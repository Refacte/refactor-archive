# What Is an Unplayed Move Worth?

*Two ships at home, a chess opening and the price of a second choice*

I got into an argument with an AI about a game of StarCraft. It had the replay. I had played the game. I also had the usual qualification for explaining why my strategy had been practically unbeatable. I had won.

The AI pointed out that my opponent still had 13,058 minerals in the bank after I hit his base. I kept bringing up the width of his front door.

We were playing *StarCraft: Brood War* on a map called Fastest. You can put a remarkable amount of purchasing power behind a very small opening. I had spent some of mine on rows of cannons covering the ground he would have to cross. I thought I could hold it with a fraction of my army. I wanted the rest of the army somewhere else.

At 17 minutes and 18 seconds, my opponent destroyed a cannon that had shot down one of his transports five minutes earlier. On the very same frame, I gave the third of three orders to teleport troops into his base.

A few seconds later, a single Psionic Storm killed 57 of his workers. I wanted to discuss a spell I had kept in reserve.

## Two ships at home

He could fly over my cannons. A few seconds before my attack came into view, he had four mobile artillery units loaded into two transports. My own workers stood practically on top of one another. I knew what could happen to a crowd of workers. I was about to do it to his.

I had sent three ships called Arbiters across the map with a dozen decoys. Two real Arbiters stayed home. Either could temporarily freeze an incoming transport before it unloaded. Catching it would require me to notice it, get back in time and aim. I was counting on being able to do in one order what might otherwise require a small battle.

Even without an order, the ships cloaked the workers nearby. The particular reply I kept in reserve was Stasis Field.

Did the sight of the two ships discourage my opponent from making the trip? There is a difficulty with that explanation. In the reconstruction, neither ship shows up in his field of vision for a single frame during the decisive stretch. In fact, both transports had already unloaded near the front before my first decoys came into view.[1]

He might have guessed they were there. I knew they were there.

That gives us two quite different accounts of how a defense can pay. It can discourage the other fellow from attacking. It can encourage **me** to attack.

There is a third possibility. I could have sent both ships along and won sooner.

## Who is out of book?

Occasionally the other player tells us what he was trying to avoid. In game nine of his 2008 world championship match with Viswanathan Anand, Vladimir Kramnik played 11…Bb4. Beside that move Ian Rogers records Kramnik’s explanation. “I just decided to play any move to avoid his preparation,” he said. He was tired of the disadvantage on the clock.[2]

Which of the alternatives Kramnik passed over had Anand actually studied?

One move later, after Anand’s 12.Ne5, Kramnik played 12…Qe7. Malcolm Pein marked it as a novelty. Susan Polgar, commenting live, thought she remembered a recommendation of the move in an earlier analysis by Christopher Lutz. She added that she didn’t have the article at hand.[3]

I don’t know whether Polgar remembered correctly. That one move gives us three questions. Had anyone played it in a recorded game? Had anyone published an analysis of it? Had Kramnik studied it before sitting down?

The first move missing from the public record can be the most thoroughly rehearsed move of the game.

I like the idea that the real game begins when the players run out of book. Whose book? Even if each player runs out just once, a great deal can happen between those two moments. Imagine spending twenty minutes finding the move your opponent hoped you would find. He has spent those twenty minutes waiting to play the next one.

## A vote for the accountant

By now it would be easy to give a little speech about the immense value of capacities we rarely exercise. Let me try buying one.

I’m offered a piece of software that takes over when my usual method gets stuck. The supplier tells me it is invaluable. I check the log. It took over on three jobs in a hundred.

Score each job between zero and one, failures included. Start each job afresh. Nothing learned or spent on one job affects another. Keep the same hundred jobs and make a copy of the system with the rescue routine removed. Give the copy the same inputs and random choices. Let it do exactly what the original did until the first call for help. It may then fail outright.

The other ninety-seven scores are unchanged. The routine bought at most three points in a hundred, before expenses.

Perhaps I chose an ambitious plan precisely because I had the routine. The accountant has an answer to that too. Suppose the stripped system can still attempt that plan and imitate it up to the call for help. If the richer system uses its best plan and calls with probability *p*, the stripped system can lose at most *p* in expected score by copying that plan. Its own best plan can only improve on the copy.[4]

This is an inconvenient little argument. I had wanted to say that the reserve changed my choice of plan. The accountant has allowed for that.

Why, though, does he get to keep the same hundred jobs?

## Who sets the examination?

Consider a small game. I can settle for half a point or play on. If I play on, I decide whether to study the answer to a possible test. Studying costs four hundredths of a point whether the test comes or not.

My opponent wants to minimize my expected score. He can choose a quiet continuation worth three quarters of a point to me, or test me. On the test my gross score is one if I have studied and zero otherwise. Each game brings a fresh question. We both know these rules.

The numbers are invented. The table gives my net scores.

| My decision | Quiet | Test |
|:--|--:|--:|
| Settle | 0.50 | 0.50 |
| Play on, unprepared | 0.75 | 0.00 |
| Play on, prepared | 0.71 | 0.96 |

If preparation is impossible and we both know it, I settle. If I play on, he’ll test me.

Suppose instead that I can study the answer and he can see whether I did. I study. He declines the test. I get 0.71.

**I gain 21 points per hundred games. I never play the prepared reply.**

Now let me keep my preparation private. My opponent sees that I’ve chosen to play on. I toss two fair coins out of sight and prepare unless both come up tails. Testing me gives me an average gross score of three quarters, exactly what the quiet line gives me. My average expense is three hundredths. I can guarantee 0.72 in expectation.

Can I get more? He can independently test me with probability 0.04. My unprepared score then averages 0.96 × 0.75, or 0.72. Preparing improves my gross score by one on just the four percent of games in which he tests me. That pays precisely the cost of preparing. Settling gives me less. So 0.72 is the value.[5]

In a hundred games I expect to prepare 75 times, face four tests and produce the answer three times. The accountant has his three points. Erase the answer after I have paid, keep both our decisions fixed, and that is what I lose on average.

Announce before we begin that there will be no preparation, let us both play accordingly, and I lose **twenty-two**.

Where did the twenty-two go? Oblige me to play on without preparation and he can test me every time. My score falls from 72 to zero. I recover 50 by doing something I never did while I could prepare. I settle.

Reduce the study cost to one hundredth of a point. In equilibrium he tests me once in a hundred games on average. Reduce it again. As the cost tends to zero, the fraction of games in which I produce the answer tends to zero. The advantage of having the option tends to a quarter of a point per game.

One other little indignity. When he could see my file, I stopped every test and earned less.

## The other unplayed move

Go back to the private game at the original price. Suppose I need access to a club library to prepare. The club has given me a free trial for a year. I still pay for the time I spend studying. I am entered for a hundred games next year. The club wants two points to renew my card. Everyone can see the list of cardholders. Nobody gets to see what I read.

I would gladly pay. With access I expect to earn 72 points before the fee. Without it I can get 50.

A second club offers the same trial on slightly different terms. It lets me settle for 0.71 instead of 0.50.

In the free trial I still play on. My opponent still tests me four times in a hundred on average. Give an auditor the score of every game, every move, every coin toss and even a record of what I studied. Leave out only the terms of the offer I declined. With the same random draws the records of the two free trials agree down to the last pencil mark.

In the second club I turn down the renewal. I can earn 71 by settling. Why pay two to earn one?

Here is the whole second club in four numbers. Each entry is the best expected score I can secure over a hundred games before the fee.

| Second club | Can settle | Must play on |
|:--|--:|--:|
| With a card | 72 | 72 |
| Without a card | 71 | 0 |

During the free trial, strike out my right to settle. I lose nothing. Take away the library first, then strike out the very same right. I lose 71.

There are two ways a move can go unplayed. When my preparation was public, I chose the plan containing the prepared reply **every time**. My opponent never made me carry it out. In the private game, settling is a whole plan I **never choose**.

The club could abolish my right to settle today without costing me a point. Tomorrow the most I would pay for my library card would go from one point to seventy-two.[6]

## What would I use instead?

There is an easy way to make a mistake about the second club in mathematics. Prove that a shortcut sometimes fails and imagine you have shown what your repair is worth.

Give me two vectors \((a,b)\) and \((c,d)\) with integer coordinates. I need the sign of the determinant \(ad-bc\) for a few million such pairs. I must get every sign right.

Suppose the inputs are exactly representable in binary64. Round the two products separately to the nearest binary64 numbers, with ties to even and no overflow. If the rounded products differ, I can trust their order. Rounding is monotone. If the products tie, I send the original integers to an exact calculation. This is a small example of a familiar idea in computational geometry.[7]

Take \((m,m-1)\) and \((m+1,m)\), where \(m=2^{27}\). The products are \(2^{54}\) and \(2^{54}-1\). They round to the same number. The exact answer is positive. Exchange the vectors and the same two rounded numbers conceal a negative answer. Two copies of \((m,m)\) give the same record again, this time with exact answer zero.

On a batch without ties, the cheap comparison certifies every answer. The exact routine adds zero points. But ask me in advance to sign a contract covering **every** admissible pair using only the two rounded products. Whatever I decide on that tie, you know how to supply a counterexample.

Now the customer adds that all coordinates lie between \(-2^{28}\) and \(2^{28}\). My counterexamples still fit. So does a very good alternative. Each product has magnitude at most \(2^{56}\). The difference has magnitude at most \(2^{57}\). I can do the entire calculation in signed 64-bit integers.

My proof against the shortcut has survived the change of hypothesis intact. I have lost a good deal of my enthusiasm for selling you the rescue routine. Please put two integer multiplications and a subtraction in the timing table.

## When do I get to know?

In [an earlier essay](https://refactor.press/essays/ai-research-and-reliable-numerical-computation) I proposed starting the clock on an AI research experiment before either team chose its question. I wanted to charge for the work of choosing well. There is a further decision to make about that clock.

When do I tell the teams what help they can count on?

In 2026, METR reported a difficulty in its study of software developers. Between 30 and 50 percent of the developers surveyed said they had withheld some tasks because they didn’t want to risk doing them without AI. That percentage counts people. We don’t know what fraction of the work disappeared. Their expectations could have been mistaken. The tasks were missing either way.[8]

Suppose an AI is going to attempt a long calculation for me. A specialist can settle a disputed step, at a price. If I know she is available, I may let the whole project turn on a step of that kind.

Give the teams the same AI, menu of research problems and budget. By lot, guarantee some teams access to the specialist. Tell the others they have an even chance. Ask each team to commit to one problem and record its best alternative. Only then toss an independent fair coin for each remaining team. Work on the problems begins after the draw.

Among the teams that faced the lottery, compare the winners with the losers. That gives me an estimate of what access buys on work already chosen. Now compare the winners with the teams guaranteed help from the start. Both have the specialist. Did they choose the same work? Did they get equally valuable results after paying her bill?[9]

Here the accountant comes back with a prediction. Score each project between zero and one. Suppose the guaranteed teams call on three projects in a hundred, on average. Assume a lottery team can imitate the plan it would have chosen with a guarantee until the first call. Give it credit for choosing a plan at least as good in expectation as that imitation.

How much better can the guaranteed teams expect to do than the **whole** lottery, counting winners and losers together?

At most a point and a half in a hundred. Half the time the copy gets the specialist anyway. In the other half it loses at most three points per hundred.

That leaves surprisingly little room for the two gains we set out to measure. Suppose the winners beat the losers by two points per hundred. The winners already beat the lottery average by one. **The early promise can buy at most half a point more than winning the lottery.**[10]

If the early promise reliably buys ten points instead, I want to know where the extra nine and a half came from. Did a lab refuse to authorize an experiment without a specialist on call? Did she quietly improve proposals before anyone logged a consultation? Did the teams facing the lottery pass up good bets? Each explanation suggests a different change in the way I run the laboratory.

## The price of the library card

I would spend some of the experimental budget on a peculiar extravagance. Give independent teams a sample of the rejected projects to carry through without the specialist. I want to find out how often I could have had the 71 points.

But now I want to know what I should pay to renew the AI service itself. That calls for a different experiment.

In [an essay on mathematical expertise](https://refactor.press/essays/what-sustains-mathematical-expertise) I asked what it would take to preserve an independent capability. Suppose the specialist can do something much more consequential than rescue the occasional failed calculation. She can pursue a different line of research that needs very little from this supplier.

Give some teams access to both, some to the service alone, some to the specialist alone and some to neither. Assign access at random **before** they choose what to attempt. Leave the other available tools in place. Let each team make the best use it can of the same working budget.

Suppose the four best attainable scores are the second club’s 72, 72, 71 and zero, in that order. Ask what the mathematician adds to the team that already has the service. The answer is zero. Ask how much more the laboratory can afford to pay the supplier if it loses the mathematician. The answer is 71.

There is a symmetry here. Suppose I can pay for access in points, as I did at the club. The amount by which the mathematician lowers my ceiling on the supplier’s fee is exactly the amount by which the supplier lowers my ceiling on hers. In either calculation I subtract the score with both and the score with neither from the sum of the two scores with just one. When each makes the other more valuable, the sign reverses.[11]

It costs money to maintain an alternative. It takes evidence to show that she can actually deliver those 71 points. And the supplier may never get anywhere near my ceiling.

Still, I can imagine a laboratory dismissing a mathematician after establishing quite correctly that her departure would cost it nothing in this year’s results. I wonder whether the laboratory renewed its contract with the supplier before or after it dismissed her.

I can watch my replay a hundred times. The two ships at home will cast Stasis exactly as often as they did the first time.

Tell me before I launch that the two ships at home have lost the ability to freeze anything.

Then ask me how many ships I’m sending.

## Notes and sources

1. My own one-on-one *StarCraft: Brood War* replay, reconstructed with [OpenBW-Go](https://github.com/marianogappa/openbw-go). Times assume 42 milliseconds per frame. The cannon died on frame 24,725, the frame of the third Recall order. The simulation credits one High Templar with 41 and then 16 worker kills. Neither home Arbiter was flagged as visible to the opponent on any of the 421 frames from 24,460 through 24,880. Two missing unit references were flagged earlier in the reconstruction. The simulation cannot establish what either player noticed or how a counterattack would have gone. See [the Arbiter’s abilities](https://broodwar.live/wiki/units/arbiter/). Codex assisted with replay reconstruction, source research, the mathematical examples and checks, and drafting and revision.

2. [Ian Rogers, US Chess](https://www.uschess.org/index.php/October/Kramnik-Scores-but-Still-Probably-Over.html), 27 October 2008, annotations to game nine. [Thomas Orton, §4.1](https://ijcai.org/proceedings/2021/0276.pdf#page=5) models a player who observes the opponent’s move without seeing whether it was prepared. [Marius Gramb](https://mariusgramb.github.io/research) studies the allocation of preparation across an opponent’s possible choices.

3. [Malcolm Pein’s analysis](https://en.chessbase.com/post/wcc-bonn-analysis-of-game-nine) and [Susan Polgar’s live commentary](https://old.fide.com/component/content/article/1-fide-news/3440-anand-holds-off-kramnik.html). [Chassy and Gobet](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0026692) discuss several reasons a player may depart from theory. In [Mathematical Life in the Age of AI](https://refactor.press/essays/mathematical-life-in-the-age-of-ai) I cited [Shin and colleagues](https://pmc.ncbi.nlm.nih.gov/articles/PMC10041097/) on historical novelty in Go. They also tested a memorization explanation and found improved decision quality on moves 21 through 50.

4. With a fixed distribution of challenges, the difference in scores between the original and the copy on each realization is at most the indicator of a call. Take expectations. Three calls on one sample of a hundred give a bound for that sample. No estimate of a population frequency follows without further assumptions.

5. Let the study cost be \(c\) and the settlement \(s\), both between zero and one. Preparing with probability \(3/4\) equalizes the two columns. Testing with probability \(c\) equalizes the two active rows. Thus the private game is worth \(\max\{s,3(1-c)/4\}\). When playing on is strictly better than settling, the prepared reply is used with probability \(3c/4\) in this equilibrium. Late erasure changes gross points while the study cost stays sunk. For related problems see [von Stengel on inspection games](https://arxiv.org/abs/1412.0129) and [Fearon on selection and deterrence](https://pages.ucsd.edu/~bslantchev/courses/pdf/fearon-ii2002v28n1.pdf).

6. Each new question requires fresh study. The season’s fee is paid in advance and I play all hundred games either way. At a study cost of 0.04, every settlement from zero through 0.72 permits the same equilibrium play, including a tie at the upper endpoint. Hence those same records are compatible with every renewal ceiling from zero to 72. The rule book would resolve the matter at once. In research one may actually have to do the other project.

7. See [Jonathan Shewchuk](https://www.cs.cmu.edu/~quake/robust.html) on adaptive precision and [CGAL](https://doc.cgal.org/Manual/3.4/doc_html/cgal_manual/Kernel_23_ref/Class_Filtered_predicate.html) on filtered predicates. The binary64 predecessor of \(2^{54}\) is \(2^{54}-2\), so the halfway case rounds upward to the even significand. A fused multiply-add changes the calculation. For the bounded integer method, widen the operands before multiplication.

8. [METR, 24 February 2026](https://metr.org/blog/2026-02-24-uplift-update/). Participation and the hourly payment also changed. For a field experiment on the effect of insurance on what farmers plant, see [Cole, Giné and Vickery](https://ideas.repec.org/a/oup/rfinst/v30y2017i6p1935-1970..html).

9. Specify the budget, charges for time and independent scoring across projects before assignment. Include failures. Assume teams do not affect one another’s access or results. An early guarantee can change planning and effort as well as project choice. Comparing guaranteed teams with lottery winners measures the combined effect.

10. Let \(G,W,D\) denote population mean scores with guaranteed access, among lottery winners and among lottery losers. Let \(p\) be the probability of a call with guaranteed access. The lottery mean is at least the copy’s lower bound \(G-p/2\). Rearranging gives \(2(G-W)+(W-D)\le p\). This is one constraint on two observable differences. A test must allow for sampling error in the scores and call rate.

11. Price access in the same units as expected results. Assume a fixed fee subtracts directly from value and leaves the working budget intact. Account for operating costs within that budget. Write \(B,A,H,N\) for values with both, the AI service alone, the human specialist alone and neither, before access fees. The change in my ceiling on the supplier’s fee is \((A-N)-(B-H)\). The change in my ceiling on the specialist’s fee is \((H-N)-(B-A)\). Both equal \(A+H-B-N\). These are conditional comparisons with the other arrangement held fixed. If a fee eats into the research budget itself, the work affordable at each price has to be valued again.

## Related essays

### [What Sustains Mathematical Expertise](https://refactor.press/essays/what-sustains-mathematical-expertise.html#sustaining-independent-capability)

What it takes to keep an independent mathematical capability alive.

### [Abstraction is no refuge from AI](https://refactor.press/essays/ai-research-and-reliable-numerical-computation.html#testing-the-proposed-advantage)

How to compare the contributions of a specialist and a second agent to a research project.

### [Mathematical Life in the Age of AI](https://refactor.press/essays/mathematical-life-in-the-age-of-ai.html#becoming-capable)

How assistance can change what a researcher learns to do independently.
