@series num
@conf mixed

# There is no year zero between 1 BC and AD 1
@src Dionysius Exiguus, 525; Bede, 731; Cassini, 1740; ISO 8601; arithmetic checked in Python
@conf solid

The Anno Domini numbering was introduced in 525 by the monk Dionysius Exiguus, who used it to label the years of his Easter table. His count runs from 1 BC straight to AD 1, with no year between them, and historians have kept that convention ever since. Dionysius and Bede, whose history of 731 spread the system, worked in Roman numerals, which had no zero; where a modern writer would put a 0 they wrote a word instead, such as nulla, meaning none. Bede's dates show the gap. He placed Caesar's invasion of Britain in the 60th year before the incarnation and Claudius's in the 46th year after it. Counted inclusively, the Roman years 693 and 798 span 106 years, and 60 plus 46 is also 106, whereas a year zero would have made it 107. Both of his dates are wrong in other respects.

The missing year has practical effects. A century is complete only when its hundredth year ends, so the first century AD ran from AD 1 to AD 100 and the 21st century began on January 1, 2001. From January 1, 10 BC to January 1, AD 10 is 19 years, made of ten years labeled BC and nine labeled AD. Julius Caesar was killed on March 15, 44 BC, so the time from then to March 15, 2026 is 44 plus 2,026 minus 1, which is 2,069 years. For any span that runs from a BC year to an AD year, add the two numbers and subtract one.

Astronomers removed the nuisance by adding a year zero. In their numbering 1 BC is year 0, 2 BC is year minus 1, and 44 BC is year minus 43, so ordinary subtraction works: 2026 minus minus 43 is 2,069, with no special case. Kepler used something close to a year zero in his Rudolphine Tables of 1627, Philippe de La Hire labeled a year 0 in 1702, and Jacques Cassini completed the change in 1740 and is traditionally credited with it. The date standard ISO 8601 follows the astronomers in its 2004 edition, where year 0000 is 1 BC and minus 0001 is 2 BC.

Software puts the two conventions side by side, which makes off by one errors easy. A data file that says year minus 43 means 44 BC, while a historian's 43 BC would be minus 42 in the same file. Many Hindu and Buddhist calendars, such as the Saka era, also begin at 0, because they count completed years, in the way a baby is zero years old for its first twelve months. Whenever a source names a year before AD 1, check which convention it uses, because the two differ by exactly one.

# Finding the weekday of any date in your head
@src Conway, Doomsday rule, 1973; Gregorian 400 year cycle; arithmetic checked in Python
@conf solid

In 1973 the mathematician John Conway devised the Doomsday rule, building on an earlier method by Lewis Carroll, so that he could name the weekday of any date without paper. He could usually answer in under two seconds, and he kept his speed up with a program that quizzed him on random dates whenever he logged on to his computer. The rule rests on one fact. In every year a set of easy dates falls on the same weekday, called that year's doomsday. They are the last day of February, 4/4, 6/6, 8/8, 10/10 and 12/12, plus 5/9, 9/5, 7/11 and 11/7. They line up because the gaps between them are whole weeks: April 4 to June 6 is 63 days, and so are the next three gaps among the even months, while May 9 to September 5 is 119 days, or 17 weeks.

To find a year's doomsday, start from the anchor weekday of its century. In the Gregorian calendar the anchors are Tuesday for the 1600s, Sunday for the 1700s, Friday for the 1800s and Wednesday for the 1900s, after which the pattern starts over with Tuesday for the 2000s. Then take the last two digits of the year and add three numbers: how many times 12 goes into them, the remainder, and how many times 4 goes into that remainder. Count that many days forward from the anchor, dropping whole weeks as you go.

Try July 20, 1969, the day Apollo 11 landed on the Moon. The anchor for the 1900s is Wednesday. For 69, the number 12 goes in 5 times with remainder 9, and 4 goes into 9 twice, so the sum is 5 plus 9 plus 2, which is 16, and 16 leaves 2 after dropping weeks. Wednesday plus 2 days is Friday, so every doomsday of 1969 fell on a Friday. July 11 is one of them, so July 18 was a Friday and July 20, two days later, was a Sunday. A computer check of every year from 1600 through 2399 found that the rule matched the calendar each time.

