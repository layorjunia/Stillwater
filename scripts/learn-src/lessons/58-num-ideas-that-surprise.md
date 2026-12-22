@series num
@conf solid

# The birthday paradox
@src von Mises, 1939; Diaconis and Mosteller, J. American Statistical Association, 1989
@conf solid

Put twenty-three people in a room and the chance that at least two share a birthday is a little better than even, about 50.7 percent. At fifty-seven people it passes 99 percent, and at seventy it is about 99.9 percent. Most people guess a number near 180, half the days in a year, because they are answering a different question: how many people does it take to match one particular birthday? The problem is usually credited to the mathematician Richard von Mises, who posed it in 1939. It is called a paradox only because the answer clashes with intuition, not because anything in it contradicts itself. The standard version assumes 365 equally likely birthdays and ignores February 29.

The easiest way to compute it is to find the chance that nobody matches and subtract that from one. The second person must avoid the first person's date, with probability 364 over 365. The third must avoid two dates, 363 over 365, and so on. Multiply those fractions together for twenty-three people and you get about 0.493, which leaves 0.507 for at least one match. The same fact shows up when you count pairs. Twenty-three people form 23 times 22 divided by 2, or 253 pairs, and each pair has a one in 365 chance of matching. That is about 0.69 expected matching pairs per room, and a chance of no match near one half. The number of pairs grows with the square of the head count, so coincidences pile up much faster than people do.

The personal version of the question has a very different answer. The chance that at least one of 22 other people shares your own birthday is only about 6 percent, and you would need 253 other people to reach even odds. The two questions differ by exactly what the lesson turns on: one counts every pair in the room, the other counts only the pairs that include you.

Real birthdays are not evenly spread over the year, but uneven spread makes matches slightly more likely, not less, so twenty-three works as a rough rule.

The same arithmetic governs any system with N possible values: a repeat becomes likely after about 1.18 times the square root of N draws. Computer security depends on this. A hash function that produces 128-bit fingerprints has 2 to the power 128 possible outputs, yet a search for two different inputs with the same fingerprint, called a birthday attack, needs only about 2 to the power 64 tries. That is why designers want hash outputs twice as long as the strength they hope to get against collisions. The everyday use is simpler. When a coincidence among many people or events seems startling, ask how many pairs there were, and the surprise usually shrinks.

# The rule of 72
@src Pacioli, Summa de arithmetica, 1494; standard compound-interest mathematics
@conf solid

To estimate how long money takes to double at a steady yearly rate, divide 72 by the rate expressed as a percent. At 6 percent the answer is 12 years, at 9 percent it is 8, and at 2 percent it is 36. Run it the other way and it shows how fast a fixed rate eats a price level: at 3 percent inflation, prices double in about 24 years, so a dollar loses half its buying power. It works for any quantity that grows by a constant percentage, such as a population, a debt on which nothing is paid, or a fee charged as a share of assets. A card balance at 18 percent a year, left alone, roughly doubles in 4 years.

The rule is an approximation of an exact formula. Money doubles when one plus the rate, raised to the number of years, equals 2, so the years needed equal the natural logarithm of 2 divided by the natural logarithm of one plus the rate. For small rates the denominator is close to the rate itself, and the natural logarithm of 2 is 0.693, which gives a rule of 69.3 divided by the percent. That is the exact answer for continuous compounding. For yearly compounding the true time runs a little longer, and 72 fits best near 8 percent, where the real doubling time is 9.01 years and the rule says 9. Seventy-two is used instead of 69 or 70 mainly because it divides evenly by 2, 3, 4, 6, 8, 9 and 12, which makes mental arithmetic easy.

The accuracy is good across ordinary rates. At 2 percent the exact time is 35.0 years against the rule's 36, at 6 percent it is 11.9 against 12, and at 10 percent it is 7.3 against 7.2. It drifts at the extremes: at 20 percent the exact time is 3.8 years while the rule gives 3.6.

The earliest printed appearance is usually credited to Luca Pacioli, a Franciscan friar and mathematician, in his Summa de arithmetica, published in Venice in 1494. He tells the reader to divide 72 by the interest rate to learn the years to double, but gives no derivation, and the rule may be older.

The limit to remember is the word steady. Real returns vary from year to year, and variation costs something: an investment that gains 50 percent one year and loses 50 percent the next does not break even, since 1.5 times 0.5 is 0.75, a loss of a quarter. So the rule gives a doubling time only for a fixed rate, and it ignores taxes and fees. Its best use is comparison. Doubling in 12 years against doubling in 24 is a clearer picture of 6 percent against 3 percent than the two small numbers are.

# Folding a piece of paper
@src Gallivan, How to Fold Paper in Half Twelve Times, 2002; Guinness World Records
@conf solid

