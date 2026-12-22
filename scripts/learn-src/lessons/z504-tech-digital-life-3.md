@series tech
@conf mixed

# Why you cannot read a QR code before you scan it
@src FBI IC3 alert I-011822-PSA, January 18, 2022; Wikipedia, QR code
@conf solid

A QR code is a grid of black and white squares that holds a short piece of data, most often a web address. It looks the same whether the address leads to a restaurant menu or to a fake payment page, and nobody can read it by eye. That is the whole of the risk. On January 18, 2022, in alert number I-011822-PSA, the FBI warned that criminals were tampering with QR codes, both digital and printed, so that a victim scans what looks like a genuine code and lands on a site that asks for login and financial details.

The agency described several variations. A tampered code can send you to a fake sign-in page, or can carry malware meant to reach your phone. Another trick targets payments. A business hands customers a code that leads to its payment page, and a criminal replaces it with a different one, so that the money goes to the criminal. Stickers placed over real codes on parking meters have been reported in Austin, San Antonio and Boston.

The practice is sometimes called quishing, a blend of QR and phishing. It also appears in email. A code is a picture, so a message that carries one instead of a clickable link can slip past filters that read text and check web addresses. The scan then happens on a phone, often a personal one, outside a company's email defenses. A QR code is only data, and most of the codes you meet on menus, tickets and posters are exactly what they seem. The trouble comes after the scan, and most phones show the address before they open it. That preview is your chance to check.

Read the address from the right. The part that counts is the domain name, which sits just before the first single slash, and it is read from right to left. In a made-up address such as pay.parking-city.example.com, the owner is example.com, and the words to the left of it can be anything the owner chooses. The FBI notes that a malicious domain may be similar to the real one, with typos or a misplaced letter.

A few habits cover most of the risk. Look for a sticker over a printed code. For parking and payments, use the official app or type the address yourself. Do not enter a password or card number on a page you reached by scanning, unless you are sure of the domain. A menu should never ask for either.

# What a chip card does that a magnetic stripe could not
@src EMVCo specifications; Murdoch et al., Cambridge, 2010; Apple Pay security documentation
@conf solid

A magnetic stripe stores your card details as a fixed pattern. A thief's reader copies the pattern onto a blank card, and the copy works exactly like the original. A chip card is a tiny computer instead. The standard behind it, EMV, is named for Europay, Mastercard and Visa, the companies that created it in the mid-1990s, and it is now managed by a body called EMVCo. For each purchase, the chip uses a secret key that never leaves it to produce a cryptogram, a code that depends on the details of that transaction. One type, the authorization request cryptogram, works like a digital signature that the bank can check in real time. A recorded cryptogram is useless for another purchase, since the next one needs a different code.

The record backs this up. In France, where chip cards arrived in 1992, card fraud is reported to have fallen by more than 80 percent. In Britain, chip and PIN was trialed in Northampton from May 2003 and rolled out nationwide on February 14, 2006. In the United States, a liability shift took effect on October 1, 2015: when a counterfeit card was used in a store, the party that had not upgraded to chip technology, whether the merchant or the bank, became responsible for the loss. 

The system is strong, not perfect. On February 11, 2010, a Cambridge University team led by Steven Murdoch and Saar Drimer announced a flaw in which a device wired between a stolen card and the terminal made the terminal accept any four digits as the PIN. And chips protect only payments where the chip is present. When you type a card number into a website, no chip takes part, which is one reason that fraud shifted toward online purchases.

Contactless cards use the same chip with a short-range radio link, following the standard ISO/IEC 14443, so the card has to be within a few centimeters of the reader. A phone wallet goes a step further. Apple documents that when you add a card, the bank or card issuer creates a device-specific number, which is stored in a separate secure chip on the phone. It is never stored on Apple's servers, and each payment uses a dynamic security code unique to that transaction. The shop receives the device number and not your real card number.

In practice, a chip or a phone tap is safer than a swipe. For online shopping, a phone wallet or a virtual card number keeps the real number out of the shop's database.

# The location hidden inside a photo file
@src Exif standard, JEIDA, 1995; Wikipedia, Exif and John McAfee
@conf solid

