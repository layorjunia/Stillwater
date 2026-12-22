@series tech
@conf mixed

# How a password meter guesses like an attacker
@src Wheeler, zxcvbn, USENIX Security Symposium, 2016; Dropbox zxcvbn documentation
@conf solid

Many sign-up pages judge a password by counting character types: one capital, one digit, one symbol. In a 2016 paper at the USENIX Security Symposium, Daniel Wheeler, an engineer at Dropbox, argued that this approach, which he called LUDS for lower case, upper case, digits and symbols, is both burdensome and ineffective. His alternative, a program called zxcvbn, named after the bottom row of a keyboard, counts nothing. It asks how an attacker would go about guessing the password and estimates how many guesses that would take.

To do this it looks for patterns. It checks a list of about 30,000 common passwords, common first and last names taken from US census data, and English words drawn from Wikipedia and from television and movie scripts. It also recognizes the usual letter swaps such as 0 for o, runs of keys along a keyboard row, dates, repeated characters like aaa, and sequences like abcd. It then finds the cheapest way to build the password out of those pieces and counts the guesses that route would need. A string such as P@ssw0rd1! passes every composition rule, yet it is a common word with predictable swaps and a digit and symbol tacked on the end, so the program rates it as very weak.

The estimate is turned into a score from 0 to 4. Fewer than a thousand guesses scores 0, fewer than a million scores 1, fewer than 100 million scores 2, fewer than 10 billion scores 3, and anything above that scores 4. Wheeler tested the method on leaked passwords, comparing its estimates with the best of four modern guessing attacks, and reported that it was accurate and conservative at low guess counts. That suits it to warning people about online attacks, where a site can lock an account after a few tries. It needs only about 1.5 megabytes of compressed data and runs in milliseconds, so it fits inside a web page or a phone app.

There are limits. It gives an estimate, not a measurement, and its accuracy was shown at the lower guess counts that matter for online attacks. If a company's database of password hashes is stolen, the attacker can guess offline, much faster and with no lockout, and a meter can only know the patterns it was built with.

The practical lesson is to trust a meter that explains itself over a rule list that does not. If a checker flags a keyboard run or a dictionary word, it has found what a guesser would find. Length and unrelated words raise the estimate, and a random string from a password manager earns the top score because there is no pattern to discover.

# Why a password manager cannot read your passwords
@src LastPass incident notice, Aug and Dec 2022; OWASP Password Storage Cheat Sheet
@conf solid

A password manager keeps your logins in a vault, which is a file encrypted with a key that is made from your master password. The key is not stored anywhere. It is recomputed on your device each time you unlock, using a deliberately slow function such as PBKDF2, which repeats a calculation many thousands of times so that every guess costs an attacker real time. The company stores only the scrambled vault. That design is called zero knowledge, and LastPass describes its own version in plain terms: the master password is never known to the company, and encryption and decryption happen only on the local client.

The design was tested in 2022. LastPass disclosed an intrusion on August 25, 2022, and on December 22, 2022 reported that the attacker had used information obtained in the August intrusion to reach a cloud storage environment and copy a backup of customer vault data. The copied vaults held a mix of unencrypted and encrypted fields. Website addresses were not encrypted. Usernames, passwords, secure notes and form data were encrypted with 256-bit AES. The company said its default setting made the key derivation repeat 100,100 times, and that master passwords had required at least twelve characters since 2018.

What that means for a stolen vault is a race between the attacker's guessing and the strength of the master password. With a long, unique master passphrase, the stolen file is a very expensive puzzle. With a short or reused one, it can be guessed offline, where nobody can lock the attacker out. The security guidance group OWASP now recommends 600,000 repetitions for PBKDF2 with SHA-256, and prefers a newer function called Argon2id, set to use about 19 megabytes of memory so that guessing machines cannot run cheaply in bulk. The count in a given vault depends on when the account was made and on what the settings were then.

Managers also give a protection that has nothing to do with encryption. Most fill a login only when the site's address matches the saved entry, so a lookalike page gets nothing, while a person looking at it might be fooled. And because the manager makes a different random password for every site, one breached site cannot be used to open another, which is the most common way stolen passwords are abused.

