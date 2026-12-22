@series num
@conf solid

# The gap between primes, in the end, is bounded
@src Zhang, Annals of Mathematics, 2014; Maynard, 2015; Polymath8 project, 2014
@conf solid

Primes thin out as numbers grow. Near a number N, the typical gap from one prime to the next is about the natural logarithm of N, which is roughly 21 near a billion. It is tempting to think that gaps simply keep widening, but pairs such as 11 and 13, or 17 and 19, differ by only 2, and the twin prime conjecture says that such pairs never stop appearing. In 1849 Alphonse de Polignac made a broader guess, that every even number turns up as the gap between consecutive primes infinitely often. Both guesses remain unproved. Until 2013, nobody could show that even one finite gap, however large, occurs infinitely often.

On April 17, 2013, Yitang Zhang announced such a proof. Born in Shanghai in 1955, he had earned a doctorate at Purdue in 1991 but struggled to find an academic job, and for years he did other work, including at a Subway restaurant and a motel. The University of New Hampshire hired him as a lecturer in 1999. His paper showed that infinitely many pairs of consecutive primes differ by less than 70 million. It was accepted by the Annals of Mathematics within weeks and published in 2014. He built on a 2005 result of Daniel Goldston, Janos Pintz and Cem Yildirim, who had shown that bounded gaps would follow from the Elliott-Halberstam conjecture, a strong unproved guess about how evenly primes spread among arithmetic progressions. Zhang found a way to prove a weaker version that was still enough.

Seventy million is a huge gap beside 2, but it is finite, and that was the point. The proof shows that at least one even number below 70 million occurs as a gap infinitely often, though not which one. Terence Tao soon started Polymath8, an open online collaboration, and the bound fell quickly into the thousands. Then James Maynard and Tao, working independently, found a method simpler than Zhang's, and the combined effort brought the bound down to 246 by 2014. Maynard received the 2022 Fields Medal, in part for his work on prime gaps.

Closing the rest of the distance looks hard. If the Elliott-Halberstam conjecture were proved, the same machinery would give a gap of at most 12, and a generalized version would give 6. Even then the method stops short of 2, because the sieve techniques behind it cannot tell numbers with an even count of prime factors from those with an odd count, a known blind spot called the parity problem. The twin prime conjecture is closer than it was, with a gap of unknown size now squeezed to at most 246, but most mathematicians expect the last step to need a new idea.

# Estimating pi with a needle
@src Buffon, 1777; Badger, Mathematics Magazine, 1994
@conf solid

Rule a floor with parallel lines a distance t apart, and drop a needle of length l, no longer than t, on it at random. The French naturalist Buffon, who posed the problem in the eighteenth century and published a solution in 1777, showed that the chance that the needle crosses a line is 2l divided by pi times t. Pi enters because the needle can point in any direction around a circle. A needle lying along the lines seldom crosses one, a needle lying across them crosses easily, and averaging over every angle gives pi. If l equals t, the chance is 2 over pi, about 0.64, so dropping the needle n times and counting x crossings gives an estimate of pi equal to 2n divided by x. It is one of the first problems solved by geometric probability, and an early ancestor of the Monte Carlo method of measuring a fixed quantity by random sampling.

The method is slow. With 1,000 drops the estimate typically misses by about 0.07, which gives the first decimal place of pi and not much more. Because the error shrinks only with the square root of the number of drops, each extra digit needs about a hundred times as many.

That makes a report from 1901 hard to believe. The Italian mathematician Mario Lazzarini said that he had used a needle five sixths as long as the line spacing, dropped it 3,408 times, and counted 1,808 crossings. For that needle the estimate is five thirds times the drops divided by the crossings, which comes to exactly 355 over 113, or 3.1415929, within 0.0000003 of pi. That fraction is a famous approximation, known since the fifth century AD from the Chinese mathematician Zu Chongzhi. And 3,408 is 16 times 213, while 1,808 is 16 times 113. One crossing more or less moves the estimate by about 0.002, and honest runs of that length wander by a few hundredths, so landing on this fraction required both luck and a convenient place to stop.

A 1994 analysis by Lee Badger in Mathematics Magazine concluded that such close agreement was very unlikely by chance. The usual reading is that Lazzarini chose his needle and stopped when the count produced the number he wanted, and some think the experiment was never done at all. The lesson for any experiment is to fix the number of trials before starting. If you may stop whenever the answer looks right, you will tend to find the answer you were hoping for, a problem known as optional stopping.

