@series tech
@conf solid

# ENIAC and the women who programmed it
@src Light, Technology and Culture, 1999; Bartik, Pioneer Programmer, 2013
@conf solid

ENIAC, short for Electronic Numerical Integrator and Computer, was built at the University of Pennsylvania's Moore School by J. Presper Eckert and John Mauchly, with money from the United States Army. Its purpose was to compute firing tables for artillery, which gave gunners the angles and charges needed to hit a target at a given range. It was running by the end of 1945 and was shown to the public in February 1946. It used about 17,500 vacuum tubes, weighed some thirty tons, and filled a large room. It could perform roughly five thousand additions a second, which was far faster than any machine before it. A trajectory that a person with a desk calculator needed many hours to work out took ENIAC less than a minute.

It had no stored program. To set it a new problem, operators plugged cables between its units and set thousands of switches by hand, and a change of task could take days. That job went to six women who had been hired as human computers to calculate trajectories by hand: Kay McNulty, Betty Jean Jennings, Betty Snyder, Marlyn Wescoff, Frances Bilas and Ruth Lichterman. The machine was secret, and at first they were given only the wiring diagrams and the descriptions of its units. They worked out how to program it from those, and then learned the machine itself, tracing faults through the machine's panels. They developed ways of structuring programs that anticipated later practice, such as reusing sequences of operations as subroutines.

Their work was not publicized. At the public demonstration in February 1946 they ran the programs, but the speeches and press coverage credited the engineers. Photographs of the women at the machine were later labeled as models or left unidentified. The historian Jennifer Light described in 1999 how, in the 1940s, programming was seen as clerical work for women, and how its status rose only as the field came to be seen as technical and masculine. In the 1980s and 1990s researchers such as Kathy Kleiman identified the women, and several lived to be honored.

Two ideas are worth keeping from this. One is that the word computer first meant a person, and that many of those people were women. The other is that programming began as a physical act of wiring, and that every layer of abstraction between that and the languages used today was invented by someone. Betty Snyder, later Holberton, went on to help design software for the UNIVAC, and Jean Jennings Bartik wrote a memoir about the work.

# The first actual bug
@src Harvard Mark II logbook, 1947; Kidwell, IEEE Annals of the History of Computing, 1998
@conf solid

On September 9, 1947, the crew testing the Harvard Mark II computer found that a relay was misbehaving. The Mark II was built at Harvard under Howard Aiken, for the United States Navy, and was not an electronic machine in the modern sense. It worked with relays, small switches closed by electromagnets, and a relay could fail if something kept its contacts from touching. In this case the culprit was a moth, which had been caught between the contacts of one relay. The operators removed it and taped it into the logbook with a note giving the time, 1545, and the words that this was the first actual case of a bug being found. The page is held by the Smithsonian Institution.

The joke only works because the word bug was already in use. Engineers had called small, hard-to-find faults in machinery bugs since the nineteenth century, and Thomas Edison used the word this way in a letter of 1878 about the troubles of his inventions. By 1947 the word was a normal bit of shop talk among the Mark II's operators, so a real insect in a relay was a gift. The term debugging, meaning the work of finding and removing faults, was in use for aircraft engines during the war and then passed into computing.

Grace Hopper, who worked at Harvard on the Mark I and the Mark II, told the story for decades, and she is often credited with finding the moth. Accounts differ on whether she was in the room. Some name the operators on duty, among them William Burke, and the log entry is not signed by her. The anecdote became famous because she kept telling it, in lectures and interviews, and because the physical page survives.

The story is also a small case study of method. The crew did not guess. They ran test problems until the machine's errors pointed to one panel, and then to one relay, and then looked at that relay with their own eyes. Narrowing a fault step by step, from the whole system to one part, is still the way debugging works, whether the fault is in hardware, a program or an argument. Almost all of the bugs found since have been mistakes in design or logic, not insects, but the name stayed.

# UNIX and C
@src Ritchie and Thompson, CACM, 1974; Ritchie, The Development of the C Language, 1993; Kernighan, 2019
@conf solid

In the late 1960s Bell Labs, MIT and General Electric worked together on a large time-sharing system called Multics. In 1969 Bell Labs pulled out, because the project was running late. Two of its researchers, Ken Thompson and Dennis Ritchie, missed the comfort of an interactive system, and Thompson found a little-used minicomputer, a DEC PDP-7, on which he began to write a small one of his own. The name Unics was a pun on Multics, and it became Unix. In 1970 and 1971 it moved to a larger machine, the PDP-11, and the Labs' patent department became its first users.

