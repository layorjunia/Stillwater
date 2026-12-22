@series sell
@conf mixed

# What the mugs did to the Coase theorem
@src Kahneman, Knetsch and Thaler, 1990; Plott and Zeiler, 2005; Isoni, Loomes and Sugden, 2011
@conf mixed

The Coase theorem says that when people can trade freely and cheaply, an object ends up with whoever values it most, no matter who held it at the start. If that is right, handing coffee mugs to a random half of a classroom should barely matter, because owners who care little about a mug would sell to students who care more. In 1990 Daniel Kahneman, Jack Knetsch and Richard Thaler turned the prediction into an experiment. Mugs were given at random to half the subjects, and a market for them was held. The theorem predicts that about half the mugs will change hands, and the paper reports that observed volume was always significantly lower.

The arithmetic behind "about half" is easy to check. Put 20 people in a room and give 10 a mug. The 10 who value mugs most should end up holding them, and a random handout makes each of those 10 an owner with probability one half. So on average 5 mugs start in the wrong hands and 5 trades should follow. A Python simulation gives 4.998, and the exact answer is 5. The experimenters also ran markets for tokens redeemable for assigned cash amounts, and those produced the predicted volume. That pointed away from the usual escape route for the theorem, which is that arranging deals costs something. Owning a mug itself seemed to hold people back, and the authors called the pattern the endowment effect.

The finding has been challenged on method. In 2005 Charles Plott and Kathryn Zeiler ran experiments with anonymity, extensive training on the procedure for stating prices, and a modified incentive-compatible mechanism. They reported no gap between what people would pay and what they would accept, and argued that earlier gaps came from subjects' misconceptions about the procedure. In 2011 Andrea Isoni, Graham Loomes and Robert Sugden used similar procedures and also found no gap for mugs. They did find a significant, persistent gap for lotteries, and they noted that unpublished lottery data from Plott and Zeiler's own study showed the same thing. Plott and Zeiler replied that they had used lotteries only as paid practice, that a footnote in their paper reported contamination in the lottery data, and that their aim was to test the endowment effect theory.

So the evidence supports a narrower claim than the textbook version. The gap shows up in the standard setups, its size depends on how a price is elicited and how much practice people have had, and it is not a fixed law. A practical test is to ask what you would pay to buy something you own, if you did not have it. When that number is far below the price you would demand to sell, the difference is what ownership adds.

# The taxi screen that suggested the tip
@src Haggag and Paci, American Economic Journal: Applied Economics, 2014
@conf solid

In a New York City taxi, a payment screen in the back seat asks you to choose a tip before the card is charged. In 2014 Kareem Haggag and Giovanni Paci used those screens to measure how much a suggestion matters, drawing on data for over 13 million rides. One of the two companies that supplied the screens showed buttons of $2, $3 and $4 for fares under $15, and buttons of 20, 25 and 30 percent of the fare for fares of $15 or more. The other company's buttons in 2009 were 15, 20 and 25 percent.

The $15 line is what makes the study work. A ride costing $14.90 and one costing $15.00 are nearly the same ride, and the authors checked that distance, duration, passenger count and time of day barely differ across the line. The buttons do differ. At $14.90 the middle button is $3, which is 20.1 percent of the fare. At $15.00 the middle button is 25 percent, or $3.75, and the outer buttons move from $2 and $4 to $3.00 and $4.50. Across the line the average tip jumped by about 30 cents, which the authors describe as more than 10 percent of the average tip at that point and which is about 40 percent of the 75 cent rise in the middle button. The jump was similar for riders alone and for groups of two, three or four, at 27 to 32 cents.

The study also carries a warning. When the suggested amounts were higher, a larger share of customers chose to leave no tip on the card, so a high default raises the average while losing some tippers. The authors backed the line-crossing result with a second comparison that used the quasi-random assignment of riders to cabs with each company's screens, which covers a wider range of fares.

Why would a button matter? The authors proposed three explanations: deciding on a tip takes effort, a suggestion hints at what is normal, and people dislike departing from the options shown. Their data did not favor one over the others. This is the same pull that makes a default work in retirement plans, only small and repeated thousands of times a day. If you want your tip to follow your own rule, decide it before the screen appears, and remember that the middle button is a design choice made by someone else.

# When six states banned tipping
@src Lynn and McCall, Journal of Socio-Economics, 2000; Wikipedia, Tip (gratuity)
@conf solid

Tipping came to the United States from Europe in the 1850s and 1860s, and for decades many Americans disliked it. Many Americans thought it inconsistent with egalitarian values. Six states passed laws making tipping illegal. The earliest was Washington in 1909, and the last of the laws was repealed in Mississippi in 1926, seventeen years later. Enforcement was problematic. Prohibition, which began in 1919, pushed hotels and restaurants to welcome tips as a way to supplement what they paid staff, and the custom settled in.

