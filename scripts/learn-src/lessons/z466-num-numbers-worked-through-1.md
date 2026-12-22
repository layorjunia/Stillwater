@series num
@conf mixed

# Three boxes and the gold coin that was drawn
@src Bertrand, Calcul des probabilités, 1889; Nickerson, Cognition and Chance, 2004
@conf solid

Three boxes sit on a table. One holds two gold coins, one holds two silver coins, and one holds a gold coin and a silver coin. You pick a box at random, reach in without looking, and pull out a coin. It is gold. What is the chance that the other coin in the same box is gold too? Most people say one half: the silver box is ruled out, two boxes are left, and nothing seems to favor either. The French mathematician Joseph Bertrand posed this puzzle in his Calcul des probabilités in 1889, and the correct answer is two thirds.

The easiest way to see it is to count coins instead of boxes. There are six coins, and each was equally likely to be the one you grabbed. Three of them are gold. Two of those three sit in the gold box, where the other coin is also gold, and one sits in the mixed box, where the other coin is silver. So in two cases out of three the second coin matches. A computer run agrees: in one million simulated draws, about half began with a gold coin, and the other coin was gold in about 66.7 percent of those. The two remaining boxes are no longer equally likely. The gold box produces a gold coin every time and the mixed box only half the time, so the coin is evidence for the gold box, at odds of two to one.

Bertrand's point was that merely counting the cases that remain is not always proper. One has to add up how likely each case was to produce what you actually saw. People find that hard. Raymond Nickerson's book on how people reason about chance discusses the matching three-card question, with cards red on both sides, white on both sides, and one of each. In one survey of 53 psychology freshmen taking an introductory probability course, 35 answered one half and only 3 answered two thirds. The structure matches the Monty Hall problem and the three prisoners puzzle.

Do not confuse it with Bertrand's better-known paradox of the random chord, in which the chance that a random chord of a circle is longer than the side of the inscribed equilateral triangle comes out as one third, one half or one quarter, depending on what random means. The boxes have no such ambiguity. The habit worth taking from them is practical. When you learn something, whether a test result or a coin from a box, ask in how many ways each possibility could have produced it, and weigh the possibilities by that, not by how many are left.

# Three dice that beat each other in a circle
@src Savage, The Paradox of Nontransitive Dice, American Mathematical Monthly, 1994
@conf solid

Suppose a game offers three six-sided dice with unusual faces. Die A shows 2, 2, 4, 4, 9, 9. Die B shows 1, 1, 6, 6, 8, 8. Die C shows 3, 3, 5, 5, 7, 7. Each has the same average face, 5. You pick one die, I pick one of the other two, and we each roll, with the higher number winning. Count all 36 pairings of faces and you find that A beats B in 20 of them, B beats C in 20, and C beats A in 20. Each die beats the next one 5 times in 9, about 56 percent, and the circle closes, so whichever die you choose, I can pick the one that beats it.

Mathematicians call this a nontransitive relation. Ordinary comparisons are transitive: if one person is taller than a second, who is taller than a third, the first is taller than the third. Beating the other more than half the time does not have to behave that way. Nothing here is loaded, since every face is equally likely and no die has a higher average. The effect comes from how the wins are spread out. Die A loses a little and wins big: its 2s lose to everything on die C, but its 9s beat everything. Die C is steady, never very low. The edge is worth real money. If we bet a dollar a roll and I always choose second, I expect to win a ninth of a dollar per roll, about eleven dollars over a hundred rolls.

The statistician Bradley Efron of Stanford is credited with a set of four such dice in which each beats the next with probability two thirds. A has 4, 4, 4, 4, 0, 0, B has a 3 on every face, C has 6, 6, 2, 2, 2, 2, and D has 5, 5, 5, 1, 1, 1. A beats B, B beats C, C beats D and D beats A, each two times in three. With weighted dice, the best possible circle of three gives each die a chance of one over the golden ratio, about 0.618, against the next.

The point reaches beyond games. Voters whose preferences are split across three options can produce the same circle in an election. A single score such as an average hides this, because it summarizes each contestant alone and ignores how they match up. When a ranking is built from head-to-head comparisons, check whether it can loop, and when a game lets one player choose after the other, notice that choosing second is worth something.