Its design was a set of habits as much as a program. Files were plain streams of bytes, and even devices were handled as files. There was a hierarchy of directories. Programs were small and did one job. A user could combine them with the shell, and in 1973, after Doug McIlroy had argued for the idea for almost ten years, Unix gained pipes, in which the output of one program becomes the input of the next. A command such as who piped into wc -l counts the people logged on, using two tools that know nothing of each other.

Ritchie then built a language to write it in. Thompson had made a small language called B, derived from BCPL, and Ritchie extended it between 1971 and 1973 into C. In 1973 the Unix kernel was rewritten in C, which was unusual, since operating systems had been written in the assembly language of one machine. A system in a higher-level language could be moved to another computer, and by the late 1970s it had been. The book The C Programming Language, by Brian Kernighan and Ritchie in 1978, taught a generation how to use it.

AT&T was under a legal agreement, dating from 1956, that kept it out of the computer business, so it licensed Unix cheaply to universities, source code included. At the University of California, Berkeley, students and staff built a version called BSD, which carried the first widely used implementation of the internet protocols. Linux, begun by Linus Torvalds in 1991, is a Unix-like system written from scratch, not a descendant of the original code, and it underlies Android. macOS and iOS share a core that grew from BSD. C's syntax lies behind C++, Java and many other languages. Thompson and Ritchie received the Turing Award in 1983 for it.

# The day the internet switched
@src Cerf and Kahn, IEEE Trans Commun, 1974; Postel, RFC 801, 1981; Abbate, Inventing the Internet, 1999
@conf solid

The ARPANET, funded by the United States Defense Department, sent its first message between computers at UCLA and the Stanford Research Institute in October 1969. It ran on a protocol called NCP, which assumed that there was only one network. By the early 1970s, others had appeared that worked differently, including a packet radio network and a satellite network, and none could talk to the rest. Vint Cerf and Robert Kahn set out to design a common language for linking such networks, and described it in a paper in 1974. Information was cut into packets, each labeled with where it came from and where it was going, passed from network to network through gateways, and put back in order at the destination. Receivers acknowledged what arrived and asked for anything missing to be sent again. In 1978 the design was split into two layers, TCP for reliability and IP for addressing and routing.

In November 1977 a test sent messages from a van on a California road, over a packet radio network, the ARPANET and a satellite link to Europe and back. By 1982 the Defense Department had made TCP/IP its standard, and set a date for the ARPANET to move over. Jon Postel's RFC 801 of 1981 laid out the plan. The two protocols could not interoperate, so every computer had to switch together. On January 1, 1983, the ARPANET stopped using NCP, a moment known as flag day. Months of preparation went into it, and a machine that was not ready could not reach the network until its software was updated.

The design that won had two lasting features. Nothing in the middle had to understand what the data meant. The network only moved packets, and the computers at the ends handled reliability, a view later called the end-to-end principle. And no one had to give permission. Any network that followed the rules could join, in line with a maxim that Postel put in an early specification: be conservative in what you send and liberal in what you accept.

Calling January 1983 the birth of the internet is a simplification. The ARPANET dates from 1969, the key paper from 1974, the demonstration from 1977, and the World Wide Web, which is an application running on the internet and not the internet itself, from about 1990. The switch was possible only because the network was small and run by a few people. Today a flag day is out of the question. The address space of IPv4 has about 4.3 billion addresses, which ran short, and the change to IPv6, designed in the 1990s, has taken decades and is not finished.

# PageRank
@src Brin and Page, Computer Networks and ISDN Systems, 1998; Page et al., The PageRank Citation Ranking, 1999
@conf solid

When Larry Page started a doctorate at Stanford in 1995, the web had grown beyond what early search engines could handle. They ranked pages mostly by how often the search words appeared, which was easy to game, since a page could repeat a word a hundred times. Page became interested in the web's link structure, and with Sergey Brin, another student, he built a crawler in 1996 that collected links and ran backward from a page to the pages that point to it. It was nicknamed BackRub. Their paper describing the system, The Anatomy of a Large-Scale Hypertextual Web Search Engine, appeared in 1998.