A photo from a phone or camera holds more than pixels. Inside the file is a block of text called Exif data, short for Exchangeable image file format. It was first defined by the Japan Electronic Industries Development Association, with version 1.0 listed as October 1995. In a JPEG it lives in a segment limited to 64 kilobytes. It records the camera maker and model, the orientation, exposure settings, focal length, the date and time, a small preview image and copyright notes. If location is turned on for the camera, it also records GPS coordinates, which can pin down a spot closely.

In December 2012 the software entrepreneur John McAfee was on the run and giving interviews to journalists while hiding. The magazine Vice published a photograph of him with one of its reporters. The picture still carried the coordinates of where it was taken, and readers who looked at the file's data found that they pointed to a spot in Guatemala. He was arrested in Guatemala on December 5, 2012. McAfee later said that he had altered the data to show a false location, but whatever the truth about the file, the episode shows how a harmless-looking picture can give away where someone is.

What happens on the way out depends on the route. Some services remove location data from photos when you upload them, while others keep it. Email attachments, messaging apps and links to cloud folders may carry the original file with everything inside it, particularly if you send the full-size version. Phones let you turn location off for the camera app, and the share screen usually offers a setting to leave out location when you send a picture.

Metadata also has honest uses. Photographers read the settings to learn what worked. Software sorts a library by date. Journalists and investigators use it as a clue. But it is a clue and not proof, because anyone can edit or delete it. A missing location does not mean a photo was taken somewhere else, and a present one does not prove where it was taken.

Before posting a photo of your home, your child's school or a place you want to keep private, check the file's information panel, which most computers and phones can show. If it lists a location, remove it, or turn location off in the camera settings.

# Vague but exciting: the 1989 proposal for the web
@src Berners-Lee, Information Management: A Proposal, CERN, 1989; W3C archive; CERN announcement, 1993
@conf solid

In March 1989 a software engineer at CERN, the European particle physics laboratory near Geneva, handed in a document with a dull title, Information Management: A Proposal. Tim Berners-Lee submitted it on March 12, 1989. Its subject was keeping track of information about accelerators and experiments at CERN, where physicists and engineers came and went and knowledge was lost whenever someone left. His answer was a distributed hypertext system, in which documents on different computers link to one another. He called the idea Mesh at first, and chose the name World Wide Web in 1990, while writing the code.

His manager, Mike Sendall, is reported to have called the proposal vague, but exciting, and he let Berners-Lee go ahead. Hypertext itself was an old idea. What was new was joining it to the computer networks that already existed, with a simple way to name any document, a protocol for fetching it and a markup language for writing it. A new version of the proposal, written with Robert Cailliau, followed on November 12, 1990. By December of that year Berners-Lee had built the protocol called HTTP, the language HTML, the first browser and the first web server, running on a NeXT computer. A site describing the project was published on December 20, 1990. On August 6, 1991 he posted a summary to a newsgroup called alt.hypertext, which told the outside world about it.

The decision that made the web universal came on April 30, 1993, when CERN announced that the technology would be free to anyone and put the code into the public domain, with no fee and no royalties. Soon after, a browser called Mosaic, from the National Center for Supercomputing Applications in Illinois, gave it a graphical face. Its Unix version came out in January 1993, and versions for Windows and Mac followed later that year. Berners-Lee founded the World Wide Web Consortium at MIT in 1994 to keep the standards open.

A word of caution about the story. The web is not the internet. The networks underneath it were built by others, years earlier, and the browser that brought in the crowds was Mosaic. Berners-Lee supplied three pieces, the address format, HTTP and HTML, and the willingness to give them away.

The original proposal can still be read at the World Wide Web Consortium's site. Its date line says March 1989 and May 1990, because he resubmitted it in May 1990.

# How one security update stopped 8.5 million computers
@src CrowdStrike, Channel File 291 Incident Root Cause Analysis, Aug 6, 2024; Microsoft estimate
@conf solid