Take ordinary printer paper, about a tenth of a millimeter thick. Every fold in half doubles the number of layers, so the thickness after n folds is 0.1 millimeter times 2 to the power n. Seven folds give 128 layers, about 13 millimeters, roughly a notebook. Ten folds give 1,024 layers, about a hand's width. Twenty-three folds give about 840 meters, close to the height of the tallest buildings. Forty-two folds give about 440,000 kilometers, farther than the Moon's average distance of about 384,000 kilometers, and 51 folds would pass the Sun. The arithmetic is exact, but it describes paper that does not exist, because real paper cannot be folded that many times.

For a long time it was commonly said that no sheet could be folded in half more than seven or eight times. The reason is geometry. Each fold halves the length while doubling the stack, and the bend of a thick stack cannot be perfectly sharp, so a curved loop of paper at the edge uses up length at every fold. In 2001 Britney Gallivan, a junior at a high school in Pomona, California, took up a challenge from a math teacher, worked out how much paper a given number of folds requires, and found that the length needed grows roughly fourfold with each extra fold in one direction. On January 27, 2002, using a roll of tissue about 4,000 feet long, or 1.2 kilometers, she folded it in half twelve times. She published her method as a short booklet, and Guinness lists the feat. A later group of students is reported to have reached thirteen folds, but only by taping several rolls together.

Her result matters because it replaced a rule of thumb with a calculation. The impossibility was not a law of nature but a statement about how much material a person had tried to use.

The deeper use of the example is for judging doubling in real life. The last fold adds as much thickness as all the earlier folds combined, since 1 plus 2 plus 4 up to 2 to the power n minus 1 always falls one short of 2 to the power n. A process that doubles looks unimpressive for most of its life and then does most of its work at the end. When you read that something doubles every year or every few months, ask what the thirtieth step looks like, not the third.

# The pigeonhole principle
@src Dirichlet, Schubfachprinzip, 1834; Dirichlet's approximation theorem
@conf solid

If more than n objects are placed into n boxes, some box holds at least two objects. That is the whole principle. Put eleven pigeons into ten holes and one hole has two. The German mathematician Peter Gustav Lejeune Dirichlet used it in number theory, and the German name, Schubfachprinzip, means the drawer principle. Dirichlet's treatment in 1834 gave it its name, though the French Jesuit Jean Leurechon wrote down a version of it in 1622. A stronger form says that n objects in k boxes force some box to hold at least n divided by k of them, rounded up.

The conclusion can be surprising because you never look inside a box. A human scalp carries well under a million hairs, usually somewhere around a hundred thousand, so the hair count of any head is one of fewer than a million possible numbers. In a city of more than a million people, two must therefore have exactly the same number of hairs. The argument does not say who they are, or what the number is. It proves that a match exists. Other cases are as simple: among any 13 people two were born in the same month, and among any 367 people two share a birthday. Among any 11 whole numbers, two have a difference divisible by 10, because there are only ten possible remainders when dividing by 10, and two numbers with the same remainder differ by a multiple of 10.

Dirichlet's own use was deeper. He showed that for any real number and any whole number N, there is a fraction p over q, with q no larger than N, that comes within 1 over (q times N) of it. Take the fractional parts of the number times 0, 1, 2 up to N. That gives N plus 1 values in the interval from 0 to 1, which splits into N boxes of width 1 over N, so two values land in one box, and their difference gives the fraction. The theorem means every irrational number has infinitely many fraction approximations with error under 1 over q squared.

Computing offers a practical case. No lossless compression method can shrink every file, since there are 2 to the power n files of n bits but only 2 to the power n, minus 1, strings shorter than that, so two files would have to share one compressed form. A pure counting argument sets a limit that no cleverness can get around.

# Pascal's triangle
@src Pascal, Traité du triangle arithmétique, 1654, printed 1665; Yang Hui, 1261; Zhu Shijie, 1303
@conf solid

Write a 1 at the top. Below it, write 1 and 1. Every number in each new row is the sum of the two numbers above it, with 1s down both edges. The rows read 1 2 1, then 1 3 3 1, then 1 4 6 4 1, and so on. Blaise Pascal wrote a treatise on the triangle in 1654, printed in 1665 after his death, but the pattern was known much earlier. In China it is called Yang Hui's triangle, after the mathematician who showed it in 1261, and Zhu Shijie drew it again in 1303. In Iran it is named for Omar Khayyam, and in India, writers on poetic meter described a version of it, in commentaries more than a thousand years old. Pascal's contribution was to study its properties systematically and to put it to work on probability.

The entry in row n at position k, counting from zero, is the number of ways to choose k items from a set of n. In row 5, which reads 1 5 10 10 5 1, the 10 says that there are ten ways to choose two people from five. The same numbers are the coefficients when you expand a power of a sum: the square of a plus b is a squared, plus 2ab, plus b squared, which is row 2, and the cube gives 1 3 3 1. Each row adds up to 2 to the power n, since each of n items is either in a chosen group or out.