The idea came from the study of citations in academic papers. Eugene Garfield had built a citation index in the 1950s, and a paper cited by many others is likely to matter. PageRank adds a twist, since not all citations are equal: a link from an important page counts for more than a link from an obscure one. It can be pictured as a random surfer who follows links at random and, some of the time, jumps to a page chosen at random. In the 1998 paper the chance of following a link was set at 0.85. A page's PageRank is the long-run share of time that the surfer spends on it. To compute it, every page starts with an equal score, then splits its score among the pages it links to, and the process repeats. The numbers settle after a few dozen rounds, even for a web of hundreds of millions of links. In mathematical terms, it is the leading eigenvector of the link matrix.

PageRank was not the only such idea. In 1996 Robin Li developed a link-based scoring method called RankDex, and in 1998 Jon Kleinberg described HITS, which distinguishes hubs from authorities. Li later founded the Chinese search engine Baidu. What set Google apart in its early years was PageRank combined with fast crawling and use of the text of the links, and Brin and Page incorporated the company in September 1998. PageRank was always one signal among many. Link farms and paid links tried to game it, and Google shut off the public toolbar score in 2016.

The method carries a general lesson about authority. Trust can be defined by who points to something and by how trustworthy those sources are, which makes the definition recursive but computable. The same logic runs through citation counts in science. And like any measure that comes to matter, it was gamed once money depended on it, which is a standing reminder that a metric loses some of its meaning when people start to aim at it.

# The mother of all demos
@src Engelbart, 1968; Hiltzik, Dealers of Lightning, 1999; Levy, Insanely Great, 1994
@conf solid

On December 9, 1968, at the Fall Joint Computer Conference in San Francisco, Douglas Engelbart of the Stanford Research Institute gave a ninety-minute presentation to an audience of about a thousand. He sat at a console on stage, wearing a headset, with his face and the computer screen projected on a large display behind him. His team had been working since the early 1960s on a goal that he had laid out in a report in 1962, augmenting human intellect, meaning using computers to help people think and solve problems together, and not only to calculate.

What he showed were things that almost no one in the room had seen. He pointed with a mouse, a small block of wood with wheels underneath, which he and Bill English had built in 1964. He edited text, moved and copied passages, and collapsed and expanded outlines of ideas. He showed words in a document linked to other documents, which is what a hyperlink is. He divided the screen into windows. Over a microwave link, he talked with a colleague in Menlo Park, about thirty miles away, and the two worked on the same screen at the same time, as in a video call. For the left hand he used a chorded keyset, a five-key device on which combinations of keys typed letters.

The demo was given its nickname much later. The writer Steven Levy called it the mother of all demos in 1994. At the time it impressed people, but it did not change computing at once. The system was complex and took weeks of training. Funding for Engelbart's group shrank in the 1970s, and some of its members, including Bill English, went to Xerox PARC, in Palo Alto. There, in 1973, researchers built the Alto, an experimental personal computer with a graphical display, a mouse and a network. In December 1979 Steve Jobs saw the Alto's graphical interface at PARC, as part of an arrangement in which Xerox invested in Apple, and the ideas fed into Apple's Lisa and then the Macintosh in 1984. Apple's own engineers added a good deal, such as pull-down menus and overlapping windows.

It took about sixteen years from the stage to a mass-market product, and the lesson is that an invention is not the same as its adoption. Someone has to make it cheap, learnable and attractive to ordinary users. Engelbart never thought that the personal computer fully delivered his idea, which was about experts working as a group, and he received the Turing Award in 1997. His demo remains a record of how much was possible with ideas, long before the hardware was cheap.

# A disk the size of two refrigerators
@src IBM, 350 Disk Storage Unit documents, 1956; IBM Archives, RAMAC
@conf solid

IBM announced the 305 RAMAC on 14 September 1956, a business computer whose name stood for random access method of accounting and control. Its storage unit, the IBM 350, was the first commercial hard disk drive. It held fifty disks, each twenty-four inches across, stacked on a vertical shaft and coated with magnetic iron oxide. The disks held five million characters, which comes to about 3.75 megabytes in modern terms, since each character used six data bits. The unit occupied about sixteen square feet, weighed more than a ton, and was leased with the computer for 3,200 dollars a month, which is about 36,000 dollars in 2025 money.