# The days that vanished
@series history
@src Gregory XIII, Inter gravissimas, 1582; Calendar (New Style) Act, 1750; Poole, Past and Present, 1998
@conf solid

The Julian calendar, introduced by Julius Caesar, gave every fourth year an extra day, which made its average year 365.25 days, almost eleven minutes longer than the real year of the seasons. The error was small but it accumulated, at about three days every four centuries. The Church fixed Easter by reference to the spring equinox, and it used March 21 as the date for its calculations, because that was where the equinox fell at the time of the Council of Nicaea in AD 325. By the 1500s the equinox was arriving around March 10 or 11, and Easter was drifting later in the season.

On February 24, 1582, Pope Gregory XIII issued the bull Inter gravissimas, which set a new rule. Years divisible by 4 are leap years, except century years not divisible by 400, so 1600 and 2000 were leap years while 1700, 1800 and 1900 were not. To bring the equinox back, ten days were removed. In Spain, Portugal and most of Italy, Thursday, October 4, 1582, was followed by Friday, October 15. The days of the week carried on without a break.

Protestant countries were slow to accept a papal reform. Britain and its colonies changed in 1752 under the Calendar (New Style) Act of 1750, by which time the gap was eleven days, and Wednesday, September 2, was followed by Thursday, September 14. The same act moved the start of the year from March 25 to January 1, so 1751 was a short year of only 282 days. Russia waited until 1918 and Greece until 1923, by which time the difference was thirteen days. A trace of the change remains in the British tax year, which begins on April 6, because the old March 25 start moved to April 5 and one more day was added in 1800.

A popular story says that English crowds rioted, shouting Give us our eleven days. The historian Robert Poole, in a 1995 study, found little evidence of such riots. The phrase seems to come from a banner in a 1755 painting by William Hogarth, and it appears to have been an election slogan, used against the government that passed the Act. Some communities did go on marking Old Christmas, on January 6. The Gregorian rule is still very accurate, but it is not exact, and it drifts by about a day in roughly three thousand years.

# The student who was Monsieur Le Blanc
@series people
@src Germain, letters to Gauss, 1804 to 1807; Legendre's footnote; Wiles, 1995
@conf solid

Sophie Germain was born in Paris on April 1, 1776. As a girl she taught herself mathematics from the books in her father's library, including works by Newton and Euler, and she learned Latin and Greek in order to read them. Her parents opposed her studies. When the École Polytechnique opened in 1794 it did not admit women, but she obtained the lecture notes of its courses and sent her solutions to the mathematician Joseph-Louis Lagrange under the name of a former student, Monsieur Antoine-Auguste Le Blanc. She later explained that she feared the ridicule attached to a woman who studied science. Lagrange liked the work and asked to meet its author. When she revealed herself, he became her mentor and friend.

In 1804 she began writing to Carl Friedrich Gauss, again as Le Blanc, about number theory. In about 1807, when French troops occupied Braunschweig, where Gauss lived, she asked a family friend, General Pernety, to make sure that he was safe. That confused Gauss, and she then told him who she was. He wrote that he admired her talent and courage.

Her best-known result concerns Fermat's Last Theorem, the claim that no whole numbers satisfy x to the power p plus y to the power p equals z to the power p when p is greater than 2. Her theorem is usually stated in its simplest case: if p is an odd prime and 2p plus 1 is also prime, then there is no solution in which none of x, y and z is divisible by p. Primes of this kind, such as 5, since 11 is also prime, are now called Sophie Germain primes. It was broad progress on the problem, since it dealt with many exponents at once. Adrien-Marie Legendre credited her in a footnote when he used it to treat the exponent 5, and later L. E. Dickson used it to prove the first case for every odd prime below 1700. The full theorem was completed by Andrew Wiles in 1994 and published in 1995.

She also took on a contest set by the Paris Academy, which asked for a mathematical theory of the vibration of elastic plates, as shown in Ernst Chladni's experiments with vibrating metal plates. Her third entry, submitted under her own name, won on January 8, 1816, which made her the first woman to win a prize from the Academy, and it contained the correct differential equation for a vibrating plate, though her method did not predict experiments precisely. Gauss recommended an honorary degree for her from the University of Göttingen, but she died of breast cancer on June 27, 1831, before it was awarded.

# The first woman professor of mathematics
@series people
@src Kovalevskaya, 1874 to 1891

