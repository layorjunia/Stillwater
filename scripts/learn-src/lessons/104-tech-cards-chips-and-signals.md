@series tech
@conf solid

# The loom that read cards
@src Jacquard, patent of 1804; Babbage and Lovelace, 1830s to 1843; Hollerith, 1890
@conf solid

In 1804 the French weaver Joseph Marie Jacquard patented a loom that could weave complicated patterns by itself. Earlier inventors had already tried to automate the work. Basile Bouchon used a roll of punched paper in 1725, Jean-Baptiste Falcon used a chain of punched cards in 1728, and Jacques Vaucanson built a mechanism in about 1740. Jacquard combined these ideas into a machine that worked well enough to spread. Punched cards were laced together in a continuous chain, and each card stood for one row of the cloth. Where the card had a hole, a rod passed through and its hook rose and lifted its thread. Where the card was solid, the rod was pushed aside and the thread stayed down.

To weave a different pattern, the weaver only had to change the chain of cards. The loom stayed the same, and the pattern lived in the cards. A famous portrait of Jacquard, woven in silk in 1839, took 24,000 cards. It was a way to store instructions outside the machine, and that separation, a general mechanism and a changeable program, is the central idea of the computer.

The loom was not welcomed everywhere. In Lyon, the center of French silk weaving, many weavers saw it as a threat to their jobs, and Jacquard is said to have been threatened and his looms attacked. It spread nonetheless, because it made fine patterns cheaper. The English mathematician Charles Babbage knew the machines well and owned one of the woven portraits. In the 1830s he designed the Analytical Engine, a general-purpose calculating machine, to take its instructions from punched cards in the manner of the loom. In notes published in 1843, Ada Lovelace compared the engine to the loom, saying that it wove algebraic patterns as the loom wove flowers and leaves.

Cards then entered data processing. For the 1890 United States census, Herman Hollerith used punched cards and a tabulating machine to count the population, and his company was an ancestor of IBM. The 80-column card that IBM introduced in 1928 became a standard, and the width is often cited as the reason that many text screens defaulted to 80 characters. Punched cards remained in use in computing into the mid-1980s, and the first programs that most programmers ever wrote were stacks of them. The loom was not a computer, but it showed that a pattern can be written down as holes and read by a machine.

# The census that was counted by machine
@src Hollerith, U.S. patent 395,782, 1889; U.S. Census Bureau; IBM history
@conf solid

The Constitution requires a head count every ten years, and by the 1880s the work of tallying it had outgrown clerks with pencils. The 1880 census took about eight years to process, while the country kept growing through births and immigration. Every answer on every form had to be copied and counted by hand, and each new question added to the pile. Herman Hollerith, an engineer who had worked briefly at the Census Office, set out to mechanize the tally. He filed a patent titled "Art of Compiling Statistics" in September 1884, and it was granted in January 1889.

The idea was to turn each person into a card. A hole punched in a given position meant a particular fact, such as married or single, and the card measured 3.25 by 6.625 inches, with 12 rows and 24 columns of positions. To read it, the operator closed a press over a tray holding a small pool of mercury under each position. Spring-loaded wires came down on the card, and wherever there was a hole, a wire passed through and dipped into the mercury. That completed an electrical circuit, and an electromagnet pushed a counter dial forward by one. The tabulator had 40 dials, and relays let a counter respond to a combination of holes, such as a person who was both married and in a certain age group, which hand tallies could do only at great cost.

For the 1890 census Hollerith leased his machines to the government. One account counts some 100 million cards generated, with each card passing through the machines four times. The Census Bureau later said the job was finished months ahead of schedule and under budget, and in 1895 Commissioner Carroll Wright wrote that the 1890 work would be completed at least two years sooner than the 1880 count had been. Popular accounts give a range of figures for how long hand counting would have taken, and the Bureau changed other procedures too, so the exact saving from the machines alone is not known.

The business outlived the census. Hollerith chose to rent his machines and not sell them, so that his company could keep them running, and he formed the Tabulating Machine Company in 1896. In 1911 it was merged with three other firms into the Computing-Tabulating-Recording Company, which was renamed International Business Machines in 1924 under Thomas Watson. The lasting point is about data. Once facts are stored in a form that a machine can read, they can be counted, sorted and crossed in ways that no clerk could afford, and punched cards stayed a standard way to feed data to computers into the 1970s.