This is why the triangle turned up in a famous correspondence. In 1654 Pascal and Pierre de Fermat exchanged letters on how to split the stakes of an interrupted game, the problem of points, and their solutions helped found probability. Row 4 gives a concrete case. In four fair coin tosses, the counts 1, 4, 6, 4, 1 out of 16 are the numbers of ways to get 0, 1, 2, 3 or 4 heads, so exactly two heads has a chance of 6 in 16, or 37.5 percent.

Other patterns sit in the triangle. The first rows read as powers of 11, from 1 to 11 to 121 to 1,331 to 14,641. One diagonal lists the counting numbers and the next lists the triangular numbers 1, 3, 6, 10, 15. If you color the odd entries, a nested pattern of triangles called the Sierpinski triangle emerges. A single rule of addition produces counting, probability and algebra at once.

# Perfect numbers
@src Euclid, Elements, Book IX; Euler, 18th century; Ochem and Rao, Mathematics of Computation, 2012
@conf solid

A number is perfect when it equals the sum of its proper divisors, meaning the numbers that divide into it evenly, not counting itself. The divisors of 6 are 1, 2 and 3, and 1 plus 2 plus 3 is 6. The divisors of 28 are 1, 2, 4, 7 and 14, which add up to 28. When the sum falls short, as with 8, whose proper divisors total 7, the number is called deficient. When the sum is larger, as with 12, whose proper divisors total 16, it is abundant. The next perfect numbers are 496 and 8,128, and the Greek writer Nicomachus listed these four around AD 100. The fifth, 33,550,336, was mentioned by the Arab mathematician Ibn Fallus in the 1200s and appears in a European manuscript of the 1400s.

Euclid, in Book IX of his Elements, around 300 BC, gave a recipe. If the number 2 to the power p, minus 1, is a prime, then that prime multiplied by 2 to the power (p minus 1) is perfect. For p equal to 2 it gives 2 times 3, which is 6. For p equal to 3 it gives 4 times 7, or 28; for 5, 16 times 31, or 496; and for 7, 64 times 127, or 8,128. The primes of this form are called Mersenne primes, after the French friar Marin Mersenne, who studied them in the 1600s. They are scarce: for p equal to 11, the number 2,047 is 23 times 89, so no perfect number appears.

In the 1700s Leonhard Euler proved the reverse, so that every even perfect number has Euclid's form, and the proof appeared in print after his death. The two results together tie even perfect numbers one-to-one to Mersenne primes. Today a little over fifty Mersenne primes are known, found mostly by volunteers running the Great Internet Mersenne Prime Search. The largest, found in 2024, is 2 to the power 136,279,841, minus 1, a number with more than 41 million digits. No one knows whether the list is endless.

Odd perfect numbers are the open question. None has ever been found, and none has been ruled out. Euler showed that one would have to take a restricted form, a prime to a power times a perfect square. In 2012 Pascal Ochem and Michaël Rao showed that any odd perfect number would be larger than 10 to the power 1500. The problem goes back to antiquity, which makes it one of the oldest questions in mathematics that remains unanswered.

# Hilbert's problems
@src Hilbert, Mathematical Problems, 1900; Gödel, 1931 and 1940; Cohen, 1963; Matiyasevich, 1970
@conf solid

On August 8, 1900, the German mathematician David Hilbert spoke at the Second International Congress of Mathematicians in Paris. His talk, Mathematical Problems, is remembered for a list of 23 problems that he thought would shape the new century. He did not have time to present them all. He described ten aloud, numbers 1, 2, 6, 7, 8, 13, 16, 19, 21 and 22, and the printed version carried all 23. An English translation by Mary Winston Newson appeared in 1902. The list covered the foundations of mathematics, number theory, algebra and geometry, and it worked as an agenda for decades because each problem was stated sharply enough that an answer would be recognized.

Several were settled in ways that Hilbert did not expect. The first asked whether any infinite set is larger than the whole numbers and smaller than the real numbers, the continuum hypothesis. Kurt Gödel showed in 1940 that it cannot be disproved from the standard axioms of set theory, and Paul Cohen showed in 1963 that it cannot be proved from them either, so it is independent of them. The tenth asked for a method that decides whether any polynomial equation with whole-number coefficients has whole-number solutions. Work by Martin Davis, Hilary Putnam and Julia Robinson was completed in 1970 by Yuri Matiyasevich, and the answer was that no such method exists. That problem was not among the ten Hilbert gave in his talk.

