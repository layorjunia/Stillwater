@series num
@conf mixed

# Dürer's magic square and the 880 squares of order four
@src Wikipedia, Magic square; all counts verified by computer search
@conf solid

A magic square is a grid of different whole numbers in which every row, every column and both long diagonals add to the same total. The oldest famous one is the three-by-three Lo Shu, which has 4, 9 and 2 on the top row, 3, 5 and 7 in the middle and 8, 1 and 6 on the bottom, with every line adding to 15. Chinese legend ties it to markings on the shell of a turtle that came out of the Luo River. Its first unequivocal appearance is in a first-century book, the Da Dai Liji, and it was linked to the river legend only in the twelfth century.

The total is not arbitrary. The numbers 1 to 9 add to 45, three equal rows must share that, and so each row must be 15. For a square filled with 1 up to n squared, the total is n times n squared plus 1, divided by 2. That gives 15 for three and 34 for four. A computer search through all 362,880 orderings of 1 to 9 finds exactly eight magic squares, which are the Lo Shu turned and flipped. In every one the center is 5 and the four corners are even numbers.

In 1514 Albrecht Dürer placed a four-by-four square in the corner of his engraving Melencolia I. Its rows read 16, 3, 2, 13, then 5, 10, 11, 8, then 9, 6, 7, 12, and finally 4, 15, 14, 1. Rows, columns and both diagonals give 34. So do the four corners, the four middle cells and each of the four quadrants. The two middle cells of the bottom row, 15 and 14, spell the year of the print.

How many four-by-four squares are there? The French mathematician Bernard Frénicle de Bessy showed that there are exactly 880 different ones, counting a square and its rotations and reflections as the same. His treatises were published in 1693, nearly twenty years after his death. A computer program that fills the grid cell by cell and abandons any row that cannot reach 34 counts 7,040 squares in seconds. That is 880 times 8, since each square has eight rotated and reflected forms, so the machine agrees with Frénicle.

The practical use of the formula is as a quick test. If a grid claims to use the numbers 1 to 16 and its rows do not each total 34, a number has been miscopied. For order three the test is even simpler, since the middle cell must be 5.

# Amicable numbers, from 220 and 284 to Euler's list
@src Wikipedia, Amicable numbers; divisor sums and Thabit's rule checked by computer
@conf solid

The divisors of 220, not counting 220 itself, are 1, 2, 4, 5, 10, 11, 20, 22, 44, 55 and 110, and they add up to 284. The divisors of 284 are 1, 2, 4, 71 and 142, and they add up to 220. Each number is the sum of the other's proper divisors, and a pair like that is called amicable, from the Latin for friendly. The Pythagoreans knew of amicable numbers and credited them with mystical properties. You can find the sums without listing divisors. Since 220 is 2 squared times 5 times 11, the sum of all its divisors is 7 times 6 times 12, which is 504, and subtracting 220 leaves 284. Doing the same for 284, which is 2 squared times 71, gives 7 times 72, or 504, minus 284, which is 220.

Around the year 850 the mathematician Thabit ibn Qurra, who lived from 826 to 901, gave a rule for producing pairs. Pick a whole number n above 1 and let h be 2 to the power (n minus 1). Then let p be 3h minus 1, q be 6h minus 1 and r be 18h squared minus 1. If all three are prime, then 2h times p times q and 2h times r are amicable. For n equal to 2, h is 2 and the three primes are 5, 11 and 71, which gives 4 times 5 times 11, or 220, and 4 times 71, or 284. For n equal to 4 the pair is 17,296 and 18,416, and for n equal to 7 it is 9,363,584 and 9,437,056. A computer check shows that for every other n from 2 to 7, one of the three numbers is not prime. Fermat and Descartes each found the rule again in the 1600s.

The rule misses pairs. The second smallest pair, 1,184 and 1,210, had been overlooked until Nicolò Paganini found it in the 1860s, when he was 16. By then Euler had already extended the rule. In 1747 and 1750 he found 58 new pairs, raising the known total to 61. A computer search finds nine pairs in which both numbers are below 70,000, from 220 and 284 up to 66,928 and 66,992, and the pair that Paganini found is among them.

