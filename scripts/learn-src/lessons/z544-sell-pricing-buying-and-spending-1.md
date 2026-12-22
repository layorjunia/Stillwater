@series sell
@conf mixed

# What eBay learned by turning off its search ads
@src Blake, Nosko and Tadelis, Econometrica, 2015; NBER working paper 20171, 2014
@conf solid

When you search for a product, the first results are often paid ads, and the company paying wants to know whether the click was worth the price. The difficulty is that people who click an ad are often people who were already about to buy. In a 2015 paper in Econometrica, the economists Thomas Blake, Chris Nosko and Steven Tadelis described a series of large field experiments at eBay, designed to measure the causal effect of paid search ads. Randomly choosing who sees an ad and who does not is the clean way to find out, because the two groups differ only by chance.

The headline result was blunt. Because search clicks and purchases move together, the authors report, the returns from paid search were only a fraction of what conventional non-experimental estimates implied. The extreme case was the brand keyword, an ad that appears when someone searches for the company's own name. Those ads had no measurable short-term benefit. The likely reason is easy to picture. A person who types eBay into a search box is already looking for eBay, and the free link sits just below the ad, so the ad collects a click that would have arrived anyway.

Ads on non-brand keywords, such as a product category, did better, but not for everyone. New and infrequent users were positively influenced by them. Frequent users, whose buying was not moved by the ads, accounted for most of the advertising expense, and so the average return was negative. The lesson is about who sees the ad. A dollar spent reaching someone who would have bought anyway buys no extra sale, and the people most likely to be reached are the regular customers.

The study has limits worth stating. It comes from one very large marketplace that nearly every searcher already knows, and the abstract speaks of short-term effects, so it cannot rule out slower payoffs such as awareness building over months. A small business with an unfamiliar name might see different results. What the paper changed is the habit of reading the raw numbers. A report that says people who clicked the ad later bought, and therefore the ad earned money, confuses a sequence with a cause. The question to put to any such report is what the same people would have done if the ad had never appeared.

# Why an ad experiment needs millions of people
@src Lewis and Rao, Quarterly Journal of Economics, 2015; worked example with invented figures
@conf solid

Randall Lewis and Justin Rao published a paper in 2015 whose title states its finding: The Unfavorable Economics of Measuring the Returns to Advertising. They analyzed 25 large field experiments with major U.S. retailers and brokerages. Most reached millions of customers, and together they represented $2.8 million in digital advertising spending. Even so, the authors report that measuring the returns was difficult: the median confidence interval on return on investment was over 100 percentage points wide. A result might say, for example, that a campaign earned anywhere from a 40 percent loss to a 60 percent gain, which is hardly a basis for a budget decision.

The cause is how much one person's spending varies from week to week. A customer may buy nothing in most weeks and a great deal in one, while the ad costs only a tiny amount per person. The authors found that a coefficient of variation of 10 is common, meaning the standard deviation of individual sales is ten times the average. A worked example with invented numbers shows the consequence. Suppose average weekly sales per person are $1 with a standard deviation of $10, and an ad truly adds five cents per person. With two equal groups, the difference between them has a standard error of 10 times the square root of 2 over n. To make a five-cent effect twice its standard error takes 320,000 people in each group. If the true effect is half as big, the number needed is four times larger, 1.28 million per group.

That arithmetic is why the authors say informative experiments can easily require more than 10 million person-weeks, which makes them costly and perhaps infeasible for many firms. They do not conclude that experiments are useless. A randomized trial still injects unbiased information into the market, and the same paper warns that selection bias, which arises because ads are aimed at people who are likely to buy, is a crippling concern for the observational methods that most advertisers use instead.

The practical meaning concerns honesty about precision. When a company says that a campaign returned some multiple of its cost, the width of the uncertainty matters as much as the headline figure. A small business that checks its own sales after running a local ad is working with far fewer people than these experiments had, and is likely to be looking mostly at noise.

# When Facebook's own experiments tested the shortcuts
@src Gordon, Zettelmeyer, Bhargava and Chapsky, Marketing Science, 2019
@conf solid

Most online advertisers never run a randomized experiment. They compare people who saw their ad with people who did not, adjust for age, gender, interests and browsing, and call what is left the effect of the ad. In 2019 Brett Gordon, Florian Zettelmeyer, Neha Bhargava and Dan Chapsky asked a direct question: if the true answer were known, would those methods find it? They used data from 15 U.S. advertising experiments at Facebook, comprising 500 million user-experiment observations and 1.6 billion ad impressions. In each, people had been randomly assigned to see the ad or not, so the experiment supplied a trustworthy answer to compare against.

