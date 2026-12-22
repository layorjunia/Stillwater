@series num
@conf mixed

# Why one byte takes exactly two hexadecimal digits
@src Wikipedia, Hexadecimal; place-value conversions checked by computer
@conf solid

Hexadecimal counts in sixteens. Ten digit symbols are not enough for that, so it borrows the letters A to F for the values 10 to 15, and one hexadecimal digit can stand for any number from 0 to 15. The place values are powers of 16: ones, sixteens, 256s, 4,096s and so on. The two-digit number FF means 15 sixteens and 15 ones, which is 255, the largest value that one byte of eight bits can hold. Add one and you reach 100 in hexadecimal, which is 256.

The reason computer engineers like it is a fit between 16 and 2. Because 16 is 2 multiplied by itself four times, one hexadecimal digit stands for exactly four bits, and a byte is exactly two digits. The bits 1010 0101 are A5, read half a byte at a time with no arithmetic, and a 32-bit value takes eight digits. Decimal has no such fit. The numbers 255 and 256 are not natural stopping points in base 10, so the boundaries of binary data get lost in it.

Most people meet hexadecimal in a web color. A color is stored as three bytes, one each for red, green and blue, so it takes six hexadecimal digits. The code FF8000 is red at 255, green at 128 and blue at 0, which is orange. Joined into one number, that is 255 times 65,536 plus 128 times 256, or 16,744,448, a figure that a computer check confirms. There are 256 times 256 times 256 possible codes, which is 16,777,216, the same as 16 to the sixth power. Equal pairs give grays: 808080 is a middle gray, FFFFFF is white and 000000 is black. Network hardware addresses use 12 digits for 48 bits, and the long identifiers called UUIDs use 32 digits for 128 bits.

Early machines did not agree on the symbols. The SWAC computer of 1950 used lowercase u through z for the six extra digits, and the Bendix G-15 of 1956 did the same and called its system sexadecimal. Other machines of the 1950s and 1960s used still other letters. The word hexadecimal is first recorded in 1952, in conversion tables by C. E. Fröberg. The letters A to F became the usual choice from about 1966, following IBM's documentation for its System/360 line.

To read a code, split it into pairs and convert each pair as the first digit times 16 plus the second digit. The pair B4 is 11 times 16 plus 4, or 180. Once that is routine, a string like 3A7F stops looking like noise and becomes two bytes, 58 and 127.

# How a computer writes minus one in eight bits
@src Wikipedia, Two's complement; Wikipedia, Gangnam Style; conversions checked by computer
@conf solid

Eight bits give 256 different patterns, and the machine has to decide what each one means. If the patterns simply count upward from zero, they run from 0 to 255, with no room for negative numbers. The scheme that almost every computer uses instead is called two's complement. Patterns that begin with a 1 are negative, so eight bits cover minus 128 to 127. The pattern 01111111 is 127, the pattern 10000000 is minus 128, and the pattern 11111111, all ones, is minus 1.

Why all ones means minus one comes out of the arithmetic. Add 1 to 11111111 and the sum is 100000000, which needs a ninth bit. The machine has only eight, so the carry is dropped and the result is 00000000. A number that gives zero when you add one to it is exactly what minus one is. The rule for negating anything follows: invert every bit, then add one. Take 5, which is 00000101. Inverting gives 11111010, and adding one gives 11111011, the pattern for minus 5. Adding 5 and minus 5 gives 100000000, which loses its ninth bit and leaves zero.

The payoff is in the hardware. The same adder circuit works whether the numbers are meant as signed or unsigned, so subtraction is just addition of a negated number, and no separate circuit has to check signs. John von Neumann proposed the idea in 1945 in his report on the EDVAC computer, the EDSAC computer in Cambridge used it in 1949, and IBM's System/360, announced in 1964, made it the most widely used form.