Computers have since found more than a billion pairs, according to a database kept by Sergei Chernykh. Two questions remain open: whether there are infinitely many pairs, and whether a pair can have one even and one odd member. In every known pair, both numbers are even or both are odd.

# Counting the primes below a million
@src Wikipedia, Prime number theorem; counts verified by computer sieve
@conf solid

How many primes are there below a million? One way is to list them, and the oldest listing method is the sieve attributed to Eratosthenes of Cyrene in the third century BC. Write down the numbers, cross out the multiples of 2, then the multiples of the next number still standing, which is 3, then 5, and so on. What survives is the primes. A computer sieve gives the counts: 25 primes below 100, 168 below 1,000, 1,229 below 10,000, 9,592 below 100,000, 78,498 below a million and 664,579 below ten million.

The counts thin out by a rule. Near a number x, about one number in ln x is prime, where ln is the natural logarithm. That is about 1 in 4.6 near 100 and 1 in 13.8 near a million. Carl Friedrich Gauss noticed this as a teenager. He later wrote that it was in 1792 or 1793, when he was 15 or 16. The estimate x divided by ln x gives 72,382 for a million, which is about 6,100 too low. In 1808 Adrien-Marie Legendre improved it to x divided by ln x minus 1.08366, which gives 78,543, off by 45. Dirichlet proposed the logarithmic integral in 1838, which gives about 78,628, off by about 130.

Proof that the simple estimate is right in the long run came in 1896, when Jacques Hadamard and Charles de la Vallée Poussin independently showed that the true count divided by x over ln x tends to 1. The result is called the prime number theorem, and both proofs used complex analysis and ideas from Bernhard Riemann's 1859 paper. The convergence is slow. At a million the true count is 1.084 times the estimate, and at ten million it is 1.071.

The rule has a practical use in cryptography. To make a prime of 1,024 bits, a program picks random numbers of that size and tests each one. The chance that a random number of that size is prime is about 1 in 710, or about 1 in 355 if only odd numbers are tried, so the search ends after a few hundred attempts on average. Primes are plentiful enough to be found by guessing.

The same estimate gives the average gap between neighboring primes near x as about ln x. Below a million the average spacing is 12.7, and near a number with 100 digits it is about 230.

# Counting the Sudoku grids and the 17 clue floor
@src Wikipedia, Mathematics of Sudoku; Wikipedia, Sudoku; OEIS A107739; 4 by 4 count by computer
@conf solid

A filled Sudoku grid is a 9 by 9 square in which every row, column and 3 by 3 box holds the digits 1 to 9 exactly once. How many such grids exist? Bertram Felgenhauer and Frazer Jarvis found the answer by computer: 6,670,903,752,021,072,936,960, about 6.67 times 10 to the 21st power. To feel the size, imagine a machine that writes out one billion grids every second. Finishing the list would take about 211,000 years.

Most of those grids are the same in disguise. Relabeling the digits, rotating or reflecting the grid, and shuffling rows within a band of three, or the bands themselves, each turn one valid grid into another. When Ed Russell and Frazer Jarvis counted grids that cannot be matched by any of those moves, they reported 5,472,730,538 essentially different grids, in 2005.

A small version can be counted by brute force. The 4 by 4 grid, with 2 by 2 boxes, has exactly 288 solutions, which a short program finds in a fraction of a second. The 4 by 4 Latin squares, which keep only the row and column rule, number 576, so adding the box rule cut that count in half. At 9 by 9 the box rule cuts the count by far more.

Puzzle makers care about clues. A proper puzzle has exactly one solution. Its givens must include at least eight of the nine digits, because if two digits never appear, swapping them in any solution gives a second one. The smallest number of givens is 17. Gary McGuire, Bastian Tugemann and Gilles Civario reported in 2012, in a paper that appeared in 2014, that an exhaustive computer search found no puzzle with 16 clues that has a unique solution. Puzzles with 17 clues were already known, and the hard part was proving that 16 can never work.

