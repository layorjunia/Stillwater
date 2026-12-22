@series tech
@src Standard computer science references, named per card
@conf solid

# The bit
@src Shannon, A Mathematical Theory of Communication, 1948; Gleick, The Information, 2011
@conf solid

A bit is the smallest piece of information, the answer to a single yes or no question. The word, a short form of binary digit, was suggested by the statistician John Tukey in 1947, and the engineer Claude Shannon made it famous in 1948 in a paper that founded the study of information. Shannon showed that any message, a word, a picture or a song, can be reduced to a string of bits, and that it can be sent through a noisy line with as few errors as you like if it is coded carefully and the rate stays below the capacity of the line.

Bits are powerful because they multiply. Each bit doubles the number of possibilities. With ten yes or no questions you can tell apart 1,024 things, and with twenty you can single out one in more than a million, which is why the game of twenty questions works. With 33 bits you can give a different number to every person on Earth. A group of eight bits is a byte, which holds 256 values, enough for a letter, and a photo or a song is millions of bytes.

A bit also measures surprise. A fair coin toss carries exactly one bit, while a coin that lands heads 90 percent of the time carries only about 0.47 bits per toss, because its result is less of a surprise. That predictability is why text, which is full of repetition, can be compressed. Computers use bits because it is easy to build a switch that is reliably on or off, and hard to build one with ten reliable levels. A transistor is such a switch. The same bits can stand for numbers, letters, colors and sounds, depending on how they are read. A one terabyte drive holds about eight trillion bits, and every one of them is a tiny answer, yes or no, that helps to make up the world we see on a screen.

# Unicode and emoji
@src Unicode Consortium; Kurita, NTT DoCoMo, 1999; Pike, UTF-8 history
@conf solid

A computer stores text as numbers, so every letter needs a code. The first widely used system, ASCII, from 1963, had only 128 codes, enough for English. Other languages used their own, and when text moved between systems, letters turned to nonsense. Unicode was started in the late 1980s to give every character in every language its own number, and the first version came out in 1991. It now covers more than 150,000 characters in well over 100 writing systems, from Latin and Chinese to Egyptian hieroglyphs. The way most of the web stores it, UTF-8, was sketched in 1992 by Ken Thompson and Rob Pike on a placemat in a diner, and it keeps ASCII text unchanged.

Emoji came from Japan. The word means picture character, and has nothing to do with emotion, though it sounds that way. In 1999 Shigetaka Kurita, who worked for the phone company NTT DoCoMo, designed a set of 176 tiny pictures, each 12 pixels square, to put weather and symbols into short messages. Unicode added emoji in 2010, and Apple's keyboard made them popular around the world in 2011. Skin tone options came in 2015, and in 2015 Oxford Dictionaries chose a picture, the face with tears of joy, as its word of the year. There are now about 3,800 emoji, and new ones are approved each year by a committee.

Because the standard gives only the code, each company draws its own picture, and the same emoji can look different on different phones. That sometimes leads to confusion, when a friendly face on one phone looks sour on another. It is a reminder that a shared code is not the same as a shared meaning.

# Algorithms and Big O
@src Knuth, The Art of Computer Programming; Cormen et al., Introduction to Algorithms
@conf solid

An algorithm is a step-by-step procedure for solving a problem, like a recipe. The word comes from the name of al-Khwarizmi, the ninth-century scholar of Baghdad. Computer scientists care about how the time an algorithm takes grows as the problem gets bigger, and they describe it with Big O notation. An algorithm that checks every item in a list, step by step, is O(n), which means the time grows in step with the number of items, n. Doubling the list doubles the work.

Compare two ways to find a name in a sorted list of a million. If you start at the beginning and go on, you may need up to a million checks. If you open the list in the middle, see whether the name comes before or after, and throw away half, then repeat, you need only about 20 checks, because a million can be halved 20 times. That is binary search, and it is O(log n). Good sorting methods take about n log n steps, and for a million items that is about 20 million steps, while a slow method that compares every item with every other takes n squared, or a trillion steps.