# How many boxes it takes to collect the whole set
@src Newman and Shepp, American Mathematical Monthly, 1960; Japan Consumer Affairs Agency, 2012
@conf solid

A cereal company puts one of six toy figures in every box, at random, and promises a prize to anyone who collects all six. How many boxes should you expect to buy? Not six, because duplicates are certain to turn up, and not twelve either. The answer is 14.7. The calculation is known as the coupon collector's problem, and the reasoning is short. If you hold k figures out of n, each new box has a chance of (n minus k) over n of giving you a new one, so the expected wait for the next new figure is n divided by (n minus k) boxes. Add up the waits for six figures and you get 1, 1.2, 1.5, 2, 3 and 6 boxes, a total of 14.7.

In general the expected number of boxes is n times (1 + 1/2 + 1/3 + ... + 1/n), the size of the set times a harmonic sum. A handy estimate is n times (ln n + 0.58). A set of 50 takes about 225 boxes, a set of 100 takes about 519, and a set of 151 takes about 845. Most of the cost comes at the end. In a set of 100, the first fifty figures arrive after about 69 boxes. The last ten take about 293, more than half of the total, and the very last figure alone takes 100 boxes on average.

The average also hides a wide spread. With six figures, 15 boxes complete the set for 64 percent of buyers, and 30 boxes for 97 percent. For a set of 100, you need 497 boxes for an even chance, 683 for a 90 percent chance and 754 for 95 percent. These figures come from a step-by-step calculation, and a simulation of 3,000 collectors of a 100-figure set averaged about 519 boxes.

All of this assumes every item is equally common and each box is independent of the others. Real sets often are not like that. When some pieces are made rarer on purpose, the last ones take far longer, and the single rarest piece dominates the wait. In 2012 Japan's Consumer Affairs Agency made illegal a practice in mobile games, known as complete gacha, that made players roll for random items until they had a whole set. The usable rule is a budget. When you are collecting at random, plan for roughly n times (ln n + 0.58) purchases, expect the last few items to eat half of it, and trade duplicates if you can, because trading turns the long tail into a short one.

# Counting poker hands, and what a flush draw is worth
@src Counts of the 2,598,960 five-card hands, checked by exhaustive computer enumeration
@conf solid

A poker hand is five cards from a 52-card deck, and the number of different hands is 52 times 51 times 50 times 49 times 48 divided by 120, or 2,598,960. Every ranking in the game comes from counting within that total. Take a full house. Choose the rank of the three of a kind in 13 ways, which three of its four suits in 4 ways, a different rank for the pair in 12 ways, and which two of its suits in 6 ways. That gives 13 times 4 times 12 times 6, or 3,744 hands, about 0.14 percent. A flush is 4 suits times the 1,287 ways to choose five cards of one suit, which is 5,148, less the 40 that are also straights, leaving 5,108, or 0.20 percent. A full house is rarer than a flush, so it beats one.

Running through all 2,598,960 hands on a computer gives the rest of the table. No pair came up 1,302,540 times (50.1 percent), one pair 1,098,240 (42.3), two pair 123,552 (4.75), three of a kind 54,912 (2.11), a straight 10,200 (0.39), four of a kind 624 (0.024), a straight flush 36, and a royal flush 4, or one in 649,740. In five-card poker the order of the hands is the order of rarity. With seven cards, as in Texas hold'em, that breaks down, since a hand with no pair is rarer than one pair or two pair.

Counting also prices a draw. Suppose you hold two hearts and the three shared cards on the flop include two more, so you need one more heart. You have seen five cards, 47 are unseen, and 9 of them are hearts. The chance that the next card completes the flush is 9 in 47, or 19.1 percent. With two cards still to come, the chance of at least one heart is 1 minus (38/47) times (37/46), or 35.0 percent. Players shortcut this by multiplying the helpful cards by 2 for one card to come, or by 4 for two, which gives 18 and 36 percent.

That turns a feeling into a decision. If calling a $10 bet would win a $50 pot, and you will see one more card, the call has an expected value of 9/47 times $50 minus 38/47 times $10, about plus $1.49. The most you could pay and still break even is about $11.84, and at $20 the same call loses about $6.60 on average. The sum leaves out later bets, which players call implied odds, so it is a starting point, not a verdict. The habit is general: before paying for a chance, count the ways to win and compare the odds with the price.