On July 19, 2024, at 04:09 UTC, the security company CrowdStrike sent out a content update, called Channel File 291, to computers running its Falcon sensor on Windows. The file was meant to help the sensor recognize a new kind of attack that abuses named pipes. When the sensor read it, Windows crashed. CrowdStrike pulled the update at 05:27 UTC, so machines that started up afterward were fine, but those that had already crashed were stuck, most in a loop of failing and restarting. Microsoft estimated that about 8.5 million Windows devices were affected, less than 1 percent of all Windows machines.

Why could a data file do that? Security software of this kind runs a driver inside the core of the operating system, the kernel, and loads it early in startup so that it can watch everything from the beginning. A mistake there takes down the whole computer. In its root cause analysis, published on August 6, CrowdStrike explained that a new type of detection template had been defined with 21 input fields, while the code that fed it supplied only 20 values. The mismatch got through testing, partly because the test versions and the first live ones used a wildcard in the 21st field. On July 19 two new template instances were released, and one of them used the 21st field for real. The sensor then tried to read a value beyond the end of its array, an out-of-bounds read, and crashed.

The repair was slow because it was manual. Some machines recovered after repeated restarts while connected to a network. Others needed a technician to start Safe Mode or the recovery environment and delete one file from a system folder, machine by machine, and where the disks were encrypted, to type in a 48-digit recovery key. Airlines, banks and hospitals were among those hit. Worldwide, 5,078 flights were canceled, about 4.6 percent of those scheduled that day. Delta alone canceled more than 7,000 over five days. The insurance analyst Parametrix estimated losses of nearly 5.4 billion dollars for the top 500 US companies by revenue, not counting Microsoft.

CrowdStrike committed to changes. Updates of this kind are to be released in stages, starting with a small test group and moving through wider rings, and customers get more control over when they are installed.

The wider lesson is about speed. When a trusted program with deep access updates itself everywhere at once, a small mistake spreads as fast as the update. Automatic updates remain the right default for most people, but if you use a company laptop with disk encryption, know where its recovery key is kept.

# Who can edit Wikipedia, and what keeps it in check
@src Wikipedia, About and Seigenthaler biography incident; Wikipedia, Vandalism on Wikipedia
@conf solid

Wikipedia began on January 15, 2001, and its central rule is unusual: nearly anyone with an internet connection can edit nearly any article, except pages that are protected to stop vandalism. It is written by volunteers, and the nonprofit Wikimedia Foundation hosts it but does not write the articles. The English edition now has more than 7 million of them.

Quality is controlled by process, not by credentials. Content must be verifiable from reliable published sources, must be written from a neutral point of view, and must not be original research. Personal opinion, libel and copyright violations are barred. Every edit is saved in the page's history, so any change can be compared with the earlier version and undone. Each article has a talk page where editors argue over wording. Experienced editors patrol recent changes, and software helps. ClueBot NG, created in 2010, uses machine learning and Bayesian statistics to spot vandalism. A 2013 study estimated that without ClueBot, vandalism would remain live in articles for twice as long.

The system has failed in notable ways. On May 26, 2005, an anonymous editor created a biography of the American journalist John Seigenthaler Sr. that falsely said he had been briefly suspected in the Kennedy assassinations. It stood for more than four months, until it was removed on October 5. Seigenthaler described the episode in USA Today on November 29, 2005, and on December 9 a man named Brian Chase admitted that he had posted it as a joke. That December, Wikipedia limited the creation of new articles to registered accounts, and the policy on biographies of living persons was started on December 17.

Readers can make good use of the design. Reliability varies by topic. A widely read article has many eyes on it, while an obscure one may have few. Look at the footnotes and follow the ones that matter, since the references are where the claims can be tested. Open the history and talk tabs to see whether an article is under dispute, and look for a protection notice. Treat the page as a guide to sources more than a source in itself.

The fair summary is that no one vouches for each edit at the moment it is made. What the system relies on is that mistakes are visible, traceable and usually corrected fast, which is a different promise from being right every time.

# Who can open your accounts after you die
@src Uniform Law Commission, RUFADAA, 2015; Google, Inactive Account Manager; Apple, Legacy Contact
@conf mixed