The price is a hard ceiling. In eight bits, 127 plus 1 produces 10000000, and the machine reports minus 128. A 32-bit signed integer tops out at 2,147,483,647, and a 64-bit one at 9,223,372,036,854,775,807. On December 1, 2014, YouTube announced that the music video Gangnam Style had passed the number of views that a 32-bit signed integer can store, and that it was moving its view counter to 64-bit integers. A count that wraps from the highest positive value to the lowest negative one is called an overflow. It is the odometer rolling over, except that the new reading is negative.

When a spreadsheet, a game score or a counter shows a wildly negative number where a large positive one belongs, overflow in a fixed-size integer is the first suspect.

# Checking a long multiplication by casting out nines
@src Wikipedia, Casting out nines; worked example checked by computer
@conf solid

Casting out nines checks long arithmetic using only single digits. Replace each number by its digital root, which you get by adding its digits and repeating until one digit is left. Then do the same operation on the roots and compare the result with the root of your answer. Try 4,738 times 2,956, which a calculator gives as 14,005,528. The digits of 4,738 add to 22, then to 4. The digits of 2,956 add to 22, then to 4. Multiplying the roots gives 16, which reduces to 7. The digits of 14,005,528 add to 25, then to 7. The roots agree, so the answer passes. If a slip had turned the answer into 14,005,538, its root would be 8 and the error would show.

The trick works because ten leaves a remainder of 1 when divided by nine, and so do 100, 1,000 and every higher power of ten. The number 4,738 is 4 thousands, 7 hundreds, 3 tens and 8 ones, and each place contributes its digit times a number that leaves remainder 1, so the whole number has the same remainder as the sum of its digits. Remainders survive addition and multiplication, which is why checking the roots checks the operation. A root of 9 stands for a remainder of 0.

The check has blind spots, and they are worth counting. It cannot see an error that is a multiple of nine, so 14,005,537, which is 9 away from the true answer, passes. Swapping two digits changes nothing, because a digit sum does not care about order, so 14,005,258 passes too. A random error is caught about eight times in nine, and a computer test found 88.9 percent. A second check with the remainder after dividing by 11, found by alternately subtracting and adding the digits, lets an error through only if it is a multiple of 99, about 1 in 99.

The method is old. Hippolytus, a Roman bishop who lived from about 170 to 235, and the philosopher Iamblichus used repeated digit sums to find a number's root, with no sign that they saw it as a check. The earliest surviving use for checking calculations is in the Mahasiddhanta, written around 950 by the Indian astronomer Aryabhata II. Ibn Sina, called Avicenna in Europe, gave full details around 1020, and Fibonacci described it in Liber Abaci in 1202.

# How a credit card number catches a mistyped digit
@src Wikipedia, Luhn algorithm; Wikipedia, Payment card number; error counts checked by computer
@conf solid

The 16 digits on a credit card are not all information. The last one is a check digit, computed from the other 15 by a procedure that Hans Peter Luhn of IBM devised in 1954 and that received United States patent 2,950,048 in 1960. To test a number, start at the right end and double every second digit. If a doubled digit comes to more than 9, subtract 9. Add everything up. If the total is a multiple of 10, the number is valid. Try 4111 1111 1111 1111, a number often used in software testing. Reading left to right, the digits become 8, 1, 2, 1, 2, 1, and so on down the line, and the total is 30, so the number passes.

The doubling is the clever part. A change to a digit in an undoubled position shifts the total by the size of the change, which is between 1 and 9 and so is never a multiple of 10. In a doubled position, the digits 0 through 9 turn into 0, 2, 4, 6, 8, 1, 3, 5, 7, 9, a shuffle with no repeats, so a different digit always gives a different contribution. A computer test that changed each digit of a valid number to every other digit found that all 144 single-digit errors were caught. Swapping two neighboring digits is also noticed, because the two positions are weighted differently. The one pair that slips through is 0 and 9, in either order.

The first digits carry meaning too. The first digit names the industry, and the first six digits or so, the issuer identification number, name the bank and the network. Visa numbers begin with 4, Mastercard numbers with 51 to 55 or 2221 to 2720, and American Express numbers with 34 or 37 and have 15 digits. Nearly all card numbers end with a check digit computed in the same way.

