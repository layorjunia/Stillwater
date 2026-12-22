@series tech
@conf mixed

# The Dutch company that issued a fake Google certificate
@src Fox-IT, Black Tulip report, 2012; Wikipedia, DigiNotar; ITSec report released 2012
@conf solid

When your browser connects to a bank, it does not know the bank. It knows a list of organizations called certificate authorities, which it has been told to trust, and it accepts any site whose certificate one of them has signed. In July 2011, an attacker who had broken into DigiNotar, a Dutch certificate authority founded in 1998 by a notary and the national body of Dutch notaries, used that power. On 10 July the attacker issued a wildcard certificate that covered Google's addresses, and the padlock in a browser would have looked normal on a page that was not Google at all.

Whoever held that certificate could sit between a user and Google, read everything that passed, and the browser would show no warning. The fake was noticed on 28 August 2011, when certificate problems appeared for internet users in Iran and the certificate was posted publicly. Chrome caught it because of certificate pinning: Google had told the browser which authorities were allowed to vouch for its own sites, and DigiNotar was not one of them. Few other sites had that protection. Fox-IT, the Dutch firm hired to investigate, identified about 300,000 Iranian Gmail users as the main target. The final count of fraudulent certificates was at least 531, including ones for Yahoo, Mozilla, WordPress and the Tor Project.

DigiNotar had detected an intrusion on 19 July but did not tell the public. The company had been sold to VASCO Data Security International in January 2011. Browser makers removed DigiNotar from their trusted lists in late August and early September, the Dutch government took over its systems on 3 September, and the company was declared bankrupt on 20 September 2011. A report that the receiver tried to keep secret was ordered released in 2012, and it described a near total compromise of the company's systems.

The lesson is about how trust is built. Any one of the hundreds of authorities in a browser's list can vouch for any website, so the whole system is only as strong as its weakest member. A padlock means that the connection is encrypted to whoever holds a certificate that some trusted authority signed. It does not mean the site is honest, and it does not guarantee the authority did its job. Public logs of every certificate issued, called Certificate Transparency, were developed afterward so that a rogue certificate can be spotted by anyone, and browsers now expect them.

# The cameras that attacked the internet
@src Wikipedia, Mirai (malware) and 2016 Dyn cyberattack; US Department of Justice, December 2017 pleas
@conf solid

On 20 September 2016 the website of the security journalist Brian Krebs was hit by a flood of traffic that reached about 620 gigabits per second, one of the largest attacks reported up to that time. It did not come from powerful servers. It came from ordinary home equipment, mostly internet cameras, video recorders and routers, which had been taken over by a program called Mirai, from the Japanese word for future. A security research group, MalwareMustDie, had first spotted it in August 2016.

Mirai was not clever in how it got in. Each infected device scanned random internet addresses looking for others that answered on the telnet ports, 23 and 2323. When one answered, the program tried a built-in table of more than sixty factory default usernames and passwords, the kind printed in a manual and never changed. If a login worked, the new victim was reported to a collection server and began scanning too. Infected devices kept working, perhaps a little slowly, so owners rarely noticed. Rebooting cleared the infection, but unless the password was changed the device was usually taken over again within minutes. Mirai even hunted down and removed rival malware on the machines it captured.

The authors first used it against Minecraft servers and the companies that protected them. Then on 21 October 2016 a botnet running Mirai hit Dyn, a company that runs DNS, the service that turns names into addresses. Dyn said it was receiving malicious requests from tens of millions of addresses. GitHub, Twitter, Reddit, Netflix and Airbnb became unreachable for many people in Europe and North America, although their own servers were running fine. If a name cannot be looked up, nobody can find the site.

Paras Jha, Josiah White and Dalton Norman pleaded guilty in December 2017 to charges connected with Mirai and click-fraud botnets. By then the source code had been published online, weeks before the Dyn attack, and variants were spreading. Large attacks were built from devices whose makers shipped them with the same password, and whose owners never touched the setting. Changing the default password on a camera or router, and keeping it off the open internet, takes the device out of the pool that attackers draw on.

# A missing length check called Heartbleed
@src Wikipedia, Heartbleed; RFC 6520, 2012; Netcraft certificate survey, 2014
@conf solid

Secure connections can go quiet for long stretches, so in February 2012 a standard called RFC 6520 added a heartbeat to TLS, the protocol behind the padlock. One side sends a short message together with a number giving its length, and the other side echoes the same message back to show that the line is alive. One author of the standard, a doctoral student named Robin Seggelmann, wrote the matching code for OpenSSL, the free library used by a large share of the web. A core developer reviewed it, missed a flaw, and merged it on 31 December 2011. It shipped by default in OpenSSL 1.0.1 on 14 March 2012.

