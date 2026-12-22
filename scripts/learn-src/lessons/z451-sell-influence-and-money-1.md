@series sell
@conf mixed

# The scam email that is bad on purpose
@src Herley, Workshop on the Economics of Information Security, 2012; Stajano and Wilson, 2009
@conf solid

Anyone who has read a Nigerian prince email knows how implausible it is: a stranger, a fortune stuck in a foreign bank, a request for help and a fee to release the money. The puzzle is why the senders keep naming Nigeria, the country that everyone already links with the fraud. In 2012 Cormac Herley, a researcher at Microsoft, argued at the Workshop on the Economics of Information Security that the absurdity is the point. His paper, titled "Why Do Nigerian Scammers Say They Are From Nigeria?", treats the scammer as someone with a sorting problem. The scheme is old. Its ancestor, the Spanish Prisoner, is recorded by at least the early 19th century, when victims were told that a wealthy person was secretly jailed in Spain and that money to free the prisoner would be repaid with a much larger reward.

Sending an email costs almost nothing, but handling a reply costs a scammer real time. Everyone who answers and then walks away is what engineers call a false positive: a target who used up effort and yielded nothing. Herley modeled the choice with ROC curves, the standard tool for judging how well a filter separates real cases from false alarms. When only a small share of recipients can ever be talked out of money, small gains in accuracy matter enormously. In his model a tenfold fall in the share of viable victims can cut the number of victims found by a factor of a thousand.

So a ridiculous story works as a filter. A reader who knows the Nigerian email, or merely doubts it, deletes it at once. A reader who gets to the end and replies has already shown a willingness to believe a great deal, and is the cheapest person to take money from. Herley's phrase is that the email repels all but the most gullible, which lets the best prospects select themselves. He noted a catch for the scammer too: at low victim rates great accuracy is needed to profit, yet accuracy is learned only by finding many victims.

The paper is an economic argument built on a model, not a survey of scammers, so it explains why the pattern would pay and does not prove that every sender reasons this way. Its practical lesson is to stop treating clumsiness as proof of an amateur. The same logic implies that attacks costing more per target, such as a personal call or a convincing video, will be polished, because the sender can afford to aim. The better test of a message is what it asks of you: money in advance, secrecy, or a rush.

# What a TV hustle show taught security researchers
@src Stajano and Wilson, Cambridge technical report 754, 2009; Communications of the ACM, 2011
@conf solid

From 2006 to 2012 the BBC Three series The Real Hustle staged street cons on unsuspecting people with hidden cameras, then showed viewers how the trick worked. Frank Stajano, a computer scientist at Cambridge, and Paul Wilson, one of the show's hustlers and a co-creator, went through the scams the series had recreated and asked what they had in common. Their 2009 report named seven principles that con artists exploit, and this lesson follows that list, since the version shortened for Communications of the ACM in 2011 swaps Deception for Kindness. The point they made to engineers was that victims are not simply gullible. They are following patterns of ordinary human behavior that fraudsters have learned to predict.

The principles are easy to match to scams. Distraction means that while your attention is held by something you care about, a hustler can do almost anything to you. Social compliance means that people are trained not to question authority, so hustlers who pose as police officers or as workmen from the water board are believed and let into a house. Herd means that even wary people relax when others around them seem to be going along, which is why the street game called the Monte, with three cards or discs, fills the crowd with accomplices who appear to win. Dishonesty means that anything you did that was illegal or shameful will be used against you, so someone who bought a gadget that was supposed to cheat a transit system cannot easily complain to the police when it does not work.

Deception covers the plain fact that things and people are not what they seem, and Need and Greed covers the way your own wants make you easy to lead. In a lottery scam the authors describe, the mark is first offered a share of a prize worth 1,400 pounds for a 500 pound advance, then told that the share has jumped above 50,000 pounds. The first figure sets the expectation so that the second feels overwhelming. The seventh principle, Time, says that under pressure you switch to quicker, less careful ways of deciding, and hustlers manufacture that pressure so that you have to get the money on the table now or lose everything. The authors pointed out that cooling-off rules for door-to-door sales are an old legal recognition of the same weakness.

Their advice to system designers was to stop blaming the user and to build in steps that force a pause, which they called human protocols. The same advice works for a person. Notice which of the seven is being pulled on, and when you can, take away the pressure by calling back on a number you already have.

# Who loses money to fraud
@src FTC Data Spotlight, December 2022 (2021 reports); FTC press release, March 2025 (2024 reports)
@conf solid