Some problems have only algorithms that take time that doubles with every added item, O(2 to the n), which become useless at a few dozen items. Big O ignores small constants, so it tells you how an algorithm behaves for big problems, not for small ones. Choosing a better algorithm can beat buying a faster computer: in the example above, the n log n sort needs about 50,000 times fewer steps than the n squared one.

# Compilers and interpreters
@src Aho et al., Compilers, 2006; Backus, The History of FORTRAN I, II and III, 1978
@conf solid

A computer chip can only follow its own machine code, a long list of numbers. People write programs in languages that are easier to read, and something has to translate. There are two main ways. A compiler translates the whole program ahead of time into machine code, and then the chip runs it directly. Languages such as C, C++, Rust and Go are compiled, and they are fast. An interpreter reads the program and carries it out as it goes, line by line. Python and Ruby are usually interpreted, and so they are easier to test and change but slower.

In 1952 Grace Hopper's team wrote an early compiler, for the A-0 language, and she coined the word compiler. She had to persuade people that it was possible. Many thought a computer could not write code as well as a person. In 1957 a team at IBM led by John Backus produced a Fortran compiler that made fast code, and it showed that programmers could work in a higher language without a large price in speed.

Many modern systems use a mix. Java compiles a program to a middle form, called bytecode, which a virtual machine runs on any computer. JavaScript engines, such as the one in Chrome, watch which parts of the program are used most and compile those to machine code while the program is running, a trick called just-in-time compilation. Compilers are themselves programs, and often written in the language that they compile, a process called bootstrapping. The difference between the two is less sharp than it was, but it explains why some programs start fast and some run fast.

# The operating system
@src Silberschatz et al., Operating System Concepts; Torvalds, comp.os.minix, August 25, 1991
@conf solid

The operating system is the program that runs the computer. It sits between the hardware and every other program, and it does the jobs that no program wants to do for itself. It decides which program gets the processor, and for how long, so that many programs seem to run at once, although the chip switches among them thousands of times a second. It gives each program its own memory, and keeps them from reading each other's. It organizes the disk into files and folders. It talks to devices, like screens and printers, using small programs called drivers, and it checks who is allowed to do what.

Because of the operating system, a program does not need to know whether the disk is made by one company or another. The main ones today are Windows, macOS, Linux, Android and iOS. Most of them are related. Unix was written at Bell Labs starting in 1969 by Ken Thompson and Dennis Ritchie, and it is the ancestor of macOS and, in spirit, of Linux. In August 1991 a Finnish student, Linus Torvalds, posted a message that he was making a free operating system, just a hobby, that would not be big. Linux now runs most of the internet's servers, all of the world's top supercomputers, and, as the core of Android, most of the world's phones.

A modern system is huge. The Linux core, called the kernel, has over 30 million lines of code. The kernel runs with full access to the hardware, while ordinary programs run with fewer rights, so a program that crashes usually cannot take the whole machine down with it.

# The CPU, the GPU and memory
@src Hennessy and Patterson, Computer Architecture; Hopper, Smithsonian lectures; NVIDIA, 1999
@conf solid

The central processor, or CPU, is the part of a computer that carries out instructions, and its speed is measured in how many cycles it completes each second. A 3 gigahertz chip ticks three billion times a second. In one tick, light travels only about 10 centimeters. In one billionth of a second, light travels about a foot, and Grace Hopper used to hand out pieces of wire cut to that length to show why speed is limited. A signal cannot cross a large machine in less time than that, so processors have to be tiny. Most modern chips also have several cores, each a separate processor, since making a single core faster has become very hard.

A graphics processor, or GPU, was designed to draw video game images, which involves doing the same simple calculation for millions of pixels at once. The name was first used by the company NVIDIA for a chip in 1999. A CPU has a few powerful cores that do one thing after another, and a GPU has thousands of small cores that work at the same time. That also suits training neural networks, which are mostly huge piles of multiplication, and it is why the boom in artificial intelligence has been built on graphics chips. A famous image-recognition network in 2012 was trained on two of them.