Then the authors ran several observational models on the same data and contrasted the results. The observational methods often failed to produce the same effects as the randomized experiments, even after conditioning on extensive demographic and behavioral variables. They added that newer methods for causal inference did not rescue the situation, because the data lacked the kind of variation needed to separate the ad's effect from the traits of the people it was shown to. They also worked out how much additional explanatory power the data would need before the shortcuts could succeed.

The reason lies in how ads are delivered. A platform shows an ad to the people it predicts will respond, and people who are active on a site see more of everything. So those who saw the ad differ from those who did not in ways that also predict buying. Adjusting for the traits that can be measured leaves out whatever cannot be, such as the intent a person had before opening the app.

There are limits. Two of the authors worked at Facebook, which supplied the data, and the study covers 15 campaigns on one platform in one period. It does not show that online ads fail. It shows that common measurement based on the data usually available often cannot tell whether they work, and can be badly off. When a dashboard credits an ad with purchases by the people who saw it, remember that the platform chose who those people were.

# The Yahoo ads that lifted sales in the store
@src Lewis and Reiley, Quantitative Marketing and Economics, 2014
@conf solid

Online ads are usually judged by clicks, but clicks are a poor guide to where the money comes from. In a 2014 paper, Randall Lewis and David Reiley reported a randomized experiment run on Yahoo with a major retailer and 1.6 million of its customers. Some customers were shown the retailer's ads and others were held back, and sales records were then compared for the two groups, in stores as well as online. Because assignment was random, the difference in purchases can be credited to the ads.

The ads worked. They increased purchases by 5 percent, and the authors judged the campaign profitable. The surprise is where the gain showed up. About 93 percent of the increase occurred in brick-and-mortar stores, not on the retailer's website, and 78 percent of the increase came from consumers who never clicked the ads. A report that counted clicks would have missed almost all of it, and so would a retailer that credited only its online sales. Ads that are seen but not clicked can still change what people do later.

The paper also tested a shortcut. The authors combined their experiment with extra variation caused by the way consumers happened to browse, and used the experiment as a specification check on two common observational methods. A cross-sectional estimator, which compares people who saw the ad with people who did not, showed a large negative bias, three times as large as the experimental effect. A bias in that direction could make a profitable campaign look like a money loser.

The limits are those of one retailer and one campaign. The study is also a reminder of how hard such measurement is: the authors say that their large sample reaches the statistical frontier for measuring economically relevant effects. Seen this way, an ad's work may happen days later in a store aisle, where no click is ever recorded, and a measurement system that cannot see that moment will undercount the ad.

# What 288 brands showed about television ad profits
@src Shapiro, Hitsch and Tuchman, Econometrica, 2021; Sethuraman, Tellis and Briesch, 2011
@conf solid

Economists describe the pull of advertising with an elasticity, the percent change in sales that follows a one percent change in advertising. In 2021 Bradley Shapiro, Günter Hitsch and Anna Tuchman published estimates of the distribution of television advertising elasticities, and of the return on investment, for 288 brands in many product categories. Earlier studies had mostly reported averages from a few products. This one asked what the whole spread looks like, brand by brand.

The elasticities were substantially smaller than those documented in earlier research, and a sizable percentage of the estimates were statistically insignificant or even negative. A negative estimate does not mean that ads reduce sales. It is what noise looks like when the true effect is close to zero. The authors report that the results are robust to the functional form assumed and are not driven by insufficient statistical power or measurement error. That last point matters, because a weak effect is often blamed on weak data.

The return on investment findings are the headline. At the margin, meaning the return on the next dollar spent, the return was negative for more than 80 percent of brands, which the authors read as over-investment in advertising by most firms. The overall return on the advertising schedule actually observed was positive for only one third of the brands. For comparison, the 2011 meta-analysis by Raj Sethuraman, Gerard Tellis and Richard Briesch put the average short-term elasticity at 0.12 across many studies and found that elasticities had declined over time. Both bodies of work agree that advertising has a real but small average effect.

Reading this takes care. The calculation rests on the sales response the authors could measure, and advertising may serve goals that such data do not capture, such as defending shelf space or discouraging rivals. Marginal and average are also different things, so a brand can have a worthwhile first dollar and a wasted last one. What the study does undercut is the idea that heavy advertising proves itself. How much a firm spends on ads tells you what it believes, and not what its experiments have shown.

# What EU privacy rules did to banner ad results
@src Goldfarb and Tucker, Management Science, 2011
@conf solid