Sofia Kovalevskaya was born in Moscow in 1850, the daughter of an army general. As a girl she taught herself from the pages of her nursery wall, which her father had papered with lecture notes on calculus, and she was good enough that a neighbor, a physicist, urged her father to let her study further. But women could not attend university in Russia, and an unmarried daughter could not leave the country without her father's leave. At eighteen she arranged a marriage of convenience with a young paleontologist, Vladimir Kovalevsky, which allowed her to travel abroad, first to Heidelberg and then, in 1870, to Berlin.

The University of Berlin would not admit her either, so she studied privately with Karl Weierstrass, the leading analyst of his day. He thought highly enough of her work to give her private lessons for four years. In 1874 the University of Göttingen awarded her a doctorate, with the highest honors and without an oral examination, on the strength of three papers. One of them, on partial differential equations, contained a result still known as the Cauchy and Kovalevskaya theorem. It says, in outline, when a certain kind of equation describing change over time and space is sure to have a solution, and it remains a standard tool. She was the first woman in modern Europe to earn a doctorate in mathematics.

Even so, she could not find a post. She returned to Russia, had a daughter, and for a time gave up mathematics and wrote articles and a play. In 1883 the Swedish mathematician Gösta Mittag-Leffler arranged for her to lecture at the new University of Stockholm, and in 1889 she was made a full professor, the first woman to hold a chair in mathematics at a modern university. In 1888 the French Academy of Sciences set a prize for work on the motion of a spinning body, such as a top. She solved a case that had defeated others, and the judges were so impressed that they raised the prize from 3,000 francs to 5,000. She died of pneumonia in 1891, at the age of forty-one, at the height of her career.

# A tiling that never repeats
@src Penrose, 1974; Shechtman et al., Physical Review Letters, 1984; Bindi et al., Science, 2009
@conf solid

A bathroom floor can be tiled with squares, with hexagons or with triangles, and every such pattern repeats: slide it by the right distance and it matches itself. Regular pentagons will not tile a floor at all, because they leave gaps. This is a special case of a general rule, the crystallographic restriction, which says that a repeating pattern can have only two-, three-, four- or six-fold rotational symmetry. For most of the twentieth century it was taken to follow that a solid with the order of a crystal could not show fivefold symmetry, like that of a five-pointed star.

In the mid-1970s the mathematician Roger Penrose found a set of just two tile shapes that cover the plane in a pattern with fivefold symmetry that never repeats. It is far from random. Any patch you pick appears again and again, and the proportions of the two tiles are related by the golden ratio, yet the pattern as a whole cannot be shifted onto itself. The crystallographer Alan Mackay later showed that if atoms sat at the corners of such a pattern, they would scatter a beam of waves into a sharp pattern of spots with a tenfold symmetry.

In April 1982 the materials scientist Dan Shechtman, working at the U.S. National Bureau of Standards, saw exactly that kind of tenfold pattern in an electron microscope, in a rapidly cooled alloy of aluminum and manganese. Standard crystallography said that it could not exist. He waited two years to publish, and the paper appeared in Physical Review Letters in 1984. His claim met strong resistance. Linus Pauling, a two-time Nobel laureate, is reported to have dismissed the idea as the work of quasi-scientists, and Pauling went on arguing for another explanation, that the patterns came from tiny crystals twinned together, into the late 1980s. Other laboratories found more examples, and in 1992 the International Union of Crystallography redefined a crystal as any solid with a clear diffraction pattern, whether or not it repeats.

Shechtman received the Nobel Prize in Chemistry in 2011. In 2009 a team led by Luca Bindi reported a natural quasicrystal, icosahedrite, in samples from the Khatyrka meteorite. The tilings themselves are not the atoms, and real quasicrystals are three-dimensional, so Penrose's pattern is an analogy and not a picture. The lasting point is that an idea from pure mathematics and a measurement in a laboratory arrived separately at the same kind of order, and that the textbook rule was true only for the case it had assumed.

# The salesman who visited forty-eight states
@src Dantzig, Fulkerson and Johnson, Operations Research, 1954; Applegate et al., 2006
@conf solid

A traveling salesman must visit a set of cities, each once, and return home by the shortest route. With 5 cities there are only 12 distinct round trips to compare. For n cities there are (n minus 1) factorial divided by 2, which grows with startling speed. For 20 cities it is about 60 quadrillion, which a computer checking a billion tours a second would need nearly two years to examine. For 25 cities it is about 310 sextillion, and the same computer would take close to ten million years. The problem looks like a puzzle, but it describes real work: routing delivery trucks and school buses, and drilling thousands of holes in a circuit board in the shortest travel time.