Its great advantage was random access. Magnetic tape, the usual storage then, had to be wound to the spot where a record lay, and a business that wanted to look up one account had to run through the whole reel. In the RAMAC, the disks spun at about 1,200 revolutions a minute, and two access arms moved up and down to choose a disk and in and out to choose a track. A record could be found, on average, in about six tenths of a second. For the first time, a clerk could ask for a single customer's balance and get it at once. Chrysler's parts division installed one in 1957, and more than a thousand were built.

The principle has survived, though the scale has not. The read and write heads of the RAMAC floated on a thin film of air, less than a thousandth of an inch above the surface, and modern heads fly a few nanometers above the disk, a distance far smaller than a virus. The RAMAC recorded roughly two thousand bits in each square inch. Modern drives record on the order of a trillion, which is hundreds of millions of times more. A phone with 256 gigabytes of flash memory holds about seventy thousand times what a RAMAC did, in a chip the size of a fingernail.

Flash memory has replaced spinning disks in phones and most laptops, because it has no moving parts. But hard disks still hold much of the world's data, since they cost less per terabyte, and they are the bulk storage in the data centers behind photo libraries and streaming services. The RAMAC also shows how storage changes what people do with computers. Once records could be found at once, a business could answer a question in the middle of a conversation, which changed the way that offices worked.

# The first digital camera
@src Sasson, 1975; Eastman Kodak records; US patent 4,131,919
@conf solid

In late 1975 Steven Sasson, a young electrical engineer at Eastman Kodak in Rochester, New York, built a camera that did not use film. It was a battery-powered box of about eight pounds, with a lens taken from a movie camera, a sensor, and a cassette tape recorder. The sensor was a charge-coupled device, or CCD, a chip invented at Bell Labs in 1969 in which each tiny cell turns light into an electrical charge, and the charges are then shifted along to be read out. This one came from Fairchild and measured 100 by 100 pixels, or one hundredth of a megapixel, in black and white. It took twenty-three seconds to record a single image onto tape. To see it, a separate playback unit read the tape and showed the picture on a television.

Sasson later recalled that management was unenthusiastic. Kodak made much of its money from film, paper and chemicals, and a camera with no film seemed a threat. The company filed for a patent in 1977, with Sasson and Gareth Lloyd as the inventors. In 1982 its engineers made a color sensor with 360,000 pixels.

The usual version of the story is that Kodak ignored digital photography and was destroyed by it, but it is too simple. Kodak made digital cameras from the early 1990s, and in 2005 it was the leading seller of digital cameras in the United States, with sales up 40 percent to 5.7 billion dollars. The trouble was that each digital camera earned far less than the film business had. Prices fell as Asian competitors undercut Kodak, and its share slid to fourth place by 2007. Film sales, which began to fall around 2001, kept falling, and the cameras could not make up the loss. Kodak filed for Chapter 11 bankruptcy protection on 19 January 2012, and emerged in September 2013 as a smaller business focused on business imaging.

Digital cameras then spread everywhere, in phones, and a typical phone sensor has tens of millions of pixels, thousands of times as many as Sasson's. His prototype is a good example of an invention that works long before its market does. A technology can be invented inside a company that has every reason to slow it down, and the cause is often not blindness but the arithmetic of what the old business earns.

# The first call on a cell phone
@src Cooper, Cutting the Cord, 2014; Motorola archives, DynaTAC
@conf solid

On 3 April 1973 Martin Cooper, a Motorola engineer, stood on Sixth Avenue in Manhattan, near the Hilton hotel, and made what is regarded as the first call on a handheld portable cell phone. He called Joel Engel, who led the cellular work at AT&T's Bell Labs, Motorola's chief rival, and told him that he was calling from a real handheld cell phone. The call went through a Motorola base station on the roof of a nearby building, linked to the ordinary telephone network. The early DynaTAC handsets weighed about two and a half pounds, and the battery gave about thirty minutes of talk time before a recharge that took about ten hours.

The rivalry mattered. Bell Labs had proposed the cellular idea in 1947, but its idea of a mobile phone was a car phone, with some thirty pounds of equipment in the trunk. Motorola argued for a phone that a person could carry, and won the right for cellular licenses to go to competing companies, so that AT&T did not control the new service.

A cellular system works by dividing a region into small cells, each served by its own tower and using only some of the radio channels. A distant cell can reuse the same channels, so the same spectrum serves many more calls, and a call is handed from tower to tower as the caller moves. That design is why mobile networks could grow so large. It took ten years to build. The first US cellular network opened in 1983, and in that year Motorola sold the DynaTAC 8000X, a handset of about two and a half pounds that cost almost four thousand dollars.

