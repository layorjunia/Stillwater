@series tech
@conf mixed

# Fitting a line by gradient descent, step by step
@src Cauchy, 1847; least squares line fit; learning rate runs worked in Python
@conf solid

Gradient descent is the way most machine learning models are trained, and it is simple enough to run by hand. Augustin-Louis Cauchy proposed it in 1847 for solving systems of equations. Picture a hiker in thick fog who can feel only the slope underfoot. The hiker steps downhill, feels again, and repeats. In a model, the height of the terrain is the error, the position is the set of adjustable numbers, and the slope of the error with respect to each number is its gradient.

Fit a line y equals m times x plus b to five points: x from 1 to 5, and y of 2.1, 3.9, 6.2, 7.8 and 10.1. Ordinary least squares gives m of 1.99 and b of 0.05, with a mean squared error of 0.0214. Now start descent with m and b both at zero, where the error is 44.18. The first slopes are minus 44.08 for m and minus 12.04 for b. With a step size, called the learning rate, of 0.02, each number moves against its slope, so m becomes 0.8816, b becomes 0.2408, and the error drops to 12.30. After four steps in all, m is 1.72, b is 0.46 and the error is 0.32. After 5,000 steps the values match the algebraic answer to twelve digits.

The step size matters. At 0.001, 100 steps leave m at 1.70, b at 0.45 and the error at 0.43, still far from the bottom. At 0.02, 100 steps give m of 1.92, b of 0.29 and an error of 0.032. At 0.1 the method fails: each step overshoots the valley by more than the distance it started from, so the error grows instead of shrinking. After 20 steps m is minus 953 and the error is 11.6 million. At 0.2, ten steps are enough to push the error to about 12 trillion. A step that is too big does not just slow learning, it reverses it.

This error surface is a single bowl, so any starting point reaches the same bottom. Real networks have millions of adjustable numbers and surfaces with valleys, ridges and flat stretches, so descent finds a good place but not provably the best one, and practical systems estimate the slope from small random batches of data and adjust the step size as they go. For a straight line, algebra gives the answer at once, and descent earns its place only where no formula exists. Its habit of mind still carries over: when a learning process blows up, try a smaller step first.

# What one flipped bit does to a hash
@src Webster and Tavares, 1985; Peterson, 1961; CWI and Google SHAttered, 2017
@conf solid

A hash function turns any input into a fixed-size fingerprint, and a good one reacts violently to the smallest change. Take the text hello world and change its last letter from d to e. In computer code those two letters differ by one bit. The SHA-256 digests, 256 bits each, begin b94d27b9 for the first text and 0fc30e73 for the second, and 140 of their 256 bits differ. Over 2,000 random 64 byte messages with one bit flipped each, the digests differed in 127.8 bits on average, essentially half. That behavior is called the avalanche effect, and the strict avalanche criterion of Webster and Tavares in 1985 asks that every output bit change with probability one half when any single input bit changes.

A cyclic redundancy check, proposed by W. W. Peterson in 1961, is built for a different job. It treats the message as a polynomial and keeps the remainder after dividing by a fixed one; CRC-32 uses a 33 bit polynomial and yields 32 bits. In my test, all 512 possible single bit flips of a 64 byte message changed the CRC-32, so errors of that kind are always caught, and over 2,000 trials a single flip changed 15.6 of the 32 output bits on average. That resembles avalanche, but the arithmetic is linear, so a deliberate change can be crafted to reach any chosen value. A CRC detects accidents. It does not resist someone trying to cheat.

Collisions are unavoidable when many inputs share few outputs. A 32 bit value has 4,294,967,296 possibilities, and birthday arithmetic says a repeat is likely after about the square root of pi over 2 times 2 to the 32nd, or 82,137 random inputs. In a run with random 6 byte messages, two different messages with the same CRC-32 turned up after 91,465 draws. For 256 bits the same estimate is about 2 to the 128th, far beyond any computer.