The check is not security. Its job is to catch a typing error before a request goes out to the bank, and anyone can write down numbers that pass it. A check digit buys one thing: the ability to notice that a number has been damaged. It cannot say whether a card exists or who owns it.

# Why an old ISBN could end in an X
@src Wikipedia, ISBN; error rates checked by computer
@conf solid

Every book carries a number that checks itself. The system began with a nine-digit Standard Book Number devised by Gordon Foster, a statistics professor at Trinity College Dublin, and documented in 1966, after the British bookseller WHSmith announced that it wanted a standard numbering system. The International Organization for Standardization published the ten-digit ISBN as standard ISO 2108 in 1970. Any old nine-digit number became valid by adding a leading zero.

The tenth digit of an ISBN-10 is a check digit. Multiply the first nine digits by the weights 10, 9, 8 and so on down to 2, add the products, and choose the last digit so that the total is a multiple of 11. Take 0306406152. The first nine digits give 0 times 10, 3 times 9, 0 times 8, 6 times 7, 4 times 6, 0 times 5, 6 times 4, 1 times 3 and 5 times 2, which total 130. Since 130 leaves a remainder of 9 when divided by 11, the check digit must be 2, and the full total 132 is 12 times 11. Sometimes the answer needed is 10, which cannot fit in one place, so it is written as X, the Roman numeral.

Because 11 is a prime number, this scheme has a strong guarantee. Every single-digit error changes the total by an amount that is not a multiple of 11, and so does every swap of two neighboring digits. A computer test on more than 160,000 random neighbor swaps found none that slipped through. The cost was the X, and the nuisance of a number that is not all digits.

In 2007 the system changed to 13 digits, and the reason was barcodes. A book's number now begins with 978 or 979 so that it matches the EAN-13 barcode used in shops. The check digit uses weights of 1 and 3 in turn and a multiple of 10 as the target. For 9780306406157, the total of the first 12 digits is 93 and the check digit is 7. That scheme is weaker. It misses a swap of neighbors whose values differ by exactly 5, such as 1 and 6, and the computer test found about 11 percent of random neighbor swaps going unnoticed, which is 1 in 9. The change gave up a perfect transposition check for compatibility with the checkout counter.

# The last digit of 7 to the 222nd power
@src Gauss, Disquisitiones Arithmeticae, 1801; Wikipedia, Modular arithmetic; checked by computer
@conf solid

If it is 9 o'clock, what time will it be in 50 hours? Nobody adds 9 and 50 and stops at 59. You divide by 12, throw away the whole laps and keep the remainder: 59 minus 48 is 11, so it will be 11 o'clock. That habit is modular arithmetic, and Carl Friedrich Gauss gave it its modern form in his book Disquisitiones Arithmeticae, published in 1801. Two numbers are congruent modulo 12 when they differ by a multiple of 12, so 15 and 3 count as the same on a clock.

The same remainder idea answers calendar questions. If today is Tuesday, what day is it 100 days from now? A week is a lap of 7, and 100 is 14 laps with 2 left over, so the answer is Tuesday plus 2, which is Thursday. Counting forward on a real calendar from a Tuesday confirms it. You never have to know how many weeks or months pass in between.

Remainders also tame numbers too big to write down. What is the last digit of 7 to the 222nd power? That number has 188 digits, but only the last one matters. The last digits of the powers of 7 run 7, 9, 3, 1 and then repeat forever, because a number ending in 1 times 7 ends in 7 again. The cycle is 4 steps long. Since 222 is 55 whole cycles plus 2 more steps, the last digit is the second one in the cycle, which is 9. A computer check agrees. The same method handles remainders from division. Powers of 2 divided by 7 leave 2, 4, 1, 2, 4, 1, a cycle of 3, and 100 is 33 whole cycles plus 1, so 2 to the 100th power leaves a remainder of 2.

Computers rely on this when they work with huge numbers. They never build the 188-digit power. After each multiplication they keep only the remainder, so the numbers stay small. Public-key encryption does exactly this with numbers hundreds of digits long, and it is why a few lines of code can raise a number to a power of that size in a blink.

