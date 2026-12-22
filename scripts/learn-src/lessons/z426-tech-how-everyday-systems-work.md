@series tech
@conf mixed

# How a barcode checks its own arithmetic
@src Wikipedia, Universal Product Code; check digit worked by hand and verified by computer
@conf solid

A UPC-A barcode has 12 digits, and each digit is drawn as a pattern 7 modules wide. Eighty-four modules carry the digits, and 11 more form the guard patterns at the start, middle and end, so the symbol is 95 modules across with a blank margin around it. The digits on the left half are drawn with odd parity and those on the right with even parity, which is how a scanner can tell which way up it is reading and decode the code in either direction.

The last digit carries no product information. It is a check digit, and it is computed from the other eleven. Add the digits in positions 1, 3, 5, 7, 9 and 11, multiply that sum by three, then add the digits in positions 2, 4, 6, 8 and 10. Take the remainder after dividing by 10 and subtract it from 10, using 0 if the remainder is 0. For 03600029145 the odd positions give 0, 6, 0, 2, 1 and 5, a sum of 14, and three times that is 42. The even positions give 3, 0, 0, 9 and 4, a sum of 16. The total is 58, the remainder is 8, and the check digit is 2, making 036000291452.

The scanner repeats the sum on every read. If the result does not match the last digit, it rejects the scan and tries again, which is why a smudged label produces a retry instead of the wrong product. The rule is not arbitrary. Because both weights, 1 and 3, share no factor with 10, changing any one digit changes the total by an amount that cannot be a multiple of 10. Trying every possible single-digit error in all 12 positions by computer turns up none that passes.

Swapping two neighboring digits is harder to catch. The total changes by twice the difference between the two digits, so the error goes unnoticed only when the digits differ by exactly 5, such as 0 and 5 or 3 and 8. Among swaps of two unequal digits, that is about one in nine. The rule catches every single slip and eight of every nine neighbor swaps, but not everything.

The system was designed by George Laurer at IBM's Research Triangle Park, with Norman Joseph Woodland as the planner, and the first item scanned was a 10-pack of Wrigley's Juicy Fruit at a Marsh supermarket in Troy, Ohio. The code identifies the product and does not hold a price, which the store's computer looks up. A check digit is a small tax on every number that buys the ability to notice when the number has been damaged.

# What happens between the hold and the charge
@src Wikipedia, authorization hold and interchange fee; Federal Reserve, Regulation II, 2011
@conf mixed

When you tap a card at a gas pump or a hotel desk, the merchant's terminal contacts its processor, which asks the bank that issued your card whether the account is valid and has enough available funds. If the answer is yes, the bank places a hold. Your available credit or balance drops at once, but no money has reached the merchant. With a 100-dollar limit and a 30-dollar purchase, the available credit falls to 70 immediately while the bill still shows nothing charged.

The charge comes later. At a time of its own choosing, the merchant submits its approved transactions in a batch, and that starts settlement. The purchase may not appear on your statement for one to two days, and it can take up to three days for the money to reach the merchant. If settlement never comes, the hold lapses. Debit-card holds fall away after one to eight business days depending on the bank, and credit-card holds can last as long as thirty days.

The merchant does not receive the full price either. An interchange fee, set by networks such as Visa and Mastercard, passes from the merchant's side to the issuing bank, usually as a flat amount plus a percentage. In the United States it has been quoted at about 2 percent of the sale on average. One published illustration of a 100-dollar credit card sale has the retailer receiving about 98 dollars, with about 1.75 going to the issuer, 18 cents to the network and 7 cents to the merchant's processor. Rates are higher for rewards cards and for online sales, where fraud risk is greater.

Debit cards are treated differently. The Dodd-Frank Act of 2010 required the Federal Reserve to make debit interchange fees reasonable and proportional to the issuer's costs, and in June 2011 its rule set an original maximum of 21 cents plus 0.05 percent of the sale, with 1 cent more allowed for issuers meeting fraud-prevention standards. Small issuers are exempt, and a 2023 proposal sought to lower the cap. On a 40-dollar debit purchase the original cap works out to 23 cents, or 24 with the fraud adjustment, against about 80 cents at a 2 percent credit rate.