In 1954 George Dantzig, Ray Fulkerson and Selmer Johnson, working at the RAND Corporation, solved an instance with 49 cities, one in each of the 48 states then in the Union plus Washington, D.C. They did not try all the routes. They wrote the problem as a linear program, which finds the best answer under a set of linear conditions, and solved it without a computer. The first answer tended to be a set of separate loops, not one tour. So they added extra inequalities, called cuts, that ruled out those loops without ruling out any real tour, and they solved again. They needed 26 cuts. When the final answer was a single tour, they had proved that no shorter route exists.

That cutting-plane idea is still at the center of the best solvers. In 2001 an exact solution was found for 15,112 German towns, using the same approach on 110 processors for the equivalent of 22.6 years of work on a single machine. In 2006 an instance of 85,900 points was solved exactly, and that took more than 136 CPU-years. These are triumphs of cleverness over the size of the search, not of checking every route.

There are limits. No one knows a method that is guaranteed to solve every instance quickly, and whether one exists is tied to the famous P versus NP question. In practice, programs find very good tours for huge instances without a proof that they are the best. The 1954 result is a reminder that a hard problem may be attacked by proving what cannot be true, and not only by searching for what is.

# Waves inside a hot iron bar
@src Fourier, Théorie analytique de la chaleur, 1822; Fourier, 1824 and 1827; Cooley and Tukey, 1965
@conf solid

Joseph Fourier, born in 1768, went to Egypt in 1798 as a scientific adviser to Napoleon's expedition, and in 1801 Napoleon appointed him prefect of the department of Isère, based in Grenoble. It was there that he began to study how heat moves through a solid. On December 21, 1807, he presented a paper to the Paris Institute, and in 1822 his book Théorie analytique de la chaleur set out the full theory, with the heat equation at its center. His method was bold. Take a bar whose temperature varies along its length in any way at all, however jagged. He claimed that this shape can be written as a sum of smooth waves, sines and cosines of different frequencies.

The trick pays off because each wave can be followed separately. In the heat equation, a wave that rises and falls quickly along the bar dies away much faster than a slow one, in proportion to the square of its frequency. So the sharp features of a temperature profile vanish first, and what is left is smooth, which is why a hot spot on a metal rod spreads into an even glow. The idea met doubts about whether the sum works for every shape. It does not, without extra conditions, and Peter Gustav Lejeune Dirichlet gave the first satisfactory proof, for a restricted class of functions, in the late 1820s.

The same idea works for any signal. A musical note is a mixture of a basic frequency and its overtones, and the mixture is what makes a violin sound different from a clarinet playing the same pitch. The mathematics that finds the frequencies in a signal is the Fourier transform. A fast method for computing it, published by James Cooley and John Tukey in 1965, made it practical on computers. Close relatives of the transform sit inside the formats that store pictures as JPEG files and music as MP3 files, and in the equalizer display on a stereo.

Fourier also wrote about the Earth. In articles from 1824 and 1827 he argued that the atmosphere helps to keep the planet warmer than it would otherwise be, which is regarded as the first statement of what is now called the greenhouse effect, though he never used that phrase. Two ideas from one man, about hot bars and a warm planet, rested on the same view: that a complicated pattern is easier to understand once it is taken apart into simple ones.

# A number too big to write down
@src Gardner, Scientific American, 1977; Graham and Rothschild, 1971; Exoo, 2003; Barkley, 2008
@conf solid

Ramsey theory is the study of how order is forced to appear in large enough systems. The simplest example is a party of six people: among any six, there must be three who all know each other or three who are all strangers. In 1971 Ronald Graham and Bruce Rothschild proved a result of this kind about coloring. Join every pair of corners of a cube-like shape in n dimensions with a line, and color each line red or blue. They showed that if n is large enough, some four coplanar corners must have all six lines joining them in the same color. They could not say how large n must be, but they could give an upper limit.

The limit that became famous was a simpler, larger bound that Graham described in conversation with the writer Martin Gardner, who published it in Scientific American in November 1977. It is now called Graham's number. To see how it is built, start with arrow notation. One arrow is ordinary powering, so 3 up 3 is 27. Two arrows mean a tower of powers, and 3 up-up 3 is 3 to the 27th, or 7,625,597,484,987. Three arrows give a tower of threes about 7.6 trillion levels tall. The first step in Graham's number uses four arrows, and each following step uses the previous result as its number of arrows, for 64 steps in all. The 1980 Guinness Book of World Records listed it as the largest number used in a mathematical proof.