# Counting German tanks from their serial numbers
@src Ruggles and Brodie, J. American Statistical Association, 1947; Goodman, 1954
@conf solid

In World War II the Western Allies needed to know how many tanks Germany was building each month, and the usual answers came from spies, prisoners and aerial photographs. Allied statisticians tried something different. German tanks carried serial numbers on parts such as gearboxes, chassis, engines and road wheels, numbered in sequence as they were made, and some tanks were captured or destroyed with those numbers readable. If the numbers run from 1 to N and you see a handful of them, how large is N? Conventional intelligence put German production at about 1,400 tanks a month between June 1940 and September 1942. The serial-number estimate was 246. After the war, records from the ministry of Albert Speer showed that the real figure was 245.

The estimate is simple to compute. If you see k serial numbers and the largest is m, estimate the total as m plus m divided by k, minus 1. Suppose four captured tanks carry the numbers 19, 40, 42 and 60. The estimate is 60 plus 15 minus 1, or 74. The logic is that the largest number you saw is almost surely below the true total, and the typical gap between neighboring numbers in a sample of k is about m divided by k, so you add one gap above the maximum. Taking the highest number seen as the answer would always come out too low.

A computer run shows how well it works. Take a true total of 250 and draw four tanks at random, 200,000 times over. The largest number seen averaged 200.8, a 20 percent undercount, while the formula averaged 250.0, so it is right on average. It is not precise in any single case. The middle 80 percent of the estimates ran from about 177 to about 304, and the typical error is roughly N divided by k. With ten tanks the middle 80 percent narrowed to 219 through 272. For February 1944, an analysis of the road wheels of just two tanks, 64 wheels in all, gave 270 tanks produced, against 276 in German records.

The work was published after the war by Ruggles and Brodie in 1947, and L. A. Goodman reviewed practical techniques in 1954. The method needs numbers that really run in sequence and a sample that is not tilted toward low or high numbers, which is why a maker who does not want its output counted can use randomized serial numbers. The same reasoning applies to anything numbered in order, such as invoices, orders or tickets. The highest number you have seen, plus one typical gap, is a better guess at the total than the highest number itself.

# How a game of solitaire led to Monte Carlo
@src Metropolis and Ulam, J. American Statistical Association, 1949; Ulam's later account
@conf solid

In 1946 the mathematician Stanislaw Ulam was recovering from an illness and passing the time with games of solitaire. He wondered what the chances were that a Canfield solitaire laid out with 52 cards would come out successfully. After spending a lot of time trying to work it out by pure combinatorics, he later wrote, it occurred to him that a more practical method might be to lay the game out a hundred times and simply count the wins. Fast computers were arriving, and he saw that the same trick could be turned on a problem the physicists at Los Alamos could not solve by conventional mathematics, the spread of neutrons inside the core of a nuclear weapon.

He described the idea to John von Neumann, and they began planning calculations. Because the work was secret, it needed a code name, and a colleague, Nicholas Metropolis, suggested Monte Carlo, after the casino in Monaco where Ulam's uncle used to borrow money from relatives to gamble. In the spring of 1948 von Neumann, Metropolis and others set up the ENIAC computer to carry out the first fully automated Monte Carlo calculations. The method was described in public by Metropolis and Ulam in 1949.

The idea is to answer a question about chance by running the chance process many times. A standard example is estimating pi. Scatter random points in a square with sides of length 1. The share that land inside the quarter circle drawn from one corner, where x squared plus y squared is at most 1, is the area of that quarter circle, which is pi over 4, so multiply the share by 4. The error shrinks slowly, in proportion to one over the square root of the number of points. With 100 points the estimate is typically off by about 0.16, with 10,000 about 0.016, and with a million about 0.0016. Every extra digit of accuracy costs a hundred times as many points.

That is a poor way to get pi, since good formulas exist, and a very good way to get answers that have no formula. The same method handles the way radiation passes through material, or the range of outcomes for a retirement portfolio, whenever a process is easy to simulate and hard to solve. As a check on the idea, the chance that three dice total 15 or more can be counted exactly, 20 cases out of 216, or 9.26 percent, and a simulation drifts toward that figure as it runs longer. Two cautions apply. The answer is only as good as the model being simulated, and the slow convergence means that rare events need enormous numbers of trials.

