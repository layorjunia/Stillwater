@series tech
@src Standard computer science references, named per card
@conf solid

# Machine learning and neural networks
@src Rumelhart, Hinton and Williams, Nature, 1986; Krizhevsky et al., 2012; Nobel Prize in Physics, 2024
@conf solid

Machine learning is a way of making computers do things by showing them examples, instead of writing rules by hand. You cannot easily write a rule that says what a cat looks like, but you can show a computer a million pictures labeled cat or not cat, and let it work out the patterns. The most successful method uses neural networks, which are made of many layers of simple units loosely inspired by brain cells. Each unit takes in numbers, multiplies each by a weight, adds them, and passes on the result. The network learns by adjusting the weights, a little at a time, to reduce its errors, in a process that uses the method of backpropagation, which was shown to work in a famous paper in 1986.

For decades neural networks were a minor idea, since they needed more data and computing power than anyone had. That changed in 2012, when a network called AlexNet, trained on graphics chips with a database of 14 million labeled pictures, ImageNet, cut the error rate on a famous picture contest from about 26 percent to about 15 percent. Within a few years the same approach, called deep learning, was beating people at Go, in 2016, and recognizing speech, and translating languages. The researchers Geoffrey Hinton and John Hopfield shared the 2024 Nobel Prize in Physics for their foundational work.

A modern network can have billions of weights, and no one can read them to see why it gave an answer. It is a powerful tool and also a puzzle, since it is not told the rules, and it learns whatever patterns are in its data, good or bad.

# Overfitting
@src Hastie, Tibshirani and Friedman, The Elements of Statistical Learning; Lazer et al., Science, 2014
@conf solid

Overfitting is what happens when a model learns the training data too well, including its random noise and quirks, and then does badly on new data. Picture ten dots on a graph that lie roughly along a straight line. A wavy curve that passes exactly through all ten fits them perfectly, but it will make wild predictions about the eleventh. A straight line misses each dot slightly, but it captures the real pattern, and predicts better. Students do this too, when they memorize the answers to practice questions without understanding the subject, and then fail a test with different questions.

The only reliable check is to test the model on data that it has never seen. That is why researchers hold back part of the data as a test set, and why a model that is scored on its own training data tells you almost nothing. Ways to reduce overfitting include more data, simpler models, penalties for complexity, which is called regularization, and stopping training early.

A famous case was Google Flu Trends, a system that predicted flu levels from search queries. It worked well at first, but by 2013 it was overestimating flu visits to doctors by about double, and researchers said that it had been fitted to chance patterns in search terms, and to changes in how people search. Another example is an image program that learned to tell wolves from huskies by looking for snow in the background. A model can be right for the wrong reasons, and the test is what happens on fresh cases.

# Training and inference
@src Patterson et al., Carbon Emissions and Large Neural Network Training, 2021; Brown et al., 2020
@conf mixed

There are two stages in the life of a machine learning model. Training is when it learns. Thousands of chips run for weeks or months, on a huge amount of data, adjusting billions of weights until the model's answers improve. It is very costly. One estimate for a large language model of 2020, GPT-3, was that its training used about 1,300 megawatt-hours of electricity, about what 120 American homes use in a year, and the cost of training the biggest models has risen into the tens or hundreds of millions of dollars.

Inference is when the finished model is put to work. You give it a new input, a photo or a question, and it computes an answer, using the weights that it has learned. During inference the weights do not change, and so the model does not learn from your conversation, unless the company later collects it and trains a new version. This is like the difference between going to school and doing a job. Each inference costs only a small amount, but when millions of people use the model, the total can be larger than the training cost.

The split explains several things. A model has a knowledge cutoff, since it knows only what was in its training data. It can run on a phone, if it is small enough, since inference needs far less computing than training. And a company can use one expensive training run to serve many users. Fine-tuning is a smaller second round of training, to give a general model a special skill, or a better manner.

# Bias in AI
@src Buolamwini and Gebru, Gender Shades, 2018; Angwin et al., ProPublica, 2016; Kleinberg et al., 2016
@conf mixed