# Two inventors of the chip
@src Kilby, U.S. patent 3,138,743; Noyce, U.S. patent 2,981,877; Nobel Prize in Physics, 2000
@conf solid

Before 1958 an electronic circuit was built from separate parts, such as transistors, resistors and capacitors, soldered together one by one. The more parts a circuit needed, the more joints there were, and every joint was a place to fail. Engineers sometimes called this the tyranny of numbers. Jack Kilby, a newly hired engineer at Texas Instruments in Dallas, spent the summer of 1958 on the problem and arrived at an idea: if the parts could all be made from the same semiconductor material, they could sit on one piece. On September 12, 1958, he showed his bosses a sliver of germanium with parts formed in it and joined by fine gold wires. An oscilloscope attached to it traced a steady sine wave. He filed his patent application on February 6, 1959.

A few months later, at Fairchild Semiconductor in California, Robert Noyce had the same goal and a different method. His colleague Jean Hoerni had developed the planar process in early 1959, which covers the surface of a silicon wafer with a protective layer of oxide. Noyce saw that thin metal lines of aluminum could be laid over that oxide to connect the parts, with no hand-made wires at all. Because the whole circuit was formed at once, in one block, it could be turned out in large numbers. His patent was filed in July 1959 and issued in April 1961, years before Kilby's, which was not granted until June 1964 despite being filed first.

Who deserved the credit was argued in the patent office and the courts for years, and in 1966 the two companies agreed to license each other. History now credits both men. Kilby showed that the idea worked, and Noyce found the way to make it in volume. Noyce died in 1990, and Nobel prizes are not given after death, so when the 2000 prize in physics was awarded for the invention of the integrated circuit, it went to Kilby, who shared it with Zhores Alferov and Herbert Kroemer, who were honored for other semiconductor work.

Noyce and Gordon Moore left Fairchild in 1968 to found Intel. The first chips held a handful of parts, and a phone chip today holds billions, made by the same plan of forming everything together in one flat layer.

# A calculator and the first microprocessor
@src Intel 4004 data sheet, 1971; Faggin, Hoff, Mazor and Shima, IEEE Micro, 1996
@conf solid

In April 1969 the Japanese calculator maker Busicom asked the young company Intel to build the chips for a new printing calculator. Busicom's plan called for a set of custom chips, each made for one job inside the machine. Ted Hoff, an Intel engineer assigned to work with Busicom, saw a simpler way. If the chip were a small general-purpose processor, with instructions kept in memory and data stored in RAM, the same silicon could be told to do the calculator's work by a program. Stan Mazor, who joined Intel that September, helped answer Busicom's worries about the idea, and Masatoshi Shima, a Busicom engineer, took on the new architecture and helped write the calculator's routines.

The design needed someone to turn it into silicon. Federico Faggin, hired from Fairchild in April 1970, led that work. He used silicon-gate technology and clever circuit techniques to fit the processor onto a tiny chip. The result was a family of four chips, the 4001 read-only memory, the 4002 RAM, the 4003 shift register and the 4004 processor. The 4004 handled four bits at a time, held 2,300 transistors, was made with 10-micrometer features, and ran at a clock speed of about 740 kilohertz. Its first home was the Busicom 141-PF calculator.

Busicom had exclusive rights at first, but its business was weakening. In May 1971 Busicom agreed to let Intel sell the chip to others, on condition that it not be used in a competing calculator and that Intel repay 60,000 dollars of development costs. Faggin had argued that Intel should cut the price in exchange for the release. On November 15, 1971, Intel announced the family in a trade-paper advertisement headed "Announcing a new era of integrated electronics".

The 4004 is usually called the first commercial microprocessor, meaning the first complete processor on one chip sold on the open market. Other designs came earlier. Four-Phase Systems used its AL1 chip in a product in 1969, but it needed an external control unit, and the MP944 processor in the F-14 fighter jet, finished in 1970, stayed classified until 1998. So the word first depends on the definition. The main change was in method. One general chip plus software could replace many special chips, and a later Intel chip, the 8080, powered the Altair 8800 in 1975, the machine that helped start the personal computer.

# Three dots, from across the ocean
@src Marconi, December 12, 1901

