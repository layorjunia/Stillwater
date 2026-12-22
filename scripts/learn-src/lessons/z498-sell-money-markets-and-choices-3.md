@series sell
@conf mixed

# Why a posted price protects the buyer
@src Ayres and Siegelman, AER, 1995; Scott Morton, Zettelmeyer and Silva-Risso, 2001; Wikipedia, Price tag
@conf mixed

Before the price tag, a price was something you negotiated. The fixed price is often traced to the Quakers, who found it immoral for different customers to pay different prices. Physical tags came later. Macy's began attaching them in the 1870s, and its founder Rowland Hussey Macy was a Quaker. Some accounts credit John Wanamaker of Philadelphia with the price tag, though he did not invent fixed pricing. In 1916 Piggly Wiggly opened in Memphis as what is usually described as the first self-service grocery store, where shoppers took goods from the shelf themselves.

What does one posted price take away? Haggling gives a seller the chance to read the buyer. In a 1995 article in the American Economic Review, Ian Ayres and Peter Siegelman reported more than three hundred paired audits at new-car dealerships, in which test buyers used identical scripted bargaining strategies. Dealers quoted significantly lower prices to white male testers than to Black or female testers. Ayres had described the same Chicago research in the Harvard Law Review in 1991, finding that dealerships systematically offered substantially better prices on identical cars to white men than to Black people and women.

In 2001 Fiona Scott Morton, Florian Zettelmeyer and Jorge Silva-Risso analyzed a large set of transaction prices for new cars. Offline African-American and Hispanic customers paid about 2 percent more than other customers, and differences in income, education and search costs explained 65 percent of that premium. Black and Hispanic buyers who used the Internet referral service Autobytel.com paid nearly the same prices as white buyers. The authors concluded that the gap looks like disparate impact more than disparate treatment, since dealers on that service were very likely to know a buyer's race, and that the Internet helps most those who are at a disadvantage in bargaining. On a $30,000 car, 2 percent is $600, and the 35 percent those factors left unexplained is about $210, as Python confirms.

These are studies of cars in earlier decades, and a posted price is not necessarily a low price or a fair one. What it does is remove one way for the price to vary with the buyer. When a price is negotiable, a useful step is to take away the cues in advance, by arriving with a written quote from another seller, and to remember that the first number you hear can reflect what the seller guesses about you as well as what the item is worth.

# The auction that sold the airwaves
@src Wikipedia, Spectrum auction; Wikipedia, Paul Milgrom; 2020 Nobel Prize in economics
@conf solid

Radio spectrum is the range of frequencies that carry phone calls, television and data, and for decades the United States gave licenses to use it away through comparative hearings and lotteries. Congress authorized auctions in 1993, and the Federal Communications Commission ran its first in July 1994. Since then the commission has held dozens of spectrum auctions that raised more than $60 billion for the Treasury.

How to design an auction for hundreds of licenses was an open question, and economists including Paul Milgrom and Robert Wilson helped design the format that was used. It is called a simultaneous multiple round auction, or simultaneous ascending auction. Many licenses are offered at once, in rounds, and the prices rise as bidders raise their bids. Because every license stays open until the bidding stops, a bidder can see where prices are heading across the whole set before committing to any one piece.

Why bid on everything at once? Because licenses can be worth more together than apart. Suppose, in an invented example, a company values neighboring licenses A and B at $30 million each alone but $100 million together. If they were sold one after another, it might bid $55 million for A hoping to win B. If a rival wins B at $50 million, the company holds A, worth $30 million to it, for $55 million, a loss of $25 million. If both are bid at once, it can see that $55 million plus $50 million is $105 million, more than the pair is worth to it, and stop before paying anything. Python gives the same sums.

In 2020 the Royal Swedish Academy gave Milgrom and Wilson the Nobel Memorial Prize in economics for improvements to auction theory and inventions of new auction formats, noting that they designed formats for goods that are hard to sell in a traditional way, such as radio frequencies. The broader point is that an auction is a set of rules, and the rules on when it ends and what bidders can see change what people bid and what is paid.