A machine learning system learns from data, and if the data reflect an unfair past, the system can repeat it. In 2018 Reuters reported that Amazon had built a tool to rank job applicants, trained on ten years of its own hiring, and found that it marked down resumes that contained the word women's, as in a women's chess club. The company dropped it. Another study, in 2018, by Joy Buolamwini and Timnit Gebru, tested commercial programs that guess gender from a face, and found error rates of up to 35 percent for darker-skinned women, against under 1 percent for lighter-skinned men. The training pictures had been mostly of light-skinned men.

Fairness can also be hard to define. In 2016 ProPublica found that a tool used by courts to predict who would reoffend wrongly flagged Black defendants as high risk at about twice the rate of white defendants. The company replied that the scores were equally accurate for both groups. Later mathematicians showed that when two groups differ in the underlying rates, it is impossible to satisfy every reasonable definition of fairness at once. So the choice is not only technical, it is a question of values.

Bias can enter through the data, through the labels that people give, through the goal that is set, and through the way a system is used. Ways to reduce it include testing the results for different groups, using more varied data, giving people a way to challenge a decision, and keeping a human in the loop when the stakes are high.

# Large language models and tokens
@src Vaswani et al., 2017; Brown et al., 2020; Ouyang et al., 2022 (InstructGPT)
@conf solid

A large language model is a program trained on enormous amounts of text to predict the next piece of text, again and again. That one simple job, repeated billions of times during training, is enough to teach it grammar, facts, styles of writing and some skill at reasoning, and it lets the model write fluently, answer questions and carry on a conversation. Most are built on the transformer design introduced by Google researchers in the 2017 paper "Attention Is All You Need," whose key idea, attention, lets the model weigh every earlier word when it picks the next one. GPT-3, released in 2020, had 175 billion adjustable weights, and the biggest models since then are larger still. After the first stage of training on raw text, makers usually add a second stage in which people rate the answers, so that the model learns to follow instructions and to be helpful. That is why a chatbot behaves more like an assistant than like an autocomplete box.

A language model does not read letters or whole words. It reads chunks called tokens, and a token is roughly three-quarters of an English word, so that 100 tokens is about 75 words. Common words such as the are a single token, while a rare word may be split into several pieces. Text in languages other than English often takes more tokens for the same meaning, which makes it slower and costlier to process. Tokens also explain a famous oddity, that some models have trouble counting the letters in a word. The model never saw the word as letters, only as a few chunks, so spelling is something that it has to learn indirectly.

The model can only consider a certain amount of text at once, known as its context window, which is counted in tokens. It is like the model's working memory. The first GPT-3 could handle about 2,000 tokens, roughly three pages, and some models now take a million or more. If something falls outside the window, the model cannot see it, however important it was earlier in the conversation, and a model does not remember past chats unless the product stores them and feeds them back in. These systems can be astonishingly capable, but fluent writing is not the same as accurate writing, which is why checking what they say still matters.

# Hallucination
@src Ji et al., 2023; Mata v. Avianca, S.D.N.Y., 2023; Moffatt v. Air Canada, 2024 BCCRT 149
@conf solid

When an AI language model states something false with complete confidence, such as a made-up quotation or a nonexistent book, it is called a hallucination. The reason is that these models produce text that is likely, given their training, rather than text that has been checked against facts. A model has no built-in feeling for what it does not know. When it is asked about something obscure, it can still produce an answer with the shape of a good one, with a plausible name, a plausible date and a plausible source. Some researchers prefer the word confabulation, since the model is not seeing things that are not there, it is filling a gap with something that fits.

Real people have been caught out. In 2023 two New York lawyers filed a court brief in the case Mata v. Avianca that cited six earlier cases which a chatbot had invented. One of them had even asked the chatbot whether the cases were real, and it assured him that they were. The judge fined the lawyers 5,000 dollars. In 2024 a Canadian tribunal ordered Air Canada to honor a refund policy that its own website chatbot had made up for a customer who asked about fares after a family death. The airline had argued that the chatbot was a separate entity responsible for its own words, and the tribunal did not accept that.

It is wise to verify any names, numbers, quotes and citations that an AI gives you, particularly when it matters. The false answers often sound as sure and well written as the true ones, which is what makes them hard to catch. A model is a bit like a very well-read person who is always willing to answer, and who sometimes fills in a gap rather than say that they do not know. Builders are working to reduce this, by letting the model look things up in documents, by training it to admit uncertainty, and by giving it tools such as a calculator. The rate has fallen, but it has not been removed.