Many people assume that scams catch older adults and spare everyone else. The Federal Trade Commission's own report counts say something more complicated. In 2024 consumers reported losing more than $12.5 billion to fraud, a rise of 25 percent over the year before. Of those who filed fraud reports, 38 percent said they lost money, up from 27 percent in 2023. Investment scams were the largest category at $5.7 billion, imposter scams came second at $2.95 billion, and losses paid by bank transfer or cryptocurrency exceeded every other payment method combined.

The age picture comes from the FTC's data for 2021. After adjusting for population, adults aged 18 to 59 were 34 percent more likely than adults 60 and older to report that they had lost money. The kinds of fraud differ by age. Younger adults reported online shopping fraud far more often than anything else, and they were more than four times as likely to report a loss to an investment scam and more than five times as likely to report a job scam. Older adults were about five times as likely to report a loss to tech support scams and more than twice as likely to report prize, sweepstakes or lottery scams.

What rises with age is the size of the typical loss. The median individual loss in 2021 was $500 for ages 18 to 59, $520 in the 60s, $800 in the 70s and $1,500 for people 80 and over. People 80 and older reported $151 million in losses that year, $47 million of it to prize and lottery scams. So the old lose less often but more heavily, and the young lose more often but in smaller amounts.

These are reports, not a count of all fraud, and who chooses to report is not random. The FTC found that adults 60 and older were 68 percent more likely than younger adults to file a report saying that no money was lost, which suggests that older people notice and report attempts. Scams also follow what people do, so a person who shops online meets one kind and a person with a computer problem meets another. The useful conclusion is that no age group is safe, and that the best defense is knowing the scam that matches your own habits.

# What romance scammers ask for
@src FTC Data Spotlight, February 2023 (2022 reports); FTC Data Spotlight, June 2022 (crypto, 2021 to March 2022)
@conf solid

In 2022 nearly 70,000 people reported a romance scam to the Federal Trade Commission, with reported losses of $1.3 billion and a median loss of $4,400. The scam begins with a profile and a friendship, often on social media or a dating site, and later turns into requests for money. The FTC's report listed the stories that appear most often. The person claims to be stationed at a faraway military base, or to work on an offshore oil rig, or to be sick, hurt or in jail. Others offer to teach you how to invest in cryptocurrency, with the money you put in going to them, or say they have shipped you a valuable package that needs a fee for customs.

What these stories share is that they explain two things at once: why the two of you cannot meet, and why money has to move in unusual ways. The payment methods tell the same story. Cryptocurrency and bank wires together made up more than 60 percent of reported romance scam losses, and gift cards were the most frequently reported method, used by 24 percent of the people who reported losing money. The median loss was $10,079 by cryptocurrency, $10,000 by bank transfer, $700 by gift card and $650 by payment app. The channels that scammers favor are the ones that are hard or impossible to reverse.

A separate FTC study looked at cryptocurrency scams from January 2021 through March 2022. More than 46,000 people reported losing over $1 billion, with a median loss of $2,600. Investment scams accounted for $575 million of that and romance scams for $185 million, with a median romance loss of $10,000. Nearly half of the reports, 49 percent, said that the scam started on social media.

Reading this against the principles that Frank Stajano and Paul Wilson drew from con artists, the romance scam runs on need, since lonely or hopeful people are the ones it finds, and it runs on time, because each request arrives as an emergency. The numbers are voluntary reports, so they undercount, and a median hides the very large losses that skew the total. For a reader, the plain pattern is more useful than the sad stories: when someone you have never met in person asks for money, and asks for it through a channel that cannot be undone, the pattern in the data applies, however warm the messages have been.

# The video call where the colleagues were fake
@src Arup statement reported by the Financial Times, May 2024; Wikipedia, Arup Group and Deepfake
@conf mixed

In early 2024 an employee in the Hong Kong office of Arup, the British engineering firm, sent about HK$200 million, roughly US$25 million, to criminals. The money went out in 15 transfers to five bank accounts in Hong Kong. The employee had been deceived by video and audio that was generated by artificial intelligence to impersonate senior officials of the company. Arup reported the loss to Hong Kong police in January 2024, and in May 2024 it confirmed the case to the Financial Times, saying that its financial stability and business had not been affected and that its internal systems had not been compromised.

Nobody broke into a computer. The attack worked on a person, and it is a case that fits the principles that Frank Stajano and Paul Wilson drew from street cons. The employee was dealing with what looked like authority, and reports at the time described several apparent colleagues on the same call, which supplies the sense of a crowd that the herd principle describes. Such a call would be hard to question in the moment. Those reports came from police and press accounts and not from a full public investigation, so some of the detail remains secondhand.

It was not the first such case. In 2019 the head of a United Kingdom energy firm was reported to have transferred about €220,000 to a Hungarian account after a phone call in which the caller imitated the voice of the head of the parent company, and the voice was reportedly produced by software. Voice and video were once taken as evidence of identity. The Arup loss suggests that they no longer prove anything on their own.