The second problem asked for a proof that the rules of arithmetic can never lead to a contradiction. In 1931 Gödel's incompleteness theorems showed that a consistent system strong enough for arithmetic cannot prove its own consistency, which ended Hilbert's hope for a proof in the form he imagined, though Gerhard Gentzen proved arithmetic consistent in 1936 by stronger methods. How completely this settles the second problem is still debated. The eighth problem contains the Riemann hypothesis, which remains open and carries a one million dollar prize from the Clay Mathematics Institute. A few problems, such as the sixth, on the axioms of physics, are loose enough that mathematicians disagree about what a solution would be.

Near the start of the printed lecture Hilbert states his faith that every well-posed problem can be solved, adding that in mathematics there is no ignorabimus, meaning no we shall not know. In 1930, at Königsberg, he ended a retirement address with the words that are cut on his gravestone, we must know, we will know. The results of the following decades showed that the picture was more complicated, since some questions provably cannot be settled within a given system. The lasting lesson is about method: a short list of precise open questions can direct the work of a field.

# Why 0.999 is 1
@src Richman, Mathematics Magazine, 1999; standard real analysis
@conf solid

The decimal 0.999 followed by nines without end is not close to 1, and it does not approach 1. It is another way of writing 1. This feels wrong to many people, including many students who have taken calculus, who sense that a gap must remain. The sense is natural, but the gap does not exist. Many numbers have two decimal forms. One half is 0.5, and it is also 0.4999 with the nines continuing, and the same holds for any number whose decimal ends. These are the only real numbers with two expansions, and they are no more strange than the fact that one half and two fourths are the same number.

There are several independent ways to see it. Since one third is 0.333 repeating, three times one third, which is 1, equals 3 times 0.333 repeating, or 0.999 repeating. With algebra, let x be 0.999 repeating. Then 10x is 9.999 repeating, and subtracting x from 10x leaves 9, so 9x is 9 and x is 1. As a sum, 0.999 repeating means 9 over 10, plus 9 over 100, plus 9 over 1,000, and so on, a geometric series whose first term is 0.9 and whose ratio is 0.1, and the sum of such a series is the first term divided by one minus the ratio, which is 0.9 divided by 0.9, or 1. Finally there is a gap argument. Two different real numbers always have another number between them, such as their average, yet nothing can be placed between 0.999 repeating and 1, since the difference after k nines is 1 over 10 to the power k, which falls below any positive amount you name.

The feeling that something is missing comes from reading the nines as a process, a person writing digits forever and always one step short. In standard mathematics a repeating decimal is a fixed number, defined as the limit of the finite versions 0.9, 0.99, 0.999 and so on. Their distance from 1 is 0.1, then 0.01, then 0.001, and it shrinks below every positive size, so the limit is exactly 1. This definition of limit was made rigorous in the 1800s.

There are number systems with infinitely small quantities, and mathematician Fred Richman showed in 1999 that one can build decimal systems in which 0.999 repeating and 1 differ, but only by giving up familiar rules. In ordinary arithmetic the two are the same. The method also has a use: to turn 0.272727 repeating into a fraction, multiply by 100, subtract the original, and get 99x equals 27, so x is 27 over 99, which is 3 over 11.

# The St. Petersburg paradox
@src Bernoulli, Commentarii Academiae Scientiarum Imperialis Petropolitanae, 1738; Menger, 1934
@conf solid

A fair coin is tossed until it first lands heads. If that happens on the first toss you win 2 dollars, on the second 4 dollars, on the third 8, and so on, doubling each time. How much would you pay to play? The chance of the first heads arriving on toss n is one half to the power n, and the prize is 2 to the power n, so every possible outcome adds exactly 1 dollar to the average. With no end to the tosses, the expected value is infinite. Yet the game is not attractive. Half the time you win 2 dollars, and three times in four you win 4 dollars or less. Most people will offer only a few dollars to play.

The puzzle was posed by Nicolaus Bernoulli in a 1713 letter to Pierre Rémond de Montmort. It takes its name from the 1738 paper by his cousin Daniel Bernoulli in the journal of the St. Petersburg academy, where he had been working. Daniel's answer was that the worth of money is not its amount. A dollar means more to a person with little than to one with much, and he suggested that value rises with the logarithm of wealth. Under that rule the expected benefit of the game is finite. For someone with 1,000 dollars the fair price comes to about 11 dollars. Gabriel Cramer had suggested a similar fix, using the square root of the amount, in a 1728 letter.

A second explanation does not need a theory of value at all. No one can pay an unlimited prize. If the host can pay at most a million dollars, the expected value falls to about 21 dollars, and with a billion dollars it is only about 31. The infinite average depends on tiny chances of astronomical payouts that nobody could actually pay. In 1934 the mathematician Karl Menger pointed out that the logarithm does not fully escape the paradox, since a game whose prizes grow much faster still has an infinite expected utility, so he argued that utility has to be bounded.