Cryptographic hashes are designed to resist deliberate collisions, and some have fallen. Ronald Rivest's MD5, published in 1991 as RFC 1321, was broken in 2004, when Xiaoyun Wang, Dengguo Feng, Xuejia Lai and Hongbo Yu announced collisions on August 17. SHA-1 followed on February 23, 2017, when CWI Amsterdam and Google announced SHAttered, two different PDF files with the same SHA-1 digest. The attack took about 2 to the 63.1 SHA-1 computations instead of the 2 to the 80th that brute force needs, more than 100,000 times fewer, and used about 6,500 CPU years and 110 GPU years. The rule of thumb is to use a CRC to catch accidents and SHA-256 when anyone might cheat.

# Why CDs sample sound 44,100 times a second
@src Red Book CD-DA, 1980; Nyquist, 1928; Kotelnikov, 1933; Shannon, 1949
@conf solid

Human hearing runs from roughly 20 to 20,000 hertz, and the sampling theorem says how fast to measure a sound to keep all of it: at more than twice the highest frequency. The credit is shared. Harry Nyquist's papers of 1924 and 1928 on telegraph speed laid groundwork, Vladimir Kotelnikov proved a version in 1933, and Claude Shannon stated it in 1948 and 1949. A 2011 historical review traces the first proof to Kinnosuke Ogura in 1920. For a top frequency of 20,000 hertz, the sampling must exceed 40,000 times a second.

The Compact Disc's Red Book standard, written in 1980 by Sony and Philips, specifies two channels of 16 bit samples at 44,100 per second per channel, and the first discs reached shops in Japan in October 1982. Early professional digital audio equipment had already settled in the region of 40 to 50 kilohertz. At 44,100 samples per second the highest frequency that can be represented is 22,050 hertz, leaving 2,050 hertz between the top of hearing and the limit. The data rate is 44,100 times 16 times 2, or 1,411,200 bits per second, and 16 bits give 65,536 levels, a range of about 96.3 decibels.

What happens above the limit is aliasing. A 30,000 hertz tone sampled at 44,100 per second yields the same samples as a tone at 44,100 minus 30,000, which is 14,100 hertz. In a Python check that searched the samples for their strongest frequency, a sampled 30,000 hertz tone came out at 14,100 and a 25,000 hertz tone at 19,100, well inside hearing. So everything above about 20,000 hertz must be filtered out before sampling, and the 2,050 hertz of margin is what lets that filter be gentle enough to build.

The number is partly convention. The Audio Engineering Society recommends 48 kilohertz for most uses while recognizing 44.1 for CDs, and some engineers record at 96 kilohertz to relax the filters. The tale that a CD holds 74 minutes so that it could carry Beethoven's Ninth Symphony is disputed: Philips engineer Kees Immink calls it a myth, since the 120 millimeter size was adopted in December 1979, before the coding format was decided. At 1,411,200 bits per second, 74 minutes of stereo audio is about 783 million bytes.

# How one removed package broke thousands of builds
@src npm blog, kik, left-pad, and npm, March 2016
@conf solid

On Tuesday, March 22, 2016, shortly after 2:30 PM Pacific time, software builds across the JavaScript world began to fail, at first hundreds a minute. The package registry npm explained the cause in its own account the next day. A developer, Azer Koçulu, had been in a dispute with the company Kik over the module name kik. After npm's staff concluded that the name should be maintained by Kik, Koçulu unpublished the kik package and 272 other packages. One of those was left-pad.

Left-pad is a small module that pads a string with characters on its left side. It mattered because other packages depended on it, and still others depended on those. When a project asked for left-pad and the registry said it no longer existed, the whole chain failed, which npm said affected many thousands of projects. Within ten minutes Cameron Westland published a functionally identical left-pad as version 1.0.0. That was possible because left-pad is open source, and npm allows anyone to take an abandoned name as long as they do not reuse the version numbers.

Errors continued anyway. Chains running through babel and atom, by way of a package called line-numbers, asked explicitly for version 0.0.3, which no longer existed. npm then took a step it called unprecedented and republished the original 0.0.3 from a backup, since republishing is not otherwise possible. The plan was announced at 4:05 PM and completed at 4:55 PM, and npm put the length of the disruption at two and a half hours.