Memory comes in layers, like a desk, a shelf and a library. The processor's own cache takes about a nanosecond to read, RAM, the main working memory, is about a hundred times slower, and a solid-state drive, which keeps data permanently, is about a thousand times slower again. RAM forgets everything when the power goes off, and the drive does not. The small, fast layers hold what you are using now, and the big, slow ones hold the rest, and much of a computer's design is about guessing in advance which is which.

# The transistor and Moore's law
@src Bell Labs, 1947; Moore, Electronics, 1965; Intel 4004 data sheet, 1971
@conf mixed

A transistor is a tiny electronic switch with no moving parts. John Bardeen and Walter Brattain built the first one at Bell Labs in December 1947, and William Shockley improved the design, and the three shared a Nobel Prize in 1956. It replaced the bulky, hot and unreliable vacuum tube, which was the size of a thumb and burned out. A modern chip contains tens of billions of transistors, and the largest hold over 100 billion. The first microprocessor, the Intel 4004 of 1971, had about 2,300.

In 1965 Gordon Moore, who later cofounded Intel, noticed that the number of components that could be put on a chip had been doubling every year, and predicted that it would continue for a decade. In 1975 he revised the pace to about every two years. It held for decades, and made computers ever faster and cheaper. The numbers fit. Going from 2,300 transistors in 1971 to about 100 billion fifty years later is a rise of some forty million times, which takes about 25 doublings, or one every two years.

It has been slowing in recent years, as the parts get close to the size of only a few atoms, and as the heat from them gets hard to remove. Around 2005 the clock speeds of chips stopped rising, which is why makers began to add cores instead. It is not a law of nature, but a prediction that came true because an industry worked to make it so, using ever more costly machines that print patterns with extreme ultraviolet light at a wavelength of 13.5 nanometers. The doubling period is often misquoted as 18 months, a figure that comes from an Intel colleague, David House, who in 1975 reasoned that doubling the transistor count every two years would roughly double chip performance every 18 months.

# The internet and the web
@src Cerf and Kahn, 1974; Berners-Lee, Weaving the Web, 1999; CERN, 1993
@conf solid

People often use the two words as if they meant the same, but they do not. The internet is the global network of connected computers, which began as a standard way for networks to talk when the TCP/IP protocol, designed by Vint Cerf and Bob Kahn in 1974, was adopted on January 1, 1983. It was a flag day, on which every computer on the network had to switch to the new method at the same time. Nobody owns it. It is made of tens of thousands of separate networks, run by companies, universities and governments, which agree to pass each other's traffic.

The World Wide Web is a system of linked pages and sites that runs on top of the internet. It was created by Tim Berners-Lee, a computer scientist at CERN in Switzerland, who proposed it in 1989 and built the first browser and server in 1990. He gave it three basic pieces, a way to write pages, HTML, a way to name them, the web address or URL, and a way to fetch them, HTTP. In 1993 CERN announced that anyone could use the technology for free, and the web took off, after the first popular browser, Mosaic, appeared that year.

Email, online games, video calls and many smartphone apps use the internet but not the web. A helpful way to think of it is that the internet is the road system, and the web is one kind of traffic that travels on it. The web is the part you see in your browser. The difference also explains outages: when a website will not load, the web server may be down while email, video calls and the rest of the internet still work.

# Packets, addresses and cables
@src Baran, RAND, 1964; Davies, NPL, 1966; Mockapetris, RFCs 882 and 883, 1983; IANA and registry records
@conf solid

The internet does not send your message as one unbroken stream. It chops the message into packets, small pieces that each carry the address they are headed for, and passes every packet along separately, so one email or video may travel by several routes and be put back together at the far end. Two men reached the idea independently. Paul Baran at the RAND Corporation described what he called distributed adaptive message block switching in the early 1960s, aiming at a network that could keep working after losing some links. Donald Davies at Britain's National Physical Laboratory began in 1965, aiming at fast traffic between computers, and chose the word packet after consulting a linguist, because it translates into other languages without trouble. Davies learned of Baran's earlier work in 1966.