The flaw was a missing check. The software believed the length number in the request without comparing it to the size of the message actually sent. Send a request containing the four-letter word bird but claiming that it is 500 letters long, and the server replied with bird plus the next 496 characters that happened to sit in its memory. One request could pull up to 64 kibibytes. The attacker could not choose which memory, but could ask again and again, and the memory held passwords, session cookies and sometimes the server's private keys.

Neel Mehta of Google reported it to the OpenSSL team on 1 April 2014, and a Finnish firm, Codenomicon, found it independently within days. A fixed version appeared on 7 April, the day of public disclosure, and Codenomicon gave the bug its name and a bleeding heart logo. Around 17 percent of secure web servers, roughly half a million, were thought to be vulnerable. Fixing meant patching, then replacing certificates and keys, then asking users to change passwords. By 9 May 2014 only 43 percent of affected sites had reissued certificates, and 7 percent of those reused the same, possibly stolen, keys. The Canada Revenue Agency said that about 900 social insurance numbers were taken in a six-hour window on 8 April.

The deeper story was money. OpenSSL was kept going by a handful of volunteers, only one of them full time, and reports put its yearly donations near 2,000 dollars. A flaw had sat unnoticed for more than two years in software that much of the internet depended on. Open source makes code visible, but visible is not the same as examined.

# The half second that exposed a hidden backdoor
@src Freund, oss-security post, 29 March 2024; Wikipedia, XZ Utils backdoor; CISA advisory CVE-2024-3094
@conf solid

In March 2024 a Microsoft developer named Andres Freund was testing an unstable version of the Linux system Debian when he noticed small oddities. Logins over ssh, the tool for reaching servers remotely, used more processor time than they should, and a debugging tool called Valgrind reported errors. He measured it: starting the ssh server took about half a second on his older machine, against about one hundredth of a second when he changed a setting. He followed the delay into liblzma, part of a compression package called xz Utils, and on 29 March he told a security mailing list that the package had been backdoored.

The backdoor sat in versions 5.6.0 and 5.6.1. It was hidden inside two compressed binary files that looked like test data. A modified build script, which appeared only in the release downloads and not in the public source repository, unpacked them while the software was compiled. The result altered how the ssh server behaved, so that anyone holding one particular private key could run commands on the machine. It was given the identifier CVE-2024-3094 and the top severity score, 10.0. The versions had mostly reached test releases of Linux and not yet production systems.

The more unsettling part was how it got there. Starting in 2021 a user called Jia Tan contributed to the project, while other accounts pressed its original maintainer, Lasse Collin, a volunteer, to hand over work and help. Eventually Jia Tan gained maintainer rights. Those other accounts appear to have been invented. Nobody has been publicly identified. Some researchers suggested a state-backed group, but that is a guess. In April 2024 two open-source foundations warned that similar approaches had been made to JavaScript projects.

The security expert Alex Stamos judged that, had it gone unnoticed, it could have been among the most effective backdoors ever planted in software. The cryptography was never broken. The weak point was a tired, unpaid person who could be worn down. Discovery depended partly on luck, since one engineer cared about a delay of half a second. The takeaway is that software supply chains depend on people as much as code, and the volunteers who maintain small but critical pieces need support, review and backup.

# How Wi-Fi's first lock was picked in minutes
@src Fluhrer, Mantin and Shamir, 2001; Tews, Weinmann and Pyshkin, 2007; Wikipedia, Wired Equivalent Privacy
@conf solid

The first Wi-Fi security system was called Wired Equivalent Privacy, or WEP, and the name states its goal: to give a wireless link the privacy of a cable. It was part of the 1997 standard for wireless networks, and in September 1999 it was ratified as a Wi-Fi security standard. WEP scrambled each packet with RC4, a fast stream cipher. The key for each packet joined a secret that users typed in, 40 or 104 bits long, with a 24-bit number called the initialization vector, which was sent openly with every packet. Early keys were short partly because of United States export limits on cryptography.

A stream cipher is safe only if the same key stream is never used twice, and the 24-bit number gave only about 16.7 million possible values. On a busy network, repeats came quickly: there is a 50 percent chance of a repeat after about 5,000 packets. That was a flaw in the design, and then in August 2001 Scott Fluhrer, Itsik Mantin and Adi Shamir showed a worse one. Because of how RC4 mixes in a key, certain initialization vectors leak information about the secret. A person passively listening could recover the key once enough packets had been captured. Free software soon automated it.

The attacks only improved. In 2005 FBI agents demonstrated cracking a WEP network in three minutes with public tools. In 2007 Erik Tews, Andrei Pyshkin and Ralf-Philipp Weinmann recovered a 104-bit key with a 50 percent chance from only 40,000 captured packets, and the computing took about three seconds on a laptop-class processor of the time. Attackers could also send traffic that provoked replies, to collect packets faster.