For everyday use, to find the weekday that is some number of days ahead, divide that number by 7 and count only the remainder forward from today.

# Why one seventh repeats every six digits
@src Long-division remainders and cycle lengths computed by Python; standard number theory
@conf solid

One seventh is 0.142857142857, repeating forever. The repeat is not an accident of the number seven. Do the long division and watch the remainders. Divide 1 by 7 and you bring down zeros: 10 gives remainder 3, 30 gives 2, 20 gives 6, 60 gives 4, 40 gives 5, 50 gives 1, and the remainder 1 is where you started. The digits are 1, 4, 2, 8, 5, 7, and now the whole thing begins again. A remainder from dividing by 7 can only be 1 through 6 if it never reaches zero, so the pattern must repeat within six steps. Here it uses all six.

That is the longest cycle possible, and primes that achieve it are called full reptend primes. Below 100 they are 7, 17, 19, 23, 29, 47, 59, 61 and 97, according to a computer count. For 17 the cycle is 16 digits long: 0.0588235294117647. Other primes get shorter cycles, and the cycle length always divides the prime minus one, a consequence of Fermat's little theorem. The primes 3, 11, 13 and 37 give cycles of 1, 2, 6 and 3 digits, and 31 gives 15. A fraction in lowest terms ends cleanly only when its denominator has no prime factors except 2 and 5, the prime factors of ten.

The cycle for seven has a bonus. Multiply 142857 by 2 and you get 285714, by 3 you get 428571, by 4, 571428, by 5, 714285 and by 6, 857142. Each is the same six digits rotated. By 7 it gives 999999. The reason is the same remainder cycle: 2 sevenths starts the long division at remainder 2, which is the third remainder in the loop, so the digits of 2 sevenths are the loop begun from a different point.

A practical use is spotting why some decimals look odd. One third and one seventh repeat in our counting system because the denominator is not built from 2s and 5s. Computers face the same problem in binary, where one tenth repeats and has to be cut off, and the cut-off causes the tiny errors in 0.1 plus 0.2. When a fraction refuses to end, the cause is the base you are writing it in, not the fraction.

# The four-digit routine that always ends at 6174
@src Kaprekar, Scripta Mathematica, 1955; Wikipedia, Kaprekar's routine; all starting values checked by computer
@conf solid

Pick any four digits that are not all the same, say 3524. Arrange them from largest to smallest, 5432, and from smallest to largest, 2345, and subtract: 5432 minus 2345 is 3087. Do it again with 3087. The larger arrangement is 8730 and the smaller is 0378, with the zero kept, and the difference is 8352. Once more: 8532 minus 2358 is 6174. Do it with 6174 and the larger arrangement is 7641, the smaller is 1467, and the difference is 6174 again. The routine has landed on a number that it maps to itself.

The surprise is that every starting number does this. A computer check of all 9,990 four-digit strings with at least two different digits found that every one reaches 6174, and none takes more than seven steps. The most common counts are three steps, for 2,400 starting numbers, and seven steps, for 2,184. Only 6174 itself needs none. The numbers with four identical digits, such as 1111, go to 0000 and stay there, which is why they are excluded.

The property was published in 1955, in the journal Scripta Mathematica, by D. R. Kaprekar, who lived from 1905 to 1986. He taught at a government school in Devlali, India, for his whole career, and had no postgraduate training in mathematics. He is also remembered for another curiosity that carries his name, the Kaprekar numbers. The number 45 is one, since 45 squared is 2025, and 20 plus 25 is 45.

The result has no deep theory behind it. It is proved by checking every case, which a computer now does in a fraction of a second, and it is a good example of how a simple rule can have a single end point. Three-digit numbers do the same thing with a constant of 495, and the computer check found them all arriving within six steps. Two-digit numbers do not settle on one value. They fall into a loop of 9, 81, 63, 27 and 45.