npm's own summary named two things that did not work: unrestricted unpublishing, which had no safeguard against breaking other packages, and poor communication. It committed to making it harder to unpublish a version if doing so would break other packages, and to replacing a fully unpublished package that has dependents with a placeholder so that nobody can adopt the name at once. For anyone building software, a dependency is a promise made by a stranger. Pinning versions and keeping a copy in a registry you control narrow the risk, and the real size of a project includes everything it pulls in.

# The counter in the 787 that overflows after 248 days
@src FAA airworthiness directive 2015-09-07, 80 FR 24789, May 1, 2015
@conf solid

A software counter is a number that goes up with time, and every counter has a largest value. In 2015 the United States Federal Aviation Administration issued airworthiness directive 2015-09-07, effective May 1, 2015, for all Boeing 787 airplanes. It said that a 787 powered continuously for 248 days can lose all of its alternating current electrical power, because a software counter inside the generator control units overflows after 248 days of continuous power, which sends the unit into a failsafe mode.

The directive spells out the reasoning. Boeing told the FAA of an issue found in laboratory testing. If the four main generator control units, associated with the engine mounted generators, were powered up at the same time, all four would reach the limit at the same time, and the airplane would lose all AC power regardless of flight phase. Redundancy fails when the copies share both a flaw and a start time. Four units protect against four independent failures, not against one failure arriving four times at once.

The directive does not say how the counter is built, so the following is arithmetic and not documentation. A signed 32 bit counter reaches its largest value at 2 to the 31st power minus 1, or 2,147,483,647. If the counter advanced once every hundredth of a second, that many ticks last 2,147,483,648 divided by 100 divided by 86,400 seconds in a day, which is 248.55 days. That agrees with the stated 248. An unsigned 32 bit counter ticking at the same rate would last twice as long, about 497 days.

The required remedy was a repetitive maintenance task called electrical power deactivation, which in plain words means turning the system off and on before the limit is reached. The FAA described the directive as interim action while Boeing developed a software upgrade for the units. The engineering lesson is that a counter running since power on is a clock counting toward a failure, and that identical units started together will fail together. For anyone who runs equipment that is never restarted, the lesson is smaller but real: a restart resets hidden counters.

# The division that some early Pentiums got wrong
@src Thomas Nicely's reports, 1994; Intel 1994 annual report; SRT division
@conf solid

In June 1994 Thomas Nicely, a mathematics professor at Lynchburg College, was writing code to enumerate primes and twin primes when Nicely noticed inconsistencies shortly after adding a Pentium computer to a group of machines. Other causes, such as the programs or the motherboard, could not be ruled out until October 19. Nicely reported the problem to Intel on October 24, and on October 30, 1994 emailed academic contacts asking for tests. The flaw took its name from FDIV, the floating point divide instruction.

Intel had replaced the 486's shift and subtract division with the SRT algorithm, named for Sweeney, Robertson and Tocher, which produces two bits of quotient per clock cycle instead of one. It reads a lookup table, a programmable logic array of 2,048 cells of which 1,066 should hold one of five values: minus 2, minus 1, 0, plus 1 or plus 2. When the table was converted into the pattern used to manufacture the chip, five cells that should have held plus 2 were left holding zero. Five missing cells out of 1,066 is under half of one percent of the table, but the algorithm feeds each step's error into the next.

A standard test was 4,195,835 divided by 3,145,727. The correct quotient is 1.333820449136241. A flawed chip returned the value of 4,195,579 divided by 3,145,727, which is 1.3337390689, so the numerator was off by exactly 256. The relative error was about 6 parts in 100,000, right to four significant digits and wrong at the fifth. Typical errors appeared at the ninth or tenth digit, and Byte magazine estimated that about one divide in 9 billion with random inputs would be wrong. A fault that rare still matters because it is silent. Nothing flags the wrong digits, and people doing number heavy work could not know which results to trust.

