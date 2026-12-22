@series num
@conf mixed

# Why we divide by n minus 1 for a sample's spread
@src Wikipedia, Bessel's correction; enumeration and simulation by computer
@conf solid

Take six test scores: 4, 8, 6, 5, 3 and 7. Their mean is 5.5, and the squared distances from the mean add up to 17.5. To get the spread you divide that by something. Divide by 6, the number of scores, and the variance is 2.92 and the standard deviation 1.71. Divide by 5, one fewer than the count, and they are 3.5 and 1.87. Spreadsheets make you choose. Excel's STDEV.P divides by n and its STDEV.S divides by n minus 1. Which is right depends on one fact about the data. The six scores either are the whole group or are a sample drawn from a larger one.

For a sample, dividing by n comes out too small, and the reason is the mean. The sample's own mean is the point that makes the sum of squared distances to the sample's values as small as possible. So the values sit closer to it than to the true mean of the population, which you do not know. A small population shows how much is lost. Take a population of three numbers, 1, 2 and 3, whose variance is two thirds. List all nine samples of two numbers drawn with replacement. Dividing by n gives variances of 0, 0.25, 1, 0.25, 0, 0.25, 1, 0.25 and 0, which average one third, half the truth. Dividing by n minus 1 averages exactly two thirds.

The shortfall is predictable. On average, dividing by n gives the true variance times n minus 1 over n. A computer simulation of 100,000 samples agrees: samples of 5 average 0.80 of the true variance, samples of 10 average 0.90 and samples of 30 average 0.97. Multiplying by n over n minus 1 repairs it. The adjustment is named for Friedrich Bessel. Another way to see it is that once the mean is fixed, the deviations from it must add to zero, so only n minus 1 of them are free to vary. Estimating the mean has used up one of the pieces of information.

The correction has limits. It makes the variance right on average, but the square root of an unbiased variance is still slightly low, because of the way a square root bends. In the example of 1, 2 and 3, the corrected standard deviations average 0.63 against a true value of 0.82. No formula for the standard deviation is unbiased for every kind of data.

The correction also matters most when the sample is small. For 100 values it changes the variance by 1 percent, and for 5 values by 25 percent. So the first thing to settle is whether the numbers are everyone or only a sample.

# How a coin flip lets people answer a risky question
@src Warner, J. American Statistical Association, 1965; Lensvelt-Mulders et al., Sociological Methods, 2005
@conf solid

Ask a room of people whether they have ever cheated on a tax return and many will say no, true or not. In 1965 Stanley Warner published a way around this problem in the Journal of the American Statistical Association. In his design, each person uses a random device to pick one of two statements, one the opposite of the other, such as I have cheated and I have never cheated. They answer yes or no without telling anyone which statement they got. Any single answer then reveals nothing, because it might have come from either statement, yet the pattern across a whole group still carries the information.

A coin version, called forced response, is easier to follow. Each person flips a coin in private. On heads they answer the real question truthfully. On tails they flip a second time and say yes for heads and no for tails, whatever the truth. A yes can now come from honesty or from a coin, and the interviewer cannot tell which. Half the people answer truthfully, so the expected share of yes answers is half the true share plus one quarter. Suppose 1,000 people take part and 30 percent say yes. Then the true share is 2 times 0.30 minus 0.5, which is 0.10, or 10 percent.

The privacy has a price in precision. If the true rate is 10 percent and 1,000 people answer a direct question, the standard error of the estimate is about 0.95 percentage points. With the coin design it is about 2.9 points, three times larger. Since the variance is about 9.3 times higher, matching the precision of a direct question takes about nine times as many people. The method makes sense only when direct answers would be badly distorted.

Does it work? In 2005 Lensvelt-Mulders and colleagues pooled the evidence in a meta-analysis. In 6 validation studies, where the true answers were known from records, the average share of incorrect answers was 38 percent with randomized response and 49 percent with other methods. In 32 comparison studies, randomized response gave more valid data, and its advantage was larger the more sensitive the topic. The authors also found unexplained differences between studies, which they took to show that the technique is not completely under the researcher's control.

People who distrust the coin, or do not follow the instructions, can still spoil the result. The method works when respondents understand why a coin protects them.