The same routine on other lengths behaves differently, which is the real lesson. A computer run found that five-digit numbers end in one of three separate loops, with no single constant. Six-digit numbers split between two fixed numbers, 549945 and 631764, and a loop of seven. A pattern that works for one length is a reason to look further, not a proof.

# Why the 13th falls on a Friday more than any other day
@src Wikipedia, Friday the 13th; Gregorian calendar counts checked by computer
@conf solid

The Gregorian calendar repeats exactly every 400 years. A year has 365 days except leap years, and 97 of every 400 years are leap years, because the century years not divisible by 400 are skipped. That makes 146,097 days, which is exactly 20,871 weeks, so every date falls on the same weekday as it did 400 years earlier. Within one cycle there are 4,800 months, and so 4,800 thirteenths. Counting them by computer gives the weekday of each: Friday 688, Sunday 687, Wednesday 687, Monday 685, Tuesday 685, Thursday 684 and Saturday 684.

Friday wins by a small margin. Because 4,800 is not a multiple of 7, an even split is impossible, and an equal share would be about 685.7 per weekday. Friday's 688 is about 0.3 percent above that. Each month moves the weekday of the 13th forward by its length divided by seven, keeping the remainder: 31 days move it by 3, 30 days by 2, and a 28-day February by 0. Those unequal shifts, repeated through the leap-year pattern, leave the counts slightly uneven.

Every calendar year contains at least one Friday the 13th and never more than three. In a computer count of the years 2001 to 2400, 171 had one, 170 had two and 59 had three, an average of 1.72 per year. Three happens in some years, as in 2026, when February 13, March 13 and November 13 are all Fridays. February and March line up in any ordinary year because February has exactly four weeks, so the 13th of both months lands on the same weekday. The gap between two Fridays on the 13th can be as short as a single month and as long as 14 months, for example from July of one year to September of the next.

Nothing about the number 13 or the day Friday plays a part. The edge is 688 against 684 for the rarest weekdays over four centuries, an accident of arithmetic. When someone says that a date seems to land on a certain day unusually often, the check is to count over a full 400-year cycle, since shorter stretches are dominated by the leap-year pattern of the moment.

# Why a 5.5 mile trail is not 8.8514 kilometers
@src Wikipedia, International yard and pound (1959); arithmetic checked by computer
@conf solid

A trail sign says 5.5 miles. Multiply by 1.609344 kilometers per mile and a calculator shows 8.851392, as if the walk were known to a millionth of a kilometer. The conversion factor is exact, set by the 1959 agreement among six countries that defined the yard as exactly 0.9144 meter, which makes the mile exactly 1,609.344 meters. The 5.5 is not exact. It was rounded to the nearest tenth of a mile, so the true length is anywhere from 5.45 to 5.55 miles. Convert both ends and the true length lies between 8.77 and 8.93 kilometers. The honest answer is about 8.9 kilometers, and every digit after that is noise that the calculator invented.

Significant figures are a shorthand for how many digits carry information. Leading zeros do not count, so 0.0042 has two. Zeros after a decimal point do count, so 5.50 claims more precision than 5.5. The usual rule for multiplication and division is to give the answer as many significant figures as the least precise input. A floor measured as 3.2 meters by 4.15 meters multiplies out to 13.28 square meters, but nudging each side by half of its last digit gives anything from 13.06 to 13.50, so the answer is 13 square meters. For addition and subtraction the rule changes: keep only as many decimal places as the least precise number has. The sum of 12.1, 0.04 and 8 is 20.14 on the calculator, and 20 as honest reporting, since the 8 is known only to the nearest unit.

Some numbers are exact and never limit precision: defined factors such as 1.609344, and counts such as 12 eggs. Only measured quantities do. Round at the end, not in the middle, so errors do not stack up.

The rules are a rough shorthand. When the stakes are high, scientists state the uncertainty directly, as 5.5 plus or minus 0.05, and carry it through the calculation. The shorthand still earns its place in daily life, because the habit it builds is a good one. Before repeating a long string of digits from a screen, ask which input was the least precise, and let it decide how many digits to keep.

