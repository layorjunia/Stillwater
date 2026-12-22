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
@src IBM, 350 Disk Storage Unit documents, 1956

In 1956 IBM released the 305 RAMAC, the first computer with a hard disk drive. The disk unit held fifty metal platters, each two feet across, spinning, and could store about five million characters, or about five megabytes. It was as large as two refrigerators, and was leased to businesses for thousands of dollars a month.

A modern smartphone can store millions of times more, in a chip the size of a fingernail. The idea of storing data on spinning magnetic disks lasted for decades, and is still used for cheap storage in data centers. The growth in capacity has been one of the most remarkable trends in technology, and helped to make possible everything from photographs to streaming music.

# The first digital camera
@src Sasson, 1975; Eastman Kodak records

In 1975 Steven Sasson, a young engineer at Kodak, built the first digital camera. It was a clumsy box the size of a toaster, and weighed about eight pounds. It used a new kind of chip, a charge-coupled device, which converted light into electrical signals, and recorded the images on a cassette tape. The image was black and white, and was one hundredth of a megapixel.

It took about twenty-three seconds to record a picture, and a similar time to display it on a television. Kodak's management was unimpressed, and told Sasson that no one would want to look at photographs on a screen. The company made money from film, and was slow to move. Kodak went bankrupt in 2012. It's a famous case of a company that invented a new technology, and still failed to adapt.

# The first call on a cell phone
@src Cooper, Cutting the Cord, 2014

On April 3, 1973, Martin Cooper, an engineer at Motorola, stood on a street in New York and made the first call on a handheld mobile phone. He called a rival at Bell Labs to tell him that he was calling from a portable cell phone. The prototype was nicknamed the brick. It weighed over two pounds, and had a battery that lasted about twenty minutes.

It took another decade before the phone was sold. The Motorola DynaTAC 8000X was released in 1983, and cost almost four thousand dollars. Mobile networks, with many small cells, were needed to make it work. By the 2000s, billions of people had mobile phones, and in many countries, people got one before they had a landline. Smartphones, from 2007, turned them into pocket computers.

# CAPTCHA and the book scanners
@src von Ahn, Maurer, McMillen, Abraham & Blum, Science, 2008

A CAPTCHA is a puzzle, such as twisted letters, that humans can solve and software can't, used to prove that a user is not a robot. It was invented in the early 2000s by Luis von Ahn and his colleagues. Websites used it to stop programs from signing up for thousands of accounts.

Von Ahn realized that millions of people were spending a few seconds each solving them, and that the effort was wasted. In 2007 he created reCAPTCHA, which showed words that scanning software couldn't read, taken from old books and newspapers. When enough people agreed on a word, it was added to a digital copy. Over time, people typing in the words helped to digitize millions of books. Google bought the company in 2009.

# Linux
@src Torvalds & Diamond, Just for Fun, 2001

In August 1991 a Finnish student, Linus Torvalds, posted a message to an online discussion group. He wrote that he was doing a free operating system, just a hobby, that wouldn't be big and professional like the others. He had written the core of a system, called a kernel, for the processors in personal computers.

He released the code under a license that let anyone use it and change it, as long as they shared their changes. Programmers around the world began to contribute. Linux now runs most of the world's web servers, all of the top supercomputers, and the Android phones that billions of people use. It is one of the greatest examples of collaborative building, and of the way that a small idea can grow when it is shared.

# Pong
@src Kent, The Ultimate History of Video Games, 2001

In 1972 an engineer named Allan Alcorn, working for a new company called Atari, built a simple video game as a training exercise. It was a game of table tennis, with two paddles and a ball that bounced between them. They called it Pong. Atari put a prototype in a bar in California. A few days later, the owner called to say that it had stopped working.

When the engineers opened the machine, they found that the coin box was jammed with quarters. Pong became the first big commercial success in video games. Home versions came in 1975. Soon, dozens of companies made games. Pong was based on a game made for another system, the Magnavox Odyssey, and the makers of that system sued. It was a simple idea that opened an industry.

# Tetris and traumatic memories
@src Holmes, James, Coode-Bate & Deeprose, PLoS ONE, 2009
@series mind
@conf mixed

Tetris was created in 1984 by a Russian software engineer, Alexey Pajitnov. Players rotate falling blocks to fit them together. It's a simple game, and it became one of the most popular of all time. It's also associated with the Tetris effect, in which people who play for a long time see the shapes in their mind's eye, or in dreams.

In 2009 Emily Holmes and her colleagues in Oxford tested an unusual use. People watched a disturbing film, and then, after a delay of half an hour, some played Tetris for ten minutes, while others did nothing. In the following week, the Tetris players had fewer intrusive memories of the film. The idea was that the game uses the same visual-spatial resources as the memory. It's a small, early study, and it has been followed by trials. It's not a treatment.

# Password rules were wrong
@src NIST Special Publication 800-63B, 2017

For many years, the advice was that passwords should be changed every few months, and should contain a mix of upper case letters, numbers and symbols. The man who wrote the original guidance for the US government in 2003, Bill Burr, later said that he regretted much of it. In 2017 the National Institute of Standards and Technology published new guidelines.

The new advice was that length matters more than complexity, that passwords should be checked against lists of those already known to be breached, and that people should not be forced to change them regularly unless there is a sign of a compromise. The old rules led people to choose predictable changes, such as adding a number at the end. A long phrase that you can remember is better than a short, complicated one. A password manager is better still.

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