It works because the Gregorian calendar repeats exactly every 400 years. Those years hold 146,097 days, which is 20,871 whole weeks, so the pattern of weekdays starts over. That whole-week cycle has a curious consequence. Over 4,800 months, the 13th falls on a Friday 688 times, a little more than on any other weekday, since Sunday and Wednesday get 687 each. The edge is tiny, 14.33 percent against 14.29 percent for an even split, but the cycle makes it exact.

# How the date of Easter is worked out
@src Computus; Metonic cycle; Gauss, 1800; Nature, 1876; arithmetic checked in Python
@conf solid

Easter is the first Sunday after the Paschal full moon, which is not the real full moon but a calculated one: the first ecclesiastical full moon on or after March 21, a fixed stand-in for the March equinox. Because that moon can fall on any weekday, the date wanders. In the Gregorian calendar Easter can land anywhere from March 22 to April 25, which is 35 possible days. It fell on April 20 in 2025, falls on April 5 in 2026 and on March 28 in 2027. March 22 was last used in 1818 and returns in 2285, and April 25 was last used in 1943 and returns in 2038.

The moon is calculated for a historical reason. By the early third century the church wanted clergy across the Roman Empire to find the date for themselves, independently yet consistently, and without depending on the Hebrew calendar. What made that workable is the 19-year Metonic cycle. Nineteen years of 365.2422 days come to 6,939.60 days, and 235 lunar months of 29.530589 days come to 6,939.69 days, a gap of about two hours. So the Moon's phases return to nearly the same calendar dates every 19 years. A year's place in the cycle, its golden number, is the remainder after dividing the year by 19, plus 1, which gives 13 for 2026.

The arithmetic form of the Gregorian rule was sent to the journal Nature in 1876 by a New York correspondent, and Gauss had presented an algorithm of his own in 1800. For 2026, the year leaves a remainder of 12 after dividing by 19. With the century corrections, 5 for the leap-day rule and 6 for the Moon's drift, the number h is (19 times 12, plus 20 for the century, minus 5, minus 6, plus 15) divided by 30, which leaves 12. The full moon is 12 days after March 21, so it falls on April 2, a Thursday. A second remainder, 2, says how many days past the day after the full moon the Sunday falls. April 2 plus 1 plus 2 is April 5.

The ecclesiastical moon can differ from the real one by a day or two, so tables and observation occasionally disagree. The older Julian version of the cycle drifted by about a day every 310 years, and by the 16th century it was four days out of phase with the sky. The Catholic Church has used the corrected Gregorian Easter since 1583. Churches that keep the Julian calendar still compute by the older rule, which is why Western and Eastern Easter fall on different dates in many years.

# Every whole number has exactly one prime recipe
@src Euclid, Elements, Books 7 and 9; Gauss, Disquisitiones Arithmeticae, 1801; arithmetic checked in Python
@conf solid

The fundamental theorem of arithmetic says that every whole number greater than 1 is either prime or can be written as a product of primes, and that the list of primes is the same however you find it, apart from order. Take 360. Splitting it as 36 times 10, or as 8 times 45, and carrying on until every piece is prime always ends with three 2s, two 3s and one 5, which is 2 cubed times 3 squared times 5. The pieces must be prime, because 12 equals 2 times 6 and also 3 times 4, which are different lists.

One recipe carries a lot of information. Add 1 to each exponent and multiply, and you get the number of divisors: for 360 that is 4 times 3 times 2, or 24. It also settles common factors. Since 84 is 2 squared times 3 times 7, the greatest common divisor of 360 and 84 takes the smaller exponent of each prime, giving 2 squared times 3, which is 12. The least common multiple takes the larger exponents and gives 2 cubed times 3 squared times 5 times 7, which is 2,520. Check: 12 times 2,520 is 30,240, which equals 360 times 84.

The theorem is also the reason 1 is not counted as a prime. If it were, 12 could be 2 times 2 times 3, or 1 times 2 times 2 times 3, or carry any number of 1s, and uniqueness would be lost. Euclid supplied the key step in Book 7 of the Elements, proposition 30, now called Euclid's lemma: if a prime divides a product of two numbers, it divides at least one of them. That is what makes the recipe unique. Book 9, proposition 14 gives a partial result that André Weil noted covers only primes appearing once, and Gauss's Disquisitiones Arithmeticae seems to hold the first proof of the uniqueness part.