# What a gram of protein costs on the label
@src FDA guidance on the Nutrition Facts label; invented prices, arithmetic checked in Python
@conf solid

The Nutrition Facts label compares nutrients but carries no prices. You can combine the two. The FDA says that every amount on the label, calories included, applies to one serving, and that the serving size is a standard amount meant to reflect what people typically eat, not a recommendation. The label also states the number of servings in the package, and some packages show one column per serving and another per package. Divide the price by the servings and you have a cost per serving. Divide that by a nutrient in grams and you have a cost per gram of what you want.

Here are three invented but plausible cases. A box of 12 protein bars costs $15.60, and each bar, one serving, lists 20 grams of protein. That is $1.30 a bar and 6.5 cents a gram. A 16 ounce jar of peanut butter costs $3.89 and lists about 14 servings with 7 grams of protein each, which is 27.8 cents a serving and 4.0 cents a gram. A dozen eggs at $3.60, with about 6 grams of protein per egg, costs 30 cents an egg and 5.0 cents a gram. Ranked by serving, the peanut butter is cheapest and the bar costs most, and ranked by gram of protein the order happens to be the same. That is a feature of these invented prices, not a rule. A jam with 10 cents a serving and no protein would win on the first ranking and lose on the second. Python confirms each division.

The same method works for any nutrient the label lists. The FDA offers a rule of thumb for percent Daily Value: 5 percent or less of a nutrient per serving is low, and 20 percent or more is high. It also says that 2,000 calories a day is used as a general guide, and that individual needs vary with age, sex, height, weight and activity. So a cost per 100 calories or per 10 percent of a nutrient's Daily Value is only as meaningful as the target behind it.

The limits are plain. A label does not show taste, how filling something is, or how likely you are to finish it before it spoils. Serving sizes differ between brands of the same food, so compare costs per gram or per 100 calories, not per serving. And cost per gram of one nutrient is one view of a food. The habit that carries over is to convert the price into the unit you actually care about before comparing.

# What the unit price tag saved shoppers
@src Russo, Journal of Marketing Research, 1977; invented package prices, arithmetic checked in Python
@conf solid

A shelf tag normally shows the price of the package. A unit price tag shows the price per ounce, per pound or per 100 sheets, so that packages of different sizes can be compared at a glance. In 1977 J. Edward Russo reported what happened when they were posted in a store. Unit prices on separate shelf tags decreased consumer expenditures by 1 percent. When the unit prices were also displayed on an organized list, savings were 3 percent. The list format also increased the market share of store brands by 5 percent.

The effect is modest. Take laundry detergent, with invented prices. A 50 ounce bottle at $9.49 costs 19.0 cents an ounce. A 100 ounce bottle at $17.99 costs 18.0 cents an ounce. A 150 ounce jug at $27.99 costs 18.7 cents an ounce, more than the middle size. The biggest container is not the best buy. Python gives the three quotients, and the lesson is that a larger package is not automatically cheaper per unit.

Units can hide the comparison in other ways. Suppose 6 mega rolls of paper towels cost $9.99 and have 90 sheets each, while 8 regular rolls cost $9.49 and have 60 sheets each. By roll, the mega pack is $1.67 a roll and the regular pack is $1.19, so the regular looks cheaper. By sheets, the mega pack is $1.85 per 100 sheets and the regular pack is $1.98, so the mega pack is cheaper. The unit that matches what you use up, here sheets, can reverse the ranking.

Limits apply. The measured effect was modest, and unit price ignores quality, storage and waste. A cheaper per-ounce jar that goes stale before it is finished is not a bargain. Still, the method needs only a division and the right unit. When a tag shows a unit price, check that both products are quoted in the same unit, and when it does not, make your own by dividing the price by the amount.