On December 12, 1901, Guglielmo Marconi, a young Italian inventor, sat in a damp room on Signal Hill, a headland above the harbor of St. John's, Newfoundland. He had an earpiece of a telephone pressed to his ear, and he was waiting to hear three short clicks. About 3,400 kilometers away, on the coast of Cornwall in England, a powerful transmitter at Poldhu was sending the Morse code letter S, three dots, over and over at a set time each day. Marconi had planned to lift his receiving wire on a balloon, but the wind tore it away, so he and his assistant George Kemp used kites to raise an antenna to about 150 meters.

Marconi wrote that he heard the three dots, faint but clear, several times. There was no recording, and only he and Kemp had heard them. Many scientists doubted the claim. Radio waves were known to travel in straight lines, like light, and the Earth curves, so a signal sent from England should have gone off into space long before it reached America. Thomas Edison was among those who said the claim was unlikely.

Marconi proved the point the next year. In 1902 he took a receiver aboard a ship and recorded messages on paper tape at greater and greater distances. He found that at night the signals carried much farther than in the daytime. This hinted at the explanation, which was worked out afterward. High in the atmosphere is a layer of charged particles, the ionosphere, which bends radio waves back toward the ground, so that they can bounce between the sky and the Earth and travel far beyond the horizon. Its existence was proved in the 1920s.

The new technology soon showed what it could do. In April 1912, when the liner Titanic struck an iceberg, the wireless operator sent calls for help, and a ship that received them, the Carpathia, rescued about 700 people. Marconi shared the 1909 Nobel Prize in Physics with the German physicist Karl Ferdinand Braun. For the first time a message could travel faster than a ship, and a ship at sea was no longer out of reach.

# The song that nearly broke the MP3
@src Brandenburg and Fraunhofer, 1988 to 1993

In the late 1980s a young German engineer, Karlheinz Brandenburg, was working at the University of Erlangen on a problem that seemed to have no answer. A minute of music on a compact disc takes up about ten megabytes, which was far too much to send over a telephone line or to keep many songs on a computer. His idea was to throw away the parts of a sound that the ear cannot hear anyway. The ear has blind spots. A loud tone hides a quiet one at nearby pitches, and a sudden loud sound hides quieter sounds for a fraction of a second before and after it. The study of such effects is called psychoacoustics, and a coder that drops what is hidden can make the file much smaller without any change that a listener can detect.

To test the idea he needed music that would reveal flaws. One of the pieces he tried was Tom's Diner, a song by Suzanne Vega that is sung alone, with no instruments at all. A single human voice, plain and close, has nothing around it to mask a mistake, and in his early version the voice sounded distorted and strange. He listened to the song again and again, adjusting the method with colleagues at the Fraunhofer Institute, and also with Jim Johnston at AT&T Bell Labs, until the voice sounded like Vega's. The sounds that this kind of compression throws away from the song have since been collected: in 2015 the artist Ryan Maguire released a track, moDernisT, made only of what MP3 compression deletes from Tom's Diner.

The result was the third and most advanced layer of the MPEG-1 audio standard, which was published in 1993 as the international standard ISO/IEC 11172-3. Fraunhofer released the first software MP3 encoder in 1994, and in 1995 the files were given the name MP3. A typical file at 128 kilobits per second was about one eleventh the size of the same music on a disc, so that a song of three or four minutes came to about three or four megabytes. That was small enough to download over the slow connections of the day, and it began the age of music on computers, portable players and, later, streaming. Vega has been called the mother of the MP3, a title that she has taken with a sense of humor.

The patents on the format were held by Fraunhofer and other companies, and the Fraunhofer Institute ended its licensing program in 2017, when the last of them had expired.

# Printing in layers
@src Hull, U.S. Patent 4,575,330, 1986

In 1983 an engineer named Chuck Hull was working at a company in California that used ultraviolet light to harden coatings on tabletops. The coating was a liquid plastic that turned solid when the light hit it. Hull had an idea. If he aimed a beam of light at the surface of a bath of that liquid, it would harden only the spot that the light touched. He could harden a thin layer, lower it a hair into the bath, harden the next layer on top, and keep going until he had built up a solid object, one slice at a time. He tried it, and the first thing he made was a small black cup, in the shape of the eyewash cups used in laboratories. He called the method stereolithography.

The patent story is a curious one. A team in France, Alain Le Mehaute, Olivier de Witte and Jean Claude Andre, had filed a patent for the same idea three weeks earlier, in July 1984, and they gave it up because their employer did not see a business in it. Hull filed in August 1984, and his patent was issued on March 11, 1986. He founded the company 3D Systems that year, and its first machine went on sale in 1987. Early machines cost about 100,000 dollars and were used by car makers and others to make models of parts before they went into production. Hull also created the file format that the machines read, called STL, in which a shape is described as a mesh of small triangles. It is still the most common format for 3D printing.