Uniqueness can fail in other number systems. Consider numbers of the form a plus b times the square root of minus 5, where a and b are whole numbers. In that system 6 equals 2 times 3, and it also equals (1 plus root minus 5) times (1 minus root minus 5), because that product is 1 plus 5. Give each number the size a squared plus 5 times b squared, so the four factors have sizes 4, 9, 6 and 6. Sizes multiply, and no number in the system has size 2 or 3, so none of the four factors can be split further. Six has two genuinely different factorizations. That is one reason many attempted proofs of Fermat's Last Theorem went wrong: they assumed unique factorization where it fails.

# A working RSA lock small enough to check by hand
@src Rivest, Shamir and Adleman, 1977; Cocks, GCHQ, 1973; arithmetic checked in Python
@conf solid

In RSA encryption, a message is turned into a number and locked with a public pair of numbers, while the number that unlocks it stays private. Pick two primes, 61 and 53. Their product, n equals 3,233, is published. Then compute 60 times 52, which is 3,120, and choose a public exponent e equal to 17, which shares no factor with 3,120. The private exponent d is the number for which 17 times d leaves remainder 1 on division by 3,120. It is 2,753, because 17 times 2,753 is 46,801, which is 15 times 3,120 plus 1. The public key is (3,233, 17) and the private key is 2,753.

Lock the message 65. The ciphertext is 65 to the 17th power, divided by 3,233, keeping the remainder, which is 2,790. No one needs to write out 65 to the 17th power. Since 17 is 10001 in binary, the work takes four squarings and one multiplication, reducing by 3,233 each time: the four squarings give 992, 1,232, 1,547 and 789, and multiplying 789 by 65 gives 2,790. To unlock, raise 2,790 to the 2,753rd power the same way and keep the remainder, which returns 65. The two steps undo each other because e times d is one more than a multiple of 3,120, and a result of Euler shows that raising to such a power returns the original number.

The secret is the factoring. Anyone who knows 3,233 can find 61 times 53 by trying divisors up to its square root, about 57, which a computer does instantly. A real key uses a 2,048-bit number n with 617 digits, and no published method factors numbers that large in practical time. The records show the scale. RSA-768, a number of 232 digits, was factored on December 12, 2009 after two years of work by a team of researchers. RSA-240, with 240 digits, was factored in November 2019, using about 900 core-years on a 2.1 GHz Xeon Gold 6130 processor.

Rivest, Shamir and Adleman at MIT described the method publicly in 1977, and a detailed description appeared in Scientific American that August. A patent was granted to MIT on September 20, 1983. The mathematician Clifford Cocks, working at the British agency GCHQ, had described an equivalent system in an internal document in 1973, and it stayed secret until 1997. The toy version here is also missing a padding step, and real systems add one, because plain RSA on a small message is not safe.

# Forty-three quintillion cube states and twenty moves
@src Rokicki, Kociemba, Davidson and Dethridge, 2010; Rubik, 1974; arithmetic checked in Python
@conf solid

The Rubik's Cube was invented in 1974 by Ernő Rubik, a Hungarian sculptor and professor of architecture, who called it the Magic Cube. Ideal Toy Corporation sold it internationally from 1980. The number of positions can be built from its pieces. The 8 corners can be arranged in 8 factorial ways, and the 12 edges in 12 factorial ways. Each corner has 3 orientations and each edge has 2, but the twists are linked, since once 7 corners are set the eighth is forced, and the same holds for 11 edges. A further constraint ties the arrangement of corners to that of edges, and halves the total. The result is 8 factorial times 3 to the 7th times 12 factorial times 2 to the 11th, divided by 2, which is 43,252,003,274,489,856,000. The three constraints cut a larger count by a factor of exactly 12.

How many moves can the worst scramble require? A counting argument gives a lower bound. If sequences that turn the same face twice in a row are dropped, and turns of opposite faces are listed in a fixed order, there are 19,973,266,111,335,481,264 move sequences of 17 face turns or fewer, and every position reachable in that many turns comes from one of them. That is fewer than the total number of positions, so some position needs at least 18. The superflip, with every edge flipped in place, was found to need 20 in 1992 and shown to need no fewer in 1995. In 2010 Tomas Rokicki, Herbert Kociemba, Morley Davidson and John Dethridge proved by computer, using machines provided by Google, that 20 face turns always suffice. That figure is called God's number. Counting each quarter turn as a move, the maximum is 26, proved in 2014.

The moves form a mathematical group. They combine to make other moves, each has an undo, and the order matters: turning the front face and then the right face is not the same as the reverse. A move sequence repeated enough times always returns the cube to solved. Turning right then up, written R U, returns after 105 repeats, and R U R' U', the well-known four-move sequence, after 6. The longest wait of any sequence is 1,260 repeats, reached by R U2 D' B D'. A computer model of the cube confirms all three counts.