The economics of scams predicts this: when an attack costs more per target, it is made with more care, and a convincing fake video is worth the effort only when the payout is large. The defense is also old and does not depend on spotting the fake. It is a rule that a payment request is checked through a different channel, such as a call to a number you already hold, and that large transfers need a second approver. Such a rule works even when you cannot tell that the face on the screen is false.

# The cookie banner with no reject button
@src Nouwens, Liccardi, Veale, Karger and Kagal, ACM CHI Conference, 2020
@conf solid

When the European Union's data protection law, the GDPR, took effect in 2018, websites that wanted to track visitors had to ask for consent, and most of them began to use ready-made pop-ups from a handful of companies called consent management platforms. In 2020 a team of computer scientists and lawyers, among them Midas Nouwens, Ilaria Liccardi, Michael Veale, David Karger and Lalana Kagal, asked two questions about them. Do the pop-ups obey the law, and does their design change what people choose? The answers were published at the ACM's human-computer interaction conference in a paper titled Dark Patterns after the GDPR.

For the first question the researchers scraped the five most popular consent platforms across the top 10,000 websites in the United Kingdom, which turned up 680 sites. They found that dark patterns and implied consent were everywhere. Only 11.8 percent of the sites met even the minimum standards that the researchers drew from European law. In many designs the way to refuse was not on the first screen at all.

For the second question they ran a field experiment with 40 participants, who met the eight most common designs. Whether the notice was a banner or a full-screen barrier made no difference. What did matter was the first page. Removing the opt-out button from it raised the share who consented by 22 to 23 percentage points. Offering more detailed controls on the first page cut consent by 8 to 20 percentage points. In other words, the same people gave very different answers depending on how easy a "no" was.

The limits are real. Forty participants is a small sample, the websites were British, and the study is from 2019 and 2020, so the designs and the enforcement have changed since. The researchers' main claim is not about any one site. It is that a consent click is evidence of what a person chose only when refusing is about as easy as agreeing, and that regulators could check this by auditing a few platforms and not thousands of sites. For you, the lesson is that an "Accept all" button measures convenience as much as consent, and that a link labeled "settings" or "reject" is often the actual choice.

# The identity theft offer that tested dark patterns
@src Luguri and Strahilevitz, Journal of Legal Analysis, 2021
@conf solid

Dark patterns are interface tricks that steer people toward choices they did not intend, and for years the evidence for how well they work was thin. In 2021 Jamie Luguri, a lawyer and social psychologist, and Lior Strahilevitz, a University of Chicago law professor, published what they called the first public evidence of how well dark patterns work, from two large experiments with representative samples of American adults. In the first study, participants who were told they were taking part in a survey were offered a dubious paid service, which in the paper is a plan to protect against identity theft. The researchers assigned people at random to see a plain offer or an offer wrapped in dark patterns.

Mild dark patterns more than doubled the share who signed up compared with the plain offer, and aggressive ones raised it almost fourfold. The aggressive versions produced anger and complaints from participants, while the mild versions did not, which is the unsettling part. A trick that is subtle enough does not trigger resistance. People with less education were significantly more likely to be caught by the mild tricks.

The second study tested which tricks do the work. The most effective were hidden information, trick questions and obstruction, such as making a person click through several screens to decline. Loaded language and bandwagon messages worked moderately well. A message that pushed people to act now did not increase purchases of a costly service. The study also replicated a finding that should interest anyone who sets prices: when the dark patterns were present, the cost of the service stopped mattering, so the design of the screen, and not the price, drove the decision.

The experiment has limits, because signing up in a survey is not the same as being charged in a real store, and the service was one product. Even so, it shows two things that are easy to miss. The tricks that work best are the quiet ones, and a countdown clock may be the least of them. The authors also argued that firms already run A-B tests to find the most profitable pattern, and that the same tests could be used to identify ones that cross a legal line. When a screen makes the cost of declining higher than the cost of agreeing, a calm second look is worth taking.

# Why canceling took longer than joining
@src FTC complaint against Amazon, June 2023; FTC press release on the settlement, September 25, 2025
@conf solid

On June 21, 2023 the Federal Trade Commission sued Amazon, accusing it of using manipulative screens, which are called dark patterns, to enroll customers in its Prime subscription, and then of making cancellation hard on purpose. The commission said that shoppers met repeated offers to join Prime for $14.99 a month during checkout, and that declining was harder to find than accepting. It said that people who wanted to leave had first to find the cancellation route, then pass through pages offering a discount, a way to stop only the auto-renewal, or a button to not cancel. Media reports cited by the FTC said that Amazon's internal name for the cancellation flow was Iliad.