The Wi-Fi Alliance announced in 2003 that WPA would replace WEP, and in 2004 the full 802.11i standard, known as WPA2, was ratified and the IEEE declared WEP deprecated. WEP lingered because old devices could not be upgraded. The lesson is that RC4 was not the whole problem. The way it was used, with a short counter in the open, was. A router today should use WPA2 or the newer WPA3, which arrived in 2018, with a long passphrase, and a router that offers only WEP is ready to be replaced.

# How a site can check your password without seeing it
@src Troy Hunt, Have I Been Pwned, 2013 and 2018; Ali, k-anonymity protocol, 2018; Wikipedia, Have I Been Pwned
@conf solid

Many passwords are already in the lists that attackers use, and a site can tell you which. Troy Hunt, an Australian security specialist, started Have I Been Pwned on 4 December 2013 with five breaches indexed, prompted by the theft of 153 million Adobe accounts in October that year. In August 2017 he released 306 million leaked passwords for searching. That raised an awkward question: to ask a stranger's website whether your password has leaked, you would have to type that password into it.

In February 2018 a British computer scientist, Junade Ali, devised a way around this, and Hunt put it into practice. Your own device turns the password into a hash with the SHA-1 function, which gives a fixed fingerprint of 40 hexadecimal characters. It sends only the first five characters. The server replies with every stored fingerprint that starts with those five, with the prefix removed, a list that usually runs to hundreds or a few thousand entries. Your device then looks for the rest of its fingerprint in that list. The server never learns which entry, if any, was yours, and it never sees the password. The idea is called k-anonymity: you hide among all the others who share your prefix.

Try it on a password that looks strong. P@ssw0rd meets many sites' rules, with a capital, a symbol and a number, and it appears in the breach data millions of times, because people who follow rules make the same swaps. An attacker who has the list simply tries it first. Complexity rules do not defeat a word list, and length and randomness do.

Several password managers and browsers now run this check, and Google's Password Checkup works on the same principle. There are limits. A hit means the password has shown up in a breach somewhere, not that your account was broken into, and no hit does not prove a password is safe. SHA-1 is used here only as a fingerprint for lookup, not to protect anything. The useful change is to give each account its own long random password from a password manager, so a leak in one place opens no other door.

# Why security keys stopped phishing at Google
@src Krebs on Security, July 2018; Thomas and Moscicki, Google Security Blog, 17 May 2019
@conf solid

In July 2018 Google told the journalist Brian Krebs that none of its more than 85,000 employees had been successfully phished on a work account since early 2017. That was when it began requiring everyone to log in with a physical security key, a small USB device, instead of a password plus a one-time code. A spokesperson said there had been no reported or confirmed account takeovers since the keys were introduced.

The trick is that the key checks who is asking. When you register a key with a website, it creates a new pair of cryptographic keys for that one site. At login, the site sends a challenge, and the key signs it along with the site's real address, then returns the signature. A convincing copy of the login page at a lookalike address cannot use that signature, because it was made for the wrong address. In fact the key has no registered credentials for the copy and so does not respond usefully. A six-digit code is different. Typed into a fake page, it can be passed on by the attacker in seconds. The standard, first called U2F and later folded into WebAuthn by the World Wide Web Consortium and the FIDO Alliance, makes the browser and the key do the checking that tired people skip.

Google published figures in May 2019 from studies of real account hijackings by Kurt Thomas and Angelika Moscicki. A text message code sent to a recovery phone blocked 100 percent of automated bots, 96 percent of bulk phishing attacks and 76 percent of targeted attacks. Prompts on a signed-in phone did better, with 100, 99 and 90 percent. Among users who relied only on security keys, none fell victim to targeted phishing during the study. Those are Google's own numbers about its own accounts, so the exact percentages may differ elsewhere, but the ranking of the methods is the useful part.

There are costs. Keys get lost, so a second key kept somewhere safe is needed. A key does not protect a device already infected with malware. Passkeys, now offered by many phones and browsers, use the same underlying standard. For email and money accounts, a key or passkey is the strongest practical choice.

# Why an email can claim to be from anyone
@src Postel, RFC 788, 1981; Wikipedia on SPF, DKIM and DMARC; Google blog, 2023 announcement
@conf solid

Email was designed like a postcard. The Simple Mail Transfer Protocol, described by Jon Postel in November 1981, lets the sending computer state whatever sender address it likes, and the receiving server has no way to check. In a network of a few trusted university machines that did not matter. Today it means anyone can write a message that appears to come from your bank, and nothing in the basic protocol will stop it.

Three add-ons, built up over about a decade, try to close the gap. SPF, the Sender Policy Framework, lets a domain owner publish in DNS a list of the servers allowed to send its mail. Meng Weng Wong merged two competing proposals into it in June 2003, and it became a standard in 2014 as RFC 7208. But SPF checks a hidden address used while the message is delivered, not the From line you see. DKIM, standardized as RFC 6376 in September 2011, has the sending server add a digital signature over parts of the message, and the matching public key sits in DNS, so a receiver can check that the content was not altered and that the domain approved it.