Today the common belief is that tips reward good service. Michael Lynn and Michael McCall tested that in 2000 with a meta-analysis, which pools earlier studies into one estimate. They combined seven published and six unpublished studies covering 2,547 dining parties at 20 restaurants. Tip size was positively and significantly related to ratings of the service, but the link was much smaller than is generally supposed. They then checked three other explanations: the customer's mood, how often the customer visits, and servers favoring people who tip well. None of them accounted for the relationship.

Their conclusion was that tippers do care about being fair to servers, but that concern is too weak for tip size to serve as a valid measure of how well a server performed, or for tipping to work as an effective incentive. Other research fits that picture. In studies by Bruce Rind and his colleagues, small gestures such as a note about next week's special or a happy face drawn on the check changed tips, which suggests that tips respond to things other than the meal itself.

The practical reading is that a tip in the United States is mostly a custom and part of how workers are paid, with service nudging the amount only a little. On a $60 check, 15 percent is $9 and 20 percent is $12, so the usual range is only about $3 wide. Knowing that can make the decision less loaded. You can treat the tip as part of the price of eating out, and still use the amount to say thank you.

# The draft pick who kept getting minutes
@src Staw and Hoang, Administrative Science Quarterly, 1995; Camerer and Weber, 1999; Keefer, 2016
@conf mixed

A team that has spent a high draft pick on a player cannot get that spending back. If the player is no better than the alternatives, sound judgment says to play whoever helps the team win, and to ignore the sunk cost. In 1995 the organizational psychologist Barry Staw and Ha Hoang tested whether National Basketball Association teams do that. They treated draft order as a measure of what a team had sunk into a player, since early picks cost more, and then asked whether it predicted playing time, being traded and staying in the league. It was one of the first quantitative field tests of the sunk-cost effect.

It did. Teams gave more playing time to their most highly drafted players and kept them longer, even after the authors controlled for on-court performance, injuries, trade status and position. The obvious objection is that scouts may know things that statistics miss, so draft order could stand in for hidden talent. In 1999 Colin Camerer and Roberto Weber reexamined the same data with that objection in mind, and tested alternative explanations. They found that evidence of escalation persists, although it is weaker both in duration and in magnitude.

A later study looked at football. In 2016 Quinn Keefer used the structure of the National Football League draft, where first-round picks receive a pay premium, to compare players taken just before and just after the line between the first and second rounds, who should be about equally good. A 10 percent increase in a player's salary cap value yielded an additional 2.7 games started for players near that cutoff. Despite being no more productive, the first-round selections started significantly more games.

None of this proves that every decision to keep a costly player is a mistake. Past spending can carry information, and these studies cannot see everything a coach knows. The finding is that the price paid keeps predicting who plays after performance is accounted for, and that the effect is weaker, in size and in how long it lasts, once the alternatives are considered. A useful check, in sports or at work, is to notice when you are giving a person or a project extra chances because of what was invested in it, and ask what you expect from it next.

# When gas gets dearer, drivers drop a grade
@src Hastings and Shapiro, Quarterly Journal of Economics, 2013
@conf solid

Economists treat money as fungible, which means that a dollar has no label. In 2013 Justine Hastings and Jesse Shapiro designed a test of that idea using gasoline. Stations sell regular, midgrade and premium, and when crude oil moves, the prices of all three move together by about the same number of cents. The price gap between grades stays put, so a driver whose money has no labels should respond only to being poorer. The authors used purchase records from a large grocery chain with gas stations, covering 61,494 households and more than 10 million transactions between 2006 and early 2009.

If a $1 rise in gasoline prices simply made a household poorer, it should act as if its income had fallen by about what the extra spending costs. The authors put that at roughly $1,200 a year for a typical household, and a worked case in the paper agrees: the 2008 jump from $2.98 to $4.10 a gallon means an annual loss of $1,313 for a typical household that buys about 1,183 gallons a year. What they found was that drivers moved from premium and midgrade toward regular far more than a loss of that size could explain. A $1 rise raised the share of regular by 1.4 percentage points. A change of $1,000 in spending on gasoline moved the regular share about 15 times as much as a change of $1,000 in total spending. From a cross-sectional estimate of how income affects grade choice, the authors calculated that matching a 1.4 point shift would take an income loss of nearly $100,000.

They compared three psychological accounts of the pattern. A simple model of category budgeting, in which people keep a mental budget for gas, fit the data well. Models of loss aversion and of salience each captured part of how choices changed over time. The study does not show that people are irrational, since a driver may reasonably decide that a better grade is a luxury when fuel hurts. It does show that the "gas money" account in people's heads behaves like a separate envelope.