Intel had reportedly known of the issue by June 1994, and at first offered replacements only to users who could show they were affected. After sustained criticism it offered on December 20, 1994 to replace all flawed processors on request, in what was described as the first full recall of a computer chip, and on January 17, 1995 it announced a pretax charge of $475 million. The episode pushed chip makers toward formal verification of floating point hardware, in which a proof, not just testing, covers every input.

# How a leap second made time run backward in a program
@src Cloudflare, How and why the leap second affected Cloudflare DNS, January 1, 2017
@conf solid

Between 1972 and 2016 the world's civil time, UTC, was adjusted by occasional leap seconds, one second additions that keep atomic time in step with the Earth's slightly irregular rotation. A leap second is written 23:59:60, and computers handled it in different ways. Unix systems commonly repeated 23:59:59 or used the timestamp 23:59:60, the NIST time servers froze the count during the second, and some systems smeared the extra second over the surrounding time. The most recent leap second came at the end of December 31, 2016.

At midnight UTC on New Year's Day 2017, a number went negative inside Cloudflare's DNS software, called RRDNS. To track how quickly its internal resolvers answered, the code subtracted a start time from the current time, both read from the Go language's time function. That function does not guarantee monotonic time, meaning it can return a moment earlier than a previous reading, and Go then offered no monotonic source. The code assumed a duration could never be less than zero, a belief Cloudflare called a falsehood developers hold about time.

The arithmetic is simple. Cloudflare's resolvers answer in a few milliseconds. If a resolver answered in 3 milliseconds and the clock stepped back one second at that instant, the measured time was 0.003 minus 1, or minus 0.997 seconds. One such value would not turn the running average negative, but the software smoothed many measurements, and after a few the smoothed value did go negative. Later the weighted selection code passed it to a random number function, which panics when given a negative argument, and the panic made some lookups fail.

Only customers using CNAME records were affected, and only some machines across 102 data centers. At peak about 0.2 percent of DNS queries were affected and under 1 percent of HTTP requests returned errors. Impact began at 00:00 UTC, engineers were alerted at 00:10, the issue was confirmed at 00:34, the most affected machines were patched within 90 minutes and the fix had reached everywhere by 06:45. The fix made the software forget a resolver's measured speed when time skipped backward. The general rule is to time durations with a monotonic clock, or at least check for negative results.

# The 376-byte worm that doubled every 8.5 seconds
@src Moore et al., CAIDA analysis of the Sapphire worm, 2003
@conf solid

The Sapphire worm, better known as Slammer, began to infect machines slightly before 05:30 UTC on Saturday, January 25, 2003. It exploited a buffer overflow in Microsoft SQL Server 2000 and its desktop edition, a weakness found in July 2002 and patched before it was announced. The whole program was 376 bytes, which with headers became a single 404 byte UDP packet sent to port 1434. UDP needs no reply, so an infected machine could fire copies at random addresses as fast as its connection allowed.

CAIDA researchers measured the growth. In the first minute the infected population doubled every 8.5 seconds, give or take 1. Doubling is exponential: after n doublings there are 2 to the n times as many machines. Going from one machine to 75,000 takes the base 2 logarithm of 75,000, or about 16.2 doublings, which at 8.5 seconds each is about 138 seconds. Real growth slowed as the worm used up bandwidth. It reached its full scanning rate, over 55 million scans per second, after about three minutes, and more than 90 percent of the vulnerable hosts were infected within ten minutes.

Code Red, in July 2001, had infected over 359,000 hosts, but its population doubled only about every 37 minutes, because it was limited by the delay of waiting for connections. Slammer was limited by bandwidth alone, so it scanned as fast as machines and links could send. Thirty-seven minutes is 2,220 seconds, or 261 times 8.5 seconds. At 404 bytes a scan, 55 million scans a second amounts to about 178 gigabits per second of traffic in total, enough to saturate many links.

Slammer carried no destructive payload, yet it caused outages, canceled airline flights and ATM failures. CAIDA put the number infected at no fewer than 75,000, perhaps considerably more. Two lessons follow. A patch that exists protects only machines where it is installed. And an attack that completes in ten minutes is faster than any human team can respond, so containment has to be built in advance, with automatic blocking of unneeded ports and limits on how fast one machine can send.