The numbers are why no one solves the cube by trying moves at random. A random walk would have to find one position among 43 quintillion, while a short sequence of known moves changes only a few pieces and leaves the rest in place. Methods for solving by hand, and the computer proof that 20 turns are enough, both rely on that structure instead of on search.

# Why flipping then turning is not turning then flipping
@src Dihedral group D3; Galois, 1830s; Fedorov, 1891; Polya, 1924; arithmetic checked in Python
@conf solid

An equilateral triangle can be moved so that it covers its own outline in exactly six ways. You can leave it alone, turn it by 120 degrees or by 240 degrees, or flip it over across any of three lines, each running from a corner to the middle of the opposite side. Six is 3 times 2 times 1, the number of ways to rearrange the three corners, and every rearrangement occurs. Do one move and then another and you get one of the six again. Mathematicians call such a collection of moves a group.

The order matters. Put the labels A, B and C in positions 1, 2 and 3. Let r turn the triangle so that each label moves one position along, and let s swap the labels in positions 2 and 3. Do r first and the labels read C, A, B, and then s gives C, B, A. Do s first and the labels read A, C, B, and then r gives B, A, C. The results differ, so the group is not commutative. Of the 36 ordered pairs of moves, exactly 18 give the same result either way. A group of order 6 is the smallest that can behave like this, and all groups with fewer elements are commutative.

Groups are defined by four requirements: combining two members gives a member, there is a do-nothing member, every member has an undo, and regrouping three moves does not change the outcome. The triangle group meets them all. The undo of a turn by 120 degrees is a turn by 240 degrees, and each flip is its own undo. Évariste Galois introduced the term in the 1830s for the symmetries of the roots of an equation, and Felix Klein used groups in 1872 to organize the different geometries of his day.

Groups also settle questions that look like matters of taste. A repeating pattern on a plane, such as wallpaper or tiles, has one of exactly 17 symmetry types. Evgraf Fedorov proved that in 1891, and George Pólya derived it independently in 1924. In such patterns the only rotations that can occur are by 180, 120, 90 or 60 degrees, meaning two-, three-, four- and six-fold turns. A five-fold turn cannot occur in a pattern that repeats across the plane.

# Why the shortest flight route curves on a flat map
@src Mercator, 1569; Wright, 1599; great circle distances checked in Python
@conf solid

A straight line on a flat map is usually not the shortest path between two places. The shortest route over a sphere follows a great circle, the curve made when a plane through the center of the Earth cuts the surface, and nearly every map bends such arcs. Take two cities on the 50th parallel of latitude, 90 degrees of longitude apart. Flying due east along the parallel covers 90 degrees of a circle whose radius is cos 50 degrees, or 0.643, times the Earth's, which with a mean radius of 6,371 kilometers is 6,433 kilometers. The great circle between the same cities measures 6,012 kilometers, a saving of 421 kilometers, or 6.5 percent.

The great circle does it by bulging toward the pole. It leaves at a bearing of about 52.5 degrees, northeast, climbs to about 59.3 degrees north in the middle, and arrives heading about 127.5 degrees, southeast. Its bearing changes all the way, which is awkward for a ship steering by compass. A path of constant bearing, called a rhumb line or loxodrome, is easy to steer, and the Portuguese mathematician Pedro Nunes first discussed it in 1537. In 1569 Gerardus Mercator published a world map titled as corrected for the use of sailors, built so that every rhumb line is straight. Edward Wright published the first accurate tables for constructing it in 1599.

The price of that property is distortion of size. Lengths on a Mercator map stretch by a factor of 1 over the cosine of the latitude, which is 1.15 at 30 degrees, 2.0 at 60 degrees, 2.9 at 70 degrees and 5.8 at 80 degrees, and areas stretch by the square of that. Greenland looks about as large as Africa, although Africa's area is roughly 14 times greater. Near the equator the distortion is small, and the projection is still common on marine charts and web maps.

Real routes show the gap. From San Francisco to Tokyo's Haneda airport, using approximate airport coordinates, the great circle is about 8,290 kilometers, and the constant-bearing path is about 8,740 kilometers, 5.5 percent longer. Flight planners start from the great circle and then adjust for winds and airspace, so actual tracks differ. On a Mercator chart the shortest route looks like a detour and the straight line looks like a shortcut, yet the straight line is the longer path.