The number cannot be written out in the ordinary way, since the observable universe is far too small to hold its digits. Yet it is a perfectly definite whole number, and some of it can be known. Its last ten digits are 2464195387, because the final digits of such towers of threes settle into a fixed pattern. That is typical of mathematics at this scale: you cannot see the number, but you can reason about its structure.

The true answer to the cube problem is believed to be tiny by comparison. Graham and Rothschild's original lower bound was 6, and it has since been raised to 11 by Geoffrey Exoo in 2003 and to 13 by Barkley in 2008. The best proven upper bound is far smaller than Graham's number, though still enormous. So the answer lies somewhere between 13 and a vast number, and nobody yet knows where.

# Two balls from one
@src Banach and Tarski, Fundamenta Mathematicae, 1924; Robinson, 1947
@conf solid

In 1924 the Polish mathematicians Stefan Banach and Alfred Tarski proved what sounds like nonsense: a solid ball in three-dimensional space can be cut into a finite number of pieces which, moved around by rotations and shifts and put back together, form two solid balls, each the same size as the original. They were building on earlier work, including Giuseppe Vitali's 1905 construction of a set with no sensible volume, and Felix Hausdorff's 1914 paradox about splitting the surface of a sphere. Later, in 1947, Raphael Robinson showed that five pieces are enough, and that fewer than five will not do.

It does not mean that anyone could duplicate a ball of gold, and no physical knife can make the cuts. The pieces are not chunks in any ordinary sense. They are infinite scatterings of points, so tangled that they have no volume at all, and the proof builds them with the axiom of choice, a rule that allows one to pick an element from each of infinitely many sets without saying how to pick. Mathematicians do not treat the result as a contradiction. A theorem is a consequence of the rules, and this is a consequence of the rules for infinity and choice.

What the theorem shows is where an everyday idea gives out. We assume that if a shape is cut up and rearranged, its total volume stays the same. That holds for pieces that have a volume, which mathematicians call measurable. The Banach-Tarski pieces are non-measurable, so the assumption does not apply to them. The result also fails in one and two dimensions, because the group of rigid motions there is too well behaved to allow the necessary shuffling, and it requires three or more dimensions. Paul Cohen later showed that the axiom of choice cannot be proved from the other standard axioms of set theory, so a mathematician may decline to use it, and then the paradox disappears.

The practical result is the field of measure theory, which studies which sets can be given a size and which cannot. Henri Lebesgue began it around 1900, and Vitali's example of 1905 showed that not every set can be measured. The next time a mathematical statement sounds absurd, the useful step is to ask which of its everyday assumptions the proof has quietly removed.

# Three rules for chance
@src Kolmogorov, Foundations of the Theory of Probability, 1933; Hilbert, 1900
@conf solid

People used probability for centuries, in gambling, insurance and science, before agreeing on what it was. Pascal and Fermat exchanged letters about dice and stakes in 1654, and Laplace wrote a long treatise in the early nineteenth century. In 1900 David Hilbert included the axiomatic treatment of probability in his famous list of problems. It was answered in 1933 by the 30-year-old Russian mathematician Andrey Kolmogorov, in a short book usually cited by its German title, Grundbegriffe der Wahrscheinlichkeitsrechnung, which means basic concepts of probability theory.

His starting point was a list of possible outcomes and a rule giving each set of outcomes a number. There are three rules. First, a probability is never less than zero. Second, the probability that something in the whole set of possible outcomes happens is exactly one. Third, for outcomes that cannot happen together, the probability that one or another of them happens is the sum of their separate probabilities, and Kolmogorov required this to hold even for an unending list of such outcomes. A fair die shows the idea. Each face has probability one sixth, the six probabilities add to one, and the chance of an even number is one half, since 2, 4 and 6 cannot occur together. A weather forecast of 30 percent for rain implies 70 percent for no rain, which follows from the rules and is not an extra assumption.

The key step was to borrow the language of sets and measure that Emile Borel and Henri Lebesgue had developed for lengths, areas and volumes. A probability became a kind of measure on the set of outcomes, and chance became a branch of ordinary mathematics. The law of large numbers, which says that averages settle down, could then be stated and proved as a theorem about measures, and Kolmogorov himself proved a strong version of it. The same framework is used today in statistics, in machine learning and in finance.