The practical point is that a pending transaction is a promise to pay, not a payment, and the two steps are separate for good reasons. The limits are that the 2 percent figure is an average and the Federal Reserve's cap does not cover small issuers. A hold that looks like missing money is usually just the gap between approval and settlement.

# The file that listed every computer
@src Wikipedia, Domain Name System and Elizabeth Feinler; Wikipedia, root name server
@conf solid

In the early years of the ARPANET, one text file called HOSTS.TXT matched computer names to numerical addresses. The Stanford Research Institute kept it, at the Network Information Center directed by Elizabeth Feinler. To get a machine added, an administrator telephoned the center during business hours. Her group also created the WHOIS directory and helped establish the top-level naming convention that produced .com, .gov and .org.

A single hand-edited list is workable for dozens of machines and awkward for thousands. In 1983 Paul Mockapetris, working at the University of Southern California's Information Sciences Institute, designed the Domain Name System after Jon Postel asked him to find a compromise among five competing proposals. The specifications appeared as RFC 882 and RFC 883 in November 1983, and in November 1987 RFC 1034 and RFC 1035 superseded them.

The new design replaced one list with a tree. A name such as mail.example.com is read from right to left: the rightmost label, com, is the top-level domain, and above it sits the root. A resolver starts by asking a root server. The root does not give the answer but refers the resolver to the servers for the next level, so a query for a name ending in org is sent on to the org servers, and the process repeats until a server with authority gives the answer. Caching means the root servers see only a small share of all requests.

The first .com name, symbolics.com, was registered on March 15, 1985 by Symbolics, a computer firm in Massachusetts, and it is still registered. The root servers carry the names a to m, thirteen in all. That number was chosen because the original specification limited a UDP packet to 512 bytes, which limited how many server addresses could fit in one reply. Each of the thirteen is actually a service run from many machines using anycast routing, and 1,954 root instances were listed as of December 5, 2025.

The core idea is delegation: no one holds the whole list, and each zone answers only for its own part. That has a practical use. When a site will not load, it helps to separate two failures, a name that did not resolve and a machine that did not respond, because they are fixed in different places.

# Why a smudged QR code still scans
@src Wikipedia, QR code and Reed-Solomon error correction; Reed and Solomon, 1960
@conf solid

Masahiro Hara and his team at Denso Wave designed the QR code in 1994 to label automobile parts. Paper labels in a factory pick up oil and wear, and ordinary one-dimensional barcodes became unreadable. The three large squares in the corners use a black-white-black-white-black ratio of 1:1:3:1:1, which Hara's team found was the sequence least often seen in printed material, so a scanner rarely mistakes anything else for them.

The repair mechanism is the Reed-Solomon code, introduced in 1960 by Irving Reed and Gustave Solomon, then at MIT Lincoln Laboratory. The message is turned into symbols, extra check symbols are computed from it and added, and the decoder uses them to find and repair damage. With t check symbols, it can locate and correct up to half of t wrong symbols at unknown positions, or up to t symbols whose positions are already known to be missing. The same family of codes was used in the Voyager program and was built into the compact disc in 1982.

In a QR code the symbols are bytes. The side of the grid is 4 times the version number plus 17 modules, so version 1 is 21 by 21 and version 40 is 177 by 177. Version 1 at the lowest correction level holds 26 bytes, 19 for data and 7 for correction. Three of those seven are kept to detect errors and avoid false reads, leaving four to repair up to two wrong bytes, about 7.7 percent of the symbol. At the highest of the four levels, a code can in theory lose up to 30 percent of its bytes and still scan, which is what lets a logo sit in the middle of a code.