# The Turing test and ELIZA
@src Turing, Computing Machinery and Intelligence, Mind, 1950; Weizenbaum, CACM, 1966; Jones and Bergen, 2024
@conf mixed

In 1950 Alan Turing published a paper, Computing Machinery and Intelligence, that opened with the question of whether machines can think, and then set it aside as too vague to answer. He proposed instead an imitation game. In his first version, a questioner tries to tell a man from a woman by typing questions to each in another room. Then he asked what would happen if a machine took the part of one of them. If a person chatting by text cannot reliably tell the machine from the human, the machine could be said to think, or at least to deserve the question. He guessed that by about the year 2000 a machine would fool an average questioner about 30 percent of the time in five minutes of chat.

In 1966 Joseph Weizenbaum, at MIT, wrote ELIZA, a very simple program that rephrased what people typed. Its best-known script, DOCTOR, imitated a therapist of the kind that reflects your words back to you. If you typed that you were sad, it asked why you were sad. It worked by spotting keywords and filling in templates, and it understood nothing. Yet some users became convinced that it understood them, and Weizenbaum reported that his own secretary asked him to leave the room so that she could talk to it in private. This is now known as the ELIZA effect. Weizenbaum was troubled by it, and in his 1976 book he spent much of his career warning about the way people project minds onto machines.

Claims that a program has passed the Turing test have mostly been disputed. A chatbot posing as a 13-year-old Ukrainian boy fooled about a third of the judges in 2014, but many pointed out that its cover story excused its errors. Modern language models do much better, and in one 2024 study the judges took a leading model for the human about half the time in five-minute chats. The lesson still matters, because the test measures how easily we are fooled as much as it measures the machine. A program that talks like a person need not understand like one.

# Deep Blue, AlphaGo and AlphaFold
@src Campbell, 2002; Silver et al., Nature, 2016, 2017; Jumper et al., Nature, 2021; Nobel 2024
@conf solid

In May 1997 IBM's Deep Blue beat the world chess champion Garry Kasparov in a six-game match, by 3.5 points to 2.5, the first time a computer beat a reigning champion under tournament conditions. Kasparov had won an earlier match against a weaker version in 1996. Deep Blue worked mostly by brute force, searching about 200 million positions a second with rules written by chess experts. Kasparov suspected that humans had helped it, IBM declined a rematch and took the machine apart, and the questions are still argued over. But chess, with its limited choices, fell to speed and a good scoring formula.

The ancient game of Go was thought to be much harder, because there are so many possible moves. A 19 by 19 board has far more legal positions than there are atoms in the universe, and brute force does not work. AlphaGo, from Google DeepMind, used neural networks that learned to judge positions, first from human games and then by playing against itself millions of times. In March 2016 in Seoul it beat the top player Lee Sedol four games to one. In the second game it played a move that experts first took for a mistake, and later praised as creative. Lee won game four with a surprising move of his own. In 2017 AlphaGo Zero learned from scratch, with no human games, and beat the earlier version 100 games to nothing.

A protein's function depends on its three-dimensional shape, which comes from how a chain of amino acids folds, and working it out by experiment can take months or years. Biologists had tried to predict it from the sequence for 50 years, and a contest called CASP has scored the predictions since 1994. In 2020 DeepMind's AlphaFold matched experimental accuracy for many proteins, and its database now holds predicted shapes for more than 200 million of them. Demis Hassabis and John Jumper shared the 2024 Nobel Prize in Chemistry, with David Baker, for this work. The shapes it predicts are a start for biologists, not an end, since they do not by themselves tell how proteins interact or what a drug will do.

# Blockchain
@src Nakamoto, 2008; Cambridge Bitcoin Electricity Consumption Index; Ethereum Foundation, 2022
@conf mixed

A blockchain is a shared record, kept by many computers, in which new entries are linked to the earlier ones so that no one can quietly change history. Transactions are collected into blocks, and each block contains a fingerprint, a hash, of the block before it. If someone altered an old entry, its fingerprint would change, and that would break every block that came after it, so every copy would have to be rewritten at once. It works a bit like a ledger that everybody holds a copy of, so that any attempt to alter one copy would be noticed by the others.