The legal basis was the Restore Online Shoppers' Confidence Act of 2010, which requires sellers of online subscriptions to disclose the terms clearly, get the customer's informed consent and provide a simple way to stop recurring charges. The case ended not in a verdict but in a settlement, announced on September 25, 2025. Amazon agreed to pay a $1 billion civil penalty, which the FTC described as the largest ever in a case involving a violation of an FTC rule, and $1.5 billion in refunds to an estimated 35 million consumers. A settlement is not a finding by a court, so the allegations were never tested at trial.

The order sets out the opposite design. It requires a clear button to decline Prime, and the wording used before, which framed refusal as giving up free shipping, may not be used. Material terms such as the price, the charge dates and the auto-renewal must be disclosed when people enroll. Canceling may be no harder, costlier or slower than joining and must use the same method as the sign-up.

The economist Richard Thaler calls friction that is put in the way of a person's interest sludge. The FTC alleged that Amazon's leaders slowed or rejected changes that would have made canceling easier, because the changes hurt the company's bottom line, which is how sludge pays: it costs each customer a little and costs the company nothing. For a subscriber the practical step is small. When you sign up, look for the cancel route first, and keep a note of how you joined, because the order says that leaving must be no harder than that.

# What pharmacists buy
@src Bronnenberg, Dubé, Gentzkow and Shapiro, Quarterly Journal of Economics, 2015
@conf solid

Store-brand aspirin and national-brand aspirin have the same active ingredient in the same dose, yet the national brand usually costs more and still sells well. Economists have long wondered whether that premium reflects real differences or just habit and trust. In 2015 Bart Bronnenberg, Jean-Pierre Dubé, Matthew Gentzkow and Jesse Shapiro tried an unusual test in a paper titled "Do Pharmacists Buy Bayer?" The idea is that people who know the most about a product show what an informed choice looks like, so if experts avoid the brand premium, the premium is partly a mistake.

For headache remedies, the experts did avoid it. Pharmacists chose the national brand over the store brand about 9 percent of the time, compared with 26 percent for the average shopper. The authors found the same pattern for pantry staples such as salt and sugar, where chefs spent about 12 percentage points less of their purchases on national brands than similar households that did not include chefs. The paper then widened the question to 50 retail health categories and 241 food and drink categories.

That wider look is the most interesting part. The authors concluded that shoppers' misinformation and related mistakes explain a sizable share of the brand premium for health products, but a much smaller share for most foods and drinks. The reason is plausible. A pain reliever works through its active ingredient, so a brand name has nothing to add to it, while a cracker or a soda differs in taste and texture, and paying for the brand you like is not an error. The authors then tied their estimates together with a simple model of demand and pricing.

The study does not say that all brand loyalty is foolish, and a pharmacist is not an ordinary shopper in other ways. It does give a usable rule. In a category where the product is defined by a standard, such as a drug's active ingredient and dose, read the label and compare it instead of the brand. In a category where the experience is the product, such as food, the premium may be buying something real. When experts in a field choose differently from everyone else, that gap is a clue worth following.

# What an average star rating does not tell you
@src de Langhe, Fernbach and Lichtenstein, Journal of Consumer Research, 2016
@conf solid

Online shoppers lean heavily on average star ratings, and a product with 4.6 stars seems obviously better than one with 4.2. In 2016 Bart de Langhe, Philip Fernbach and Donald Lichtenstein asked how much information those averages carry. In a paper called "Navigating by the Stars," they analyzed 1,272 products in 120 categories and compared the average user rating of each with the score from Consumer Reports, the testing organization whose evaluations are widely used as an objective measure of quality in consumer research.

The two did not line up well. The average ratings often rested on too few reviews to be informative. They also failed to predict resale prices in the market for used products, which is an independent test of whether buyers valued the goods. And ratings were higher for more expensive products and for premium brands, even after controlling for the Consumer Reports score. One reasonable explanation, which the study does not prove, is that a rating records how a product compared with what the buyer expected, and a famous brand or a high price raises expectations.

The second half of the paper tested what shoppers do with this. In experiments, people gave the average rating a very heavy weight in judging quality and deciding what to buy, more than they gave to price or to the number of ratings behind the average. They also did not adjust for whether the sample was large enough to trust. The authors called this an illusion of validity, borrowing a term from Daniel Kahneman and Amos Tversky for confidence that outruns the evidence.

The result has limits. Consumer Reports is a benchmark and not a final truth, since its tests measure particular qualities, and the study does not say that ratings are worthless, only that they are weaker than shoppers think. A sensible use follows from the findings. Look at how many people rated a product before you look at the stars, treat a gap of a few tenths between two products as nearly meaningless, and remember that a high price and a famous brand can raise the stars without raising the quality.