The puzzle's history is shorter than its popularity suggests. Howard Garns, a retired architect from Indiana, most likely designed the modern puzzle, and Dell Magazines published it in 1979 as Number Place. The Japanese publisher Nikoli brought it to Japan in 1984 and shortened the name to sudoku in 1986. The Times of London began printing it on November 12, 2004. The puzzle uses no arithmetic at all, and nine letters or nine colors would serve as well as nine digits.

# Counting the ways to make change for a dollar
@src Dynamic programming count, run by computer; coin values from British pre-decimal coinage
@conf solid

How many ways can you make change for a dollar using pennies, nickels, dimes, quarters and half-dollars? The answer is 292. Add the dollar coin and it becomes 293, the extra way being the coin itself. Leave out the half-dollar and it falls to 242. Nobody counts these by listing them. The method is to build up the answer one coin at a time. With pennies only, every amount can be made in exactly one way. Now allow nickels. The number of ways to make an amount is the number of ways without nickels, plus the number of ways to make that amount minus 5 with nickels allowed. Fill in a table of every amount from 0 to 100, then add dimes, quarters and half-dollars in the same way, and the last entry is the answer.

Small cases show how it works. There are 4 ways to make 10 cents: a dime, two nickels, a nickel and five pennies, or ten pennies. There are 13 ways to make 25 cents, and 49 ways to make 50 cents using pennies, nickels, dimes and quarters. The counts grow fast. For 10 dollars, with the same five coins, the total is 801,451. This table-building approach is a standard example of dynamic programming, which solves a big problem by solving smaller versions first and reusing the answers.

A cashier wants a different answer, which is the fewest coins. The usual habit is to take the largest coin that fits and repeat. With American pennies, nickels, dimes and quarters, that habit always gives the fewest coins, and a computer check of every amount from 1 to 1,000 cents confirmed it. But the rule is not guaranteed for every coin system. If coins are worth 1, 3 and 4 cents, then 6 cents by the largest-first habit is 4, 1 and 1, three coins, while 3 and 3 does it with two.

Real money has done this. Before Britain decimalized its currency in 1971, the coins included a sixpence worth 6 pence, a shilling worth 12, a florin worth 24 and a half crown worth 30. To pay 48 pence the largest-first habit hands over a half crown, a shilling and a sixpence, three coins, though two florins make 48 exactly.

Whether the largest-first habit is right depends on the coin system, and the test is cheap: compare it against a full table, as the computer check did.

# Why three dice show a 10 more often than a 9
@src Wikipedia, History of probability; counts and detection sample sizes computed
@conf solid

With three dice, the total 9 can be made in six different combinations: 1, 2 and 6; 1, 3 and 5; 1, 4 and 4; 2, 2 and 5; 2, 3 and 4; and 3, 3 and 3. The total 10 can also be made in six: 1, 3 and 6; 1, 4 and 5; 2, 2 and 6; 2, 3 and 5; 2, 4 and 4; and 3, 3 and 4. A natural guess is that the two totals should turn up equally often. Dice players had reportedly noticed that 10 turns up a little more often than 9.

The resolution is that the combinations are not equally likely. Dice are distinct objects, and each outcome is an ordered triple. The combination 1, 2 and 6 can appear in six orders, because any die can show the 1. The combination 1, 4 and 4 can appear in three orders, and 3, 3 and 3 in only one. Add up the orders for the six combinations that give 9 and you get 6, 6, 3, 3, 6 and 1, which is 25. For 10 the orders add up to 27. Out of 216 equally likely outcomes, 9 has 25, or 11.6 percent, and 10 has 27, or 12.5 percent. The gap is about nine throws in every thousand.

The history is part of the evidence. The 27 against 25 count appears in the work of Gerolamo Cardano in the 1500s, and Galileo worked on the same problem some time between 1613 and 1623. What is striking is that anyone could have noticed the difference. A computer calculation shows that to see 10 beating 9 by two standard deviations, which is a fairly clear signal, takes about 11,000 throws. At three standard deviations it takes about 25,000. Players would have had to throw dice very heavily for so small an effect to show.

The rule is to count outcomes in order, treating each die as a separate object, and never to count combinations as if they were equally likely. The same rule explains two dice. A total of 7 can be made 6 ways out of 36, which is 1 in 6, while a total of 2 can be made in only one way and comes up once in 36 throws. Whenever an argument counts cases, ask whether each case is equally likely before trusting the count.