Stereolithography was the first method to be sold commercially, and others followed. In 1988 Scott Crump invented fused deposition modeling, in which a nozzle melts a thread of plastic and lays it down in layers. His patents expired around 2009, and soon after that cheap desktop printers appeared, which is why a printer that makes plastic parts can now be bought for the price of a good laptop.

Printing in layers does something that is hard for traditional manufacturing. It can build shapes that could not be cast or cut, with hollow passages and curved channels inside. General Electric uses printed metal for the fuel nozzles of its LEAP jet engines, a part that used to be assembled from about twenty pieces and is now printed as one. Most custom hearing aid shells and many dental devices are printed too. A cup made in a laboratory in 1983 turned into a way of making things.

# The shot-down plane and your phone
@src Korean Air Lines Flight 007, 1983; Clinton, 2000

On September 1, 1983, Korean Air Lines Flight 007, a Boeing 747 from New York to Seoul by way of Anchorage, strayed far off its route and flew over Soviet territory. A Soviet fighter shot it down near the island of Sakhalin, and all 269 people on board were killed. A later investigation by the International Civil Aviation Organization concluded that the crew had probably set the autopilot to hold a compass heading and had not switched it to follow the planned route, so that the plane drifted farther from its course for hours without anyone noticing.

President Ronald Reagan announced afterward that the American satellite navigation system, the Global Positioning System, which was then being built for the military, would be made available for civilian use once it was complete, so that such a disaster would not be repeated. GPS works by timing. Each satellite carries an atomic clock and broadcasts its position and the exact time. A receiver measures how long the signals take to arrive from at least four satellites, and since the signals travel at the speed of light, it can calculate how far away each one is and fix a position. The system has to account for relativity. The satellites' clocks run faster than clocks on the ground by about 38 millionths of a second per day, and without correction the errors would build up by several miles a day.

There was a catch. The civilian signal was deliberately degraded, in a program called Selective Availability, so that it was accurate to only about a hundred yards, while the military signal was much sharper. On May 1, 2000, President Bill Clinton ordered that the degrading be stopped. Overnight, the accuracy of civilian receivers improved about tenfold, to about ten yards or better.

That change made it practical to put a GPS chip in a phone. Today the signal guides cars, phones, farm tractors that steer themselves, ships and airplanes. It also provides the exact time. Banks use it to stamp transactions, and mobile networks and power grids use it to keep their equipment in step. A tragedy produced a promise, and the promise turned into something that nearly everyone carries.

# The cloudy liquid that was almost thrown out
@src Kwolek, DuPont, 1965; Kwolek, Morgan et al., Macromolecules, 1977
@conf solid

In 1964 a chemist at DuPont's laboratory in Wilmington, Delaware, Stephanie Kwolek, was given a task. Her group wanted a new fiber for tires that would be both light and strong, partly in anticipation of a gasoline shortage, since lighter tires save fuel. She worked with polymers of a family called aromatic polyamides. In 1965 she dissolved one of them, poly-paraphenylene terephthalamide, in a solvent. The solution came out thin and cloudy, with a pearly look when stirred, and normally a mixture like that would be thrown out, since a good polymer solution was expected to be thick and clear.

Instead she asked a technician, Charles Smullen, who ran the spinneret, to spin it into fiber. A spinneret is a metal plate with tiny holes, through which a liquid is forced and then hardens into a thread. Smullen at first had to be talked into trying, and when he did, the thread did not break the way nylon would have. Tests showed that it was far stiffer and stronger than anything her team had made. The explanation was in the cloudiness. In solution, the long, stiff molecules lined up in parallel, forming a liquid crystal. When spun, they stayed aligned along the length of the fiber, and strong hydrogen bonds between neighboring chains held them together.

By weight the new fiber was about five times as strong as steel, with a tensile strength near 3,000 megapascals and a density of 1.44 times that of water. DuPont first called it Fiber B and gave it the name Kevlar in 1973, and it was in commercial use by the early 1970s, first as a replacement for steel cords in racing tires. Now it is found in body armor, helmets, ropes, cables and boat sails, and as reinforcement in composites.