It was invented for Bitcoin, which was described on October 31, 2008, by a person or group using the name Satoshi Nakamoto. Nobody knows who that is. The first block, in January 2009, carried a newspaper headline about a bank bailout, which is taken as a comment on the system that Bitcoin was meant to bypass. The problem it solved was how to stop someone from spending the same digital coin twice without a bank to keep the books. Computers around the world compete to add the next block, by solving a guessing puzzle, a method called proof of work, and the winner earns new coins. It takes about ten minutes per block, and it uses a great deal of electricity, with estimates in the range of a mid-sized country. In 2022 Ethereum, the second-largest network, switched to a method called proof of stake that cut its energy use by more than 99 percent.

Beyond digital currencies, few uses have proved better than an ordinary database, so its broader value is still debated. Supporters point to its resistance to tampering, and skeptics point to its cost in energy and complexity, and to the wild swings in the price of coins. Bitcoin went from about 69,000 dollars in 2021 to under 20,000 in 2022. A tamper-proof record only protects what was entered, and a false entry stays false forever. It is an interesting idea, and a good example of the need to ask whether a new technology really solves a problem.

# Quantum computing
@src Feynman, 1982; Shor, 1994; Arute et al., Nature, 2019; NIST, FIPS 203-205, 2024
@conf mixed

An ordinary computer stores each bit as a 0 or a 1. A quantum computer uses qubits, which can be in a blend of both states, called a superposition, and can be linked together by entanglement. In 1981 the physicist Richard Feynman suggested that the best way to simulate nature, which is quantum, might be with a computer that is itself quantum. It does not simply try every answer at once, which is a common myth. A good quantum program arranges things so that the wrong answers cancel each other out, and the right one is more likely when you measure. It does not simply run all programs faster. It is only useful for particular kinds of problems, such as simulating molecules or breaking certain codes.

In 1994 Peter Shor showed that a large enough quantum computer could factor huge numbers quickly, which would break the public-key encryption that protects much of the internet. Estimates of the machine needed vary, but they are in the range of a million or more good qubits, and today's machines have hundreds to about a thousand, and they are small and error-prone. The qubits are fragile, many designs must be cooled to near absolute zero, and the errors must be corrected by using many physical qubits to make each reliable one. In 2019 Google said that its 53-qubit chip did in 200 seconds a task that would take a supercomputer 10,000 years. IBM answered that a better classical method could do it in days, and later work narrowed the gap further.

Such a computer does not exist yet, but researchers are already developing encryption that would resist it, because secrets that are recorded now might be opened later. In 2024 the US standards body, NIST, published the first set of standards for it. Whether and when a useful quantum computer arrives is still uncertain, and it is wise to be skeptical of dramatic claims, both the hype about what it will do and the warnings that it is just around the corner.

# GPS
@src US Space Force; Ashby, Living Reviews in Relativity, 2003; White House statement, May 2000
@conf solid

The Global Positioning System works by satellites that broadcast signals with the exact time. Your phone listens to several of them and, from the tiny differences in arrival times, works out how far it is from each, by multiplying the delay by the speed of light. One distance puts you somewhere on a sphere around that satellite, and three spheres cross at just two points, one of which is out in space. To fix its position in three dimensions and to correct its own clock error, a phone needs signals from at least four satellites. The fourth matters because the clock in a phone is cheap, and an error of just one millionth of a second would put you 300 meters off. About 31 satellites circle at a height of about 20,200 kilometers, twice a day, so that you can usually see eight or more.

The system depends on very precise atomic clocks on the satellites, and on corrections for the effects of Einstein's relativity. Because gravity is weaker up there, the clocks run faster by about 45 millionths of a second a day, and because of the satellites' speed they run slower by about 7, a net gain of 38. Left uncorrected, the errors in position would grow by around 10 kilometers every day. The clocks are set to tick slightly slow before launch to allow for this, and it is a neat everyday proof that relativity is real.

It was first built for the military, with the first satellite launched in 1978. After a Soviet fighter shot down a Korean airliner that had strayed off course in 1983, President Reagan promised that it would be opened to civilians. Until May 2000 the public signal was deliberately blurred, to about 100 meters, and then it was switched to full accuracy. The system is run by the US Space Force and is free for anyone to use, and other countries have built their own, such as Russia's GLONASS, Europe's Galileo and China's BeiDou. Now it helps people to find their way, and it also times banking systems, cell towers and power grids, which is why jamming it is a concern.

