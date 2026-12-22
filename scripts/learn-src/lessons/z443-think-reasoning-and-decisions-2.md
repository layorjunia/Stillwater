@series think
@conf mixed

# Why the average guess beats the average guesser
@src Page, The Difference, 2007; Thompson, Notices of the American Mathematical Society, 2014
@conf mixed

Imagine three people guess the weight of a parcel whose true weight is 100 pounds. They say 80, 120 and 130. Their squared errors are 400, 400 and 900, an average of about 567. The average of the three guesses is 110, which is off by 10, a squared error of just 100. The crowd did far better than its typical member. Where did the difference come from? The guesses are spread out: their average squared distance from the group mean of 110 is about 467. And 567 minus 467 is 100, exactly the crowd's squared error.

That is the diversity prediction theorem, which the complexity scientist Scott Page of the University of Michigan stated in his 2007 book The Difference. The crowd's squared error equals the average individual squared error minus the diversity of the predictions. It is an identity, true of any list of numbers, and it is the same algebra that splits a variance into parts. Two things follow without any psychology. A crowd's error can never be larger than the average error of its members, and the gap grows with the disagreement among the guesses. The gap is zero only when everyone gives the same answer.

Notice what the identity does not say. Diversity helps only when measured against the average member's error, so a scattering of wild guesses is not wisdom: it raises the average error along with the diversity. And if every guesser shares a bias, say because everyone saw the same anchor number, the individual errors are large while the diversity is small, and the crowd is almost as wrong as any of them. Page's broader claim, that diversity can trump ability in problem solving, rests on a different argument, and the mathematician Abigail Thompson argued in 2014, in the Notices of the American Mathematical Society, that the supporting result is read as saying more than it does.

In practice the theorem supports two habits. Collect estimates before people talk, because in a 2011 experiment with 144 people, seeing others' answers narrowed the spread of estimates without improving the crowd's error. And choose people whose errors differ: ten forecasters who read the same sources and share the same assumptions behave more like one forecaster than ten. A wide spread among independent estimates also tells you something honest, which is that the answer is uncertain and that no single guess deserves much trust.

# The answer more popular than people predict
@src Prelec, Seung and McCoy, Nature, 2017
@conf mixed

Ask a crowd whether Philadelphia is the capital of Pennsylvania. Most will say yes, because Philadelphia is the famous city, and most will be wrong, since the capital is Harrisburg. Majority voting copies the error. Weighting votes by confidence does not reliably help either, because people who are wrong in a common way are often confident.

In 2017 Dražen Prelec, H. Sebastian Seung and John McCoy proposed a fix in the journal Nature. Ask each person two things: their own answer, and a prediction of what share of other people will give each answer. Then count the real votes and compare them with the average prediction. The winner is the answer that turns out more popular than people predicted, which they call the surprisingly popular answer. In the Philadelphia case, the people who answer no know why most others will say yes, so they predict a lot of yes votes, while the yes voters, assuming everyone agrees with them, predict hardly any no votes. The actual share of no then exceeds the predicted share, and no wins even though yes has more votes.

The authors argued that under reasonable assumptions about how people form beliefs, this rule picks the best answer, while the most popular answer and the most confident answer do not. They tested it on several sets of questions that included US state capitals, general knowledge, the prices of contemporary art and skin lesions judged by dermatologists. Across those tests the method made about 21 percent fewer errors than majority voting, and about 22 to 24 percent fewer than the confidence-weighted rules they compared it with.

The method has conditions. It needs at least some people who truly know more than the rest, and it needs people to answer honestly about what they think others will say. It is meant for questions with a single correct answer, not for matters of taste. Its everyday use is as a habit of mind. When your own answer differs from what you expect most people to say, ask whether the gap reflects something you know that they do not, or something they know that you missed.

# The judges who avoided a third yes
@src Chen, Moskowitz and Shue, Quarterly Journal of Economics, 2016
@conf mixed

The gambler's fallacy is the belief that a streak makes the opposite result due. After five reds on a roulette wheel, people bet on black, though the wheel has no memory. In 2016 Daniel Chen, Tobias Moskowitz and Kelly Shue looked for the same habit in people who make real decisions for a living, in a paper in the Quarterly Journal of Economics. They studied United States asylum judges, loan officers who evaluated applications in an experiment run with a bank, and baseball umpires calling pitches.

In each setting the order of cases is close to random, so the last decision should tell you nothing about the next case. Yet the authors found that decisions tended to reverse themselves. After a judge had granted two asylum claims in a row, the next claim was about 5.5 percentage points less likely to be granted, a drop of about 19 percent from the base rate. In the loan experiment, officers under the flat incentive scheme were about 8 percentage points less likely to approve a loan after approving the previous one. Umpires, studied over more than 12,000 games, were slightly less likely to call a pitch a strike after the previous pitch was called a strike, by about 1 to 1.5 percentage points. Each effect was modest, but each ran in the direction of the fallacy.