The same logic shows up when a grocery bill or a heating bill jumps. The money that pays for it is the same money that pays for everything else, so it is worth asking whether you would cut back on the category if the same dollars had been taken from somewhere else.

# Movers who brought the old rent along
@src Simonsohn and Loewenstein, Economic Journal, 2006; psychology of contrast effects
@conf solid

When you are unsure what something is worth, a prominent number can shape your answer, even if it has nothing to do with the thing. In 2006 Uri Simonsohn and George Loewenstein asked whether this happens with one of the biggest purchases people make, housing. Their idea was that a person who moves arrives with a sense of what a home costs, taken from the last place, and uses it as a yardstick in the new place.

They tested it on 928 movers from the Panel Study of Income Dynamics, a long-running survey of American families. The prediction was that people moving from more expensive cities would rent pricier apartments than movers from cheaper cities, after controlling for wealth and tastes. The data supported it. The authors also predicted that as movers settled in and saw local prices, they would adapt, so the effect of the earlier city would fade, and the data supported that too. They argued that differences in unobserved wealth, in taste, or in how much people knew about the new market did not explain the pattern.

Consider an invented example to see what the claim means. Suppose two households move to a city where a typical one-bedroom rents for $1,500, one from a city where such an apartment costs $2,400 and one from a city where it costs $1,200. If each dollar of difference in the old rent pulled the new rent up by 10 cents, the first household would spend $120 more a month than the second, which is $1,440 a year, for the same apartment. The 10 cents is made up to show the arithmetic, and the paper itself has to be consulted for the estimated size.

The finding is a good example of why anchoring matters outside the laboratory. It is less about being fooled by an arbitrary number and more about carrying a reference point that no longer applies. A practical use, when you move or change jobs, is to write down what the place offers in space, commute and safety before you compare it with what you paid before. The old price is a fact about the old city, and the new city's market is the only one you are buying in.

# What the lottery winners did with the money
@src Imbens, Rubin and Sacerdote, 2001; Hankins, Hoekstra and Skiba, 2011; Lindqvist, Östling and Cesarini, 2020
@conf solid

Stories about lottery winners are usually told as warnings, but the people who bought a ticket are a poor basis for conclusions, since winners are rarely compared with anyone. Researchers found a better design. Among people who play, the size of the prize is random, so comparing big winners with small winners who played just as often shows what the money itself did.

In a 2001 study, Guido Imbens, Donald Rubin and Bruce Sacerdote surveyed people who played the Massachusetts lottery in the mid-1980s. Unearned income reduced labor earnings, with about 11 cents of earnings lost for each extra dollar, and larger effects for people aged 55 to 65. After receiving about half their prize, winners saved about 16 percent of it. On $10,000 of unearned income, 11 cents on the dollar is $1,100 less in earnings.

In Florida, Scott Hankins, Mark Hoekstra and Paige Skiba compared winners who randomly received $50,000 to $150,000 with small winners. They asked whether a large cash transfer keeps financially struggling people out of bankruptcy. It only postponed bankruptcy and did not prevent it, and large winners who later filed had similar net assets and unsecured debt as small winners. Hankins and Hoekstra also examined prizes of $25,000 to $50,000 and found no statistically significant or economically meaningful change in divorce rates, though single women were less likely to marry.

The Swedish results are the most reassuring. In a 2020 study, Erik Lindqvist, Robert Östling and David Cesarini surveyed lottery players and found that large winners had sustained increases in overall life satisfaction that lasted over a decade. Effects on measures of happiness and mental health were significantly smaller. A separate Swedish study of administrative records found no evidence that wealth affected adults' mortality or health care use, apart from a possible small drop in the use of mental health drugs.

These studies fit together in a plain way. Money changes how people work and how satisfied they say they are with life, it delays financial trouble more than it removes it, and it did not visibly change divorce rates or adult health in these samples. The limits are real. The Florida prizes ranged from $25,000 to $150,000, far from the biggest jackpots, and ticket buyers are not a random slice of the population.

# When a lower starting bid ends higher
@src Ku, Galinsky and Murnighan, Journal of Personality and Social Psychology, 2006
@conf solid

Anchoring says that a first number pulls later numbers toward it. In a negotiation a high first offer tends to raise the final price, which is why the advice to start high is so common. In 2006 Gillian Ku, Adam Galinsky and Keith Murnighan reported that auctions work the other way round. Across six studies using a diverse set of methods, they found that in the social setting of an auction, lower starting prices result in higher final prices.

They identified three processes. First, a low starting price lowers the barrier to entry, so more people bid, and more bidders push up the final price. Second, a low start entices bidders to invest time and energy, which creates sunk costs, and people then escalate their commitment. Third, the traffic itself can lead bidders to infer value in the item, on the thought that so many people would not bid on something worthless. The authors also showed that when a barrier limits traffic, with a misspelled brand name as one example, anchoring's usual effect returns and the starting price pulls the final price in its own direction.