# QR codes and the first barcode
@src Denso Wave; Smithsonian National Museum of American History; Woodland patent, 1952
@conf solid

The QR code was invented in 1994 by Masahiro Hara at the Japanese company Denso Wave, to track car parts in factories. The letters stand for quick response. A traditional barcode is read in one direction and holds a short string of numbers, but a QR code holds data in two directions, up to several thousand characters, and it can be read from any angle. The three large squares in the corners tell the scanner which way up it is. Built-in error correction, of the type used on compact discs, means that a code can still be read even if up to about 30 percent of it is damaged or covered, which is why a code with a logo in the middle still works. The company chose not to enforce its patent, so anyone can use the format freely, which helped it spread. It took off after phones got cameras, and especially in China, and then everywhere during the pandemic, when it replaced paper menus.

The first barcode was an older idea. In 1948 a graduate student, Bernard Silver, heard a grocery executive wish for a way to read product information at the checkout. His friend Norman Woodland worked on it, and is said to have drawn lines in the sand on a beach in Florida, extending the dots and dashes of Morse code into thin and thick lines. They patented it in 1952, and it needed lasers and cheap computers before it worked in practice. IBM's George Laurer designed the version that was chosen as the standard in 1973.

At 8:01 a.m. on June 26, 1974, at a Marsh supermarket in Troy, Ohio, a cashier scanned the first product with a barcode: a ten-pack of Wrigley's Juicy Fruit chewing gum. The pack is now in the Smithsonian's National Museum of American History. Barcodes were slow to catch on, but they went on to change how stores and warehouses track goods. Both inventions were made to solve plain, everyday business problems.

# Bluetooth and Wi-Fi: two names
@src Kardach, Bluetooth origin, 2001; Wi-Fi Alliance; Bengtsson, The Long Ships, 1941; CSIRO, 2012
@conf solid

The wireless technology Bluetooth is named for Harald Bluetooth Gormsson, a Danish king who ruled until about 985 and is said to have united Denmark and parts of Norway. In 1997 Jim Kardach, an engineer at Intel, who was working with colleagues from Ericsson and Nokia on a standard to connect different devices, suggested the name as a code name, after reading a historical novel about the Vikings, The Long Ships. The idea was that the technology would unite devices as the king had united his people. They meant to pick a better name later, but it stuck. The Bluetooth logo is a combination of the runic letters for H and B, his initials. The king's nickname is said to have come from a dead tooth that looked dark blue.

You might assume that Wi-Fi stands for wireless fidelity, but it does not. In 1999 the industry group that certifies the technology hired a branding agency, Interbrand, to come up with a catchy name for what was technically called IEEE 802.11. Wi-Fi was chosen because it sounded like hi-fi. The invented tagline wireless fidelity was used for a while, but it was never what the name meant. A key part of the underlying technology was worked out by Australian radio astronomers at the government research agency CSIRO, who patented it in the 1990s and, after long lawsuits, won hundreds of millions of dollars from the makers.

It is often said that the film star Hedy Lamarr invented Wi-Fi. She did patent, with the composer George Antheil in 1942, a way to hop between radio frequencies to stop a torpedo's signal from being jammed. That idea is an ancestor of the family of methods called spread spectrum, and Bluetooth does hop between frequencies, about 1,600 times a second, but Wi-Fi was not built from her patent. One name is old and historic, and the other is pure marketing, and both tell us that the names of technologies often say more about people than about engineering.

# Hick's law and Fitts's law
@src Hick, 1952; Fitts, 1954; Scheibehenne et al., Journal of Consumer Research, 2010
@conf solid

The more options you offer, the longer it takes a person to decide. In 1952 William Hick showed that, when someone must pick one of several equally likely choices, the time rises with the logarithm of the number of choices, so each doubling of the options adds a fixed amount of time and not twice as much. It is a reason to keep menus short, and to group options into categories. A screen with twenty buttons will slow down most users compared with one that shows a few and tucks the rest behind a clear label. The law is about quick reactions in simple tasks, so it is a rough guide for design and not a reason to remove every choice. Studies on choice overload, such as one with jam, in which shoppers bought far more from a table of six jams than from twenty-four, have been hard to repeat, and a large review in 2010 found that the average effect was close to zero.