When a person dies, their house and bank balance move through a process that the law understands. Their email, photos, cloud files and social media pass through the terms of service they accepted, and many of those terms say the account cannot be transferred. Without planning, a family can be shut out of photographs and documents, or be unable to close accounts that keep charging.

The law has been catching up. In 2015 the Uniform Law Commission released the Revised Uniform Fiduciary Access to Digital Assets Act, known as RUFADAA, and as of 2021, 47 states had enacted it. It sets an order of priority. If you used a provider's own online tool to name someone, that choice counts first. If not, your will or other estate documents can grant access. Otherwise the provider's terms apply, and the provider may refuse. For the content of your messages the rule is strict, and a representative can reach it only if you consented, through an online tool or in a will. The details differ among states, so this is education and not legal advice.

The tools are already built in. Google's Inactive Account Manager lets you choose up to 10 people who will be notified, or receive some of your data, once your account has been inactive for a period that you set. Google judges activity from signals such as your sign-ins. Apple's Legacy Contact, which arrived with iOS 15.2, lets you name someone to inherit access. After your death that person needs the access key you made when choosing them, plus your death certificate. What they can see includes photos, messages, notes, files and device backups. What they cannot see includes movies, music, books and subscriptions you bought, and data stored in iCloud Keychain, which holds passwords, payment information and passkeys.

That last point matters for a general reason. The most valuable thing you hold may be a password manager, a phone passcode or the codes for two-factor authentication, and the built-in tools do not hand these over. Apple's, for one, leaves out iCloud Keychain. A phone passcode can also be the key to every code sent by text.

A short plan goes a long way. Turn on the legacy tools for the accounts that matter. Keep a list of what you have, including banks, insurers, subscriptions and photo storage. Tell a trusted person where the list is and how to open your password manager or its emergency access. Do not write passwords into a will itself, since wills often become public records during probate. And ask a lawyer who handles estates about the rules where you live.

# What bedtime screens did to sleep in two experiments
@src Chang et al., PNAS, 2015; Carter et al., JAMA Pediatrics, 2016; Duraccio et al., Sleep Health, 2021
@conf mixed

In 2015 Anne-Marie Chang and colleagues published a controlled test of a bedtime habit. Twelve healthy young adults lived in a sleep laboratory for 14 days. For five consecutive evenings each read on an iPad at full brightness for about four hours before a fixed 10 p.m. bedtime, and on another five evenings read a printed book, with the order randomized and the room kept very dim. After the iPad evenings, melatonin was suppressed by about 55 percent, while the book readers showed no suppression. The body clock's melatonin onset came about 90 minutes later. Participants took about 10 minutes longer to fall asleep, had less REM sleep, 109 minutes against 121, and felt sleepier the next morning.

The study was small and the exposure was heavy, four hours of a bright screen, which is a heavy dose. It showed a mechanism, that evening screen light delays the body clock, but not what a half hour of scrolling does. A bigger body of evidence is looser. A 2016 review in JAMA Pediatrics by Ben Carter and colleagues pooled 20 studies of 125,198 children, with an average age of 14.5. Bedtime use of a media device was associated with inadequate sleep, with an odds ratio of 2.17, and also with poorer sleep quality and daytime sleepiness. All the studies were cross-sectional, so they show a link and not a cause, since children who sleep badly may also pick up a phone in the night.

Then came a test of a popular fix. In 2021 Kristina Duraccio and colleagues randomly assigned 167 emerging adults to one of three conditions for seven nights: use an iPhone with Night Shift on during the hour before bed, use it with Night Shift off, or not use a phone. Across the whole group there were no significant differences. Among those who averaged more than 6.8 hours of sleep a night, an exploratory analysis found that the no-phone group slept best.

The three studies fit together modestly. Bright evening screens can push sleep later, a warmer screen color did not show a measurable benefit in that trial, and not using a phone in the last hour was the most promising condition. The studies cannot separate light from the pull of the content itself.

A simple test is available to anyone. For one week, put screens away an hour before bed and dim the lights, and see how long it takes you to fall asleep.