The authors argue that these decision makers were treating a sequence as though it ought to balance out, so that a person who had just been approved made the next applicant's chances worse for no reason connected to that applicant. It is also a reminder that careful, trained, motivated people are not immune. A few percentage points is not large, but across thousands of cases it means that some applicants are turned away, and others approved, because of who happened to come before them.

The study shows a pattern in decisions, not a look inside anyone's head, and the authors say they cannot completely rule out sequential contrast effects, in which a case is judged against the one just before it, as an alternative explanation. One practical response is to judge each case against a written standard rather than against the previous one. Another is to look at your own record when you make runs of similar yes or no decisions, such as grading, screening or approvals, and check whether your decisions alternate more often than the cases would justify. In a random sequence, streaks are longer and more common than intuition expects, so a record with no streaks at all is itself a warning sign.

# Why people drop a formula after one miss
@src Dietvorst, Simmons and Massey, 2015 and 2018; Logg, Minson and Moore, 2019
@conf mixed

Statistical models often forecast better than people, yet people often choose the person. Berkeley Dietvorst, Joseph Simmons and Cade Massey of the Wharton School wanted to know why. In five studies, published in 2015, participants made forecasts and then chose whether their bonus would depend on the algorithm's predictions or on a human forecaster's. Before choosing, some had watched the algorithm forecast, some had watched the human, some both, and some neither.

People who had seen the algorithm at work were less likely to choose it, even when they had seen it beat the human. The reason, the authors found, was that people lose confidence in an algorithm faster than in a human after both make the same mistake. They called it algorithm aversion. It is a costly habit, since no forecast is perfect, and a model that is better on average will still produce visible misses. Anyone who watches it long enough will see one, and a vivid error can outweigh a record of small, steady gains.

A follow-up by the same authors in 2018, in Management Science, was titled Overcoming algorithm aversion: people will use imperfect algorithms if they can slightly modify them. When participants were allowed to adjust the algorithm's forecast by a small amount, they were more willing to use it, and they ended up with more accurate forecasts than people who relied on their own judgment alone.

The aversion is not universal. In 2019 Jennifer Logg, Julia Minson and Don Moore reported that people often followed advice from an algorithm more than the same advice from another person, an effect they called algorithm appreciation. So the pattern depends on the setting and on who is judging.

Two habits guard against the trap. Compare the model and the human on the same set of cases over a long run, not on the case you happen to remember. And decide beforehand how many misses you would accept from a method that wins on average. Without that, one bad forecast can make a good method look broken.

# A decision tree with three questions
@src Green and Mehr, Journal of Family Practice, 1997; Gigerenzer and colleagues on fast and frugal trees
@conf solid

In the 1990s the family physicians Lee Green and David Mehr tried to cut unnecessary admissions to a coronary care unit at a 100-bed rural hospital. Residents on the family practice service had to decide, for patients who might be having a heart attack, between the coronary care unit and an ordinary monitored bed. The researchers handed them cards with probability charts from a regression-based tool, in alternate weeks. The cards made no difference. But after the tool had been presented at a departmental conference, use of the coronary care unit fell sharply, and the residents' sensitivity and specificity matched the tool's best possible performance whether or not they had used the cards.

The authors suggested that the physicians had not needed the probabilities. They had needed to know which clinical facts to look at. Green and Mehr described a simple tree built on those facts. The first question is whether the ECG shows a change in the ST segment. If it does, the patient is treated as high risk and goes to the coronary care unit, and no more questions are asked. If not, the second question is whether chest pain is the chief complaint. If it is not, the patient is low risk and goes to a regular bed. If it is, a third question asks whether any of several other danger signs is present, and that answer decides.

Gerd Gigerenzer and colleagues call a tree of this kind fast and frugal. It is frugal because it uses few pieces of information and fast because each question can end the process. A tree with a given number of questions has one more exit than that number, while a full tree that asks everything has two to the power of that number. Because it has so few parts, it is easy to remember and to audit, and researchers have compared such trees with regression and random forests on many real data sets, where the trees often come close to the more elaborate models.

The choice and order of the questions carry the values. Putting the ST change first, with an immediate exit to high risk, means that the tree sends a likely heart attack to the safe side before anything else is asked. Where a tree places its exits decides which kind of mistake it makes more often, and its questions must come from real outcome data and be tested on patients other than the ones used to build it. This is an example of a method, not a way to judge chest pain, which needs a clinician. It shows that a good rule can be a short list of questions in a fixed order.

# The Nobel economist who split his money in half
@src Markowitz, 1952; Zweig, Money, 1998; DeMiguel, Garlappi and Uppal, 2009; Michaud, 1989
@conf mixed