# Which restaurants get fake reviews
@src Luca and Zervas, Management Science, 2016
@conf solid

Fake reviews are hard to study because they are meant to be invisible. In 2016 Michael Luca and Georgios Zervas found a way in. Yelp runs an algorithm that filters reviews it judges suspicious, and the authors treated those filtered reviews as a proxy for review fraud, an assumption they supported with evidence. About 16 percent of Yelp's restaurant reviews were filtered. Those reviews tended to be more extreme, favorable or unfavorable, than the others.

Which restaurants were involved? The pattern fits an incentive story. A restaurant was more likely to commit review fraud when its reputation was weak, meaning that it had few reviews or had recently received bad ones. Chain restaurants, which benefit less from Yelp, were less likely to commit it. And when a restaurant faced more competition, it became more likely to receive unfavorable fake reviews, which suggests that rivals were part of the picture. The authors also analyzed businesses that Yelp had caught soliciting fake reviews in a sting, a separate dataset, and it supported the main results.

Arithmetic shows why a weak reputation is the easiest to move. Suppose a restaurant has 20 real reviews averaging 3.8 stars. Add five fake five-star reviews and the average becomes 4.04, a gain of almost a quarter of a star. Suppose another restaurant has 400 real reviews averaging 3.8, and add the same five. Its average becomes 3.815. Python gives both results. The same effort buys a visible gain for the small restaurant and almost nothing for the large one.

The limits are real. A filtered review is not proven fake, because the algorithm can be wrong, and the study covers restaurants on one platform in one period. But the incentives it describes should hold more widely. When you read reviews, count them as well as averaging them. A high average on a handful of ratings is the one pattern that is cheapest to manufacture, and a long record of mixed ratings is the one that is hardest.

# When loss aversion shows up and when it does not
@src Ert and Erev, 2013; Walasek and Stewart, 2015; Brown, Imai, Vieider and Camerer, 2020
@conf mixed

Loss aversion is the finding that a loss weighs more than an equal gain. Researchers who looked across many studies find that it is real on average, but that it is not a fixed constant. In a large meta-analysis, Alexander Brown, Taisuke Imai, Ferdinand Vieider and Colin Camerer examined 607 empirical estimates from 150 articles published from 1992 to 2017. The mean coefficient was 1.955, with a 95 percent probability that the true mean lies between 1.820 and 2.105, and few characteristics of the studies were substantially correlated with differences in the estimates.

The average hides a good deal of variation. Eyal Ert and Ido Erev reviewed experiments on decisions under risk and found that losses loom larger than gains in some settings but not in others. They identified six manipulations that make loss-averse behavior more likely: framing the safe option as the status quo, making sure that the loss-averse pattern maximizes the chance of positive outcomes, high nominal payoffs, high stakes, the inclusion of highly attractive risky prospects, and long experiments with no feedback in which working out expected values is hard. They also noted that people may adopt simple strategies such as maximizing the worst outcome, which implies loss aversion, more often when doing so is not costly.

A different challenge came from Lukasz Walasek and Neil Stewart in 2015. Their idea was that loss aversion arises from differences in the range of gains and losses people have experienced. In four experiments they manipulated the range of gains and losses that participants saw while their loss aversion was being measured. They were able to find loss aversion, loss neutrality, and even the reverse of loss aversion.

What does a coefficient mean in money? Offer a coin flip that loses $100 on tails. In the simplest version of the model, a person with a coefficient of 1.5 needs a win of $150 on heads to accept. At the average of 1.955, the required win is $195.50. A person with 1.0 is neutral and accepts anything above $100. Python gives the same figures.

So the safe reading is that people on average are about twice as sensitive to losses as to gains in many tasks, with large differences by setting, stakes and what they have recently seen. Your reference point is partly made by context, and a stake that feels like a loss in one frame may feel neutral in another.

