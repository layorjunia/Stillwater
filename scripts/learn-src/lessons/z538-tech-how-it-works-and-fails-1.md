@series tech
@conf mixed

# Why a microwave oven can slow your Wi-Fi
@src Atlantic City ITU conference, 1947; FCC spread spectrum rules, 1985; 21 CFR 1030.10
@conf solid

A microwave oven and a Wi-Fi router share almost the same slice of radio spectrum, and the overlap was settled by decisions made decades before either was common. At a 1947 radio conference in Atlantic City, the United States asked for a band at 2450 megacycles per second for industrial, scientific and medical equipment, pointing to a diathermy machine and an electronic cooker. The band, now 2.4 to 2.5 gigahertz, belongs to no single user. In rules adopted on May 9, 1985, after a 1980 proposal by Michael Marcus, the FCC allowed unlicensed spread spectrum radios in such bands, and Wi-Fi and Bluetooth grew up there.

An oven's magnetron produces waves at a nominal 2.45 gigahertz. Wavelength is the speed of light divided by frequency, so 299,792,458 meters per second over 2.45 billion cycles per second gives 12.2 centimeters. The holes in the metal screen on the door are far smaller than that, so the screen reflects the waves much as a solid sheet would while still letting you watch the food. A common story says 2.45 gigahertz was chosen because water resonates there. That is a misconception: water and other polar molecules absorb microwaves over a wide range of frequencies, and the band was already set aside for this kind of equipment.

No oven is perfectly sealed. Under federal rule 21 CFR 1030.10, the leakage may not exceed 1 milliwatt per square centimeter for a new oven, or 5 milliwatts per square centimeter over its life, measured 5 centimeters from the surface. A patch of 100 square centimeters leaking right at the lifetime limit would put out half a watt, one part in 2,000 of a typical 1,000 watt oven. Channel centers in the 2.4 gigahertz Wi-Fi band start at 2412 megahertz and rise 5 megahertz per channel, so channel 8 sits at 2447 and channel 9 at 2452, straddling the oven's 2450. Devices in an ISM band must accept interference, so Wi-Fi has no claim to a quiet channel.

The practical test follows from the arithmetic. If a video call stutters only while the oven runs, and only when the router or laptop is close to the kitchen, the oven is a likely cause, since ovens are described as interfering with Wi-Fi and Bluetooth at close range. Moving the router a few meters farther away, trying channel 1, or switching to the 5 gigahertz band, which ovens do not use, reduces or removes the overlap. The limits matter too: leakage lasts only while the oven runs, and a slow connection has many other causes, such as walls, distance and neighbors' networks. Unlicensed spectrum is a shared commons, and every device in it has to tolerate the others.

# Why the fastest 5G bands reach the shortest distance
@src 3GPP TS 38.104 v15.2.0, 2018; Friis transmission formula, 1946; free-space path loss
@conf solid

Fifth-generation mobile radio, called 5G NR for New Radio, was first specified in 3GPP Release 15 in 2018, and it spans a very wide range of frequencies. The 2018 base station specification, ETSI TS 138 104 version 15.2.0, defines Frequency Range 1 as 450 to 6000 megahertz and Frequency Range 2 as 24,250 to 52,600 megahertz. Later releases widened both, to 410 to 7,125 megahertz and 24,250 to 71,000 megahertz. Low bands have wavelengths of tens of centimeters. The high bands have wavelengths of about a centimeter, close enough that they are called millimeter wave.

The trade is built into physics. In free space a signal spreads over a sphere, and the free-space path loss formula, which follows from Harald Friis's 1946 transmission formula, gives the loss in decibels as 20 times the base 10 logarithm of distance in kilometers, plus 20 times the logarithm of frequency in gigahertz, plus 92.45. At one kilometer the loss is 89.4 decibels at 0.7 gigahertz, 103.3 at 3.5 gigahertz and 121.4 at 28 gigahertz. Going from 0.7 to 28 gigahertz costs 32 decibels, a factor of 1,600 in received power, which is simply 40 squared because the frequency is 40 times higher.

That 1,600 is not the whole story. In the formula, the frequency term comes from the receiving antenna shrinking with wavelength, not from the air absorbing more. Millimeter wave antennas are tiny, so a panel can hold many of them, and an array of 64 elements can in the ideal case add about 18 decibels by steering a narrow beam, recovering a bit more than half of the 32 decibels. Real arrays do less. Walls, foliage and the human body also tend to block short waves more than long ones, which the formula ignores. The reason to accept all this is bandwidth: the widest channels in the 2018 specification, up to 400 megahertz, belong to the high range, and capacity at a given signal to noise ratio grows in proportion to channel width.