The episode shaped later work. It led to expected utility theory, formalized by John von Neumann and Oskar Morgenstern in 1944, and Daniel Bernoulli's diminishing returns anticipated the marginal utility that economists developed in the 1870s. The practical point is that an average payoff is not the same as a value when risk and ruin are in play. It is why people buy insurance at prices above the average loss, and why one huge rare outcome should not decide an ordinary choice.

# Bayes and his theorem
@src Bayes and Price, Philosophical Transactions, 1763; Laplace, 1774; Casscells et al., 1978
@conf solid

Thomas Bayes was an English Presbyterian minister, born around 1701, who was elected a Fellow of the Royal Society in 1742 and died in Tunbridge Wells in 1761. He published little under his own name. After his death his friend Richard Price found an essay among his papers, An Essay on a Problem in the Doctrine of Chances, edited it, added an introduction and an appendix, and had it read to the Royal Society in December 1763. It was printed in the society's Philosophical Transactions. The problem was the reverse of the one earlier probability writers had solved: given that an event has happened some number of times in a number of trials, how likely is it that its underlying chance lies within a given range? Bayes pictured a ball thrown onto a table and later balls that landed to its left or right, each one telling you a little more about where the first ball lay.

The modern rule is a simple one. Start with a prior probability for a hypothesis, then multiply it by how likely the new evidence would be if the hypothesis were true, and rescale. The rule in its modern algebraic form owes more to Pierre-Simon Laplace, who reached the same principle independently in 1774 and applied it widely.

The case that most people get wrong shows what the rule does. Suppose a condition affects 1 person in 1,000, and a test always catches it but also gives a false alarm for 5 percent of healthy people. Test 1,000 people: the one real case is flagged, along with about 50 healthy people. So someone with a positive result has about a 1 in 51 chance of having the condition, near 2 percent, not 95 percent. In a small 1978 survey at Harvard-affiliated hospitals, the most common answer from doctors and students to a question of this kind was 95 percent. The error comes from ignoring how common the condition is. This is an example of how evidence works, not a guide to any person's health.

Bayesian methods were disputed for much of the twentieth century, since the prior is a judgment and statisticians such as Ronald Fisher objected to it. They returned through the work of Harold Jeffreys and Leonard Savage, and especially after the 1990s, when computers could handle the calculations. During the Second World War Alan Turing and I. J. Good measured evidence in units called bans in their code-breaking work. The usable lesson is to ask first how common something is, and only then how accurate the evidence is. Different priors with little data can give different answers, but with plenty of data they tend to converge.

# Epidemics and the number R
@src Kermack and McKendrick, Proc. Royal Society A, 1927; Anderson and May, Infectious Diseases of Humans, 1991
@conf solid

In 1927 William Kermack, a chemist, and Anderson McKendrick, a physician and mathematician, both Scots, published A Contribution to the Mathematical Theory of Epidemics. They sorted a population into three groups: susceptible people who can catch the disease, infected people who can pass it on, and recovered people who are immune or have died. Two rules move people between the groups. Susceptible people become infected at a rate proportional to how often they meet infected people, and infected people recover at a steady rate. The model was checked against deaths in the plague epidemic in Bombay in 1905 and 1906. It is known as the SIR model, and most disease models since are variations on it.

The central number is the basic reproduction number, written R-naught: the average number of people one infected person infects when everyone around them is susceptible. If it is above 1 each case produces more than one new case and the outbreak grows; below 1 it fades. It is not a fixed property of a germ. It combines how infectious the germ is, how long people stay infectious and how often people mix, so the same disease has different values in different places. Measles is usually put at 12 to 18, among the highest of any human disease, while seasonal influenza is usually put at around 1.3. Early estimates for the original COVID-19 virus were mostly between 2 and 3.

Once part of a population is immune, what matters is the effective reproduction number, which is R-naught times the share still susceptible. The epidemic turns around when that falls to 1, which happens when the immune share reaches 1 minus 1 over R-naught. That is 50 percent for an R-naught of 2, 75 percent for 4, and about 93 percent for 15. This is the arithmetic behind herd immunity. An epidemic ends before everyone is infected, but it also overshoots the threshold, because people already infected keep passing it on. With an R-naught of 2 the model predicts that about 80 percent of the population is eventually infected if nothing changes, and with 3 about 94 percent.

The model rests on simplifications: everyone mixes evenly, rates are constant, and immunity lasts. Real outbreaks break all of these, so later versions add a stage for people who are infected but not yet infectious, age groups, networks of contacts and changing behavior. Transmission is also uneven. In many outbreaks a minority of cases cause most of the spread, so the average R-naught hides a wide spread of experience. The number is best read as a way to see how growth, immunity and contact interact, not as a forecast.

# The logistic map and chaos
@src May, Nature, 1976; Li and Yorke, American Mathematical Monthly, 1975; Feigenbaum, 1978
@conf solid