Routing needs addresses. The original Internet Protocol, IPv4, writes each address as a 32-bit number, which allows 4,294,967,296 of them. That looked limitless in the early 1980s, but the supply of unassigned blocks ran out in steps: the central pool on 31 January 2011, the Asia-Pacific registry on 15 April 2011, and the North American registry on 24 September 2015. The successor, IPv6, uses 128 bits and allows about 3.4 times ten to the 38th power addresses, roughly 340 trillion trillion trillion.

Nobody memorizes numbers like these, so in November 1983 Paul Mockapetris of the University of Southern California's Information Sciences Institute described the Domain Name System in two standards documents, RFC 882 and RFC 883. It replaced HOSTS.TXT, a single text file kept at the Stanford Research Institute that listed every computer's name and number. Now a resolver follows a chain of referrals, starting at the root servers, until a server in charge of the name you typed replies with its number.

The last piece is physical. Submarine cables carry about 99 percent of the data crossing the oceans, while satellites handle less than five percent. A modern deep-sea cable is only about an inch thick, and anchors, fishing trawlers, earthquakes and even shark bites break them, with more than 50 repairs a year in the Atlantic alone. When the Hunga Tonga eruption of 15 January 2022 damaged Tonga's only international cable, with a reported 55 kilometers of it lost, the islands had limited satellite service from 21 January, and the cable was repaired on 22 February.

This gives you a way to read a failure. When a page will not load, the fault lies in the name lookup, the route the packets take, or the physical link. If one site fails while others work, suspect that site or the route to it. If nothing loads, suspect your own connection.

# The padlock and public-key encryption
@src Diffie and Hellman, New Directions in Cryptography, 1976; Rivest, Shamir and Adleman, 1978; GCHQ, 1997
@conf solid

The padlock in your browser's address bar means that the connection between your browser and the website is encrypted, so that nobody in between can read or alter what you send. It does not mean the site is trustworthy. Scammers can get the padlock for fake sites, too, since certificates are free and easy to get, and most phishing sites now have one. It is wise to check the address itself, and to be careful about links in messages, whether or not you see a padlock. In 2023 Chrome replaced the padlock with a neutral icon, partly for this reason.

The encryption behind it rests on a clever idea. How can you send a secret to someone you have never met, without first sharing a secret key? Whitfield Diffie and Martin Hellman published an answer in 1976, and in 1977 Rivest, Shamir and Adleman created the RSA method. Each person has two keys, a public one to lock messages and a private one to unlock them. Think of an open padlock that you hand out freely, which anyone can snap shut on a box, but only you have the key to open. The security rests on a math problem, that it is easy to multiply two huge prime numbers and extremely hard to split the product apart again.

British codebreakers at GCHQ had found the idea earlier, in the early 1970s, but it was kept secret until 1997. In practice the public keys are used only to agree on a fast shared key for the rest of the conversation. A future quantum computer could break the current methods, so in 2024 the US standards body published new ones meant to resist it.

# Hashing and passwords
@src Secure Hash Standard, NIST FIPS 180-4; NIST SP 800-63B, 2017; Munroe, xkcd 936
@conf solid

A hash function turns any piece of data into a short, fixed-length fingerprint. It is easy to compute, and practically impossible to reverse. Change even one letter of the input, and the hash changes completely. Websites should store hashes of your password, not the password itself, so that even if the database is stolen, the passwords are not directly revealed. Careful sites also add a random bit of salt to each password before hashing, so that two people with the same password have different hashes, and use a deliberately slow function, so that guessing is costly. Hashes are also used to check that a file you downloaded has not been altered.

For years we were told to use short passwords with symbols and numbers, and to change them often. The US National Institute of Standards and Technology revised its advice in 2017. It recommended against forced regular changes and strange character requirements, since they push people into predictable patterns, such as adding a 1 at the end. Instead, long passphrases are better, and passwords should be checked against lists of known leaked ones. A free service, Have I Been Pwned, started in 2013, lets you check whether yours has leaked.

Length beats complexity. A phrase of four random common words is easy to remember and, according to one popular calculation, about as hard to guess as a short random jumble of symbols. In 2012 a breach at LinkedIn exposed passwords that had been stored without salt, and nearly 6.5 million of them were posted online, where many were quickly cracked. In 2016 about 100 million more from the same breach surfaced. A password manager is the best way to keep a different one for every site, so that a single leak does not open everything.