Mobile phones then spread faster than almost any technology before them. Industry counts now put the number of people with a mobile subscription at well over five billion, and in many poorer countries people got a mobile before they ever had a landline, since towers are cheaper to build than copper wires to every house. In 2007 smartphones turned the handset into a pocket computer. Cooper made several more calls that day, including one to a radio reporter while crossing a street, which he has since called probably one of the most dangerous things he ever did.

# CAPTCHA and the book scanners
@src von Ahn, Maurer, McMillen, Abraham and Blum, Science, 2008; Carnegie Mellon University, 2007
@conf solid

A CAPTCHA is a test that a human can pass and a program cannot, used to keep software from pretending to be a person. The name, a contrived abbreviation of Completely Automated Public Turing test to tell Computers and Humans Apart, was coined around the year 2000 by Luis von Ahn and colleagues at Carnegie Mellon University. The usual test showed a distorted word that people could read and the optical character recognition software of the time could not. Free email services adopted such tests to stop programs from signing up for thousands of accounts. Von Ahn then noticed that people were spending a few seconds each, many millions of times a day, doing useful perceptual work and throwing the result away.

The answer was reCAPTCHA, released in 2007. Each test showed two scanned words. One was a control word whose answer was already known. The other was a word from an old book or newspaper that character recognition software had failed to read, or on which two programs disagreed. If you typed the control word correctly, the system assumed that you were human and counted your reading of the other word as a vote. When enough independent people agreed, the word was accepted and entered into the digital text. The project first worked on the archive of The New York Times, and later on Google Books.

The results were good. In a test published in Science in 2008, the researchers used 50 scanned articles from the Times archive, of about 24,000 words in all. The method read them with 99.1 percent accuracy, against 83.5 percent for standard recognition software. Press accounts in 2008 said that more than 40,000 websites were using it and had helped transcribe over 440 million words. The researchers wrote that people were typing more than 100 million such tests a day. Google bought reCAPTCHA in September 2009, and from 2012 it also used photographs from Street View, such as house numbers.

The arrangement had a built-in problem. The tests worked because computers could not read the words, and as software improved, the words had to get harder, for people as well as machines. Researchers reported success rates by automated solvers of 18 percent against the 2009 version, and later reports gave much higher rates. In 2014 Google introduced a checkbox that judges how a user behaves, and invisible versions followed. Von Ahn went on to co-found the language-learning company Duolingo, which in its early years had learners translate real web text. Both ideas turn small acts, done for another reason, into useful work.

# Linux
@src Torvalds and Diamond, Just for Fun, 2001; Linux Foundation; TOP500 list, 2017
@conf solid

On 25 August 1991 Linus Torvalds, a 21-year-old computer science student at the University of Helsinki, posted a message to an online discussion group about the teaching operating system Minix. He wrote that he was doing a free operating system, just a hobby, that would not be big and professional like GNU. He had written the core of such a system, called a kernel, which manages memory, processors and devices, for the Intel 386 processor in his own computer. He uploaded the first public release, version 0.01, to a university file server in Finland in September 1991. He had wanted to call it Freax, but the administrator of the server, Ari Lemmke, named the folder Linux, and Torvalds later agreed.

A kernel is not a whole operating system. The other parts, such as the shell, the compilers and the basic utilities, came from the GNU project, begun by Richard Stallman in 1984 to build a free Unix-like system. GNU lacked a working kernel, because its own, called Hurd, was stalled, and Linux filled the gap. Some people therefore call the combination GNU/Linux.

The license made the difference. Torvalds first released the code under terms that banned commercial redistribution, and then switched to the GNU General Public License, the one written for the GNU project. It lets anyone run, study, change and share the code, but anyone who distributes a modified version must pass on the same freedoms, including the source. That rule meant that companies could build products on Linux, and that their improvements flowed back to everyone. The kernel's copyright holders now number in the thousands. In January 1992 the computer scientist Andrew Tanenbaum, who wrote Minix, argued in a famous online post that Linux was already obsolete in its design, and the argument is still cited, but the kernel kept growing.

Linux is now everywhere. It has run every one of the 500 fastest supercomputers in the world since November 2017. The kernel of Android is a Linux kernel, and counting Android, Linux has had the largest installed base of any general-purpose operating system, by one count as of 2022. Estimates of its share of web servers vary widely with what is counted. Torvalds later created Git, a system for tracking changes to code, in 2005, to manage the kernel's own development. The lesson of Linux is not that one student did it alone. A small, working piece, offered openly, with a license that kept it open, drew in a very large number of people who each added a part.