In 1976 the physicist turned ecologist Robert May published Simple Mathematical Models with Very Complicated Dynamics in Nature. The model is a rule for turning this year's population into next year's: next equals r times x times (1 minus x), where x is the population as a fraction of the most the environment can hold, between 0 and 1, and r is a growth rate. When x is small the population grows by about r, and when it is near full the factor of 1 minus x pulls it back down. It is a yearly version of the logistic growth that Pierre Verhulst described in 1838. Anyone can run it on a pocket calculator, and May did not present it as an exact model of any real animal. His point was what such a simple rule could do.

For r below 1 the population dies out. From 1 to 3 it settles on a steady value, which is 1 minus 1 over r; at r equal to 2.5 that is 0.6. At r above 3 the steady state becomes unstable and the population alternates between two values every year. Near 3.449 it splits again into a cycle of four, near 3.544 a cycle of eight, and the splits come faster until about 3.57, beyond which the sequence never repeats. Mitchell Feigenbaum found in 1975 and 1978 that the gaps between successive splits shrink by a fixed ratio, about 4.669, and that the same ratio appears in many unrelated systems with a similar shape. It has also been measured in laboratory experiments on fluids.

In the chaotic region the rule is exact, with no randomness anywhere, yet the future cannot be foreseen. Start two runs at r equal to 4 from 0.2 and 0.200001. After about 18 steps they differ completely, since a tiny gap roughly doubles each year. The mathematicians Tien-Yien Li and James Yorke had given this behavior its name in 1975, in a paper titled Period Three Implies Chaos. The practical meaning is that if you can measure the present only to a limited accuracy, the long-term outcome is out of reach, however good the rule.

May ended his paper with a plea that these simple equations be taught to students early. Whether natural populations are chaotic is still argued, because real data are noisy and the environment changes. One well-known laboratory study that found chaos in a population of flour beetles was published in 1997. The durable lesson is the separation of two ideas that sound alike: a system can be fully determined and still be unpredictable in practice.

# The Game of Life
@src Gardner, Scientific American, October 1970; Berlekamp, Conway and Guy, Winning Ways, 1982
@conf solid

The Game of Life was devised in 1970 by the Cambridge mathematician John Conway, who wanted a simpler cousin of the self-replicating machines that John von Neumann had designed. It is played on an endless grid of squares, each alive or dead, and there are no players: you set up a starting pattern and watch. At each step every cell counts its eight neighbors. A live cell with two or three live neighbors survives; with fewer it dies of loneliness, and with more it dies of overcrowding. A dead cell with exactly three live neighbors comes alive. All cells update at once. Martin Gardner described it in his Mathematical Games column in Scientific American in October 1970, and it spread through university computer rooms.

The surprise is how much these rules produce. Some patterns, such as a two-by-two block, never change. A blinker of three cells flips between horizontal and vertical forever. A glider, five cells, moves one square diagonally every four steps and travels across the grid until it hits something. Other starts are wild: the five-cell shape called the R-pentomino churns for 1,103 steps before it settles into a few stable pieces and gliders flying away. Conway had offered a prize of 50 dollars for a pattern that grows without bound, and in 1970 Bill Gosper's group at MIT found one, the glider gun, which fires a new glider every 30 steps.

Guns and gliders turned out to be building blocks. Gliders can carry signals, streams of them can be crossed or collided to make logic gates, and Conway, Elwyn Berlekamp and Richard Guy showed in Winning Ways in 1982 that Life can run any computation that a general-purpose computer can. One consequence is that there is no general method to tell whether a given starting pattern will eventually die out, since that is the halting problem in another form. Working computers, including a Turing machine, have since been built inside the grid, the first of them by Paul Rendell around 2000.

Life is not a model of biology, and its name is a metaphor. What it shows is narrower: complicated, organized behavior can come from local rules with no overall plan, and it can be impossible to predict except by running it. Conway, who died in 2020, was said to be a little tired of being known mainly for it. The lesson reaches well beyond the grid, since the rules of a system and the behavior of the whole are different things.

# Euler's formula for solids
@src Euler, 1750 and 1758; Cauchy, 1811; Lhuilier, 1813; Poincaré, 1895
@conf solid

Count the corners, edges and faces of a solid with flat sides. A cube has 8 corners, 12 edges and 6 faces; a pyramid on a square base has 5, 8 and 5; a tetrahedron has 4, 6 and 4. In every case corners minus edges plus faces comes to exactly 2. Leonhard Euler described this in a letter to Christian Goldbach in 1750 and published it in 1758. René Descartes had a closely related result in notes from about 1630 that were not printed in his lifetime. The surprise is that the count does not depend on size, angle or how irregular the solid is, so long as it is a simple solid with no holes.