# How far away the horizon is from any height
@src Horizon distance by the Pythagorean theorem; refraction factor about 8 percent; checked in Python
@conf solid

From a height h above a smooth, round Earth of radius R, the line of sight to the horizon just touches the ground at a point that is distance d away. That line is perpendicular to the radius at the touching point, so the Pythagorean theorem gives R plus h, squared, equal to R squared plus d squared, and therefore d is the square root of 2Rh plus h squared. Because h is tiny next to R, the formula reduces to the square root of 2Rh. With R equal to 6,371 kilometers and h in meters, d is about 3.57 times the square root of h, in kilometers. Eyes at 1.7 meters see 4.65 kilometers. From the tip of Burj Khalifa, 829.8 meters tall, the horizon is 103 kilometers away. From the summit of Mount Everest, 8,848 meters, it is 336 kilometers.

Heights enter as square roots, so doubling your height adds only 41 percent to the distance. Distances to a tall object add, because you reach your own horizon and the object reaches its own. A lookout with eyes 3 meters above the water can see the top of a 50 meter lighthouse out to 3.57 times (1.73 plus 7.07), which is 31.4 kilometers. Run the same idea backward and you can measure how much of a distant building is hidden. An observer with eyes 2 meters above level ground who counts 10 of a building's 30 stories, each 3.5 meters high, is missing 70 meters of it, so the distance is 3.57 times the sum of the square roots of 2 and 70, about 35 kilometers.

Another way to feel the curve is the drop below a straight line, which grows with the square of distance. In the first mile the surface falls away by about 8 inches. Over 3 miles it is 8 inches times 9, or 6 feet, and over 20 miles it is 8 inches times 400, which is about 267 feet. This is why the hull of a distant ship disappears before its masts do.

Air bends light, so the real horizon is a little farther than the geometric one. Under standard conditions the air near the surface is denser than the air above it and curves light rays downward, which adds about 8 percent and changes 3.57 to roughly 3.86. For eyes at 1.7 meters the horizon moves from 4.65 kilometers to about 5.0. Temperature layers over cold water or hot ground can change the effect from day to day, so values near the limit of sight are estimates.

# The 1946 contest between an abacus and a calculator
@src Matsuzaki and Wood contest, November 11, 1946; Salamis Tablet; soroban
@conf mixed

On November 11, 1946, a contest in Tokyo pitted Kiyoshi Matsuzaki, using a soroban, the Japanese abacus, against US Army Private Thomas Nathan Wood with an electric calculator. Scoring was by speed and accuracy in addition, subtraction, multiplication, division and one problem that combined all four. As the event is usually reported, the soroban won four of the five and the calculator won only multiplication. The Nippon Times is said to have written that "Civilization ... tottered", and Stars and Stripes called the soroban's victory decisive.

A soroban has one bead worth 5 and four beads worth 1 on each rod, and each rod holds one digit. The modern one-and-four layout dates from 1891, when Irie Garyū removed one bead from an older design. Try 47 plus 38. The tens rod shows 4, with four 1-beads, and the ones rod shows 7, a 5-bead and two 1-beads. To add 8 to 7, the operator adds 10 and takes away 2: remove two 1-beads from the ones rod, leaving 5, and add one 1-bead on the tens rod. Then add 3 tens. The tens rod reads 4 plus 1 plus 3, which is 8, and the ones rod reads 5, so the total is 85.

The Romans did the same sums with counters. The Salamis Tablet, a marble slab about 150 by 75 centimeters found on the island of Salamis in 1846, dates from around 300 BC and is the oldest known counting board. Pebbles on it, in Latin calculi, which gives us the word calculate, took their value from their position, though the exact method is unknown. A Roman hand abacus had long grooves with up to four beads and short grooves with one, close to the soroban's arrangement.

Roman numerals recorded results but did not calculate well, since they have no place value and no zero. Yet the board's logic still shows in them. Write 47 as XXXXVII and 38 as XXXVIII, and pool them to get 7 X, 2 V and 5 I. Trade five I for a V, giving 3 V. Trade two V for an X, giving 8 X and 1 V. Trade five X for an L, and the result is L, XXX and V, which is LXXXV, or 85. The calculator took multiplication, and the soroban took addition, subtraction, division and the combined problem. The soroban is still taught in Japan, including mental calculation by picturing the beads.