Targeted advertising rests on a trade: sites collect data about visitors, and advertisers use it to show ads to the people most likely to care. Governments have worried about the privacy cost, but a rule that limits data collection also changes how well ads work, and that effect can be measured. In 2011 Avi Goldfarb and Catherine Tucker published a study of what happened after the European Union passed privacy rules that restricted how advertisers could collect data on web users in order to target their campaigns.

Their data came from the responses of 3.3 million survey takers who had been randomly exposed to 9,596 online display (banner) advertising campaigns. The survey asked about stated purchase intent, meaning how likely people said they were to buy. The comparison was between ads shown in the European Union after the laws and ads shown in other countries over the same period, which guards against changes that hit everyone at once.

On average, display advertising became far less effective at changing stated purchase intent after the EU laws were enacted, relative to display advertising in other countries. The loss was larger on websites with general content, such as news sites, where it is hard to target by anything except data about the visitor. It was also larger for ads with a smaller presence on the page and for ads without interactive, video or audio features, which suggests that bigger and richer ads depend less on knowing who is looking.

The limits are real. The outcome is a survey answer about intentions, not sales, and the ads are banner ads from an earlier era of the web. The study cannot say whether the privacy protection was worth the loss, because that is a question of values. What it shows is that the cost was not zero and that it fell unevenly. A general news site lost more than a site whose content already told the advertiser who was reading. A rule has a price, and a clear view of the price is a better basis for judging the rule than either side's assertion.

# What a tracking cookie adds to a publisher's revenue
@src Marotta, Abhishek and Acquisti, WEIS preliminary draft, 2019; Goldfarb and Tucker, 2011
@conf mixed

The case for tracking people across the web is that sites earn more when advertisers can target their ads. The sites that sell the ad space, called publishers, are the ones this is said to help. Veronica Marotta, Vibhanshu Abhishek and Alessandro Acquisti pointed out in 2019 that this claim had rarely been tested directly. They used data from a large media company, with millions of ad transactions completed in one week across its websites, and compared revenue when the visitor's cookie was available to the auction with revenue when it was not. A cookie lets an advertiser recognize a returning browser and use what is known about it.

The comparison is tricky because cookies are missing for reasons that are not random, such as browser settings or a person's deliberate use of tracking-avoidance tools. So the authors used an inverse probability weighting estimator, a method that reweights the data so that visitors with and without cookies look alike on measured traits. They found that when the cookie was available, the publisher's revenue was higher by only about 4 percent. In money, that came to an average of $0.00008 per advertisement.

Two things should be said about the size. The difference was statistically significant, so it was not zero. But per ad it is tiny. The draft lists an average price of about $1.04 per thousand ads, roughly a tenth of a cent each, so the gain is a small slice of a small sum. The authors used the result to question how much of the benefit of tracking reaches publishers, as opposed to other parties in the chain, such as the exchanges and intermediaries that take a share.

Keep the limits in view. This was a preliminary draft covering one company in a single week. It measures publisher revenue, not whether advertisers got better results, and the EU study by Goldfarb and Tucker found that banner ads lost effectiveness when data collection was restricted. Both results can be true: tracking may help the advertiser while adding little for the website that shows the ad. When someone says that data is what pays for free content, a useful follow-up is who receives the extra money.

# Why identical food tasted better in a McDonald's wrapper
@src Robinson, Borzekowski, Matheson and Kraemer, Arch. Pediatrics and Adolescent Medicine, 2007
@conf solid

In 2007 Thomas Robinson, Dina Borzekowski, Donna Matheson and Helena Kraemer published an experiment that put a plain question to very young children: does a brand change how food tastes? Sixty-three children took part, aged from 3.5 to 5.4 years with an average of 4.6, at preschools serving low-income families. Each child tasted five pairs of identical foods and drinks. In every pair one item came in McDonald's packaging and the other in matched but unbranded packaging, and the child was asked whether they tasted the same or whether one tasted better.

Scores ran from minus 1, if a child always picked the unbranded item, through 0 for no preference, to plus 1 for always picking the McDonald's item. The average across all comparisons was 0.37, with a standard deviation of 0.45 and a median of 0.20. It was significantly greater than zero, with a probability value under .001. Since the foods were the same, the difference lay in the children's perception. They preferred the taste of foods and drinks when they thought the items came from McDonald's.