# Two-factor authentication and phishing
@src Thomas et al., Google, 2019; Verizon DBIR, 2023; FBI IC3, 2023
@conf solid

A password is something you know. A second factor is something you have, like your phone, or something you are, like a fingerprint. A 2019 study by Google found that even a simple text-message code blocked 100 percent of automated bot attacks, 96 percent of bulk phishing attacks and 76 percent of targeted attacks. Prompts in an app did better, at 90 percent of targeted attacks, and physical security keys stopped all three kinds. It is one of the best things you can do to protect an account. A newer method, the passkey, ties your login to the real website, so that a fake one cannot ask for it.

Phishing is when an attacker sends a message that looks like it is from a bank, a delivery company or a coworker, to trick you into giving up a password or sending money. The name is a play on fishing. In Verizon's 2023 report on data breaches, about 74 percent involved a human element, such as a mistake, stolen credentials or social engineering. The FBI counted losses from fake business emails alone, in which crooks pose as a boss or a supplier, at about 2.9 billion dollars in 2023.

The tricks are old ones: urgency, fear and a request for something unusual. Warning signs are an address that is slightly off, a threat that your account will be shut, and an unexpected attachment. The best defense is to slow down, and to go to the real website yourself, instead of clicking the link. Nobody legitimate will ever ask you to read out a code that was sent to your phone.

# Email, the @ sign and the first spam
@src Tomlinson, Raytheon BBN; Brunton, Spam, 2013; Radicati Group, 2023
@conf solid

In 1971 Ray Tomlinson, an engineer at the firm of Bolt, Beranek and Newman, working on ARPANET, sent the first email between two computers, which sat side by side, and chose the @ sign to separate the user's name from the computer's name. He picked it because it was on the keyboard and was not used in anyone's name, and it read naturally, as user at host. He later said the test message was probably something like QWERTYUIOP, and that he could not remember exactly. Email soon became the main use of the network, and it still is one of the most used services, with some 350 billion messages sent every day.

On May 3, 1978, Gary Thuerk, a marketer at Digital Equipment Corporation, sent an advertisement for a new computer to a few hundred people on ARPANET, the forerunner of the internet. Many recipients were annoyed, and the network's managers complained. The word spam for unwanted messages came later, from a Monty Python sketch in which the word, for a canned meat, is repeated over and over until it drowns out everything else.

The first great flood came in 1994, when two lawyers posted an ad for green card services to thousands of online discussion groups. Today roughly half of all email is spam, though filters stop most of it. In 2002 the programmer Paul Graham popularized a statistical method that learns from messages that people have marked as spam, which made filters far better. The two stories, from only seven years apart, tell us that the same technology gives us both, and that every open system attracts people who will abuse it.

# The cloud and the API
@src Amazon Web Services, 2006; Fielding, dissertation, 2000; International Energy Agency, 2023
@conf solid

The cloud is a friendly name for other people's computers. Instead of buying and running their own servers, companies and individuals rent computing power and storage over the internet from big data centers, paying for what they use. The name comes from the cloud shape that engineers used on network diagrams to stand for the parts they did not need to draw. Amazon launched its cloud services in 2006, first for storage, and then for computing, and Microsoft and Google followed. When you store photos online or stream a movie, they are sitting in a data center somewhere, probably far from you. The data centers use something like one or two percent of the world's electricity.

An API, or application programming interface, is a set of rules that allows one program to ask another for something. It is like a waiter in a restaurant. You order from a menu, the waiter takes your request to the kitchen, and brings back the food. You never have to go into the kitchen yourself. When a weather app shows a forecast, it probably asks a weather service's API for the data, and when you pay in an online store, the shop does not handle your card, since its page asks a payment company's API to do it.

Most web APIs follow a style described by the computer scientist Roy Fielding in 2000, called REST, in which a program sends a request to a web address and gets back data. Much of the modern internet is made of programs asking each other for things in this way, which lets one team build on the work of another without knowing how it works.