# Pong
@src Kent, The Ultimate History of Video Games, 2001; Alcorn interviews
@conf solid

Atari was a start-up founded in 1972 by Nolan Bushnell and Ted Dabney. Its first engineer, Allan Alcorn, was given a warm-up exercise. Bushnell told him it was a contract for General Electric, and asked for a game with one moving spot, two paddles and a score. Bushnell had seen a table-tennis game on the Magnavox Odyssey, a home console, at a demonstration in May 1972. Alcorn built the game from logic chips, with no microprocessor, into a wooden cabinet with a black-and-white television set that cost about 75 dollars. He called it Pong. Tennis games on screens had existed before, such as a 1958 display built on an oscilloscope at Brookhaven National Laboratory, but none had been a business.

Alcorn added touches that made it a game of skill. He divided the paddle into eight segments, so that where the ball hit the paddle changed the angle of the return. The ball sped up the longer a rally lasted, and a miss reset it. A circuit defect meant that the paddles could not quite reach the top of the screen, and he left it as a flaw. The beeps came from tones that the timing circuits already produced, because he could not make crowd noise with digital parts.

In August 1972 a prototype was installed in a bar in Sunnyvale, California. A few days later the owner called to say that it had stopped working. When Alcorn opened it, he found that the coin mechanism was overflowing with quarters. Pong was announced on 29 November 1972. By 1973 Atari had filled about 2,500 orders, and by the end of 1974 it had sold more than 8,000 machines. Bushnell estimated that each earned 35 to 40 dollars a day, about four times as much as other coin-operated games.

A home version went on sale through the Sears stores in late 1975, at 98.95 dollars, and about 150,000 units sold that Christmas season. Meanwhile Magnavox sued Atari and other makers in April 1974 for patent infringement, over the Odyssey's tennis game. Atari settled in June 1976, becoming a licensee for 1.5 million dollars, while Magnavox won against most of the others who fought the suit. Pong's real contribution was to show that people would pay, again and again, for a game on a screen. It started an industry, and led to the Atari 2600 home console in 1977. It also shows how much a feel for play can come from a few small decisions about angle, speed and sound.

# Tetris and traumatic memories
@series mind
@src Holmes, James, Coode-Bate and Deeprose, PLoS ONE, 2009; Iyadurai et al., Molecular Psychiatry, 2018
@conf mixed

Tetris was created in June 1984 by Alexey Pajitnov, a computer scientist at the Dorodnitsyn Computing Center of the Soviet Academy of Sciences in Moscow. Players rotate falling pieces, each built from four squares, to fill rows without gaps. The name joins tetra, the Greek for four, with tennis, which Pajitnov liked. It spread to the West and then to the Game Boy in 1989, and became one of the most played games of all time. It is also linked to the Tetris effect, in which people who have played for hours see falling shapes when they close their eyes. A study in Science in 2000, by Robert Stickgold and colleagues, found that players reported such images at the edge of sleep, and so did a few patients with severe amnesia who could not recall having played at all.

In 2009 Emily Holmes and colleagues in England tested an unusual use of the game. Forty volunteers watched a film with scenes of surgery, drowning and traffic accidents. Half an hour later, half of them played Tetris for ten minutes, and the rest sat quietly. For the next week, everyone noted down any unwanted memories of the film. The Tetris group reported fewer of these intrusive memories, though both groups could recall the film equally well when asked. The proposal was that Tetris draws on the same visual and spatial working memory that holds images, so that playing it while a memory is still settling interferes with the vivid sensory pieces that return as flashbacks, and leaves the facts alone. A verbal quiz game did not work in later experiments, which fits this idea.

A real-world test followed. In a small trial published in 2018, Lalitha Iyadurai and colleagues recruited 71 people who had been in car crashes and came to an emergency department. Within six hours, some were prompted to recall the event briefly, and then played Tetris for about twenty minutes, while the rest wrote an activity log. In the following week, the Tetris group logged fewer intrusive memories. The effects did not hold across all symptoms and measures, and the one-month results did not show the same benefit, so the authors called for a larger trial.