# What 100 fair coin flips usually look like
@src Exact binomial and run counts by computer; Schilling, 1990; Wagenaar, Psych. Bulletin, 1972
@conf solid

Flip a fair coin 100 times. How many heads should you expect? The most likely single result is exactly 50, but it happens only about 8 times in 100, or 7.96 percent. Results near 50 are common. Between 45 and 55 heads comes up 72.9 percent of the time, and between 40 and 60 comes up 96.5 percent of the time. The typical wobble is 5 flips, which is the square root of 100 times one half times one half. So 60 or more heads, which is two such wobbles above the middle, happens 2.8 percent of the time with a fair coin.

Runs are the part that people misjudge. A run is a stretch of identical results in a row. An exact calculation, counting every possible sequence of 100 flips, gives the length of the longest run. On average it is 7.0. The chance that the longest run is at least 5 is 97.2 percent, at least 6 is 80.7 percent, at least 7 is 54.2 percent and at least 8 is 31.5 percent. Only 2.8 percent of sequences have no run longer than four. A run of six or seven is therefore ordinary in 100 flips, and a sequence without one is the unusual case.

People who are asked to write down a random sequence get this wrong in a consistent way. They avoid long runs and switch between heads and tails too often, a pattern covered in a survey by W. A. Wagenaar in 1972. In 100 flips there are 99 neighboring pairs, and the expected number of switches is 49.5, with a typical wobble of 5. A sequence with 60 or more switches comes up only 2.2 percent of the time. A sheet of invented flips with no run longer than four is just as suspicious, since real flips behave that way only 2.8 percent of the time.

The longest run grows slowly with the number of flips. For 1,000 flips the exact average is 10.3, and each tenfold increase in the number of flips adds about 3.3 to the longest run, since 2 to the power 3.3 is about 10. Mark Schilling analyzed the longest run of heads in a 1990 article in the College Mathematics Journal.

The lesson for everyday judgment is that a streak of six in a hundred trials is not evidence of a weighted coin, and a record that alternates neatly is not evidence of a fair one.

# The coin flips that made the hot hand look cold
@src Gilovich, Vallone and Tversky, 1985; Miller and Sanjurjo, Econometrica, 2018; enumeration by computer
@conf mixed

In 1985 Thomas Gilovich, Robert Vallone and Amos Tversky published a study of basketball shooting. Fans believe in the hot hand, the idea that a player who has just made a shot is more likely to make the next one. The authors examined the 1980 to 1981 Philadelphia 76ers' shot records, free throws, and a controlled shooting experiment, and found no sign that a made shot made the next one more likely. They called the belief an illusion, and the paper became a standard example of seeing patterns in randomness.

In a paper that appeared in Econometrica in 2018, Joshua Miller and Adam Sanjurjo showed that the way the streaks had been counted was biased. Their demonstration uses a fair coin. Flip it three times and, for each sequence, find the share of flips that follow a head and are also heads. The sequence HHH gives 1. HHT gives one half, HTH gives 0, HTT gives 0, THH gives 1 and THT gives 0. The sequences TTH and TTT have no flip after a head and are skipped. Averaging over the six usable sequences gives 5 over 12, or 41.7 percent. With four flips the average is 17 over 42, or 40.5 percent. A fair coin seems to avoid repeating heads.

The coin has not changed. Pool all eight three-flip sequences, and 4 of the 8 flips that follow a head are heads, exactly half. The shortfall appears when you work out a share within each short sequence and then average the shares. Each sequence counts the same, however many flips follow its heads, and a head at the very end has no next flip, so streaks use up the heads that they would need. The bias shrinks in longer sequences but does not vanish. Averaged over the sequences of 100 flips that contain such a streak, the flip after three heads in a row is a head 46.0 percent of the time, and the flip after three tails is a head 54.0 percent of the time, a gap of about 8 points from a coin with no memory.