# The tower of 64 disks and 585 billion years
@src Lucas, N. Claus de Siam, 1883; Lucas, Récréations mathématiques
@conf solid

In 1883 the French mathematician Édouard Lucas put a puzzle on sale as a game invented by one N. Claus de Siam, a name that is an anagram of Lucas d'Amiens, his own. It has three pegs and a stack of disks of different sizes, with the largest at the bottom. The task is to move the whole stack to another peg, one disk at a time, never putting a larger disk on a smaller one. The instruction booklet added a legend. In a temple at Benares, it said, priests have been moving a tower of 64 golden disks under these rules, and when they finish, the world will end.

How many moves does it take? To move n disks you must first move the top n minus 1 disks to the spare peg, then move the largest disk, then move the n minus 1 disks back on top of it. If T(n) is the fewest moves, that gives T(n) = 2 T(n minus 1) + 1, starting from T(1) = 1. The answers run 1, 3, 7, 15, 31, which is always 2 to the power n, minus 1. Three disks take 7 moves, ten take 1,023, and twenty take 1,048,575, which at one move a second is about 12 days of nonstop work. Thirty disks take more than a billion moves, about 34 years.

Each added disk doubles the work, and 64 doublings produce a very large number. The minimum for 64 disks is 2 to the 64th power minus 1, which is 18,446,744,073,709,551,615 moves. At one move a second that is about 585 billion years, roughly 42 times the estimated age of the universe, which is near 13.8 billion years. It is the same number as the total grains of rice in the old story of a chessboard on which each square holds twice as many as the one before.

Lucas's puzzle is the standard first example of recursion, in which a big problem is solved by assuming that a smaller copy of it is already solved. The shortest solution with three pegs is unique, so no cleverness can beat 2 to the n minus 1. A fourth peg helps a great deal, and the best known solution for 15 disks drops from 32,767 moves to 129. The practical reminder is that a task that seems to grow by one small step may in fact double. When each extra unit multiplies the work, ask how many doublings are left before the job is out of reach.

# The chessboard with two corners missing
@src Black, Critical Thinking, 1946; Gomory, 1973; McCarthy, 1964
@conf solid

Take an 8 by 8 chessboard and cut off two opposite corners, leaving 62 squares. Can you cover it exactly with 31 dominoes, each of which covers two adjacent squares? The philosopher Max Black posed the puzzle in his 1946 book Critical Thinking. Anyone who tries it by hand soon feels that it ought to be possible, and the number of arrangements to try is enormous. In fact there is no tiling at all, and there is a way to see that without trying any of them.

Color the board as usual. A domino always covers one dark square and one light square, since adjacent squares have different colors, so any set of dominoes covers equal numbers of each color. A full board has 32 dark and 32 light squares, but opposite corners are the same color, so removing both leaves 32 of one color and 30 of the other. Thirty-one dominoes would need 31 of each. The task is impossible. A direct count agrees. There are 12,988,816 ways to tile the full board with dominoes, and a computer search finds exactly zero for the board with opposite corners removed.

The coloring is an invariant, a quantity that every allowed move leaves unchanged, and the proof works by showing that the goal needs a different value. The converse has a famous answer too. Ralph Gomory proved a theorem, published in 1973, that if you remove any two squares of different colors, the rest can always be covered, however far apart the missing squares are. For a board with two squares missing, then, the coloring is the only obstacle. That is not true in general, since removing more squares can block every tiling for reasons that a count of colors does not show.

In 1964 the computer scientist John McCarthy proposed the puzzle as a test for automated reasoning. A person finds the coloring argument in a minute or two, while a proof system that works by mechanical resolution faces a search that grows exponentially with the size of the board. The difficulty lies in noticing what to count, not in checking. The same move works well beyond puzzles. When there seem to be too many possibilities to check, look for something that no allowed step can change, such as the parity of a count or the total in an account, and ask whether the goal would need a different value.

# The sum that grows forever, but very slowly
@src Oresme, c. 1350; Paterson and Zwick, American Mathematical Monthly, 2009
@conf solid