The time it takes to reach a target depends on how far away it is and how big it is. Paul Fitts, an Air Force psychologist, described the rule in 1954, after measuring how quickly people could tap between two plates. The time grows with the distance and shrinks as the target gets bigger. It explains why buttons should be large, and why items at the edge or corner of a screen are easy to hit: the cursor cannot go past the edge, so you can just fling it there, and the target is in effect infinitely deep. It is the reason that the menu bar on a Mac sits at the top of the screen and not on the window, and why the start button on Windows was put in the corner.

The same law explains why tiny close buttons on pop-ups are frustrating, and why a thumb needs bigger targets than a mouse. Good design uses both of these two old findings, and most people never notice.

# Dark patterns
@src Brignull, darkpatterns.org, 2010; FTC v. Epic Games, 2022; EU Digital Services Act, 2022
@conf solid

A dark pattern is a design trick that pushes people into doing something they did not intend. The designer Harry Brignull coined the term in 2010 and started a website that collected examples. Among the common ones are the roach motel, where it is easy to sign up and very hard to leave, a sneaky extra that is added to your basket, an unsubscribe link hidden in tiny gray type, boxes that are already ticked to add extras to your order, and countdown timers that reset when they reach zero. Another is confirmshaming, where the button to decline reads something like No thanks, I don't like saving money.

Some regulators have begun to treat them as illegal. In 2022 the US Federal Trade Commission settled with Epic Games, the maker of Fortnite, for 245 million dollars in refunds to players who were tricked into purchases by confusing buttons, among other things. The FTC also sued Amazon in 2023 over how hard it was to cancel a Prime membership, and the case was later settled. The European Union's Digital Services Act, from 2022, bans the use of such tricks on online platforms. They work because most of us are busy and do not read everything, and so a company can count on a click that is made out of haste.

Once you know the patterns, you can spot them. Look for pre-ticked boxes, for a cancel button that is harder to find than the buy button, for a price that grows at the last step of checking out, and for messages that try to make you feel guilty if you say no. When something seems to be rushing you, it is a good sign to slow down. A fair design makes it as easy to say no as to say yes.

# Conway's law and technical debt
@src Conway, Datamation, 1968; Brooks, The Mythical Man-Month, 1975; Cunningham, OOPSLA, 1992
@conf solid

In 1968 the computer scientist Melvin Conway observed that organizations tend to produce systems that mirror their own communication structure. His example: if four groups work on a compiler, you will get a compiler with four passes. The name Conway's law came from Fred Brooks, who cited it in his book of 1975, The Mythical Man-Month. If departments in a company do not talk to each other, the software they build will not work smoothly together either, and a website often shows the company's org chart in its menus. To fix the software, you may have to fix the organization. Some teams use this on purpose, by arranging their groups in the shape of the system they want, a trick called the inverse Conway maneuver.

In 1992 the programmer Ward Cunningham used a financial metaphor to describe the cost of shortcuts in software. Writing a quick fix now is like taking out a loan: you get speed today, but you pay interest later, in the form of code that is harder to change. That can be a smart trade-off if you pay it back soon, by cleaning up the code. If you never do, the interest builds up until it is hard to make any progress, and every new feature takes longer than the last. Teams that reach that point may spend most of their time working around old decisions.

Cunningham has said that he did not mean writing poor code on purpose. He meant that when you first build something, you do not yet understand the problem, so what you write reflects your understanding at the time. As you learn, the code no longer matches what you know, and the debt is the gap between them. Paying it back means rewriting the code to match. The idea is useful beyond software, to any plan where a shortcut now buys speed at the price of trouble later, such as skipped repairs on a house.

# Premature optimization
@src Knuth, 1974

Donald Knuth wrote in 1974 that "premature optimization is the root of all evil," and it's become a famous warning to programmers. Making code fast before you know where the bottleneck is wastes time and often makes the code harder to read.

But the full quote is more balanced. He said that we should forget about small efficiencies 97 percent of the time, yet not pass up our opportunities in the critical 3 percent. The advice applies well beyond programming. Before you spend a lot of effort improving something, measure first, to find out which part is actually slow, or costly, or in the way. Often the real problem is somewhere other than where you thought.

# Rubber duck debugging
@src Hunt & Thomas, 1999