In 1952 Harry Markowitz published a paper in the Journal of Finance that showed how to choose a mix of investments by weighing each one's expected return against its risk and against the way it moves with the others. It earned him a share of the 1990 Nobel Prize in economics. Yet when Markowitz chose how to invest his own retirement savings, the journalist Jason Zweig reported in 1998, he did not use his method. He said he pictured his regret if the market soared while he was out of it, or fell while he was fully in it, and so he split his contributions evenly between stocks and bonds.

Splitting evenly is the simplest version of what is called the 1/N rule: divide your money equally among N options. In 2009 Victor DeMiguel, Lorenzo Garlappi and Raman Uppal compared it with fourteen sophisticated models for choosing portfolios, tested on several data sets. They reported that none of the models consistently beat 1/N, judged by return per unit of risk and by the amount of trading each required. By their estimate, an optimizing method that estimated its inputs from past returns would need several thousand months of data, many centuries, to overtake 1/N when choosing among dozens of assets.

The reason is estimation error. The optimizing methods need estimates of expected returns and of how every pair of assets moves together, and these have to be guessed from limited history. Returns are very noisy, so the estimates are poor, and an optimizer tends to load up on exactly the assets whose estimates happen to be most flattering. In 1989 Richard Michaud called such optimizers estimation-error maximizers. A 1/N rule estimates nothing, so noise cannot fool it. It pays for that with bias, because it ignores real differences between the assets, and in these data the cost of noisy estimates was bigger than the cost of bias.

The result is not a rule for all cases. Equal weights can be a poor choice when the assets differ greatly in risk, since an even split between a calm bond fund and a volatile stock fund is not an even split of risk, and the findings depend on the data sets and periods tested. As a way of seeing decisions, though, it carries over widely. When you must estimate many numbers from thin evidence, ask whether a rule with nothing to estimate would do almost as well. Simple rules tend to win when data are scarce and noisy, and complex ones when data are plentiful and stable.

# Accountable to whom?
@src Lerner and Tetlock, Psychological Bulletin, 1999; Tetlock and Boettger, 1989
@conf mixed

It seems obvious that people think harder when they know they will have to answer for a decision. In 1999 Jennifer Lerner and Philip Tetlock reviewed decades of experiments on the idea in Psychological Bulletin, in a paper called Accounting for the effects of accountability. Their central finding was that accountability can reduce cognitive biases, leave them unchanged or make them stronger, and that which one happens depends on the details of who is asking and when.

The helpful kind has a recognizable shape. People are told before they form a view that they will have to explain their judgment to an audience whose opinions they do not know, and that the audience cares about their reasoning and not only their conclusion. Under those conditions, experiments found, people tend to take in more of the evidence, consider more than one side and anticipate objections, a pattern Tetlock called preemptive self-criticism. The thinking becomes more complex and less quick to settle.

The unhelpful kinds are common. If people know what the audience wants to hear, they tend to shift toward it, a conformity that has been called the acceptability heuristic. If they must justify a decision they have already made, they use their effort to defend it. And some biases get worse. In 1989 Tetlock and Boettger found that accountability magnified the dilution effect, in which irrelevant information weakens a prediction that the relevant information supports. Being watched does not guarantee clearer thinking. It changes what the thinking is for.

In ordinary life this suggests simple rules. Ask people for their reasoning in writing before positions are shared. Have the leader speak last, so that nobody can tune an answer to the boss. Make clear that the reasoning will be reviewed, and not only whether the result came out well. Most of the experiments were short laboratory tasks with students, so the findings are better evidence for these mechanisms than for how a particular company or committee will behave.

# Putting a number on a year of health
@src Zeckhauser and Shepard, 1976; Pliskin, 1974; ECHOUTCOME study; Oregon Medicaid, 1989 to 1992
@conf mixed

A quality-adjusted life year, or QALY, is a unit that combines how long a person lives with how well. One year in perfect health counts as 1, death counts as 0, and a year lived with, say, limited mobility and chronic pain might be given 0.5. Some states are rated below zero, as worse than dead. A treatment's benefit is the change in the health rating multiplied by the years it lasts. If a treatment lifts someone from 0.5 to 0.8 for four years, it gains 1.2 QALYs. Divide its cost by that figure and you get a price per QALY. At a cost of 24,000 pounds, this treatment would cost 20,000 pounds per QALY.

The term first appeared in print in a 1976 article by Richard Zeckhauser and Donald Shepard, building on earlier work, including a 1974 Harvard doctoral thesis by Joseph Pliskin. Britain's National Institute for Health and Care Excellence, known as NICE, which was founded in 1999 under an earlier name, has used cost per QALY ever since in judging which treatments the National Health Service should pay for, and the threshold usually cited is in the range of 20,000 to 30,000 pounds.