Larger codes divide the message into several blocks and interleave their bytes across the symbol, so a stain or tear damages only a little of each block instead of all of one. Damage to the corner squares is a different matter, because the error correction protects only the data and check area. The format information, which stores the correction level and the mask pattern, helps the scanner. The mask breaks up large blank or misleading areas of the grid.

The trade-off is built in. More check bytes mean either less room for the message or a bigger, denser code. Thirty percent is a ceiling, not a promise: whether a damaged code works depends on where the damage falls.

# Spam, counted word by word
@src Graham, A Plan for Spam, 2002; Graham, Better Bayesian Filtering, 2003
@conf solid

In August 2002 the software developer and essayist Paul Graham described a spam filter in an essay called "A Plan for Spam". Instead of a list of rules written by hand, it learned from examples. He collected about 4,000 spam messages and about 4,000 legitimate ones, then counted how often each word appeared in each pile. A word that turned up often in spam and rarely in real mail became a warning sign.

The numbers can be strong. One word, "click", appeared in 79.7 percent of his spam and in 1.2 percent of his legitimate mail. If spam and legitimate mail were equally common, a message containing it would be 0.797 divided by the sum of 0.797 and 0.012, about 98.5 percent likely to be spam. That is Bayes' rule applied to a single word. A real message has many words, so the filter took the 15 whose probabilities were farthest from a neutral 0.5 and combined them, treating any message above 0.9 as spam.

Graham tuned the filter to be cautious. Counts from legitimate mail were doubled, to bias it against false positives, since losing a real message costs far more than seeing a spam one. Word probabilities were held between .01 and .99, and a word never seen before got .4. On his own mail the filter missed fewer than 5 spams in 1,000 and produced no false positives.

In January 2003 he reported improvements in "Better Bayesian Filtering". He had added the message headers, kept exclamation points and case, and grown the vocabulary of tokens from about 23,000 to about 187,000. The filter caught 99.5 percent of spam with fewer than .03 percent false positives, against 92 percent and 1.16 percent for an earlier filter by Pantel and Lin trained on only 160 spam and 466 legitimate messages. From December 10, 2002 to January 10, 2003 it caught about 99.75 percent of roughly 1,750 spams, with four getting through.

Across about 7,740 legitimate emails it produced five false positives, a rate of .06 percent. The caution is that these are results from one person's mailbox. Words like perl and python, which signaled legitimate mail for a software developer, would mean nothing to most people, so a filter trained on your mail knows your normal. That is its strength and its limit.

# PageRank by hand on three pages
@src Brin and Page, The Anatomy of a Large-Scale Hypertextual Web Search Engine, 1998; worked by computer
@conf solid

Take a web of three pages. Page A links to B and C, B links to C, and C links back to A. PageRank gives each page a score from the links pointing at it, where a page splits its own score equally among the pages it links to. With the damping value of 0.85, the score of a page is 0.15 divided by 3, plus 0.85 times the scores passed to it. Start every page at one third and repeat.

After the first round A has 0.333, B has 0.192 and C has 0.475. After 10 rounds they are 0.389, 0.214 and 0.397, and by round 20 they stop changing in the fourth decimal place, at A 0.388, B 0.215 and C 0.397, which add up to 1. C ranks highest because it receives votes from both A and B. A is nearly level with it, because C, with a high score, sends everything to A.

Now change one link so that C points to B instead of A. B and C form a loop with no way out, a rank sink. With no damping at all, every round pushes score into the loop, and in the long run A ends with 0 while B and C hold 0.5 each, though A is a perfectly good page. With damping of 0.85, A keeps 0.05 and B and C hold 0.475 each. The standard setting means a surfer follows a link 85 percent of the time and jumps to a random page the other 15 percent, which keeps every page above a floor.

A detail in the 1998 paper is worth knowing. Its formula adds the constant 1 minus d, and it also says the scores sum to one. Both statements hold only if that constant is divided by the number of pages, as in the version used above. The difference is a uniform rescaling that does not change the order of the pages.