# The margin hidden inside a pair of betting odds
@src Standard odds conventions; implied probabilities and betting outcomes computed by computer
@conf solid

In American sports betting, odds of minus 110 mean that you risk 110 to win 100. Odds of plus 150 mean that you risk 100 to win 150. Each price carries an implied probability, the chance at which the bet would break even over time. For minus 110 it is 110 divided by 210, which is 52.38 percent. For plus 150 it is 100 divided by 250, or 40 percent, and for minus 200 it is 66.7 percent. Fractional odds work the same way. Odds of 3 to 1 against imply 1 chance in 4, which is 25 percent.

Now look at a game that is really a coin flip, with minus 110 offered on both sides. The two implied probabilities are 52.38 percent each, and together they add up to 104.76 percent. Two outcomes that exclude each other must add up to 100. The extra 4.76 points is called the overround, or the vig or juice, and it is the bookmaker's built-in fee. A bettor who picks the winning side half the time loses 5 for every 110 risked, which is about 4.5 percent of each stake, and needs to win 52.4 percent of the time just to come out even.

The effect on a run of bets is easy to underrate. A bettor who really has a 50 percent chance on each of 100 bets of 110 must win at least 53 of them to finish ahead, and a computer calculation gives only a 30.9 percent chance of doing so. Over the whole run the expected loss is about 500 on 11,000 staked. The fee is small on any one bet and large over many.

Races with several runners carry the same margin. If three horses are priced at 1 to 1, 2 to 1 and 3 to 1 against, the implied probabilities are 50, 33.3 and 25 percent, which add up to 108.3 percent. The extra 8.3 points is the house's cut. A fair board would add to exactly 100.

To see what any odds board costs you, convert each price to a percentage and add them up. The amount over 100 is the fee, and a smaller overround means cheaper bets. The calculation says nothing about whether a particular bet is wise, only what you are paying to place it.

# What a 200 point gap means in Elo ratings
@src Wikipedia, Elo rating system; expected scores and updates computed
@conf solid

Arpad Elo, a Hungarian-American physics professor and chess master, designed a rating system that the United States Chess Federation adopted in 1960 and the international federation FIDE adopted in 1970. He described it in a book, The Rating of Chessplayers, Past and Present, first published in 1978. Each player carries one number, and the difference between two players' numbers predicts how they will score against each other.

The prediction is an expected score, where a win counts 1, a draw one half and a loss 0. If your rating is d points above your opponent's, your expected score is 1 divided by 1 plus 10 to the power of minus d over 400. A computer evaluation gives 0.50 for a gap of 0, 0.64 for 100, 0.76 for 200, 0.91 for 400 and 0.99 for 800. Every extra 400 points multiplies the odds by ten, which is why the scale feels slow at first and then lopsided. A gap of about 190 points corresponds to an expected score of 0.75, or three to one.

After each game the ratings move. The change is a constant K times the actual score minus the expected score. FIDE currently uses K of 40 for new players, 20 for players rated under 2400, and 10 for players at 2400 or above with enough games. Suppose a player rated 1600 meets one rated 1400, with K equal to 20. The expected score is 0.76. A win raises the favorite by 4.8 points, and a loss costs 15.2. The underdog's change is the mirror image. The favorite risks more than it can gain, so a rating that is too high tends to correct itself.

The system has limits. An expected score is not a probability of winning, since a score of 0.91 can come from many mixes of wins and draws, and draws are common at the top. The number 400 and the shape of the curve are conventions, and ratings from different pools of players cannot be compared directly. Each rating is only an estimate and carries some error.

Magnus Carlsen's FIDE rating reached 2882 in May 2014, the highest on record. Against a master rated 2500, the formula gives him an expected score of about 0.90, so even the strongest player ever rated is expected to drop about one point in ten to a strong master.

# Seven loaves among ten men, in an Egyptian papyrus
@src Wikipedia, Rhind Mathematical Papyrus; Wikipedia, Egyptian fraction; sums checked by computer
@conf solid

About 1550 BC a scribe named Ahmes copied a set of arithmetic problems onto papyrus, working from an older text from the reign of the Twelfth Dynasty king Amenemhat III. In 1858 the Scottish antiquarian Alexander Henry Rhind bought part of it in Luxor, and the British Museum acquired it in 1865. The first problems divide loaves among ten men. For seven loaves, the papyrus gives each man two thirds plus one thirtieth of a loaf. Check it: two thirds is 20 thirtieths, plus one thirtieth makes 21 thirtieths, which is 7 tenths.