The case for the measure is that a fixed budget forces choices. A hip replacement, a cancer drug and a smoking program cannot be compared without a common unit. With no explicit measure, choices still get made, but by lobbying, headlines and the appeal of a single visible patient.

The objection is that the ratings can discount lives. In 1989 Oregon began ranking medical services for its Medicaid program using cost per QALY. In 1992 the federal health secretary, Louis Sullivan, said that the plan in substantial part valued the life of a person with a disability less than the life of a person without one, and the plan was found to violate the Americans with Disabilities Act. Oregon reworked its approach. A European study, ECHOUTCOME, surveyed 1,361 people from academia in Belgium, France, Italy and the United Kingdom and concluded that their preferences did not fit the assumptions on which QALYs rest, although NICE replied that the study was limited.

When a number like cost per QALY is quoted, ask who supplied the quality ratings, patients or the general public, whether a year counts the same for everyone, and what the figure leaves out, such as how severe the illness is. A QALY is a tool for making a trade-off explicit. It does not answer which life matters more.

# The card puzzle with an impossible ace
@src Johnson-Laird and Savary, Cognition, 1999; Khemlani and Johnson-Laird, Memory and Cognition, 2009
@conf solid

Here is a puzzle about a hand of cards. Only one of these two statements is true. First: the hand contains a king or an ace, or both. Second: the hand contains a queen or an ace, or both. Is it possible that the hand contains an ace? Most people who try it say yes, and it feels obvious. The right answer is no. If there were an ace, both statements would be true, but the puzzle says only one is. The reasoning is short once you see it, which is what makes the first answer so striking.

Philip Johnson-Laird and Fabien Savary reported in 1999, in the journal Cognition, that inferences like this are a systematic kind of error, which they called illusory inferences. Their explanation comes from the mental model theory of reasoning, which says that people reason by imagining the possibilities in which the premises are true. The models normally represent what is true and leave out what is false. In the puzzle, the first statement yields the possibilities king, ace, and king with ace. The second yields queen, ace, and queen with ace. An ace appears in both lists, so it seems possible. What the picture leaves out is that in an ace case the other statement is true as well, which breaks the rule that only one can be.

The theory predicts which problems will produce illusions and which will not. Three experiments in 1999 confirmed that the illusions occurred systematically and ruled out several other explanations. A 2009 paper by Sangeet Khemlani and Johnson-Laird, in Memory and Cognition, extended the work to embedded disjunctions and found that asking people to make auxiliary inferences could reduce the illusions.

The practical lesson concerns phrases such as only one of these is true, or one or the other but not both. They require you to hold in mind what is false as well as what is true. One way to do that is to take each candidate possibility, here the ace, and test it against every premise, asking what would be true and what false if it held. Another is to write out what it would mean for each statement to be false. Intuition follows the picture of what is true. Logic requires you to check the part of the picture that is missing.

# The coin that wakes you twice
@src Elga, Analysis, 2000; Lewis, Analysis, 2001; Piccione and Rubinstein, 1997
@conf contested

On Sunday a volunteer is told how an experiment will go. A fair coin will be tossed. If it lands heads, she will be woken once, on Monday. If it lands tails, she will be woken on Monday and again on Tuesday, but between the two wakings a drug will erase her memory of the first, so each waking feels identical. Each time she is woken she is asked how likely she thinks it is that the coin landed heads, and the puzzle is what she ought to answer.

The puzzle is called the Sleeping Beauty problem. The philosopher Arnold Zuboff formulated it in the 1980s and published it in 1990, the economists Michele Piccione and Ariel Rubinstein analyzed a version in 1997 in a paper on decisions with imperfect memory, and Adam Elga gave it its standard form in a 2000 paper in the journal Analysis. Elga argued for one third.

The thirders' case is that when she wakes there are three situations she might be in, heads on Monday, tails on Monday and tails on Tuesday, and she cannot tell them apart, so each is equally likely and heads has a probability of one third. A betting version supports this. If she bets on tails at even odds every time she is woken, she loses once when the coin lands heads and wins twice when it lands tails, so she comes out ahead over many runs. The halfers, led by David Lewis in a 2001 reply, say that she knew all along she would be woken at least once, so waking up tells her nothing new, and her credence should stay at the one half she had on Sunday.

A third view says that both answers are correct, for different questions. If the question is what fraction of experiments end in heads, the answer is one half. If it is what fraction of wakings follow a heads toss, the answer is one third. Philosophers still disagree, and there is no settled consensus. The puzzle matters because our usual rules for updating beliefs assume that you know who and when you are, and that you are counted once. When memories can be erased or copies made, it becomes unclear what should be counted, and similar counting questions arise in arguments about when in history you are likely to have been born.

Before arguing about a probability, say what is being counted. Many disputes about odds turn out to be disputes about the thing being counted, here experiments against wakings.