Add 1, then 1/2, then 1/3, then 1/4, and keep going. The terms shrink toward zero, so it is natural to expect the total to settle near some number. It does not. Around 1350 the French philosopher Nicole Oresme showed that this sum, the harmonic series, has no limit. His proof groups the terms. After the first two, 1/3 + 1/4 is more than 1/4 + 1/4, which is 1/2. The next four terms, 1/5 through 1/8, are each at least 1/8, so they add to more than 1/2. The next eight, 1/9 through 1/16, add to more than 1/2 again, and so on without end. Infinitely many halves cannot add to a finite number. In the 17th century Pietro Mengoli proved it again, and Jacob Bernoulli published a proof that he credited to his brother Johann.

The growth is extraordinarily slow. The first four terms already total more than 2, eleven terms pass 3, 31 pass 4, and 83 pass 5. It takes 12,367 terms to pass 10. A million terms give 14.39, and a billion terms give only about 21.30. The total after n terms is close to the natural logarithm of n plus 0.577, so to pass 100 you would need about 1.5 times 10 to the 43rd power terms, a number with 44 digits.

A physical version is stacking identical books at the edge of a table. If the top book overhangs the second by half a book length, the second overhangs the third by a quarter, the third overhangs the fourth by a sixth, and so on, the stack stays balanced, and the total overhang is half the harmonic sum. Four books reach past the table edge by a full book length, 31 books by two lengths, and 227 books by three. Because the series diverges, any overhang is possible with enough books. In 2009 Paterson, Zwick and colleagues showed that cleverer arrangements, with books counterbalancing one another, do much better, with the overhang growing like the cube root of the number of books.

The lesson is that terms going to zero is not enough. The sum 1 + 1/2 + 1/4 + 1/8 + ... settles at 2, but the harmonic series, whose terms shrink more slowly, never settles. In 1737 Euler used the series to show that the reciprocals of the primes also sum to infinity, which means that there are infinitely many primes. The practical version is a warning about slow growth. A quantity that rises by less and less each step can still pass any limit, and a trend that looks flat on a chart may not be flat.

# Hawks, doves and the price of a fight
@src Maynard Smith and Price, Nature, 1973; Maynard Smith, Evolution and the Theory of Games, 1982
@conf solid

Two animals find a resource that neither can share, such as a territory, a mate or a carcass. Each can threaten and back down, or each can fight. In 1973 the biologists John Maynard Smith and George Price set out the logic of this choice in a paper in Nature titled The logic of animal conflict, and the game they used is now called hawk-dove. Let the prize be worth V and let a fight, in expected injury, cost C. A hawk always fights. A dove displays and retreats if the other animal fights.

Take V as 50 and C as 100. A hawk meeting a dove wins 50 and the dove gets 0. Two doves share the prize and get 25 each on average. Two hawks fight, each wins half the time and pays the cost half the time, so each gets (50 minus 100) divided by 2, or minus 25. A population of doves is easily invaded by a hawk, which gets 50 against the doves' 25. A population of hawks is easily invaded by a dove, which avoids fights and scores 0 against the hawks' minus 25. Neither pure population is stable. The stable mixture has a share of hawks equal to V divided by C, here one half, where hawks and doves earn the same, 12.5. If fights are twice as costly, with C at 200, the stable hawk share falls to one quarter.

The mix can mean that each animal randomizes, or that a population holds a fixed share of fighters and bluffers. The model also says what happens when a fight costs less than the prize. If C is no more than V, hawks win outright, and the game turns into a prisoner's dilemma, in which everyone fights and everyone does worse than if all had displayed.

Real animals rarely mix at random. They tend to use a difference between the contestants that has no bearing on fighting ability, such as who holds the territory, and settle the contest by that convention, with the owner acting like a hawk and the intruder like a dove. The model shows that such conventions are stable and that they save everyone costly injuries. Bertrand Russell compared nuclear brinkmanship to the human cousin of the game, chicken, in which two drivers race toward each other and the one who swerves loses face. The practical reading is that the more a fight costs relative to the prize, the fewer fighters a stable population holds, and clear ownership rules are a cheaper way to settle most disputes than a test of strength.