No tool is free of risk. A manager concentrates your secrets in one place, and the 2022 episode showed that unencrypted details such as which sites you use can leak. The reasonable conclusion is to choose a long master passphrase that you use nowhere else, switch on a second factor for the vault, and keep the manager updated. The alternative, reusing memorable passwords, is the larger danger.

# When your phone number is moved to a stranger's SIM
@src FBI IC3 PSA, 2022 and annual reports; NIST SP 800-63B, 2017
@conf solid

A SIM swap, also called a port-out scam, begins with a phone call or a store visit rather than with any hacking. The criminal collects a few facts about a victim, from data breaches, phishing or public records, and then pretends to be that person at the mobile carrier, asking for the phone number to be moved to a SIM card the criminal holds. Some attackers have bribed carrier employees instead. Once the transfer works, the victim's phone loses service, and calls and text messages go to the attacker, including the one-time codes that banks and email services send by text.

The numbers are small but costly. The FBI's Internet Crime Complaint Center reported about 1,600 SIM swap complaints in 2021, with losses of about 68 million dollars, compared with about 12 million dollars for 2018 through 2020 combined. Complaints peaked at 2,026 in 2022 and were reported as 1,075 in 2023 and 982 in 2024. One much-reported case is that of the investor Michael Terpin, who has alleged in court that in 2018 attackers took over his number and drained cryptocurrency worth about 23.8 million dollars. Microsoft's 2024 report counted SIM swapping as under one-third of one percent of identity attacks, a reminder that most account takeovers still come from stolen or guessed passwords.

The risk is the reason that the US standards agency NIST, in its 2017 guideline SP 800-63B, labeled codes sent by text or voice call as a restricted authenticator. An organization may use them only after accepting the risk, must offer at least one alternative, and should consider warning signs such as a recent SIM change or number porting before sending a code. The guideline treats the phone network as a weak link, since the code travels through a system that was built to reach a number and not to prove who holds it.

There are better options for the accounts that matter most, such as your email, bank and password manager. An authenticator app generates codes on the device itself, and does not depend on the phone number. A physical security key is stronger still, since it will not answer a fake site. Many carriers let you add a PIN or a lock that blocks a number transfer, and it is worth asking yours.

Two habits help more than any tool. Do not let a text message be the only way to recover your email account, because email resets every other password. And if your phone suddenly shows no service for no reason, treat that as an emergency and call the carrier from another phone.

# What a phishing test can and cannot teach
@src Verizon DBIR 2024; Lain, Kostiainen and Capkun, IEEE S&P, 2022; Ho et al., IEEE S&P, 2025
@conf mixed

Each year Verizon publishes its Data Breach Investigations Report, drawn from incident data supplied by many organizations. In the 2024 edition, which analyzed 30,458 security incidents and 10,626 confirmed breaches from 2023, 68 percent of the breaches involved what the report calls a non-malicious human element: a person making an error or falling for a social engineering attack. The figure is easy to misread. It does not say that people are the cause of 68 percent of breaches, only that a person's action was part of the chain. The 2025 report, covering 12,195 breaches, listed credential abuse at 22 percent and exploited software vulnerabilities at 20 percent as the two most common ways in.

Many companies respond by sending staff fake phishing emails and giving training to whoever clicks. Two large studies have tested whether this works. In a study at a company with more than 14,000 employees over 15 months, researchers Daniele Lain, Kari Kostiainen and Srdjan Capkun reported that the training given right after a mistake did not make employees more resilient, and could even make them more susceptible. A 2025 study by Grant Ho, Stefan Savage, Geoffrey Voelker and colleagues was an eight-month randomized experiment with ten simulated campaigns sent to over 19,500 employees of a large healthcare organization. It found no significant link between having completed annual security training and failing a simulation, and only an extremely small difference in failure rates between trained and untrained people. Most users spent little time with the training material at all.

The DBIR adds one more number. In simulations, 20 percent of users identified and reported the phishing email, and 11 percent of those who clicked also reported it. Reporting turns out to be useful, since one report can let the security team pull the message from every other inbox.

There are limits to all of this. A simulation is not a real attack, each study comes from a single organization, and the second one was a healthcare system, which may differ from other workplaces. What the results do suggest is that blaming individuals is a poor plan. Stronger defenses are those that do not depend on anyone spotting a fake, such as security keys that refuse to work on the wrong site.