There is a limit worth knowing. The rules say how probabilities must behave, and nothing about what a probability means. Is it the long-run frequency of an event, or a degree of belief? That argument between frequentist and Bayesian views continues, and the axioms hold under both. Kolmogorov solved the problem of consistency and left the problem of interpretation open, and that is why two people can disagree about what a forecast means while agreeing about every calculation.

# The machine that draws the bell curve
@src Galton, Natural Inheritance, 1889; de Moivre, 1733; Laplace, 1810
@conf solid

Francis Galton showed his device at the Royal Institution in London on February 27, 1874, and described it in Natural Inheritance in 1889, calling it a quincunx. It is an upright board with rows of pegs arranged in a triangle. A ball dropped at the top meets one peg in each row and bounces left or right with equal chance, and the slot where it lands depends only on how many times in all it went right. With ten rows there are 1,024 possible paths. Only one path leads to the far left slot and one to the far right, but 252 lead to the middle slot, so about a quarter of all balls end up there. Drop a thousand balls and the slots fill into a smooth hump.

The hump is a bell curve, also called the normal distribution, and Galton cared about it because many measurements look like it, among them human heights and the errors in repeated measurements. A ball's final slot is the sum of many small, independent nudges, and sums of that kind tend to take this shape. Abraham de Moivre first showed in 1733 that the pattern of the board, which is the binomial distribution, approaches the bell curve as the number of rows grows. In 1810 Pierre-Simon Laplace extended the result to sums of many kinds of independent quantities, and it is now called the central limit theorem. Its message is that order can come out of a crowd of random events, though no single event is predictable.

In a letter to George Darwin in 1877 Galton described a two-stage board, in which balls from one chosen compartment of the first stage would be dropped through a second stage. He meant it to illustrate what he called reversion to mediocrity, the observation that the children of unusually tall parents are on average closer to the average than their parents, while the population as a whole keeps the same spread. He apparently never built it. The idea became what is now called regression to the mean.

The bell curve is not a law of nature, and the board shows the conditions it needs: many small, independent pieces that add together. When effects multiply instead, as with money or the populations of cities, results are lopsided, with a long tail of very large values. When the pieces are linked, as when many traders react to the same news, extreme outcomes happen more often than a bell curve predicts. So when you meet a bell curve, a useful question is what is being added up, and when you meet a long tail, what is being multiplied or linked.

# A bottle with no inside
@src Klein, 1882; Möbius and Listing, 1858
@conf solid

A Möbius strip is made by giving a strip of paper a half twist and joining its ends. It was found independently in 1858 by two mathematicians, August Möbius and Johann Listing. A finger run along it covers what looks like both faces and returns to the start without crossing an edge, because the strip has only one side and one edge. In 1882 the German mathematician Felix Klein described a closed surface with the same one-sided property but no edge at all. It is called the Klein bottle. A rough recipe is to take a tube, bend its narrow end around, pass it through the side of the tube, and join it to the wide end from inside. The inside of the neck then runs on into the outside of the body.

A cleaner recipe starts from a rectangle. In the old video game Asteroids, a ship that flies off the right edge comes back on the left, and one that flies off the top comes back at the bottom. That wrapped screen is a torus, the surface of a donut. Now change one rule, so that a ship leaving through the top comes back through the bottom but mirrored left to right. The screen becomes a Klein bottle, and a ship that makes one trip through the top returns as its own mirror image, while a second trip restores it.

The surface cannot be built in ordinary three-dimensional space without passing through itself. Any closed surface in 3D that does not cross itself divides space into an inside and an outside, so it must have two sides, and the Klein bottle has one. Glassblowers make models in which the neck goes through the wall, but that crossing belongs to the model and not to the shape. In four dimensions there is room for the neck to pass the wall without touching it, much as two lines that cross in a drawing can be separated by lifting one of them into the third dimension. A glass Klein bottle is to the real surface what a drawing of a cube is to a cube.

The relation to the Möbius strip is simple: two Möbius strips glued together along their edges make a Klein bottle, and cutting a Klein bottle along its line of symmetry gives two Möbius strips. Topology, the study of properties that survive stretching and bending without tearing, treats a coffee mug and a donut as the same shape, since each has one hole. The Klein bottle shows that a shape can be completely defined by rules for gluing its edges, whether or not anyone can hold it.