# Relational databases
@src Codd, Communications of the ACM, 1970; Chamberlin and Boyce, SEQUEL, 1974; sqlite.org
@conf solid

In 1970 Edgar Codd, a researcher at IBM, proposed storing data in simple tables of rows and columns that can be linked to each other by shared values. A table of customers, for example, could be linked to a table of orders by a customer number. The tables hold each fact once, so that if a customer moves, you change one address and not a hundred. It was a big change from earlier, more tangled systems, in which programmers had to follow links by hand, and Codd won the Turing Award in 1981.

A query language called SQL grew from his idea, first as an IBM research project in the 1970s, and it still underlies most business software today, from bank records to online shopping. You ask for the data you want, such as all the orders over a hundred dollars from last month, and the system works out how to find it. IBM was slow to build on Codd's idea, and a smaller company, Oracle, was among the first to sell a product based on it, in 1979. Relational systems also offer a promise called a transaction, so that a money transfer either happens completely or not at all.

The simplicity of the tables is the reason it lasted. Newer kinds of database have appeared since, but a system that can answer almost any question about data by combining a few simple operations has proved hard to improve on. One small relational engine, SQLite, sits inside nearly every phone and browser, and its makers estimate that more than a trillion copies are in use.

# Version control and open source
@src Torvalds, Git, 2005; Stallman, GNU Manifesto, 1985; Synopsys OSSRA, 2023; Freund, March 2024
@conf solid

Version control is a system that records every change to a set of files, who made it and why, so that you can go back to any earlier state. It solves two problems at once. It lets you undo a mistake, and it lets many people work on the same project without overwriting each other. The most widely used system is Git, which Linus Torvalds wrote in about two weeks in April 2005, after the tool that the Linux developers had been using was withdrawn. Git keeps a full copy of the history on each person's computer, so people can work offline, branch off to try an idea, and merge it back when it works. GitHub, founded in 2008 and bought by Microsoft in 2018 for about 7.5 billion dollars, put Git on the web.

Open source means that the program's code is published, and anyone may read it, change it and share it, under a license. The free software movement began with Richard Stallman in 1983, and the term open source was chosen in 1998. Linux, the Apache web server, Firefox and Android are all open source, and a survey in 2023 found open-source parts in 96 percent of the commercial programs that it examined. It is how most of the software that runs the internet is built.

Openness is a strength, since many eyes can find bugs and fix them. It also has risks, when a vital project is looked after by a few unpaid volunteers. In 2014 a flaw called Heartbleed in a widely used encryption library showed that, and in 2024 an engineer, Andres Freund, noticed that a program was running a little slowly and found a backdoor that had been planted in a compression tool by someone who had earned the maintainers' trust over two years. Trust, even in code, is built by people.

# Ariane 5 and Knight Capital
@src Lions, Ariane 5 Flight 501 Failure Report, 1996; SEC, Order on Knight Capital, 2013
@conf solid

On June 4, 1996, the new European rocket Ariane 5 lifted off from French Guiana on its first flight, and about 37 seconds later it veered off course and blew itself up, with four satellites aboard that were worth hundreds of millions of dollars. The inquiry found that a small piece of software, reused from the older Ariane 4, tried to convert a large number, the rocket's sideways speed, into a smaller type of number, and the conversion overflowed. The new rocket was faster and the number was bigger than the old one had ever been. The error stopped the main guidance computer, and the backup, which ran exactly the same code, failed at the same moment. The program that failed was not even needed after liftoff.

On August 1, 2012, Knight Capital, a firm that traded stocks, lost 440 million dollars in 45 minutes. A technician had updated the trading software on seven of its eight servers, and forgotten the eighth. On that machine, an old, unused piece of code was brought back to life, by a flag that had been reused, and it began to buy and sell stocks without stop, in about four million trades. The firm had no quick way to switch it off, and it was sold within a year.

They show the same pattern. A small mistake in a routine job, one that nobody thought about, met a situation that its designers never tested. The lessons are to test old code in new conditions, to clear away dead code, to make sure redundant parts are really different, and to build an off switch that works fast.

# Y2K and 2038
@src Y2K Year 2000 Information and Readiness Disclosure Act, 1998; IEEE, Unix time; NASA, GPS rollover
@conf mixed