Euler's own argument had gaps. Adrien-Marie Legendre gave a proof in 1794 that used the geometry of the sphere, and Augustin-Louis Cauchy gave another in 1811. Cauchy's idea is easy to picture. Remove one face and stretch the rest flat into a network drawn on a plane. Then delete edges and corners one at a time in ways that leave corners minus edges plus faces unchanged, until a single triangle remains, which scores 3 minus 3 plus 1, or 1. Put the missing face back and you have 2.

The condition about holes matters. In 1812 and 1813 Simon Lhuilier pointed out that a solid with a hole through it does not obey the rule. A square picture frame built from flat faces has 16 corners, 32 edges and 16 faces, which gives 0, the same as a donut. In general, with g holes the count is 2 minus 2g. The number is now called the Euler characteristic. It does not change when a shape is stretched, which makes it an early example of topology, and Henri Poincaré extended it to higher dimensions in the 1890s.

It also works as a tool for proving that things are impossible. Take a ball built only from pentagons and hexagons, with three faces at each corner, such as a soccer ball. Combining the counts with Euler's formula shows that the number of pentagons is exactly 12, however many hexagons there are. A soccer ball has 12 pentagons and 20 hexagons, and the carbon molecule C60, discovered in 1985 by Harold Kroto, Robert Curl and Richard Smalley, has the same shape. The formula settles in advance what a structure can be.

# The five solids
@src Plato, Timaeus; Euclid, Elements, Book XIII; Kepler, Mysterium Cosmographicum, 1596
@conf solid

A Platonic solid is a convex solid whose faces are all the same regular polygon, with the same number of faces meeting at every corner. There are five. The tetrahedron has 4 triangular faces, 4 corners and 6 edges. The cube has 6 squares, 8 corners and 12 edges. The octahedron has 8 triangles, 6 corners and 12 edges. The dodecahedron has 12 pentagons, 20 corners and 30 edges, and the icosahedron has 20 triangles, 12 corners and 30 edges. They fall into pairs: swap the faces and corners of a cube and you get an octahedron, and the same exchange links the dodecahedron and icosahedron, while the tetrahedron pairs with itself. Role-playing dice use exactly these five shapes.

The proof that there can be no sixth is short, and it closes Book XIII of Euclid's Elements. At each corner at least three faces must meet, and their angles must add up to less than 360 degrees, or the corner would be flat. Equilateral triangles have 60-degree angles, so three, four or five can meet at a corner, giving the tetrahedron, octahedron and icosahedron, while six would lie flat. Squares have 90 degrees, so only three fit, giving the cube. Pentagons have 108 degrees, so again only three fit, giving the dodecahedron. Three hexagons already make 360 degrees, and larger polygons are worse.

The Greeks gave the solids a place in their picture of nature. In the Timaeus, around 360 BC, Plato matched fire with the tetrahedron, the sharpest shape, earth with the stable cube, air with the octahedron and water with the icosahedron, which rolls most easily. The dodecahedron he assigned to the whole heavens. Ancient sources credit the mathematician Theaetetus with early work on these solids. The solids do appear in nature: many viruses have shells with the symmetry of an icosahedron.

In 1596 Johannes Kepler published a bolder idea. Only six planets were known, and there are exactly five gaps between six orbits. He proposed that each gap holds one solid, with a sphere around it and a sphere inside it, from Saturn inward: cube, tetrahedron, dodecahedron, icosahedron, octahedron. It failed. Better measurements did not fit it, and the discovery of Uranus and Neptune left it with no place for them. But the effort led Kepler to study the data closely, and in 1609 and 1619 to his laws of planetary motion.

# Packing oranges
@src Kepler, 1611; Hales, Annals of Mathematics, 2005; Hales et al., Forum of Mathematics, Pi, 2017
@conf solid

A grocer stacks oranges in layers, each orange resting in the hollow formed by three below. In this face-centered cubic arrangement each sphere touches twelve others and fills pi divided by the square root of 18 of the space, which is about 74 percent. Pour the same oranges into a box without arranging them and they fill only about 64 percent. Johannes Kepler stated in 1611, in a short essay on the six-cornered snowflake written as a New Year's gift, that no arrangement of equal spheres could pack more densely. His interest came partly from an exchange of letters with the English mathematician Thomas Harriot about how to stack cannonballs. The claim became known as the Kepler conjecture.

It took almost four centuries to settle. Carl Friedrich Gauss showed in 1831 that no regular lattice arrangement beats the grocer's. The difficulty was irregular arrangements, which have unlimited freedom. In 1953 the Hungarian mathematician László Fejes Tóth showed that the problem could in principle be reduced to a very large but finite calculation. Thomas Hales, working with his student Samuel Ferguson, announced a proof in 1998 that ran to hundreds of pages and relied on a great deal of computer code and data.