# How big is the link between screens and teen wellbeing?
@src Orben and Przybylski, Nat Hum Behav, 2019; Hunt et al., 2018; Allcott et al., AER, 2020
@conf contested

The worry is widely shared: that phones and social media are damaging teenagers' mental health. In 2019 Amy Orben and Andrew Przybylski tested it on three large datasets with a combined 355,358 participants. Big datasets contain many variables, and a researcher has many choices about which to use and how to combine them. That flexibility can make tiny effects look important and produce results that conflict. So the pair used specification curve analysis, which runs all the reasonable ways of defining the measures and then looks at the whole spread of results.

The association between digital technology use and adolescent well-being was negative but small. It explained at most 0.4 percent of the variation in well-being. The authors judged that effects this small were too small to justify a change in policy. The number needs careful reading. It describes an average across very different kinds of use and very different teenagers, and an average can hide a group for whom the effect is much larger. Researchers including Jean Twenge and Jonathan Haidt have argued that it does, and the question remains disputed. The data also came from questionnaires, and a link in either direction is possible, since unhappy teens might also turn to screens.

Experiments speak to cause. In 2018 Melissa Hunt and colleagues at the University of Pennsylvania studied 143 undergraduates. Half were randomly assigned to limit Facebook, Instagram and Snapchat to 10 minutes per platform per day for three weeks, and half used social media as usual. The limited group had significant reductions in loneliness and depression compared with the control group. Both groups became less anxious and less afraid of missing out, perhaps because simply paying attention to your own use helps.

A larger trial looked at quitting. Hunt Allcott, Luca Braghieri, Sarah Eichmeyer and Matthew Gentzkow, in a 2020 paper in the American Economic Review, randomly assigned users to deactivate Facebook for the four weeks before the 2018 US midterm election. Deactivation reduced online activity and increased time spent on things like socializing with family and friends. It lowered both factual knowledge of the news and political polarization, and it increased subjective well-being. So the trade was mixed: a gain in mood and a loss of news.

The sensible reading is that the question is not whether screens are good or bad but which use, for whom, and in place of what. You can run a version of these tests yourself. Change one habit for two weeks, record your mood each day, and keep what makes you feel better.

# Why a changed web address takes hours to arrive
@src IETF RFC 1912; RFC 8484, 2018; Wikipedia, Domain Name System and DNS over HTTPS
@conf solid

When you type a name such as example.com, your device asks a resolver, a server usually run by your internet provider or a public service, to find the numeric address. If the resolver does not already know, it asks other servers in turn, and then it remembers the answer. Each answer carries a time to live, or TTL, set by whoever manages the domain. It can range from a few seconds to several days or even weeks, and caches keep the record until it runs out.

That explains a familiar frustration. When a website moves to a new server, not everyone is switched at once. Until old answers expire, some visitors are sent to the old address and others to the new one. People call it propagation, but nothing spreads. Caches simply expire at different times. A document from 1996, RFC 1912, describes typical TTLs of one to five days. Careful administrators lower the TTL ahead of a planned move, at the cost of more traffic. Even the answer no such name is cached, which is why a brand-new address that you tested too early can look broken for a while.

Plain DNS also has a privacy problem. Classic queries travel as clear text over port 53, and the replies do too. The system has no confidentiality controls, so anyone on the path, such as the operator of the Wi-Fi network or your internet provider, can see which names you look up and can tamper with answers. The remedy is to wrap the query in encryption. DNS over HTTPS, defined in RFC 8484 in October 2018, sends it to the resolver inside an ordinary HTTPS connection. On February 25, 2020, Firefox began turning it on for all US users, using Cloudflare's resolver by default. Chrome added support in version 83 in 2020.

It helps to know what this does not do. Encrypted DNS moves the view of your lookups from your local network to the resolver you have chosen, so you must trust that operator instead. The network can still see the addresses your device connects to. And some schools and companies deliberately filter or block names at the resolver, so a device that bypasses it may sidestep their rules.

For everyday trouble, if a site fails for you but loads for others, a stale or blocked answer is one possible cause. Restarting the device or trying a different resolver often settles it. If you ever move your own domain, lower its TTL a day ahead.