In the 1960s and 1970s, computer memory was costly, so programmers often wrote years as two digits, 75 and not 1975. As the year 2000 got closer, people realized that 00 might be read as 1900, and that it could cause errors in anything that worked with dates, such as banks, power plants and airlines. Worldwide, an estimated 300 billion dollars or more was spent to find and fix the code. When midnight came on January 1, 2000, very little went wrong. One US Navy website showed the year as 19100, and a few things failed, but there were no great disasters.

People still argue about whether the threat was real. Most experts say that the preparation was what prevented the problems. Critics pointed to countries such as Italy and South Korea, said to have spent little and still had few failures, but later accounts found that both had in fact spent significant amounts, including in the private sector. Some things did fail: Telecom Italia sent a bill for January and February of 1900.

A similar problem is coming. Unix computers count time as the number of seconds since January 1, 1970, and many store it in a 32-bit number, which can reach only 2,147,483,647. That limit will be reached at 3:14 a.m. on January 19, 2038, when such a clock will wrap around to 1901. Newer systems use 64 bits, which will last for about 292 billion years. The risk is in old devices, such as embedded controllers, that will still be in use. Similar clock rollovers have already happened, including a GPS date rollover in 2019 and a bug in Microsoft Exchange on January 1, 2022. The lesson is that a shortcut taken to save space can cost a great deal later.

# Therac-25
@src Leveson and Turner, An Investigation of the Therac-25 Accidents, IEEE Computer, 1993
@conf solid

The Therac-25 was a machine for treating cancer with radiation, made by a Canadian company, Atomic Energy of Canada Limited, and used in hospitals from 1982. Between June 1985 and January 1987, it gave massive overdoses of radiation to at least six patients, in hospitals in Georgia, Texas, Washington and Ontario. At least three of them died of their injuries. The overdoses were roughly 100 times the intended dose: the first patient, in Georgia in 1985, is estimated to have received 15,000 to 20,000 rads where about 200 was intended. Some patients felt a burning sensation, and were told by staff that the machine could not have overdosed them.

The investigation, by Nancy Leveson and Clark Turner, found that the cause was in the software. In one fault, a skilled operator who typed a correction quickly could leave the machine in a state in which the beam was set to full power with the safety device not in place. Another fault was that a counter, held in a single byte, rolled over to zero every 256 passes, and skipped a safety check. Earlier models had hardware locks that would have stopped these errors, but the makers had removed them and relied on the software. The error messages were cryptic, such as Malfunction 54, and operators got used to ignoring them.

The company at first did not believe that its machine could be at fault. The case became a standard lesson in engineering. Safety-critical systems need independent safeguards, careful testing, clear messages, and a willingness to take reports from users seriously. It is one of the main reasons why software for medical devices is now closely regulated.

# The Hyatt Regency walkway
@src NBS, Hyatt Regency Walkways Collapse, 1982; Petroski, To Engineer Is Human, 1985
@conf solid

On the evening of July 17, 1981, hundreds of people were dancing at a tea dance in the lobby of the Hyatt Regency hotel in Kansas City, Missouri, and others were standing on two walkways that hung across the lobby, one above the other, on the second and fourth floors. Both walkways fell. A total of 114 people were killed and more than 200 were injured, which made it the deadliest structural collapse in the US at the time.

The cause was a change in the way the walkways were hung. In the original design, a single long steel rod ran from the ceiling through both walkways, so that each carried its own weight. During construction, the steel fabricator changed it to two shorter rods, because the long rod was hard to thread. With the change, the upper walkway hung from the ceiling, and the lower one hung from the upper one, so that the connection of the upper walkway had to carry both loads, twice as much as before. Even the original design was weaker than the building code asked. Nobody had checked the new drawing carefully, and each party believed that someone else had.

The engineers who stamped the drawings lost their licenses in the mid 1980s, after an inquiry found gross negligence. The disaster is taught in engineering ethics courses as a lesson about change. A small change that seems minor to one person can double the forces on a structure, and the people who make the change are responsible for checking it.