The paper described a prototype with at least 24 million pages and says PageRank for 26 million pages could be computed in a few hours on a medium-size workstation. It treated the score as one signal alongside the text of links and the closeness of search words. The hand example shows only the arithmetic idea: a page matters when pages that matter point to it, and damping stops that idea from pooling in a loop.

# How a video decides its own quality
@src Wikipedia, adaptive bitrate streaming; Huang et al., SIGCOMM 2014
@conf solid

Most video streamed over the web is not one file but many. The video is encoded several times at different bitrates, and each version is cut into segments a few seconds long. A manifest file lists them all. The player downloads one segment at a time and decides, segment by segment, which version to fetch next. It usually starts with the lowest quality. If the network delivers data faster than the segment's bitrate, it asks for a higher one, and if the network slows, it steps down.

The approach came together in the 2000s. Move Networks developed HTTP-based adaptive streaming between 2004 and 2006, and it drew wide attention in 2007 when ABC chose it for a new site. Microsoft released Smooth Streaming in April 2009, and Apple released HTTP Live Streaming in June 2009 with iOS 3.0 and the iPhone 3GS. MPEG published the first version of the DASH standard in April 2012. Using ordinary web servers meant a network of caches could carry video to millions of viewers.

How the player chooses is the hard part. The obvious method estimates the network's capacity from recent downloads, and a team at Stanford working with Netflix argued that this is hard, because capacity can vary widely over time and the on-off download pattern of a player can interact badly with competing TCP flows. In 2014 Te-Yuan Huang, Ramesh Johari, Nick McKeown, Matthew Trunnell and Mark Watson proposed choosing the rate from how full the playback buffer is instead of from a guess about bandwidth.

They tested the idea inside the Netflix player. Over the live tests in 2013, each involving more than half a million real users, the buffer-based approach cut the rate of rebuffering, the stalls where playback freezes, by 10-20 percent compared with Netflix's default algorithm of the time, while keeping a similar average video quality. The buffer here is a safety margin of already downloaded video, and watching it directly measures what viewers care about, running out.

Two limits are worth stating. The numbers compare one design against one company's earlier algorithm in 2013, and modern players use different methods. There is also no free quality: the system is always trading sharpness against the risk of a stall. When a picture is soft for a few seconds at the start and then sharpens, or dips instead of freezing, that is the trade being made in front of you.

# What salt did for Unix passwords in 1979
@src Morris and Thompson, Communications of the ACM, 1979; Wikipedia, Salt (cryptography)
@conf solid

In November 1979 Robert Morris and Ken Thompson published "Password Security: A Case History", describing how Unix stored passwords. The first scheme encrypted each user's password and kept only the result in the password file. At login the system encrypted what was typed and compared the two. The weakness was speed: a trial encryption took about 1.25 milliseconds on a PDP-11/70, and testing it against every user's entry in the file cost essentially nothing extra.

The authors showed what that meant by gathering 3,289 passwords from many users over time. Fifteen were one character long, 72 were two characters, 464 were three characters and 477 were four alphanumeric characters. Another 706 were five letters in a single case, and 605 were six lowercase letters. A further 492 appeared in dictionaries and name lists, so 2,831 of the 3,289, or 86 percent, fell into easily searched classes. A dictionary search alone, which took five minutes, produced about a third of the passwords.

The fixes included making encryption slower, by repeating the DES algorithm 25 times, and adding a salt. When a password was first entered, the program took a 12-bit random number from the real-time clock, appended it to the password, encrypted the result and stored both the salt and the result. Each password therefore had 4,096 possible stored forms, one of them picked more or less at random. The work of testing one guess against a large collection of stored passwords was multiplied by 4,096, and preparing an encrypted dictionary in advance became impractical.

The paper is candid about what salt does not do. It does not make finding any single password from scratch harder. It also had a side effect the authors noted: it became nearly impossible to tell whether one person had used the same password on two systems. A third idea changed an internal table of DES according to the salt, so that commercially available DES chips, which sped up guessing by three orders of magnitude, could not be used.