Several limits are worth knowing. The first study used healthy volunteers and a film, which is not the same as real trauma, and the later trial was small. The method is aimed at the first hours after an event, not at long-standing memories, and it does not erase what happened. It is a research idea, not a treatment or a self-help method. The finding that interests psychologists is the mechanism: a memory is not fixed at the moment of an event, and what a person does in the hours afterward may change how it is stored.

# Password rules were wrong
@src NIST Special Publication 800-63B, 2017; Zhang, Monrose and Reiter, ACM CCS, 2010
@conf solid

In 2003 Bill Burr, a manager at the US National Institute of Standards and Technology, wrote an appendix to a federal guideline on passwords. It advised mixing capital letters, numbers and symbols, and changing passwords every few months. Those rules were widely adopted by banks, universities and employers. In 2017 Burr told the Wall Street Journal that much of what he had done he now regretted. He said that he had leaned heavily on a white paper from the mid-1980s, and that the advice was probably too complicated for people to follow. That year the institute published a revised guideline, Special Publication 800-63B, and its advice was nearly the reverse.

The new text said that a password chosen by the user should be at least eight characters, and that systems should accept at least 64. It said that systems should not impose rules about mixing character types, and should not force people to change passwords on a schedule, except when there is evidence that a password has been compromised. It said that systems must check new passwords against lists of passwords that are common or known to have been leaked, and should allow people to paste, which lets a password manager work. A newer revision of the guideline was issued in 2025, so the exact figures should be checked against the current text.

The reasons come from how people behave and how attackers work. When forced to include symbols, most people use the same few tricks, a capital at the start, a number at the end, an at sign for the letter a, and attackers' guessing programs try those first. When forced to change a password, people make small edits, such as adding one to the end. In a study in 2010, Yinqian Zhang, Fabian Monrose and Michael Reiter examined the records of more than 7,700 former university accounts, in which people had been required to change passwords. They found that for about 41 percent of the accounts, a later password could be guessed from an earlier one in an offline attack.

What helps is length, uniqueness and not being on a list. Four words chosen at random from a list of 2,000 give about 16 trillion combinations, and are far easier to remember than a short string of symbols, but only if the words are really chosen at random and not picked as a phrase that a person might think of. The biggest danger now is reuse. When one site is breached, attackers try the same email and password at other sites. A different password for each site, kept in a password manager, is the practical answer, and a second factor adds protection when a password does leak.

# Enigma and Bletchley Park
@src Kahn, Seizing the Enigma, 1991; Sebag-Montefiore, Enigma: The Battle for the Code, 2000

The Enigma was a machine that the German forces used in the Second World War to encrypt messages. It looked like a typewriter, with rotors that scrambled each letter, and the settings changed every day. The number of possible settings was astronomical, and the Germans believed it was unbreakable.

It was first broken not by the British, but by three Polish mathematicians, Marian Rejewski, Jerzy Różycki and Henryk Zygalski, in the 1930s. They gave their methods and a copy of the machine to the British and the French in 1939, just before the war began. At Bletchley Park in England, thousands of people, including Alan Turing, built on this work. They designed machines called bombes that searched for the settings. Historians have said that reading the messages shortened the war.

# Six degrees
@src Milgram, Psychology Today, 1967; Dodds, Muhamad & Watts, Science, 2003

In 1967 Stanley Milgram posted packets to random people in Nebraska and Kansas, and asked them to get them to a stockbroker in Boston by passing them to someone whom they knew personally. Of the packets that arrived, the average chain had about six links. From that, the phrase six degrees of separation arose.

Milgram's study had problems, since most of the packets never arrived. In 2003 Peter Dodds and his colleagues repeated it using email, with sixty thousand people in a hundred and sixty-six countries trying to reach one of eighteen targets. The chains that were completed had a median length of about six to seven. The world is a small one, because even though most of our friends know each other, a few long-range links connect distant groups.

# Dijkstra's twenty minutes
@src Dijkstra, Numerische Mathematik, 1959; Frana & Misa, Communications of the ACM, 2010

In 1956 Edsger Dijkstra, a young Dutch computer scientist, was shopping in Amsterdam with his fiancée. They stopped at a café, and he thought about a problem. How can you find the shortest route between two cities on a map? In about twenty minutes, he said later, he came up with an algorithm, without a pen or paper.

Dijkstra's algorithm works from the starting point, always extending the shortest path found so far, until it reaches the goal. He published it in 1959, in a paper of three pages. It is used in map software, in computer networks that route data, and in many other settings. He said that the lack of pencil and paper had pushed him toward a simple, elegant solution. He received the Turing Award in 1972.