For a user, the practical lesson is to ask which band a 5G label means. A low band signal reaches farthest and passes through walls best, but wide channels are scarce that low. A mid band signal, such as 3.5 gigahertz, sits between. A millimeter wave signal can be very fast, but only close to a nearby antenna and often with a clear path. The 5G symbol on a phone says little until you know which of these it is.

# How a tag with no battery answers a radio
@src Stockman, Proc. IRE, 1948; Cardullo patent, 1973; EPC Gen2 standard, 2004
@conf solid

A passive RFID tag carries no battery, yet it answers when a reader asks. The principle is older than the transistor. In 1945 the Soviet inventor Leon Theremin made a listening device, later called The Thing, and on August 4, 1945 a delegation of Young Pioneers presented it to the American ambassador, W. Averell Harriman, inside a carved Great Seal. It was a small metal cavity with a thin membrane and a short antenna, with no power supply. A radio beam aimed at it set the cavity resonating, and voices moving the membrane changed the cavity so that the reflected waves carried the sound. A British radio operator found the signal by accident in 1951.

Harry Stockman described the principle for communication in a 1948 Proceedings of the IRE paper, Communication by Means of Reflected Power. A reader sends a steady wave. The tag's antenna absorbs some of the energy, rectifies it and uses a trickle to run a tiny chip, and the chip switches the antenna between absorbing and reflecting, which varies the strength of the reflected wave in a pattern. The reader hears that pattern as data. This is called modulated backscatter. In 1973 Steven Depp, Alfred Koelle and Robert Freyman demonstrated it at Los Alamos at 915 megahertz with 12 bit tags, and Mario Cardullo's patent for a passive transponder with 16 bits of memory, shown in 1971 to the New York Port Authority as a toll device, was granted on January 23, 1973.

The numbers explain both strengths and limits. One 96 bit form of the Electronic Product Code, called GID, uses 8 bits for a header, 28 for the managing organization, 24 for the kind of product and 36 for a serial number. Since 2 to the 36th power is 68,719,476,736, one product class from one company can number more than 68 billion items. The EPC Gen2 air interface was approved in December 2004. Range is limited by two trips through the air. The reader's power falls with the square of distance on the way to the tag, and the reflected signal falls with the square again on the way back, so the returned signal falls as the fourth power of distance. Doubling the distance cuts it by 16 times, or 12 decibels.

Unlike a barcode, a tag needs no line of sight, and many can be read at once, which is why warehouses and ski lifts use them. A barcode costs almost nothing, though, so tags complement it rather than replace it. The privacy question is real as well: a tag answers any reader strong enough to reach it, so what it holds should be a number that means little without a database behind it.

# How RTK GPS narrows meters down to centimeters
@src Carrier-phase RTK surveying method; GPS L1 and C/A signal parameters, IS-GPS-200
@conf solid

An ordinary GPS receiver measures its distance from each satellite by lining up a repeating code it generates with the one it hears. The civilian code changes 1.023 million times a second, so one step of the code, called a chip, spans 299,792,458 divided by 1,023,000, or about 293 meters of signal travel. Lining the two codes up to a small fraction of a chip leaves errors of meters. Surveyors wanted centimeters, and the route to them was to ignore the code and count the waves of the carrier itself.

The L1 carrier is 1575.42 megahertz, which is 1,540 times faster than the code rate, so one wave is only 19.03 centimeters long. If a receiver can measure phase to 1 percent of a wave, the range error is 1.9 millimeters. The catch is the integer ambiguity: phase tells you where you are within a wave, not how many whole waves lie between you and the satellite. Real-time kinematic positioning, or RTK, resolves it with help from a fixed base station at a known location. The base sends its own carrier-phase measurements, often by UHF radio modem or over the internet, and the rover compares them with its own. Errors both see alike, such as satellite clock error and most atmospheric delay when the two are close together, cancel in the difference, which lets software settle on the right whole number of cycles.