For your own use, the practical habit is to treat any unexpected request for a login, a payment or a code as unverified until you confirm it another way, by going to the real site or calling a number you already have. And if you do click, say so quickly. Fast reporting helps the people who can limit the damage.

# How a cookie remembers you, and who else reads it
@src Netscape cookie specification, 1994; IETF RFC 6265, 2011; Google Privacy Sandbox timeline
@conf solid

The web was built so that each request is a fresh start: a server answers a page request and keeps no memory of who asked. A cookie is the fix. It is a small piece of text that a site asks your browser to store and send back with later requests, so the site can recognize you. In June 1994 Lou Montulli, an engineer at Netscape, had the idea while the company was building an online store for MCI. MCI did not want its servers to hold partial orders, so the state of the shopping cart was kept on the customer's computer. The first browser to carry cookies was a Netscape beta released on October 13, 1994, and the rules were written down in RFC 6265 in April 2011.

Cookies are not all alike. A first-party cookie comes from the site in your address bar and keeps you logged in or keeps your cart. A third-party cookie comes from another domain embedded in the page, most often an advertising or analytics company. If the same ad company is embedded in thousands of sites, its cookie arrives with every visit, and it can assemble a list of the pages you saw. An early standard, RFC 2109 in 1997, said third-party cookies should be off by default, but Netscape and Internet Explorer did not follow it.

Over time browsers took matters into their own hands. By 2020 Safari, Firefox and Brave blocked third-party cookies by default. Chrome announced a plan to phase them out, postponed it several times, said in July 2024 that it would let users choose instead, and on April 22, 2025 dropped the plan and said it would not add a separate prompt. The law moved too. A 2002 European directive set rules for cookies, and a 2009 amendment required consent before they are stored, which is why consent banners exist.

Two points keep this from being a simple story. Blocking cookies does not end tracking, because sites can follow you through logins and through the details of your browser. And cookies have useful jobs: deleting them all will sign you out of everything.

For everyday use, the setting worth finding is the one that blocks third-party cookies, which cuts cross-site tracking at little cost. It is also worth knowing that a consent banner is a legal step and not a technical one. Declining the optional categories is usually an option, though some banners make it harder to find.

# Tracking a browser with no cookie at all
@src Eckersley, How Unique Is Your Web Browser, EFF, 2010; Gomez-Boix et al., 2018; Mowery and Shacham, 2012
@conf mixed

In 2010 Peter Eckersley of the Electronic Frontier Foundation ran an experiment called Panopticlick. Visitors to the site had their browser details recorded, including the version, the list of installed fonts and plug-ins, the screen size and the time zone. Of 470,161 browsers collected, 83.6 percent had a combination of details that no other visitor shared, and the details carried at least 18.1 bits of identifying information. The result showed that a browser can be recognized without leaving any file on the machine. The technique is called fingerprinting, and the fingerprint is usually a short code made by hashing the details together.

Later work found more ways to read a device. In 2012 Keaton Mowery and Hovav Shacham showed that drawing hidden text and shapes on a web page's canvas element gives slightly different pixels on different combinations of graphics hardware, drivers and fonts. A 2014 crawl found canvas fingerprinting scripts on 5.5 percent of the popular sites it visited, most of them supplied by one sharing-widget company. A 2016 study using a site called AmIUnique reported that 89.4 percent of its fingerprints were unique.

The picture then softened. A 2018 study by Alejandro Gomez-Boix and colleagues, using data from an ordinary high-traffic website instead of volunteers who had come to test their privacy, found that 33.6 percent of desktop and mobile fingerprints were unique overall, and that on phones only 18.5 percent were. Phones look more alike, likely because their software reveals fewer details. So the headline numbers depend on who is measured: privacy-minded volunteers, who tend to have unusual setups, stand out far more than the general public.

Fingerprints also drift. A browser update or a new font changes the code, so trackers tie the old and new ones together by looking for the nearest match. This is why fingerprinting is better at following people for weeks than for years, and why it is used for fraud detection as well as advertising.