Egyptian scribes wrote nearly every fraction as a sum of unit fractions, each with a numerator of 1 and all with different denominators. The papyrus begins with a table of 2 divided by n for every odd n from 3 to 101, presumably because doubling was a basic step in their arithmetic. Two fifths is given as one third plus one fifteenth. The last entry, for 101, is one 101st plus one 202nd plus one 303rd plus one 606th. No split in the table has more than four terms.

The scribe's choices are not what a mechanical rule would give. The greedy rule, which Fibonacci described in 1202 and which is also credited to James Joseph Sylvester, takes the largest unit fraction that fits and repeats. For 2 over 101 it gives one 51st plus one 5,151st, only two terms but a denominator over five thousand. Ahmes uses four terms and nothing above 606. For 2 over 37 the greedy rule gives one 19th plus one 703rd, while the papyrus has one 24th plus one 111th plus one 296th. In both entries the scribe accepted more terms for smaller denominators. Why those particular splits were chosen is not recorded.

To check any such split, put the pieces over a common denominator. For 2 over 37, the smallest one that works is 888. One 24th is 37 over 888, one 111th is 8 over 888 and one 296th is 3 over 888. The total is 48 over 888, which reduces to 2 over 37, so the scribe's entry is right.

The system did have special signs for two thirds, and for one half and three quarters. Adding fractions in it was clumsy, which is why scribes relied on tables. The same seven tenths could also be written as one half plus one fifth, since 5 tenths and 2 tenths make 7. The papyrus gives a different split, two thirds plus one thirtieth, so the same share could be written as a sum of unit fractions in more than one way.

# What the Babylonian tablet Plimpton 322 shows
@src Wikipedia, Plimpton 322; Robson, 2001; Mansfield and Wildberger, 2017; rows checked by computer
@conf mixed

Plimpton 322 is a clay tablet about 13 centimeters wide and 9 tall, written in cuneiform in base 60 around 1800 BC and broken along one edge. The publisher George Arthur Plimpton bought it from the dealer Edgar J. Banks around 1922 and left it to Columbia University in the 1930s. It has four columns and fifteen rows. In 1945 Otto Neugebauer and Abraham Sachs showed that two of the columns hold the short side and the diagonal of right triangles with whole-number sides.

Row 1 lists 119 and 169. The long side, which is not written, is 120, and 119 squared plus 120 squared is 28,561, which is 169 squared. Row 4 is much larger, with sides 12,709, 13,500 and 18,541. A computer check confirms that all fifteen rows are exact right triangles, after a few slips by the scribe are corrected, such as in row 15. The long side of every triangle is a number whose only prime factors are 2, 3 and 5, which has a finite expansion in base 60. A first column gives the diagonal squared over the long side squared, falling from 1.9834 in row 1 to 1.3872 in row 15, so the triangles run from nearly 45 degrees to about 32.

The numbers follow a pattern. Choose two such numbers p and q. The short side is p squared minus q squared, the long side is twice p times q, and the diagonal is p squared plus q squared. Row 1 comes from 12 and 5, row 2 from 64 and 27, and row 4 from 125 and 54. Row 11 is the familiar 3, 4, 5 triangle multiplied by 15.

What the tablet was for is disputed. Neugebauer and Sachs read it as a study of such triples. Eleanor Robson argued in 2001 that it was a teacher's aid, built from pairs of reciprocal numbers, for setting school exercises. In 2017 Daniel Mansfield and Norman Wildberger proposed that it was an exact table of trigonometric ratios, a reading that remains disputed.

Some things are not in doubt. Scribes in Mesopotamia could produce right triangles with whole sides more than a thousand years before Pythagoras. The tablet, though, states no theorem and draws no diagram. It is a list of numbers, and the meaning has to be recovered from the pattern.

# Squeezing pi between two polygons with 96 sides
@src Archimedes, Measurement of a Circle; Wikipedia, Approximations of pi; polygon bounds computed
@conf solid