Typical accuracy with one base station is stated as 8 millimeters plus 1 part per million horizontally and 15 millimeters plus 1 part per million vertically, relative to the base, depending on the device. One part per million at 16 kilometers is 16 millimeters, so a rover that far from its base has about 8 plus 16, or 24 millimeters, just under an inch. Corrections help out to roughly 20 kilometers, because the atmosphere over a longer baseline stops matching. Network RTK, which blends several stations into a virtual one, quotes 8 millimeters plus 0.5 part per million.

The limits are worth knowing. RTK positions are relative to the base, so the absolute position is only as good as the surveyed coordinates of that base. Where trees or buildings block or reflect the signals, the whole-number solution can fail and accuracy degrades. Within those limits the method is why survey crews can place a stake within a few centimeters, why precision farming rigs can steer along rows, and why drone flight controllers use it: the position comes not from timing a code but from counting waves.

# Why geostationary satellites sit 35,786 kilometers up
@src Clarke, Wireless World, October 1945; Kepler's third law with Earth's gravitational parameter
@conf solid

A communications satellite that never seems to move across the sky must have an orbital period equal to one rotation of the Earth, and Kepler's third law then fixes its height. The law says the cube of the orbit's radius is the gravitational parameter times the period squared, divided by 4 pi squared. With Earth's gravitational parameter, 3.986004418 times 10 to the 14th cubic meters per second squared, and a period of 86,164.09 seconds, the radius comes out at 42,164 kilometers. Subtract Earth's equatorial radius of 6,378 kilometers and the altitude is 35,786 kilometers above the equator, with an orbital speed of 3.07 kilometers per second.

The day that matters is the sidereal day, the time Earth takes to turn once relative to the stars, which is 23 hours, 56 minutes and 4 seconds. It is not the 24 hour solar day. Using 86,400 seconds instead gives an altitude of 35,863 kilometers, 77 kilometers too high, and a satellite there would lag behind the ground by about one degree every day. Orbit height and period are locked together, which is why the answer has no wiggle room.

The idea has a paper trail. Herman Potocnik described the orbit as a place for space stations in 1928, and Arthur C. Clarke's October 1945 Wireless World article, Extra-Terrestrial Relays, asked whether rocket stations there could give worldwide radio coverage. Harold Rosen at Hughes Aircraft designed the first satellite built for it. Syncom 2 reached a geosynchronous but inclined orbit in 1963. Syncom 3, launched in 1964, was the first in a true geostationary orbit, and it carried live coverage of the Olympic Games in Japan to America.

The height has a price. A radio signal needs 35,786 divided by 299,792 kilometers per second, or 119 milliseconds, to climb straight up, and as long to come back down, so even a signal from directly beneath takes about 239 milliseconds to reach a receiver by way of the satellite. A question and its answer cross four such legs, close to half a second, which is why satellite voice links feel hesitant. The same law also checks itself: put the Moon's period of 27.32 days into the formula, and the answer is 383,000 kilometers, within about 0.3 percent of the Moon's mean distance of 384,400 kilometers.

# The 1966 paper that made glass carry the internet
@src Kao and Hockham, Proc. IEE 113(7), 1966; Maurer, Keck, Schultz and Zimar, Corning, 1970
@conf solid

In 1965 and 1966, Charles Kao and George Hockham at Standard Telecommunication Laboratories in Harlow, England, took up a question most engineers treated as closed: why does light die so quickly in glass? Fibers of the day lost light at 1,000 decibels per kilometer or more. A decibel loss is a power ratio, so 1,000 decibels per kilometer means one decibel per meter. After 10 meters only a tenth of the light remains, and after 100 meters one part in ten billion. Daniel Colladon and Jacques Babinet had shown in Paris in the early 1840s that light can be guided by refraction, but at those losses glass was useless for carrying telephone calls.

Kao presented the work to the Institution of Electrical Engineers in January 1966, and Kao and Hockham published it in the Proceedings of the IEE that July. Their finding was that the loss was not fundamental. Impurities in the glass, not scattering or any basic limit, caused the absorption, and purified glass could in principle fall below 20 decibels per kilometer. At 20 decibels per kilometer, one kilometer of fiber passes 1 percent of the light, which a good transmitter and receiver can bridge. The target gave chemists a number to chase.

Light stays in the core by total internal reflection. Take a core with a refractive index of 1.48 and a cladding of 1.46, illustrative values. The critical angle is the inverse sine of 1.46 divided by 1.48, or 80.6 degrees from the surface normal. Rays hitting the boundary at a steeper angle than that stay inside, which means the fiber accepts light arriving within about 14 degrees of its axis.