The limits are real. The fiber is outstanding at resisting a pull, but it is weaker when crushed, and sunlight and moisture slowly degrade it, which is one reason that armor has a recommended life. The more useful point is about the odd result. The cloudy look was a clue to how the molecules were arranged, and the discovery came from asking what the strange sample was telling her and testing it, not from throwing it out.

# A gray brick that sold a hundred million
@src Nintendo; Gunpei Yokoi; Pajitnov, Tetris; Game Boy sales as reported by Nintendo
@conf solid

The Game Boy went on sale in Japan on April 21, 1989, in North America on July 31, 1989, and in Europe in September 1990. It was a gray plastic slab with a reflective screen of 160 by 144 pixels that showed four shades of green-gray, with no backlight and no color. It ran for up to 30 hours on four AA batteries. At the time it seemed to be behind its rivals. Atari's Lynx and Sega's Game Gear, which arrived soon after, had color screens, and they were reported to drain their batteries in a few hours.

The man behind it, Gunpei Yokoi, started at Nintendo in 1965 repairing the machines that made its playing cards, and became a toy and game designer. He had a rule that he called, in Japanese, kareta gijutsu no suihei shiko, usually translated as lateral thinking with withered technology. Withered meant mature: well understood, cheap, reliable and easy to build in large numbers. The point was to find a new use for it, not to chase the newest parts. His earlier Game & Watch machines of 1980 had done that with cheap LCDs and chips left over from the calculator business. The Game Boy applied the same rule to a handheld with swappable cartridges.

The game that came in the box mattered as much as the hardware. Tetris, written by a Soviet engineer, Alexey Pajitnov, in the mid-1980s, had reached Nintendo after Henk Rogers traveled to the Soviet Union in February 1989 and negotiated with the state agency that licensed Soviet software. It was packed in with the Game Boy in every region except Japan. Many people who had never owned a game machine bought one to play it. The Game Boy version of Tetris sold more than 35 million copies, and the Game Boy together with the Game Boy Color sold 118.69 million units, according to Nintendo's figures.

Yokoi left Nintendo in 1996 and died in a road accident in October 1997. His Virtual Boy of 1995 was a commercial failure, though Nintendo said his retirement the next year was a coincidence. What the Game Boy offers is a way of judging a product by where it is used, such as on a bus or a long car trip, and not by its specification sheet.

# The picture that taught computers to compress
@series people
@src Hooker, Playboy, Nov. 1972; USC Signal and Image Processing Institute, 1973; Sawchuk
@conf solid

In the summer of 1973, researchers at the Signal and Image Processing Institute at the University of Southern California were looking for a good picture to scan for their work on image processing. Alexander Sawchuk, then an assistant professor, recalls the date as June or July. Someone had a copy of the November 1972 issue of Playboy, and they used a Muirhead wirephoto scanner, with analog-to-digital converters, linked to a Hewlett-Packard minicomputer. To wrap the page around the scanner's drum they tore off the top third of the centerfold, and they limited the scan to the top 5.12 inches, which cut the photo off at the model's shoulders. The result was an image of 512 by 512 pixels.

The model was Lena Forsén, a young Swede, and the photograph was by Dwight Hooker. The crop turned out to be a very good test. It has a face, which people judge closely, along with fine detail in the feathers of a hat, smooth areas of skin and background, and shading and texture. A method of compression that was poor at any of these showed it right away. Because other labs took up the same file, results from different papers could be compared on the same picture, and it became the most widely used test image in the field for decades.

The lab used the image without a license. In July 1991 it appeared on the cover of the journal Optical Engineering, and this drew the attention of Playboy, which sent a notice about unauthorized use. In time the company chose to let it go, and Forsén was a guest at the 50th conference of the Society for Imaging Science and Technology in 1997.

Over time the objections grew. A 2017 editorial in the Journal of Modern Optics suggested other images, and in 2018 Nature Nanotechnology said that it would no longer consider papers that used it. SPIE, publisher of Optical Engineering, said that it strongly discouraged its use that year. The IEEE announced that from April 1, 2024, it would not allow it in its publications. The objections were that the picture comes from a nude centerfold and that using it in engineering papers can make women in the field feel unwelcome. Researchers who want a standard have other sets, such as the 24 Kodak photographs widely used in compression research. The episode also shows how a convenient choice can become a norm, and a single face is a narrow basis for judging a method.