Archimedes trapped pi between two numbers by drawing polygons. Take a circle with a diameter of 2. A hexagon inside it has a perimeter of 6, which is 3 times the diameter. A hexagon drawn around it has a perimeter of about 6.93, which is 3.46 times the diameter. The circumference lies between, so pi lies between 3 and 3.46. Now double the number of sides. With 12, 24, 48 and then 96 sides, the lower bounds rise to 3.1058, 3.1326, 3.1394 and 3.1410, and the upper bounds fall to 3.2154, 3.1597, 3.1461 and 3.1427, according to a computer evaluation. Each doubling cuts the gap by about three quarters.

The doubling needs only simple arithmetic. If a is the outer perimeter ratio and b is the inner one, the outer one for twice as many sides is the harmonic mean of a and b, which is 2ab over a plus b. The inner one is then the square root of that new outer value times b. There is no trigonometry in it. Archimedes, working in the third century BC, had no decimals either, so he carried fractions through every step.

His published bounds, in Measurement of a Circle, are 223 over 71 and 22 over 7. Those are 3.14085 and 3.14286, a little wider than the exact 96-sided values of 3.14103 and 3.14271. The extra width has a reason. He had to replace each square root by a fraction, and he always rounded in the direction that kept the bound safe. For the square root of 3 he used 265 over 153 as a lower limit and 1351 over 780 as an upper one, which are 1.7320261 and 1.7320513 against a true 1.7320508. He did not say how he found them. The result is accurate to about 2 parts in 10,000 on one side and 4 on the other.

Others carried the method further. Liu Hui, whose commentary is dated to AD 263, used polygons of 96 and 192 sides to reach about 3.141, and later took the method to 3,072 sides for 3.14159. Zu Chongzhi in the fifth century gave 355 over 113, correct to six decimal places, which stood as the most accurate known value for over nine hundred years.

Polygons are slow compared with series. The Leibniz series, 4 minus 4 over 3 plus 4 over 5 and so on, gives 3.14159165 after one million terms, right to five decimals. John Machin's 1706 formula reached 100 digits by hand. Archimedes' method is valuable because it gives bounds, a guarantee that the answer lies between two numbers.

# Guess, divide, average: finding a square root by hand
@src Wikipedia, Methods of computing square roots; iterations checked by computer
@conf solid

To find the square root of 2, start with any guess, say 1. Divide 2 by the guess to get 2. If the guess is too low, the quotient is too high, so the root lies between them. Average the two: 1.5. Repeat with 1.5. Two divided by 1.5 is 1.3333, and the average of 1.5 and 1.3333 is 1.41667. Once more: 2 divided by 1.41667 is 1.41176, and the average is 1.414216. The next step gives 1.41421356237, correct to eleven decimal places. As exact fractions the steps are 3 over 2, 17 over 12, 577 over 408 and 665,857 over 470,832. Square 577 over 408 and you get 2.000006.

The errors fall very fast: 0.086, then 0.0025, then 0.0000021, then 0.0000000000016. The number of correct digits roughly doubles each time, which is called quadratic convergence. The method is Newton's method applied to the equation x squared minus 2 equal to 0, and the same recipe finds the root of any positive number S: average the guess with S divided by the guess. Starting from 3 for the square root of 10 gives 3.1667, then 3.16228, then 3.16227766.

For mental use, the rule of thumb is that the relative error is squared and halved at each step. A guess that is 10 percent off becomes about 0.5 percent off after one step, and a guess that is 1 percent off becomes about 0.005 percent off. To estimate the square root of 50, guess 7. Fifty divided by 7 is 7.143, and the average of 7 and 7.143 is 7.071, against a true value of 7.0711. One round of division and averaging has taken a guess to four digits.

The history is less tidy than the name suggests. Heron of Alexandria described a method of this kind in his Metrica, written about AD 60, and it is the earliest square-root algorithm that can be traced. It is often called the Babylonian method, but there is no evidence that Babylonian scribes used it. They did compute good roots. The tablet YBC 7289, from about 1800 to 1600 BC, gives the square root of 2 as 1;24,51,10 in base 60, which is 1.41421296, within about a millionth of the true value, and how they got it is not known.

# Converting miles to kilometers with Fibonacci numbers
@src Wikipedia, Zeckendorf's theorem; Wikipedia, International yard and pound; conversion error checked by computer
@conf solid