The defense is not secrecy but sameness. The Tor Browser makes all its users report the same window size and disables features such as canvas reading. Safari began presenting simplified system information in 2018, and Brave adds random noise to canvas output, although noise can make a person more distinctive. There is no complete fix without breaking pages, but running a current mainstream browser with its built-in tracking protection on is a sensible compromise.

# Why one open tab cannot read another
@src Chromium Site Isolation documentation; Spectre disclosure, January 3, 2018; Same-origin policy
@conf solid

Every time you open a bank page in one tab and a stranger's page in another, your browser relies on rules to keep them apart. The oldest is the same-origin policy, added to Netscape Navigator in 1995 shortly after JavaScript appeared. An origin is the combination of a page's scheme, host name and port. A script from one origin may not read the data of another. It can still display an image from another site or run a script from one, but it cannot see what a request to your bank returned. That is why a page you visit cannot simply copy the contents of your email tab.

A rule inside the browser is only as strong as the code that enforces it, and bugs in that code occasionally let a hostile page cross the line. So browser makers added a second wall. Chrome, first released as a beta on September 2, 2008, gave each site instance its own operating system process, and a process cannot read another's memory. That also meant a crash in one tab would not take down the rest.

On January 3, 2018, a new kind of flaw was made public. Jann Horn of Google's Project Zero and, independently, Paul Kocher and colleagues had found that modern processors guess ahead, running instructions speculatively and discarding the wrong guesses. The discarded work leaves traces, such as changes in what is held in the processor's cache, and timing those traces can reveal data. The attack, named Spectre, could read any memory inside the same process. If two sites shared a process, a malicious page could in principle read the other's data, whatever the same-origin policy said.

Chrome's answer, described in a Google security blog post on July 11, 2018, was Site Isolation. Starting with Chrome 67, pages from different sites ran in separate processes on desktop computers, so there was nothing from another site in a process for Spectre to read. Chrome 77 added defenses against a fully compromised renderer and brought protection to Android devices with at least 2 gigabytes of memory, for sites where you sign in.

The protection has gaps, which the Chromium documentation states. It groups by site and not by origin, so subdomains of one site can share a process, and coverage on phones is partial. It also cannot protect you from what you do yourself, such as entering a password on a fake page. The takeaway is that updating the browser matters, since this protection works only in current versions.

# What a VPN hides, and from whom
@src Khan et al., Empirical Analysis of the Commercial VPN Ecosystem, IMC, 2018; Chromium blog, 2023; Mullvad, 2023
@conf mixed

A virtual private network sends your traffic through an encrypted tunnel to a server run by the VPN company, which then talks to the websites for you. The effect is a change in who can see what. Your internet provider, or the operator of a coffee shop's network, sees only that you are connected to the VPN and how much data moves, not which sites you visit. The websites see the address of the VPN server, not yours. But the VPN company can now see the sites that your provider used to see, so you have not removed the observer, you have swapped one for another that you must trust.

Much of the old case for a VPN has weakened. In 2013 only 14 percent of the million most visited sites supported HTTPS, the encrypted web protocol, and by 2023 more than 95 percent of page loads in Chrome on Windows were over HTTPS. When a page is encrypted already, a stranger on the same coffee shop Wi-Fi cannot read your messages or your passwords, with or without a VPN. What the tunnel adds is hiding which sites you contact from the local network and your provider, and hiding your internet address from the sites.

What it does not do is make you anonymous. A site you log in to still knows who you are, your browser details can identify you, and cookies follow you through the tunnel. It does not protect a phone with malware on it. And not all providers are equal. In a 2018 study, Mohammad Taha Khan and colleagues tested 62 commercial VPN providers. They found that the services appeared less likely to tamper with traffic than other kinds of proxy, but that many leaked it, perhaps by accident, and that some misstated where their servers were: for about 10 percent of the providers, between 5 and 30 percent of the tested servers appeared to be in a different country than advertised.

Promises about not keeping logs are claims, not facts, unless something tests them. One company, Mullvad, reported that on April 18, 2023 Swedish police came to its Gothenburg office with a search warrant to seize customer data, and left with nothing, because the company said it keeps none. That is the company's own account, but it shows what a design with nothing to hand over looks like.