# A discount for cash or a fee for cards?
@src Expressions Hair Design v. Schneiderman, U.S. Supreme Court, 2017; prospect theory
@conf mixed

A store pays a fee when a customer pays by credit card, and it can pass the fee on in two ways that look identical on paper. It can post a card price of $103 and give $3 off for cash. Or it can post a price of $100 and add a $3 surcharge for cards. In both cases cash buyers pay $100 and card buyers pay $103, which Python confirms. Yet the two labels do not feel the same, and the law has treated them differently.

New York's General Business Law section 518 barred sellers from adding a surcharge on a customer who elects to use a credit card, while allowing a discount for paying cash. A group of merchants challenged the law, and in Expressions Hair Design v. Schneiderman, decided on March 29, 2017, the Supreme Court held that a price control that prevents communicating a surcharge implicates freedom of speech under the First Amendment. The reasoning rested on the law regulating the communication of prices rather than the prices themselves. The Court vacated the lower court's ruling and sent the case back to be decided on that basis. A federal ban on surcharges that Congress passed in 1976, the Court's opinion recounts, expired in 1984.

Why would anyone care about the words? Prospect theory, developed by Daniel Kahneman and Amos Tversky, says that people measure outcomes from a reference point and that losses weigh more than gains. If $100 is the reference, a $3 surcharge is a loss. If $103 is the reference, a $3 discount is a gain. The merchants who sued wanted to post the lower price and describe the card fee as an extra charge, which the state's law did not allow, while it did allow the wording of a discount. The case turned on whether that wording is speech, and the Court did not decide how shoppers respond to it.

The example shows how a reference point can be set by wording alone. When two prices are both honest, the arithmetic is the same, and the difference is in how the gap is described. When a bill shows a discount or a fee, restate it to yourself as the two final prices and see whether your sense of the deal changes.

# What a one point fee takes over 35 years
@src U.S. Department of Labor, A Look at 401(k) Plan Fees; compounding checked in Python
@conf solid

A fund or plan fee is quoted as a small yearly percentage of the balance, and it comes out of returns before you see them. The U.S. Department of Labor publishes a worked example for 401(k) savers. Assume an employee has 35 years until retirement and a balance of $25,000, with no further contributions. If investments average 7 percent a year and fees and expenses reduce that average by 0.5 percent, the balance grows to $227,000. If fees and expenses are 1.5 percent, it grows to only $163,000. The department says that the 1 percent difference reduces the balance at retirement by 28 percent.

Python reproduces the example. At a net return of 6.5 percent, $25,000 grows to $226,556 over 35 years, and at 5.5 percent it grows to $162,846. The gap is $63,711, which is 28.1 percent of the larger balance. A fee of one point is one seventh of a 7 percent return, but it takes 28 percent of the result, because each year's fee removes not only that year's growth but also everything that growth would have earned afterward. Against a fee-free 7 percent, which would give $266,915, the 0.5 percent fee costs $40,358, or 15.1 percent, and the 1.5 percent fee costs $104,069, or 39.0 percent.

The example is a snapshot with fixed assumptions, and with a single deposit it is the case in which a fee does the most damage in percentage terms. Real returns vary from year to year. A saver who adds $5,000 at the end of each year for 35 years, instead of making one deposit, ends with $620,173 at 6.5 percent and $501,257 at 5.5 percent. The gap is $118,917, or 19.2 percent. That is smaller as a share of the balance, because the later deposits have less time in which to compound, though larger in dollars.

The department's booklet also notes that the number of investment options and the level of services in 401(k) plans have grown, and fees can pay for those services. The point is not that fees are never worth paying. It is that a fee is charged every year, whatever the market does, and that what it buys should be set against what it removes. In 2010 Eugene Fama and Kenneth French found that the costs of active management show up as lower returns to investors in aggregate.

The practical step is to find the fee line on a plan statement or fund page and put it beside the return you expect. A fee that sounds small, such as 1 percent, is a larger share of a modest return than of a large one, and over three decades it is large in dollars.