That changes the reading of the basketball data. A shooter with no hot hand should hit about 8 points less often after three hits than after three misses, so a real shooter who showed no gap at all was doing better than chance. Miller and Sanjurjo reported that once the bias was corrected, the 1985 data showed significant evidence of streak shooting. How large the effect is in real games is still argued over. The fair reading is that the 1985 test was biased against finding a hot hand, so its null result no longer settles the matter.

# How often the better team wins a seven-game series
@src Series probabilities computed exactly; Wikipedia, 1906 World Series
@conf solid

Suppose Team A beats Team B 60 percent of the time in any single game, a clear edge. In a best-of-seven series the first team to win four games takes the series. Adding up every way in which A can reach four wins before B does, the exact chance that A wins the series is 71.0 percent. A single game gives 60 percent, a best of three gives 64.8, a best of five gives 68.3, and a best of nine gives 73.3. Lengthening the series helps the better team, but slowly.

Other edges give other results. At 55 percent per game, a seven-game series favors the better team 60.8 percent of the time. At 65 percent per game it is 80.0 percent, and at 70 percent it is 87.4 percent. Even a team that is a 65 percent favorite in each game loses a seven-game series one time in five. In 1906 the Chicago Cubs won 116 games and lost 36, a winning share of .763, and then lost the World Series four games to two against the White Sox, who had won 93 and lost 58. Series are short samples, and an upset does not mean the favorite was misjudged.

How long would a series have to be to separate the teams reliably? For a 60 percent team to win 90 percent of the time, the series has to be played to 21 wins, which means up to 41 games. For a 55 percent team the series has to be 163 games long, which is more than a full major league baseball season of 162 games. A league that wants the better team to win nearly every time would need a very different schedule.

The length of a series between equal teams has a simple pattern too. A sweep in four games happens 12.5 percent of the time. A series ends in five games 25 percent of the time, in six games 31.25 percent, and in the full seven 31.25 percent. A series that goes seven games is therefore no sign of a close contest, since it is as likely as any other length.

The practical point is about what a result means. A series winner is more likely to be the better team, and a 71 percent favorite still loses 29 times in 100. Treat a single series as weak evidence about who is better, and look at the full season before judging.

# Coloring an exam schedule so no student has a clash
@src Wikipedia, Graph coloring; exam example and crown graph checked by computer
@conf solid

A university has seven final exams: Calculus, Physics, Chemistry, Biology, Statistics, Economics and Computer Science. Some students take both exams in these pairs, so each pair must be at different times: Calculus with Physics, Statistics, Economics and Computer Science; Physics with Chemistry; Chemistry with Biology and Statistics; Biology with Economics; and Statistics with Economics. That is nine conflicts. How many time slots are needed? Draw each exam as a dot and each conflict as a line between two dots. Giving every dot a color, so that connected dots never share one, is a graph coloring, and the colors are the slots.

The smallest possible number is called the chromatic number. Here, Calculus, Statistics and Economics all conflict with one another, a triangle, so they need three different slots, and at least three are required. Three are enough. Put Calculus and Chemistry in the first slot, Physics, Biology, Statistics and Computer Science in the second, and Economics alone in the third. No two exams in a slot share a student. A computer search over every possible assignment confirms that no two-slot schedule exists.

A simple method is greedy coloring. Go through the exams in some order and give each the first slot not used by an exam it conflicts with. It can never need more slots than the largest number of conflicts any exam has, plus one. Brooks proved in 1941 that one slot fewer always suffices, except for the cases where every dot touches every other or the dots form a ring with an odd number of dots. The order still matters. Take eight exams in four pairs, where each exam conflicts with everything in the other group except its partner. Two slots suffice, one for each group. But visiting them in the order A1, B1, A2, B2 and so on makes greedy coloring use four. Welsh and Powell proposed in 1967 that exams with the most conflicts go first, which helps in many cases but cannot rule out bad ones.

Finding the true minimum is hard in general. In 1972 Richard Karp included graph coloring among his 21 problems that are NP-complete, which means no fast method for all cases is known. Schedulers therefore rely on heuristics that give good answers, not always the best.

The same model appears in other places. A Sudoku grid is a coloring in which the 81 cells are dots and the nine digits are colors. Whenever a problem says certain things must not coincide, it is worth asking whether it is a coloring.