Programmers have a trick for finding bugs: explain your code, line by line, to a rubber duck on your desk. Saying the problem out loud forces you to state your assumptions, and often you notice the mistake in the middle of the explanation.

The practice was described in the 1999 book The Pragmatic Programmer, and a duck isn't required. A patient colleague or a pet also works. It's a small example of a larger truth. Explaining something to someone else, even a toy, makes you slow down and think clearly, and it shows you the gaps in your understanding. The same trick can help with writing, with decisions and with any puzzle that has you stuck.

# The Swiss cheese model and normal accidents
@src Reason, 1990; Perrow, 1984
@conf mixed

In 1990 the psychologist James Reason proposed picturing the defenses against accidents as slices of Swiss cheese, each with holes. A single hole doesn't lead to disaster, because the next slice blocks it. But sometimes the holes in several layers line up, and a hazard passes straight through. The lesson is to add more layers of defense, and to keep fixing the holes. It's used in aviation, medicine and many other fields.

After the Three Mile Island nuclear accident in 1979, the sociologist Charles Perrow argued in his 1984 book that in systems that are both very complex and tightly coupled, with no slack, some accidents are inevitable. Parts interact in ways that no one expected, and failures spread faster than anyone can respond. Not everyone agrees that this means accidents can't be reduced, but the idea has been very influential.

# Blameless postmortems
@src Beyer et al., Site Reliability Engineering (2016)

When something goes wrong, the natural reaction is to ask who was at fault. Engineering teams at companies such as Google and Etsy found that punishing people for mistakes made them hide problems, which made failures worse. Many now hold blameless postmortems, asking "how did our system allow this to happen?" instead of "whose fault was it?"

People report problems earlier, and the system gets safer. The idea is borrowed from aviation and medicine, where safety experts found that the people closest to a mistake are the best source of knowledge about how to prevent the next one. A blameless review doesn't mean that nobody is responsible. It means that the aim is to learn, and to fix the conditions that made the error easy to make.

# Lithium-ion batteries
@src Nobel Prize in Chemistry, 2019

The rechargeable batteries in phones, laptops and electric cars were developed over several decades. Stanley Whittingham made the first working lithium battery in the 1970s, John Goodenough doubled its voltage in 1980, and Akira Yoshino made a safe, practical version in 1985. Sony began selling them in 1991.

The three shared the 2019 Nobel Prize in Chemistry. Goodenough was 97 years old when he received it, the oldest person ever to win a Nobel Prize. Each of the three men solved a different part of the problem, and the result changed the way we live. Without light, powerful batteries, there would be no smartphones, and electric cars would be much less practical.

# The cost of solar power
@src IRENA, 2021

According to the International Renewable Energy Agency, the average cost of electricity from new utility-scale solar power fell by about 85 percent between 2010 and 2020. A mix of larger production, learning by doing and better manufacturing brought the cost down.

In many places, solar is now among the cheapest sources of new electricity, cheaper than building new coal or gas plants. A famous pattern, called a learning curve, shows that each time that the total amount of solar panels made doubles, the price falls by a fairly steady fraction. It's one of the most encouraging trends in the modern world, since cheap clean power helps both the planet and people's budgets.

# Apollo's computer
@src MIT Instrumentation Laboratory

The guidance computer that helped land astronauts on the Moon in 1969 had 2,048 words of erasable memory and 36,864 words of fixed memory, about 4 kilobytes of working memory in modern terms. It weighed about 32 kilograms. A modern phone has millions of times more memory.

It was reliable, and it famously handled a series of alarms during the Apollo 11 landing without crashing. The alarms were caused by extra data from a radar, which overloaded the computer, and its software was designed to drop less important tasks and keep the vital ones going. Margaret Hamilton led the team that wrote the software. It's an example of how careful design can do a great deal with very little.

# Stuxnet
@src Langner, 2011; Zetter, 2014

Stuxnet was a computer worm discovered in 2010 and designed to attack industrial equipment. It targeted centrifuges used to enrich uranium at an Iranian nuclear plant, making them spin out of control while showing normal readings to the operators.

It's widely believed to have been created by the United States and Israel, though neither has officially confirmed it. It was the first known digital weapon to cause physical damage. Its discovery showed that software can be used to break machines in the real world, and not only to steal data. Since then, protecting factories, power stations and other critical systems from such attacks has become a serious concern for governments and companies.