Kao traveled to the United States in spring 1966 and failed to interest Bell Labs, then found support in Japan. In 1969 Kao and M. W. Jones measured bulk fused silica at 4 decibels per kilometer, the first evidence that glass could be that clear. In 1970 Robert Maurer, Donald Keck, Peter Schultz and Frank Zimar at Corning drew titanium-doped silica fiber at 17 decibels per kilometer, crossing the line, and a few years later reached 4 with germanium dioxide. Corning now lists a single-mode fiber at 0.148 decibels per kilometer at 1550 nanometers, so 10 kilometers passes about 71 percent of the light. Kao received the 2009 Nobel Prize in Physics for this work.

# How a drone stays level, worked as a PID loop
@src Minorsky, 1922 ship steering; Ziegler and Nichols, 1940s; toy simulation in Python
@conf solid

A quadcopter is unstable by nature: if its motors stop correcting, any tilt grows. Four rotors, two turning clockwise and two counterclockwise so their twisting reactions cancel, provide lift, and tilt comes from making one side push harder than the other. A flight controller reads a gyroscope many times a second and picks motor speeds to hold the tilt at its target. The standard recipe is the PID controller, three terms added together: one proportional to the present error, one to the accumulated past error and one to the rate at which the error is changing.

The recipe comes from ships. Elmer Sperry built a PID-type steering controller in 1911 by intuition, and in 1922 Nicolas Minorsky gave the first formal analysis after studying a helmsman, who steered by the current error, the past error and how fast the course was changing. Trials on the USS New Mexico found that proportional and integral control alone left yaw swings of plus or minus 2 degrees, while adding the rate term cut them to plus or minus one sixth of a degree, better than most helmsmen could do.

A toy simulation, written for this lesson and not any real flight controller, shows each term's job. Model one tilt axis as a unit mass, so the controller's output sets the angular acceleration. Start tilted 10 degrees with the target at zero. With a proportional gain of 20 and nothing else, the tilt swings between plus 10 and minus 10 degrees forever, since nothing removes energy. Add a rate term with a gain of 8, using the gyroscope's measured rate, and the tilt settles within half a degree in 0.89 seconds with no overshoot beyond 0.02 degrees. Now add a steady disturbance of 0.5 radians per second squared, as from one weak motor. Proportional plus rate control then rests at a 1.43 degree error, exactly 0.5 divided by 20 radians. Adding an integral term with a gain of 10 drives the error to zero, reaching half a degree in 1.95 seconds after a dip to minus 0.58 degrees.

Real tuning is harder, since motors lag, sensors are noisy and a large integral term can wind up. The Ziegler and Nichols method of the 1940s tunes by raising the proportional gain until the loop oscillates steadily, then reading the other gains from that gain and period. The takeaway is a way of seeing: the proportional term reacts to now, the rate term to where the error is heading, and the integral term to a persistent push that the others cannot remove.

# How a processor runs a program one step at a time
@src von Neumann, First Draft of a Report on the EDVAC, 1945; instruction cycle; Python trace
@conf solid

A processor does not understand a program as a whole. It repeats one cycle: fetch an instruction from the memory address held in a register called the program counter, decode it to see what it asks for, execute it, and move the counter on. John von Neumann's 1945 First Draft of a Report on the EDVAC described a machine that keeps instructions and data in the same memory, and most general purpose computers since have followed that plan.

A toy machine shows the loop. It has two registers, A and B, and six instructions in memory: LOADA 0, LOADB 5, ADDAB, DECB, JNZ 2 and HALT. LOADA puts 0 in A, LOADB puts 5 in B, ADDAB adds B to A, DECB subtracts 1 from B, and JNZ jumps back to address 2 if B is not zero. Running it in Python gave a trace. After the third instruction A is 5 and B is 5; after the sixth, A is 9 and B is 4; and so on until B reaches zero with A equal to 15, which is 5 plus 4 plus 3 plus 2 plus 1. The loop body runs five times, so the program executes 2 plus 15 plus 1, or 18, instructions.

At 3 gigahertz, if one instruction finished every cycle, those 18 steps would take 6 nanoseconds, and in a single cycle light travels only about 10 centimeters. Real processors do better than a one at a time loop by pipelining: while one instruction executes, the next is already being decoded and the one after is being fetched, like stations on an assembly line. Branches such as JNZ complicate this, since the processor must guess which way a jump will go before it knows, and a wrong guess throws away the work already started.