A VPN fits a few jobs well: hiding browsing from a network you do not trust, or from an internet provider, and reaching your own home or work network. For privacy from advertisers or for anonymity, it is the wrong tool.

# Why Chrome retired the padlock
@src Chromium Blog, An Update on the Lock Icon, May 2, 2023; Let's Encrypt, ISRG
@conf solid

Since the 1990s browsers have shown a lock when a page loaded over HTTPS. The Chrome team described how that signal lost its meaning. As late as 2013, only 14 percent of the million most visited sites supported HTTPS. A decade later, over 95 percent of page loads in Chrome on Windows used it. A large part of the change came from Let's Encrypt, a free certificate authority run by the nonprofit Internet Security Research Group. It issued its first certificate on September 14, 2015, opened to the public in April 2016, and announced its billionth certificate on February 27, 2020. It checks only that the applicant controls the domain, and does it automatically.

The lock was always meant to say something narrow. A site proves it holds a certificate for the exact domain in the address bar, and the connection between your browser and that site is encrypted so that outsiders cannot read or change it. It says nothing about who runs the site or whether they are honest. A criminal can obtain a certificate for a lookalike domain just as easily as a bank can for its own.

People did not read it that way. Chrome redesigned the lock icon in 2016 after research showed users misunderstood it, and a 2021 study found that only 11 percent of participants correctly understood its precise meaning. Because nearly all phishing sites use HTTPS, they also show the lock. In the Chrome team's studies, people shown a hypothetical online shop looked at the padlock to judge whether it was trustworthy. Many organizations, including the FBI, publish guidance saying that the lock is not a sign that a site is safe.

So in 2023 Chrome announced it would replace the lock with a neutral icon, a variant of the tune symbol used for settings. The team gave three reasons: the new icon does not imply trust, is more clearly something you can click, and is commonly linked with controls. It was scheduled for Chrome 117 in early September 2023. Chrome still warns when a connection is not secure, and the site controls remain one click away.

The useful change of view is that HTTPS has become the baseline, and its absence is the warning. The lock never told you where you were. Only the address could, so read the domain name itself, character by character, before you type anything.

# What end-to-end encryption covers and what it leaves out
@src Signal Double Ratchet specification, rev. 4; Cohn-Gordon et al., 2016; WhatsApp announcement, April 5, 2016
@conf solid

Most messaging apps encrypt traffic between your phone and the company's server, so that someone on the same Wi-Fi cannot read it. But the server decrypts what arrives, and the company, or anyone who gets into its systems or compels it, can read the content. End-to-end encryption removes that middle step. The keys are made and kept on the devices of the people in the conversation, and the server only moves scrambled text that it cannot open.

The design most widely used is the Signal Protocol, developed by Trevor Perrin and Moxie Marlinspike. It has two main parts. For the first message, a key agreement uses public keys that your contact uploaded to the server in advance, so a conversation can begin even when they are offline. After that, the Double Ratchet takes over, and its job is to keep changing the keys. One ratchet steps a key forward for every message, so each message has its own key and used keys can be deleted. The other mixes in a fresh Diffie-Hellman exchange each time the direction of the conversation changes. This gives two properties. Forward secrecy means that if a key is stolen later, earlier messages remain unreadable. Break-in recovery, also called future secrecy, means that after a compromise the keys become unpredictable again once fresh exchange happens.

The protocol spread widely. On April 5, 2016, WhatsApp, which had reached a billion users, announced that it had added end-to-end encryption to every form of communication, and Google Messages and Facebook Messenger later added versions. In October 2016, researchers at Oxford, Queensland University of Technology and McMaster published a formal analysis that concluded it was cryptographically sound. In 2023 Signal added a post-quantum extension to the key agreement.

The phrase is easy to over-read. The encryption does not hide metadata, meaning who talks to whom, when and how often, which the service typically still sees. It cannot protect a conversation on a phone that has spyware or is unlocked in someone else's hands. Backups are a gap. WhatsApp offered encrypted backups only from October 2021, and users must turn them on. And you must be sure that you are talking to the right person, which is the reason that apps let you compare a safety number or scan a code.

A fair summary is that end-to-end encryption protects messages in transit and on the company's servers, and says nothing about the ends. If a message matters, think about who holds the device, the backup and the screen.