One mile is exactly 1.609344 kilometers, because the 1959 agreement among six countries fixed the yard at exactly 0.9144 meter and a mile is 1,760 yards. Meanwhile the ratio of neighboring Fibonacci numbers settles toward the golden ratio, 1.618034. Eight divided by 5 is 1.6, 13 divided by 8 is 1.625, and 55 divided by 34 is 1.6176. The golden ratio sits only 0.54 percent above the conversion factor. So 5 miles is about 8 kilometers, 8 miles is about 13, 13 miles is about 21, 21 about 34, 34 about 55 and 55 about 89.

For other distances, break the number into Fibonacci numbers first. Every positive whole number can be written in exactly one way as a sum of different Fibonacci numbers, no two of them neighbors in the sequence. This is Zeckendorf's theorem, from a 1972 paper by Édouard Zeckendorf, and 64, for example, is 55 plus 8 plus 1. Then replace each term by the next Fibonacci number up. For 100 miles, 100 is 89 plus 8 plus 3, which becomes 144 plus 13 plus 5, or 162 kilometers, against a true 160.9. For 60 miles, 55 plus 5 becomes 89 plus 8, or 97 kilometers, against 96.6. For a 26 mile run, 21 plus 5 becomes 34 plus 8, or 42 kilometers, against 41.8.

How good is it? A computer check of every whole distance from 10 to 100 miles found an average error of 0.77 percent and a worst case of 3.6 percent, at 12 miles, which the method turns into 20 kilometers instead of 19.3. Under 10 miles it can be poor. One mile becomes 2 kilometers, which is 24 percent high, and 4 miles becomes 7, which is 9 percent high. To go the other way, from kilometers to miles, step each term down to the previous Fibonacci number. The 162 kilometers of the example is 144 plus 13 plus 5, which steps down to 89 plus 8 plus 3, or 100.

Nothing deep connects Fibonacci numbers to road signs. The golden ratio happens to lie close to a conversion factor that came from the length of a yard and an old definition of the mile. For a single number, multiplying by 1.6 is simpler and about as accurate, since 100 miles gives 160 kilometers, off by 0.6 percent. The Fibonacci version can be done with additions alone, and it is a good example of an approximation that works because two numbers happen to be near each other, and for no other reason.

# The stock index that drifted to half its true value
@src Wikipedia, Vancouver Stock Exchange; truncation simulation and rounding sums by computer
@conf solid

In January 1982 the Vancouver Stock Exchange started a new index at 1,000. The computer recalculated it about 3,000 times a day, and each time it kept three decimal places and cut off the rest. By the close on Friday, November 25, 1983, the index stood at 524.811. Over the weekend the error was found and fixed, and the index was raised to 1,098.892, a jump of about 574 points. The published figure had been about 52 percent below its correct value, though no stock had lost anything.

The difference between cutting off and rounding is direction. Rounding to the nearest thousandth throws away a little too much about as often as a little too little, so the errors cancel. Cutting off always throws something away, between 0 and 0.001, and the average is half of that, 0.0005. Each update started from the already lowered value, so the losses piled up. A back-of-envelope estimate gives 0.0005 times 3,000 updates times about 21 trading days, or 31.5 points a month. The reported loss was around 25 points a month, close enough to explain a gap of 574 over 22 months.

A computer simulation shows how it works. Take an index of 1,000 with 180,000 small random updates, about 60 trading days at 3,000 a day. When each update is cut off at three decimals, the index ends about 90 points below its true value. When each is rounded to the nearest thousandth, the index typically ends within about 0.1 of the true value. Each update's error is only a few thousandths in either case. What differs is the direction: rounding errors cancel, and cut-off errors all push the same way.

Rounding has a second trap, which is what to do with an exact half. Rounding halves up sends 0.5 to 1, 1.5 to 2, 2.5 to 3 and so on. Take the ten values 0.5, 1.5, up to 9.5. They add to 50, but rounded up they add to 55, an error of 10 percent. Round half to even sends 0.5 to 0, 1.5 to 2, 2.5 to 2 and 3.5 to 4, so halves go up as often as they go down, and the rounded values add to 50. That rule is the default in the IEEE 754 standard for computer arithmetic and is also called banker's rounding.

Whenever a number is updated again and again, the direction of its rounding matters more than its size.