DMARC fills the remaining gap. A draft specification has been maintained since 30 January 2012, and it was published as an informational document in March 2015. It requires that the domain in the visible From line match the domain that passed SPF or DKIM. The domain owner also publishes a policy telling receivers to accept, quarantine or reject mail that fails, and asks for reports back. A bank that sets its policy to reject can prevent forged copies of its own domain from reaching inboxes. In 2024 Google began requiring bulk senders to authenticate their mail.

What the checks cannot do is judge honesty. A scammer can register a lookalike domain, set up SPF, DKIM and DMARC perfectly, and pass every test. Passing authentication shows only that the domain owner approved the sender, not that you are dealing with who you think. So read the actual domain after the at sign, letter by letter, because a swapped letter or an extra word is the most common disguise, and be cautious when a message hurries you.

# The cables on the ocean floor that carry the internet
@src Coates and Finn, Transatlantic Cable of 1866, 1979; Wikipedia, Submarine communications cable
@conf solid

Satellites get the attention, but by commonly cited estimates about 99 percent of data crossing oceans travels through cables lying on the seabed. The first transatlantic telegraph cable became operational on 16 August 1858, promoted by the American businessman Cyrus West Field. It worked for roughly a month. One engineer, E. O. W. Whitehouse, insisted that enough voltage would drive any cable, while William Thomson, later Lord Kelvin, argued from his law of squares that signals would be smeared and a larger cable was needed. The cable was eventually overloaded and short-circuited into the sea. Success came in 1866 with the giant steamship Great Eastern, which also laid the 1865 attempt, and the insulation of choice was gutta-percha, a natural latex from a tree of Southeast Asia.

Voice came later. TAT-1, the first transatlantic telephone cable, was opened on 25 September 1956 and carried 36 calls at a time. The first fiber-optic transatlantic cable, TAT-8, began working in 1988. Inside modern cables, lasers send pulses of light through strands of glass, and amplifiers using erbium-doped fiber, spaced more than 100 kilometers apart, boost them along the way. A new long cable typically costs several hundred million dollars to build.

Distance matters because light moves in glass about a third slower than in empty space. A signal must also follow the cable, which is longer than a straight line. The fastest connections across the Atlantic have round-trip times under 60 milliseconds, and no clever software can shave much from that. That delay is part of why a video call to another continent has a slight lag.

Cables break, and mostly because of us. Fishing vessels are the leading cause of accidental damage, and anchors, earthquakes and even shark bites have also done it. The average fault rate in the Atlantic and Caribbean was 3.7 per 1,000 kilometers per year from 1959 to 1979, and burying cables from 1980 cut it to 0.44 per 1,000 kilometers per year after 1985. Repair ships hook the cable with grapnels, haul it up and splice it. So much of the cloud is not in the sky. It is a set of slender cables running along the bottom of the ocean.

# How a phone call follows you from tower to tower
@src Wikipedia, Cellular network, Mobile Telephone Service, Advanced Mobile Phone System, Handover
@conf solid

The first Bell System mobile phone service started in St. Louis on 17 June 1946. The equipment weighed about 80 pounds, and at first there were only 3 channels for the whole metropolitan area, later increased to as many as 32 across three bands. The reason was physics. One powerful transmitter on a tall tower reaches a large area, but every call within that area needs its own frequency, so a handful of simultaneous calls filled the system.

On 11 December 1947 a Bell Labs engineer, Douglas H. Ring, wrote an internal memo that proposed a different design. Divide the territory into many small cells, each with a low-power transmitter, so that the same frequency can be used again in another cell far enough away not to interfere. Neighbors in the pattern use different frequencies, and cells are usually drawn as hexagons, with groups of three, four, seven or more frequency sets repeated across the map. Capacity grows with the number of cells rather than being fixed by the spectrum. Amos Joel of Bell Labs developed the switching that could move a call to the nearest tower with a free channel.

The idea waited decades for electronics and regulators. Bell tested an early system in Chicago in 1978 with about 100 units, and Nippon Telegraph and Telephone started the first commercial cellular network in Tokyo in 1979. In the Americas the Advanced Mobile Phone System was introduced on 13 October 1983. Martin Cooper had made the first call from a handheld in 1973.

The part you experience is the handoff, or handover. As you drive, your phone and the network measure signal strength from nearby towers, and when another is better the call is moved to a new channel on it in a moment, without you doing anything. Older systems did a hard handover, breaking the old connection before making the new one. Systems built on CDMA could keep a phone connected to two towers briefly, a soft handover. Handoffs also happen when a cell is full or interference is high. Dropped calls cluster at cell edges and in dead spots, which explains why the same road can have good service in one place and none a mile later.