The refereeing is part of the story. The journal Annals of Mathematics assigned a panel of twelve referees, and after years of work they reported that they were 99 percent certain the proof was correct but could not fully check the computer parts. The paper was published in 2005. Hales then set up the Flyspeck project to produce a formal proof, in which a computer verifies every logical step from the axioms, using the proof assistants HOL Light and Isabelle. The team announced completion in August 2014, and the result was published in 2017 in Forum of Mathematics, Pi.

The same question in other dimensions shows how hard it is. The best packing of circles in the plane, a hexagonal pattern covering about 90.7 percent, was proved in the early twentieth century. In 2016 Maryna Viazovska proved the best packing in 8 dimensions, and she and her collaborators then did the same for 24, but the answer is still unknown in 4, 5, 6, 7 and every dimension apart from 1, 2, 3, 8 and 24. These problems are tied to error-correcting codes for radio and data transmission, in which high-dimensional spheres stand for possible messages. The case shows that a proof can be too long for any person to check, and that formal verification is one answer.

# The word googol
@src Kasner and Newman, Mathematics and the Imagination, 1940
@conf solid

A googol is 1 followed by one hundred zeros, or 10 to the power 100. The name comes from Milton Sirotta, then about nine years old, around 1920. His uncle, the Columbia University mathematician Edward Kasner, asked him to invent a name for an enormously large number, and the boy came up with googol. The word first appeared in print in Kasner and Newman's 1940 book Mathematics and the Imagination. Kasner used it to stress that a number can be unimaginably large and still finite, which is quite different from infinity. He also proposed the googolplex, defined as 1 followed by a googol of zeros, or 10 to the power of a googol.

The scale is hard to feel, so it helps to compare. A billion seconds is about 32 years, and a trillion seconds is about 32,000 years. The universe is about 13.8 billion years old, or around 4 times 10 to the power 17 seconds. A googol seconds is more than 10 to the power 82 times that. The number of atoms in the observable universe is commonly estimated at between 10 to the power 78 and 10 to the power 82, so a googol is larger by a factor of roughly 10 to the power 20 or more. The googolplex is out of any physical reach. Writing it out would take a googol of digits, and there are not enough atoms to hold one digit each.

Ordinary mathematics reaches past a googol quickly. The product of the whole numbers from 1 to 70, written 70 factorial, is about 1.2 times 10 to the power 100, which is just over a googol. Claude Shannon estimated in 1950 that the number of possible chess games is at least 10 to the power 120. Shuffling a deck of 52 cards can produce about 8 times 10 to the power 67 different orders, so it is far more likely than not that no two well-shuffled decks in history have had the same order. These numbers are large because counting combinations multiplies, and multiplication builds exponents fast.

The search engine Google was named by its founders, Larry Page and Sergey Brin, in the late 1990s as a deliberate respelling of googol. The company has said that the name reflects the mission of organizing a vast amount of information. A googol exceeds the number of atoms in the observable universe, and it is still finite, which is the point Kasner meant it to make: even an enormous number stands an endless distance from infinity.

# The largest known prime
@src GIMPS announcement, 2024; Lucas, 1878; Lehmer, 1930s
@conf solid

In October 2024 the Great Internet Mersenne Prime Search announced the largest known prime number, 2 to the power 136,279,841, minus 1. It has 41,024,320 digits. At about 3,000 digits to a printed page it would fill close to 14,000 pages. It was found by Luke Durant, a former Nvidia engineer, who ran the search on graphics processors rented in data centers in many countries, the first record found with that kind of hardware. It replaced a prime found in 2018, 2 to the power 82,589,933 minus 1, which had about 24.9 million digits. The new number was independently confirmed before the announcement.

The record is nearly always a Mersenne prime, one of the form 2 to a power, minus 1, because there is a fast test just for them. Édouard Lucas devised it in 1878 and Derrick Lehmer simplified it in the 1930s. To test 2 to the power p minus 1, start with 4, then repeat p minus 2 times: square the number, subtract 2, and keep only the remainder after dividing by the candidate. The candidate is prime exactly when the final remainder is 0. For p equal to 5 the candidate is 31, and the steps give 14, then 8, then 0, so 31 is prime. Nothing as quick is known for numbers of general form, which is why nearly every record since 1952 has been a Mersenne prime. Each such prime also produces a perfect number, from Euclid's rule.

The search is a volunteer project. George Woltman started it in 1996, and thousands of people have run its free software, which doubles as a stress test for computer hardware. The Electronic Frontier Foundation offers a prize for the first prime with 100 million digits, reported as 150,000 dollars.

Primes never run out. Euclid's argument from around 300 BC shows that for any finite list of primes, multiplying them together and adding 1 gives a number whose prime factors are not on the list. So the record reflects only how far computers have looked. Whether there are infinitely many Mersenne primes is unknown. The record has no use in everyday cryptography either, which relies on primes of only a few hundred digits. Its value is in testing algorithms and machines, and in the plain fact that people keep looking.