The first process can be seen with arithmetic. Suppose each bidder values an item at a random amount between $0 and $100, and that in an ascending auction the winner ends up paying about what the second-highest bidder was willing to pay. With 2 bidders, the expected price is $33.3. With 5 bidders it is $66.7, and with 10 bidders it is $81.8. A Python simulation agrees with the formula, which is 100 times the number of bidders minus one, divided by the number of bidders plus one. The opening number itself never enters the calculation. What lifts the price is the size of the crowd that a low opening attracts.

The finding has boundaries, and the paper maps them. It does not say that every seller should open at a dollar, and it concerns open markets in which people can join easily and see that others are bidding. Where something keeps traffic away, such as an unusual listing or a high entry price, a low start loses its advantage, and a high number anchors in the familiar way. A seller can therefore think of the opening price as a tool for admission. For a buyer, the practical point is that a final price in a busy auction partly reflects how many people showed up and how much time they had already spent. Before raising a bid, ask whether you would pay that price if you had just arrived.

# The passive savers who only save by default
@src Chetty, Friedman, Leth-Petersen, Nielsen and Olsen, Quarterly Journal of Economics, 2014
@conf solid

Governments have two main ways to raise retirement saving. One is to subsidize it, with tax breaks that reward people who put money into a retirement account. The other is to change what happens if people do nothing, such as employer contributions that arrive automatically. In 2014 Raj Chetty, John Friedman, Soren Leth-Petersen, Torben Nielsen and Tore Olsen compared the two using 41 million observations on savings for the population of Denmark.

Subsidies did little for total saving. People who respond to a tax break mostly move money they already have from taxable accounts into the retirement account, which adds nothing to their wealth. The authors estimated that each dollar of government spending on subsidies increased total saving by only one cent. Put into numbers, a program that spent a million dollars would raise saving by about $10,000.

Automatic contributions were different. Policies that raise retirement contributions when individuals take no action increased wealth accumulation substantially. The paper explains the difference by splitting people into two types. About 15 percent are active savers who respond to subsidies, mainly by shifting assets across accounts. About 85 percent are passive savers who ignore subsidies and are heavily influenced by contributions made on their behalf. Active savers tend to be wealthier and more financially sophisticated.

That split is the point. The group that most needs a retirement plan is the passive majority, and a policy that asks them to act reaches few of them. The authors conclude that automatic contributions work better for three reasons: subsidies induce relatively few people to respond, they cause a lot of crowd-out among those who do, and they do not raise the savings of the passive people who are least prepared for retirement.

There are limits. Denmark's pension system and tax rules differ from those elsewhere, so the results may not carry over exactly to other countries. The study measures saving, not whether people were better off, and it does not say that subsidies are useless, only that they were inefficient at raising total saving. For a saver, the practical point is that an automatic transfer is not a crutch. It is how the Danish evidence says most people end up saving.

# Did automatic enrollment push workers into debt?
@src Beshears, Choi, Laibson, Madrian and Skimmyhorn, NBER working paper, 2019
@conf solid

Automatic enrollment is one of the best-supported tools in retirement policy, because it raises the share of workers who save. A natural worry follows. A worker whose paycheck shrinks by a few percent may borrow to make up the difference, perhaps on a credit card, so that the saving is offset by debt. If that happened a lot, the policy would help less than it seems.

In 2019 John Beshears, James Choi, David Laibson, Brigitte Madrian and William Skimmyhorn tested the worry using a natural experiment. The United States Army began automatically enrolling newly hired civilian employees into the Thrift Savings Plan, the federal government's retirement plan, which let the researchers compare workers hired just before and just after the switch. The researchers then followed credit records. Four years after hire, automatic enrollment caused no significant change in credit scores, with a point estimate of 0.001 standard deviations. It also caused no significant change in debt balances excluding auto loans and first mortgages, with a point estimate of minus 0.6 percent of annual salary. For an employee earning $60,000, 0.6 percent is $360, and since the estimate was not statistically different from zero, it should not be read as evidence that debt fell.

The picture is less tidy for the large loans. In the main regression, auto loan and first mortgage balances showed no significant increase, but in alternative specifications the estimated increases were economically and statistically significant. The authors say plainly that the main specification found no significant rise, while others did. That is a reason to treat the result as an absence of evidence of offsetting debt for credit cards and other borrowing, and not as proof that offsetting never happens through bigger purchases.

The study speaks about one group, civilian Army employees, and four years of follow-up, in a plan with its own default and matching rules. Other employers, with different default rates and different workers, could see different results.

The broader point is about how to test a policy. Instead of arguing about whether people will offset saving with debt, the researchers looked for the debt in the credit records. On the credit measures they could see, the new saving did not appear to be financed by borrowing.