# The perceptron and the first AI winter
@src Rosenblatt, Psychological Review, 1958; Minsky & Papert, Perceptrons, 1969

In 1958 Frank Rosenblatt, a psychologist at Cornell, unveiled the perceptron, a machine that could learn to recognize patterns by adjusting the weights of its connections. It was a simple model of a neuron. The New York Times reported that the Navy expected it to be able to walk, talk and be conscious of its existence.

In 1969 Marvin Minsky and Seymour Papert published a book that analyzed the limits of the simplest perceptrons. They showed that a single layer couldn't solve certain problems, such as the exclusive or. It was widely taken to mean that neural networks were a dead end, though they had said that more layers might help. Funding dried up. It was one of the periods called AI winters. The ideas came back in the 1980s, and in the 2010s led to deep learning.

# The ImageNet moment
@src Krizhevsky, Sutskever & Hinton, NeurIPS, 2012

Every year from 2010, researchers competed in a contest called ImageNet. Their programs had to name the objects in a million photographs, drawn from a thousand categories, such as cats, cars and mushrooms. The best programs made mistakes on about a quarter of the images.

In 2012 a team from the University of Toronto, Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton, entered a deep neural network called AlexNet. It was trained on graphics processors, which were designed for video games. It cut the error rate to about fifteen percent, far better than the next entry. It was a turning point. Within a few years, nearly everyone in the field was using deep networks, and the technique spread to speech, translation and many other tasks.

# The robot cars in the desert
@src DARPA Grand Challenge, 2004 and 2005; Thrun et al., Journal of Field Robotics, 2006

In 2004 the US Defense Department's research agency offered a million dollars to the team whose driverless vehicle could finish a course of about a hundred and fifty miles across the Mojave Desert. Fifteen vehicles started. None finished. The best went about seven miles, and then got stuck.

A year later, in 2005, the contest was held again. This time, five vehicles finished the course. The winner was a modified Volkswagen named Stanley, built by a team from Stanford led by Sebastian Thrun, which finished in just under seven hours. In the year between, the teams had made huge progress in sensors and software. Many of the people involved went on to lead the self-driving car projects of the following decade.

# VisiCalc
@src Bricklin, Bricklin on Technology, 2009

In 1979 Dan Bricklin, a student at Harvard Business School, was tired of the way that financial models were done on paper. If you changed one number, you had to recalculate everything by hand. He imagined a grid on a screen, where each cell could hold a number or a formula, and where a change would flow through to all the others.

With a programmer, Bob Frankston, he created VisiCalc, the first spreadsheet program, for the Apple II computer. It sold for about a hundred dollars. Businesses bought Apple IIs just to run it, and it's often called the first killer app. It helped to turn the personal computer from a hobbyist's toy into a tool for business. Bricklin never patented it, and later said that he did not regret it.

# The Antikythera mechanism
@src Freeth et al., Nature, 2006

In 1901 sponge divers found a shipwreck near the Greek island of Antikythera. Among the treasures was a corroded lump of bronze, which turned out to contain dozens of gears. It was dated to about the second or first century BC. For decades, no one knew what it was.

X-ray scans in the 2000s revealed the details. The device had at least thirty meshing gears, and dials. Turning a handle showed the positions of the Sun and Moon, the phases of the Moon, and when eclipses were likely. It also seems to have shown the dates of the ancient Olympic Games. It is the most complex machine known from the ancient world. Nothing of similar sophistication appears again for over a thousand years, when astronomical clocks were built in medieval Europe.

# Harrison's clocks and the longitude
@src Sobel, Longitude, 1995

For centuries, sailors could find their latitude by the Sun or stars, but not their longitude. To know it, they needed to know the time at a reference point, such as their home port, and compare it with local time. A pendulum clock wouldn't work on a heaving ship. Ships were lost on rocks because of errors, and in 1707, four warships were wrecked off the Isles of Scilly, with the loss of about two thousand men.

In 1714 the British government offered a large prize for a method that worked. John Harrison, a self-taught clockmaker from Yorkshire, spent decades building a series of marine timekeepers. His fourth, H4, looked like a large pocket watch, and in 1761 it lost only a few seconds on a voyage to Jamaica. The board was slow to award the prize, and he was not fully paid until 1773. His clocks made the sea much safer.