Twenty-four years later Philippe Oechslin described rainbow tables, a compact way to precompute many hashes, and long random salts are the standard answer to them. Twelve bits gives only 4,096 variants, and a common recommendation today is 16 bytes, or 128 bits, or more. What stays true is the logic: a good salt makes every password its own small problem instead of one big one.

# How six digits are made from the clock
@src RFC 4226, 2005; RFC 6238, 2011; test vector checked by computer
@conf solid

The six-digit code in an authenticator app comes from two inputs: a secret key that the app and the server both hold, and the time. The service gives you the secret when you set up the account, often as a QR code. After that, the app never needs the network. Both sides compute the same number from the same two inputs.

The method has two layers. RFC 4226, from December 2005, defines HOTP, which uses a counter. RFC 6238, from May 2011, replaced the counter with time. The time step is T, the number of 30-second periods since January 1, 1970, rounded down. The app computes an HMAC-SHA-1 of T using the secret, which yields 20 bytes. It then takes the low four bits of the last byte as an offset, reads four bytes starting there, clears the top bit to leave 31 bits, and keeps the last six digits.

The RFC publishes a test case. With the secret 12345678901234567890 at time 59 seconds, T is 1. The HMAC is 75a48a19d4cbe100644e8ac1397eea747a2d33ab. The last byte, ab, ends in the four bits for 11, so the four bytes starting at position 11 are c1 39 7e ea. Clearing the top bit gives 1,094,287,082. The last eight digits, 94287082, are the RFC's published value, and the last six, 287082, would be the code displayed. A computer check reproduced both.

Clocks are never perfectly aligned, so the server must allow some slack. RFC 6238 recommends allowing at most one time step for network delay, and says a validator can track drift by remembering how far off a device usually is. A window of two steps backward permits about 89 seconds of drift. A wider window helps users but gives an attacker more time. A random guess at a six-digit code succeeds one time in a million, which is why servers also limit the number of attempts.

The code proves you hold the secret in the last half minute. It does not prove that the page asking for it is genuine. A fake site can ask for the code and pass it to the real one within the same 30 seconds, so the code reduces risk without ending phishing.

# The film that costs a battery its capacity
@src Wikipedia, solid electrolyte interphase; Geotab, EV Battery Degradation Tool, 2019 fleet data
@conf mixed

The first time a lithium-ion cell is charged, the negative electrode drops below about 1 volt relative to lithium, and the liquid electrolyte decomposes on its surface. The leftover products form a thin film called the solid electrolyte interphase, a term Emanuel Peled coined in 1979. The film insulates against electrons but passes lithium ions, so it stops its own growth while the cell keeps working. Without it, the graphite would be damaged by the solvent.

The film has a price. Building it uses up lithium irreversibly, so a new cell loses some capacity in its first cycles. It also keeps growing slowly through the life of the cell, which is a major contributor to capacity fade and to rising internal resistance. Cell makers include a compound such as ethylene carbonate in the electrolyte to help form a protective film. Researchers describe the film as both essential and poorly understood.

A second path is lithium plating. If a cell is charged too fast or too cold, lithium metal deposits on the negative electrode instead of entering it. Many cells cannot be charged safely below 0 degrees Celsius for this reason, and the plated metal can grow dendrites that pierce the separator and short-circuit the cell. Charging at temperatures above 45 degrees Celsius also degrades performance.

Real fleets show the pattern. Geotab, a fleet data company, has analyzed thousands of electric vehicles and reported average capacity losses of roughly 2 percent per year, with a sharper drop in the first year or two before the rate levels out. In its published analyses, vehicles in hot climates declined faster and frequent DC fast charging sped the decline. At 2 percent a year, a 150-mile car would lose about 15 miles of range over five years.

The caveats are significant. The data came from fleet telematics, which may not match private owners. Even so, the mechanisms and the fleet numbers agree on the controllable factors, heat and fast charging. That makes a battery's decline less a mystery than a record of how it was used and where it was kept.