The toy is not a real instruction set, which has many more registers, instructions and layers of cache. But the lesson carries over. Everything a computer does is built from steps this small and this plain, and a program's speed is the number of steps times the time per step. That makes performance advice readable: do fewer steps, make each step cheaper, or do several at once.

# Why a hard disk makes you wait for the platter
@src Rotational latency formula, 60 over rpm halved; drive seek and transfer figures to 2010
@conf solid

Reading one spot on a hard disk takes two physical waits, and neither is a computation. First the arm must move the read head to the right track, called the seek. Then the head waits for the spinning platter to bring the wanted sector underneath, called rotational latency. Latency depends only on rotation speed. One turn takes 60 divided by the revolutions per minute, in seconds, and on average the wanted spot is half a turn away. So a 3,600 rpm drive averages 8.33 milliseconds, 5,400 rpm gives 5.56, 7,200 gives 4.17, 10,000 gives 3.00 and 15,000 gives 2.00.

Seek times have improved slowly. The first hard drive averaged about 600 milliseconds per seek, drives of the middle 1970s were near 25 milliseconds, and the most common desktop drives are about 9 milliseconds. Add 9 milliseconds of seek to 4.17 of latency for a 7,200 rpm drive and a random read takes about 13.2 milliseconds, or 76 reads per second. If each read fetches 4 kilobytes, the disk delivers about 304 kilobytes per second.

Compare that with reading in one long stretch. A typical 7,200 rpm desktop drive of 2010 could move data from its platters to its buffer at up to 128.75 megabytes per second. Sequential reading is therefore about 424 times faster than small scattered reads, because once the head is in position the platter delivers data continuously. This ratio explains a lot of computing habit: why defragmenting helped, why big sequential files are preferred, and why databases organize data into large blocks. A solid state drive has no arm or platter, and its access time is quoted at 0.08 to 0.16 milliseconds. At an illustrative 0.1 milliseconds that would be 10,000 reads per second, more than 100 times the disk's 76.

The limits are worth stating. The 9 millisecond seek is an average over the whole disk, and drives reorder queued requests to shorten trips. The 128.75 megabytes per second is a peak from platter to buffer, not what a program sees. Still, the arithmetic gives a sound rule of thumb: on a spinning disk, one scattered read costs about as much time as reading 1.7 megabytes in a row.

# How a recommender guesses what you will like
@src Goldberg et al., CACM, 1992; Resnick et al., GroupLens, 1994; Linden, Smith and York, 2003
@conf solid

A recommender system predicts how much a person will like something they have not tried, using what other people liked. The idea named collaborative filtering was described in 1992 by David Goldberg, David Nichols, Brian Oki and Douglas Terry in Communications of the ACM, in a system called Tapestry. GroupLens, by Paul Resnick, Neophytos Iacovou, Mitesh Suchak, Peter Bergstrom and John Riedl, applied it to netnews in 1994, and in 2003 Greg Linden, Brent Smith and Jeremy York described the item to item version used at Amazon.

Take three people who rate films from 1 to 5. Ana gives 5, 4 and 1 to three films, Ben gives 4, 5 and 1, and Cy gives 1, 2 and 5. Treat each person's ratings as an arrow in three dimensions and measure the angle between arrows by cosine similarity, the dot product divided by the product of the lengths. For Ana and Ben the dot product is 5 times 4 plus 4 times 5 plus 1 times 1, or 41, and each has a squared length of 42, so the similarity is 41 divided by 42, or 0.976. For Ana and Cy the dot product is 18, and the squared lengths are 42 and 30, so the similarity is 0.507.

Now suppose a fourth film that Ben rated 1 and Cy rated 5, and Ana has not seen. A simple prediction is the average of their ratings weighted by similarity: 0.976 times 1 plus 0.507 times 5, divided by 0.976 plus 0.507, which comes to 2.37. The system guesses Ana will rate the film low because the person most like Ana did. The Amazon version compares items instead of people, so that the similar items can be worked out in advance instead of hunting through every customer for each shopper.

The limits are real. A new item or a new user has no ratings, which is called the cold start problem. Three films are far too few to measure similarity, and real systems use thousands of ratings. And the method predicts agreement with similar people, not benefit to you, so a system that pushes whatever most people like can narrow what you see. Used well, it finds things you could not have searched for by name. Used carelessly, it mistakes what is similar for what is good.