The authors also looked at which children showed the effect most. It was greater among children with more television sets in their homes and among those who ate food from McDonald's more often. These are associations and not proof of cause, but they fit the idea that exposure to marketing builds a link between a logo and a good feeling, which then colors taste. The study aimed to capture the cumulative effect of real-world marketing, which no laboratory could stage, and so it used a brand the children already knew.

The limits are a small sample, one brand, a single tasting and a stated preference. The study does not show how much branding changes what children eat at home. The authors drew two conclusions. The findings agree with recommendations to regulate marketing to young children, and they also suggest that branding might be used to improve young children's eating, since the same pull could be attached to healthier foods. Either way, taste is not only in the mouth. A label can change the experience, even for a child who cannot yet read it.

# The halitosis campaign that sold a mouthwash
@src Wikipedia, Listerine and Bad breath; Levitt and Dubner, Freakonomics, 2005; Twitchell
@conf mixed

Listerine began in 1879 as a surgical antiseptic. A St. Louis chemist, Joseph Lawrence, developed an alcohol-based formula and named it for Joseph Lister, the surgeon who in 1865 began using carbolic acid on dressings to prevent wound infections. Lawrence licensed it in 1881 to a local pharmacist, Jordan Wheat Lambert, whose company began marketing it. It was promoted to dentists in 1895 and in 1914 became the first over-the-counter mouthwash sold in the United States. Yet it was not a runaway success until the 1920s, when the company, with Jordan's son Gerard Lambert pushing an aggressive campaign, changed what the product was for.

The new pitch was a problem the product could solve: chronic halitosis. The word was not the advertisers' invention. A physician, Joseph William Howe, had used it in an 1874 book, but it was obscure and became common only through the Listerine campaign. The ads showed young women and men, eager to marry, who were turned away by a partner's breath. Until then bad breath had not been treated as a social catastrophe. The advertising scholar James Twitchell summed the effect up by saying that Listerine did not make mouthwash as much as it made halitosis.

The figure usually quoted is striking. In seven years, the company's revenues are reported to have risen from $115,000 to more than $8 million. That number reaches us through a popular retelling and not through company records, and the years are not given, so it should be held loosely. It also cannot separate the ads from the other forces of the decade, such as rising incomes and a market for hygiene products that was growing anyway.

What the case shows is a particular way for advertising to work. Most ads compete for a need that already exists. This one created the worry first, a reason to feel embarrassed, and then offered the product as relief. A campaign of that kind changes a standard of what counts as normal. The move is easy to recognize in modern advertising: an ordinary feature of life is described as a flaw, and the cure follows in the next sentence.

# The click-to-cancel rule and what happened to it
@src FTC press release, Oct. 16, 2024; FTC Negative Option Rule page; Wikipedia, Click to cancel
@conf mixed

A negative option is a sales arrangement in which silence counts as agreement: a subscription that renews unless you cancel, or a free trial that turns into a charge. The Federal Trade Commission has had a Negative Option Rule since 1973, and on October 16, 2024 it announced a final amendment known as click-to-cancel. The rule barred sellers from misrepresenting material facts, required clear disclosure of material terms before billing information is collected, required the consumer's express informed consent to the negative option feature before charging, and required a simple cancellation method that immediately halts charges. In plain terms, canceling had to be about as easy as signing up.

The case for acting was the volume of complaints. The commission said that in 2024 it was receiving nearly 70 consumer complaints per day on average, up from 42 per day in 2021, and that its 2023 proposal had drawn more than 16,000 public comments. The commission voted 3 to 2 to publish the final rule, with Commissioners Melissa Holyoak and Andrew Ferguson voting no. The final version dropped two items from the proposal: a required annual reminder, and a ban on presenting offers to stay before asking whether the customer wants to hear them.

Then came a court. On July 8, 2025, the Eighth Circuit Court of Appeals vacated the rule, holding that the commission had failed to conduct a required preliminary regulatory analysis. That is a procedural ground. The court did not decide that easy cancellation was a bad idea, and the Restore Online Shoppers' Confidence Act of 2010, the statute behind the commission's cases against subscription sellers, was untouched. The commission had already voted on May 9, 2025 to delay enforcement of its disclosure, consent and cancellation requirements, and its own rule page now lists a March 13, 2026 notice seeking public comment on whether to amend the Negative Option Rule, so the question has been reopened.

In practice, the standard written into the 2024 rule remains a useful checklist for reading any subscription offer, even though it is not binding as a rule: the price and renewal terms stated before payment, consent that is separate from the purchase, and a cancellation route that mirrors the sign-up route. The history also shows how regulation moves. A rule can draw wide support and still fall on a paperwork requirement.