# The congestion collapse that taught TCP to slow down
@src Jacobson and Karels, Congestion Avoidance and Control, SIGCOMM 1988
@conf solid

In October 1986, the data rate between two sites, the Lawrence Berkeley Laboratory and the University of California at Berkeley, separated by 400 yards and two hops, fell from 32 kilobits per second to 40 bits per second. That is a drop by a factor of 800. Van Jacobson and Michael Karels, who tell the story in their 1988 paper Congestion Avoidance and Control, were fascinated and went looking for the cause. It was not a failed link. The network was saturated, and the way senders reacted made it worse.

When a gateway's buffers fill, it drops packets; the paper noted that gateways commonly dropped 10 percent of incoming packets because of buffer overflows. A sender that gets no acknowledgment resends, which adds load at the moment the network can least afford it. If resends outpace what the network can clear, useful throughput falls toward zero while the links stay busy carrying copies. The authors traced much of the cause to how transport protocols were implemented, not to the protocols themselves. Their guiding idea was conservation of packets: a connection in equilibrium should not put a new packet into the network until an old one has left.

Their remedies included seven algorithms put into the 4BSD TCP, among them round trip time variance estimation, exponential backoff of retransmit timers, slow start and dynamic window sizing on congestion. Slow start sets the congestion window to one packet at the start or after a loss, and raises it by one packet for each acknowledgment received, which doubles the window every round trip. Opening a window of W packets takes the round trip time times the base 2 logarithm of W, so reaching 64 packets takes 6 round trips, 0.6 seconds at an illustrative 100 milliseconds. On a timeout, half the window size is saved as a threshold, the window drops back to one packet, and growth turns cautious past that threshold.

The name slow start is modest, since doubling is fast, but the point is what happens in its absence: a sender that blasts a full window at once overruns the bottleneck. The deeper lesson is that a shared resource needs senders that back off on loss, and the rule that makes it work is simple enough to state in a sentence. Later versions of TCP kept these ideas at their core.

# How one wrong input halted Amazon S3 in one region
@src Amazon Web Services, Summary of the S3 Service Disruption, February 28, 2017
@conf solid

On the morning of February 28, 2017, the team running Amazon Simple Storage Service, S3, in the Northern Virginia region was debugging a billing process that was moving more slowly than expected. At 9:37 AM Pacific time, an authorized team member used an established playbook to run a command meant to remove a small number of servers from one subsystem. One of the inputs to the command was entered incorrectly, and a larger set of servers was removed than intended.

The extra servers supported two other subsystems. The index subsystem holds the metadata and location of every object in the region and is needed to serve GET, LIST, PUT and DELETE requests. The placement subsystem allocates storage for new objects and needs the index working to do so. Removing so much capacity forced both to restart completely, and until they did, S3 could not serve requests. Other services in the region that rely on S3, including new EC2 instance launches, volumes restored from snapshots, Lambda and the S3 console, were affected as well.

Amazon's account explains why recovery was slow. Removing capacity is a routine operation designed to cause little or no customer impact, but the team had not completely restarted the index or placement subsystems in its larger regions for many years, and S3 had grown massively in the meantime. Restarting and running the safety checks that validate metadata integrity took longer than expected. The index served GET, LIST and DELETE again at 12:26 PM, which was 2 hours 49 minutes after the error, and recovered fully at 1:18 PM. Placement finished at 1:54 PM, 4 hours 17 minutes after the start.

Amazon's own judgment was that the tool allowed too much capacity to be removed too quickly. It changed the tool to remove capacity more slowly and added safeguards that refuse to take any subsystem below its minimum required capacity, began auditing other operational tools, and moved up work to split the index into smaller cells. The status page could not be updated until 11:37 AM because it depended on S3, and was changed to run across several regions. The lesson is about design: a single wrong value should not be able to cause a large outage, and a system's recovery path must be rehearsed.