# What each insurance dollar pays back
@src Affordable Care Act minimum medical loss ratio rule; Sydnor, AEJ: Applied Economics, 2010
@conf solid

An insurance company collects premiums from many people and pays claims to a few. It must collect more than it pays, because it also has costs and a profit to cover. The share of premiums paid out as claims is called the loss ratio. For health insurance it is the medical loss ratio. The Affordable Care Act of 2010 set a floor: 85 percent for the large group market and 80 percent for the individual and small group markets, with rebates to consumers when an insurer spends less.

The numbers mean something concrete. Out of a $1,000 premium, an insurer at the 85 percent floor pays an average of $850 back in claims and keeps $150 for costs and profit, and one at 80 percent pays $800. Insurance is a bet that on average pays back less than it costs, and it is worth having because the person who needs a large payout would have no way of covering it.

That is why small-stakes insurance is puzzling. In a 2010 paper, Justin Sydnor used data on consumers' choices of deductibles for home insurance. Most customers purchased low deductibles despite costs significantly above the expected value, and fitting their choices to a standard model of risk aversion yielded implausibly large measures of risk aversion.

The break-even rule is simple. Suppose, as an invented example, that paying $100 more a year cuts a deductible by $500. It pays off on average only if the chance of a claim is above 100 divided by 500, or 20 percent. At a 5 percent chance the expected saving is $25, and the extra premium is four times that. An extended warranty is the same calculation. A $120 plan that covers a $300 repair breaks even only if the chance of needing the repair is 40 percent or more. Python gives each ratio.

None of this says that insurance is a mistake. A warranty may be worth buying if a repair would be a hardship, or if the cost of dealing with a broken product is high. The calculation is a way to see what you are paying for, which is protection against a loss you cannot easily absorb.

# How much income is enough, by region of the world?
@src Jebb, Tay, Diener and Oishi, Nat Hum Behav, 2018
@conf mixed

In 2018 Andrew Jebb, Louis Tay, Ed Diener and Shigehiro Oishi asked whether happiness rises indefinitely with income or whether there is a point at which more money no longer helps. They used the Gallup World Poll, a representative sample of over 1.7 million individuals worldwide. Controlling for demographic factors, they fitted spline regression models, which are lines allowed to bend, to find points of income satiation, where the slope flattens.

Two kinds of well-being gave two answers. Life evaluation is how people judge their lives overall, and emotional well-being is the quality of daily feeling. Globally, the satiation point was $95,000 for life evaluation and $60,000 to $75,000 for emotional well-being. The gap between the two is $20,000 to $35,000, which suggests that daily mood and the overall verdict respond to money differently.

The global figures hide differences. There was substantial variation across world regions, with satiation occurring later in wealthier regions. In certain parts of the world, incomes beyond satiation were associated with lower life evaluations. The authors read this as a degree of happiness adaptation and as evidence that money influences happiness through both the fulfillment of needs and increasing material desires.

The finding is one input to a disputed question. A 2021 study by Matthew Killingsworth, using reports collected at random moments, found no plateau in well-being up to high incomes, and in 2023 he, Daniel Kahneman and Barbara Mellers reported, after an adversarial collaboration, that happiness flattened with income only for the least happy people and kept rising for the happier ones. Method matters here: a spline looks for a bend, and whether a bend exists depends on the measure, the sample and the specification. The data are survey associations, not experiments, so higher income may travel with other things, such as health, jobs and where people live.

The ratios suggest something useful. $95,000 is about 1.27 times $75,000 and about 1.58 times $60,000, so the estimates differ by less than a factor of two, which is small compared with the range of incomes in the world. A number such as this describes where, on average, a group's well-being curve flattens, and not a figure that any one person's life will reach. If money seems to stop helping, the next question to ask is which kind of well-being has stopped, and what else is changing as income rises.

