@series sell
@conf mixed

# The stock premium the models could not explain
@src Mehra and Prescott, J. Monetary Economics, 1985; Benartzi and Thaler, QJE, 1995; Dimson et al., 2006
@conf mixed

Over most long periods, American stocks have paid far more than Treasury bills. The gap is called the equity premium, and in 1985 Rajnish Mehra and Edward Prescott asked how large a standard economic model says it should be. Using United States data for 1889 to 1978, they found that the restrictions the model places on the average returns of stocks and Treasury bills were strongly violated. The observed premium was about 6 percent a year. A calibrated model with reasonable levels of risk aversion produced a premium of less than 1 percent. They called the mismatch a puzzle.

The gap matters because of compounding. Take round numbers: $10,000 growing at 1 percent a year becomes $13,478 after 30 years, while at 7 percent, six points more, it becomes $76,123, which is 5.6 times as much. Over 90 years the ratio is about 180 to 1, which Python confirms. In the model, stocks should pay only a little extra because risk counts only to the extent that returns move with consumption, and American consumption grew smoothly while stock prices lurched. To justify a premium of 6 percent, people would have to fear risk far more than reasonable estimates allow.

In 1995 Shlomo Benartzi and Richard Thaler offered a behavioral answer, myopic loss aversion. Investors are loss averse, meaning that losses weigh more than equal gains, and they look at their portfolios often even when they are saving for decades. Looking often turns a long-term holding into a string of short bets in which losses are frequent and visible. In their simulations, the size of the premium was consistent with previously estimated parameters of prospect theory if investors evaluate their portfolios annually. Other explanations include rare disasters, taxes and market frictions, and none of them is generally accepted.

Two cautions apply. The premium may be smaller than the 1889 to 1978 figure suggests. A study of 17 countries by Elroy Dimson and colleagues, covering 106 years to 2005, measured a historical world premium of 4.7 percent a year over Treasury bills and inferred that investors expect around 3 to 3.5 percent on a geometric mean basis. Philippe Jorion and William Goetzmann reported in 1999 that, across 39 markets from 1921 to 1996, American stocks had the highest real return, 4.3 percent against a median of 0.8 percent elsewhere, which suggests the American record may reflect survivorship. And a premium is a historical average for a risky payoff, not a promise. When you see a claim such as "stocks return 7 percent," ask which years, which country, and measured against what.

# Why investors buy the stocks next door
@src French and Poterba, 1991; Huberman, Review of Financial Studies, 2001; Coval and Moskowitz, 1999
@conf solid

A textbook investor spreads money across the world's stock markets in proportion to their size. Real investors do not. In 1991 Kenneth French and James Poterba measured how far from that ideal they are, using data from the late 1980s. Japanese investors kept over 98 percent of their stock holdings in Japan, and American investors about 94 percent in the United States, though neither country was anywhere near the whole market. Using a simple model, the authors calculated that holdings like these imply investors expect returns in their home markets to be several hundred basis points higher than elsewhere. They argued that the bias comes from investors' own choices and not from legal or institutional barriers.

To see what "several hundred basis points" means, imagine a gap of 3 points, with 7 percent expected at home and 4 percent abroad. Over 20 years, $10,000 would grow to $38,697 at home and $21,911 abroad. Few investors say they believe that, yet their holdings behave as if they do.

The bias also appears inside a single country. In a 2001 paper, Gur Huberman studied the shareholders of the regional Bell telephone companies in the United States. A customer of one regional company was more likely to own shares in that company than in a Bell company serving another area, and held larger amounts of it. He tied this to the tendency of workers to hold their own employer's stock in retirement accounts and to home country bias, and he described the pattern as investing in the familiar. He also pointed to wishful thinking as a possible reason. In 1999 Joshua Coval and Tobias Moskowitz found that American investment managers prefer locally headquartered firms, especially small, highly levered firms that produce nontraded goods. They suggested that asymmetric information between local and nonlocal investors may be at work, since a nearby manager may really know more about a nearby company.

So home bias is probably a mixture. Some of it may have reasons, such as better information about what is close, and some looks like familiarity. The limits are plain. French and Poterba's figures describe the late 1980s, so they show how large the bias was then and not how large it is now. A way to apply the idea is to ask how much of what you own depends on your country, your employer or your town, and whether you would choose that share on its merits.

# Skill or luck in a fund manager's record?
@src Fama and French, Journal of Finance, 2010; Barras, Scaillet and Wermers, Journal of Finance, 2010
@conf solid

Suppose 1,000 fund managers have no skill at all, and each has a 50 percent chance of beating its benchmark in any given year. After one year, 500 have beaten it. After three years in a row, 125 have. After five years, about 31 have, and after ten years about one has. Python gives 31.25 and 0.98. Nobody did anything special, yet a few managers have a long streak, and a newspaper can call them stars. With thousands of funds, streaks of this size are expected.

Two papers in 2010 tried to separate the lucky from the skilled. Eugene Fama and Kenneth French studied actively managed United States equity funds. Their first finding was about the group. The aggregate portfolio of these funds is close to the market portfolio, but the high costs of active management show up intact as lower returns to investors. Using bootstrap simulations, which reshuffle the data to see what luck alone would produce, they concluded that few funds produce benchmark-adjusted expected returns sufficient to cover their costs. When the costs in expense ratios were added back, they found evidence of skill and of inferior performance only in the extreme tails of the cross-section of funds.

Laurent Barras, Olivier Scaillet and Russ Wermers used a technique that controls for false discoveries, which are funds that look significant by luck alone. Alpha, in finance, is the return beyond what a fund's market exposures explain. They found that 75 percent of funds had zero alpha net of expenses. A significant proportion of funds were skilled, with positive alpha, before 1996, but almost none were by 2006.

The results do not say that no manager is ever good, and they cover one market and one period. They say that a track record mixes skill with luck, and that the mix leans toward luck when the record is short and the number of funds is large. A five-year streak among thousands of funds is what chance produces. A useful question to ask of any record is how many similar funds there were at the start, since the winners are the ones you hear about.

# The funds that vanished from the record
@src Carhart, Carpenter, Lynch and Musto, 2002; Elton, Gruber and Blake, 1996
@conf solid

A fund company advertises that its funds beat the market over the last ten years. The claim may count only the funds that still exist. Funds that did badly are often closed or merged into others, and when they vanish, their records vanish with them. Averages of what remains look better than what a buyer at the start would have got. This is survivorship bias.

In 2002 Mark Carhart, Jennifer Carpenter, Anthony Lynch and David Musto studied the problem in a large data set of mutual funds. They found that funds disappear primarily because of multi-year poor performance. Because of that rule, the bias in average performance tends to grow with the length of the sample. It was economically small, 7 basis points a year, for one-year samples, and about one percent a year for samples longer than fifteen years. An earlier study by Edwin Elton, Martin Gruber and Christopher Blake in 1996 put the bias at 0.9 percent a year.

A toy example shows how it works. Give 1,000 funds identical, zero skill: each earns a random return averaging 7 percent a year with a standard deviation of 15 percent. After five years, close the worst fifth. The average of all funds is still 7 percent, but the average of the survivors is about 9.35 percent, and the gap is 2.35 points a year. A Python simulation gives 2.345, and the exact formula gives 2.348. The funds are no better, only the sample has changed. The real figures are smaller because real funds are closed on messier rules, and the toy example is invented to show the mechanism, not to measure it.

The same trap hides in any list of winners: the best-rated funds, the companies that make up an index today, the businesses that survived. When you see a long record, ask how many funds started the period and how many are still around. The average that matters to a buyer is the one that includes the dead.

# Zero percent financing or the cash rebate?
@src Stango and Zinman, Journal of Finance, 2009; loan arithmetic checked in Python
@conf solid

A common car-dealer choice is between two offers: financing at 0 percent, or a cash rebate that comes off the price if you take a loan elsewhere or pay in full. The question is which is worth more, and it can be answered with arithmetic. Take a $30,000 car and a 60-month term. With 0 percent financing the payment is $30,000 divided by 60, or $500 a month, and you pay exactly $30,000, ignoring taxes and fees.

Now suppose the other offer is a $3,000 rebate, and you finance the remaining $27,000 at 5 percent for 60 months. The payment is $509.52, and the total paid is $30,571. The zero percent deal costs $571 less. The rebate would have to be larger to win. At a 5 percent loan, a payment of $500 a month supports a loan of $26,495, so the break-even rebate is $30,000 minus $26,495, or about $3,505. A rebate of $3,000 falls short, and one of $4,000 would come out ahead.

The break-even moves with the rate you would otherwise pay. If you could borrow at 2 percent, the break-even rebate is about $1,474, so a $3,000 rebate beats the zero percent offer. If your alternative is a loan at 8 percent, the break-even is about $5,341, and zero percent wins unless the rebate is large. A zero percent loan is valuable in proportion to the interest you would otherwise pay. Someone who would pay cash faces a related question, since the zero percent loan is worth whatever that cash could earn in the meantime.

Why do people misjudge these? In a 2009 paper in the Journal of Finance, Victor Stango and Jonathan Zinman showed that people tend to linearize growth, which they called exponential growth bias, and that it leads them to underestimate the interest rate implied by a loan's other terms. Households with more bias borrowed more and saved less. A difference of $9.52 in the monthly payment does not look like a $571 difference in total cost, because the interest is spread across 60 payments.

The details vary, since some offers can be combined and some need top credit. The method is general. Turn each offer into the total you will pay, then compare them at the interest rate you would really face. The one with the lower total wins, whatever the advertisement shouts.

# What goes into a credit score
@src Fair Isaac (FICO) published weights; Consumer Financial Protection Bureau estimates; credit scoring history
@conf solid

A credit score is a number, usually between 300 and 850, that estimates how likely someone is to repay borrowed money. The idea is older than the number. Bill Fair and Earl Isaac created their first scoring system in 1958, and the company then known as Fair, Isaac, and Company introduced the FICO score in 1989. In 1995 Freddie Mac had lenders use credit scoring for new mortgage applications, which pushed it into ordinary life. Three bureaus, Experian, Equifax and TransUnion, hold the records, and because their files can differ, so can the scores. The bureaus introduced a competitor, VantageScore, in 2006.

FICO publishes the categories and their weights. Payment history counts for 35 percent, and amounts owed, including how much of your available credit you are using, counts for 30 percent. Length of credit history is 15 percent. New credit, meaning recent applications and new accounts, is 10 percent, with inquiries from the last 12 months considered. The mix of credit types, such as cards and installment loans, is the last 10 percent. The weights sum to 100, and they describe the general model, so a particular person's mix of factors will differ. Income is not on the list.

The amounts-owed category is easy to test with arithmetic. Utilization is the balance divided by the limit. A $1,500 balance on a card with a $5,000 limit is 30 percent. The same balance on a $10,000 limit is 15 percent, and paying the $5,000 card down to $500 brings it to 10 percent. Python confirms each ratio. Nothing in the formula cares how rich you are, only how much of your limit you are using.

Scores are used well beyond loans. Lenders use scores to decide whether to approve a loan and what rate to offer. The system also misses some people. A 2025 update from the Consumer Financial Protection Bureau estimated that 2.7 percent of adults, about 7.0 million, had no record at any bureau in December 2020, and that 87.5 percent had a scored credit record. The update also corrected the bureau's earlier estimate of about 26 million credit invisible adults in 2010 to 13.5 million.

The score summarizes a few habits that predict repayment: paying on time, not leaning hard on limits, a record of some length, and a restrained pace of new accounts. That is why it moves when a balance moves.

# Where the first mortgage payments go
@src Standard amortization formula; worked example computed in Python
@conf solid

A fixed-rate mortgage has the same payment every month, but the split between interest and principal changes each month. Take a $300,000 loan at 6.5 percent for 30 years, which is an example and not a current rate. The monthly payment is $1,896.20, from the standard formula. Let r be the monthly rate and n the number of months. The payment is the loan times r times the power of one plus r raised to n, divided by that same power minus one.

In the first month, the interest is $300,000 times 0.065 divided by 12, or $1,625.00. That leaves $271.20 of the payment to reduce the balance. The next month's interest is figured on the new, slightly smaller balance, so a bit less goes to interest and a bit more goes to principal. This slow shift is called amortization. In the first year you pay $19,401 in interest and only $3,353 in principal, and the balance falls to $296,647. After five years you have paid $94,605 in interest and $19,167 in principal, and still owe $280,833. Principal does not exceed interest in the monthly payment until month 233, which is about 19 and a half years in.

Over the full 30 years you would pay $682,633 in total, of which $382,633 is interest, more than the amount borrowed. That is not a trick. Interest is the rent on the money you still owe, and the balance stays high for a long time.

The structure explains what extra payments do. If you add $100 a month, every dollar goes straight to principal, which reduces the balance on which each later month's interest is calculated. In this example the loan is paid off after 312 months instead of 360, which is 48 months sooner, and total interest falls from $382,633 to $321,639, a saving of $60,995. The same $100 sent late in the loan does far less, because there is little interest left to save.

The practical reading is that the first years of a long loan build little equity. Whenever you see a payment, ask how much of it is principal, and whether the loan lets you pay ahead without a penalty.

# Why a 1970s savings account lost to inflation
@src Federal Reserve, Regulation Q history; Minneapolis Fed CPI table; real-rate arithmetic in Python
@conf solid

In the 1970s American prices rose faster than ordinary savings accounts could pay. The annual average Consumer Price Index rose from 41.8 in 1972 to 96.5 in 1982, which means that prices more than doubled, up 130.9 percent. The yearly increases were about 11 percent in 1974, 9.1 percent in 1975, 11.3 percent in 1979 and 13.5 percent in 1980, the highest of the period.

Banks could not simply raise rates to keep up. Regulation Q, issued by the Federal Reserve Board on August 29, 1933, set ceilings on the interest paid on savings and time deposits. As market rates rose above those ceilings, savers had an incentive to look for alternatives, and competitors such as money market funds grew. Congress phased out the interest rate ceilings between 1981 and 1986 under the Depository Institutions Deregulation and Monetary Control Act of 1980. Money market accounts at banks were permitted starting December 14, 1982.

Here is the arithmetic of a saver in that period. Suppose an account paid 5 percent a year, an illustration of a low, capped rate and not a recorded one. In 1974 the account grew 5 percent while prices rose 11.1 percent, so the real return was about minus 5.4 percent. In 1980 it was about minus 7.5 percent. Starting with $1,000 in 1972 and leaving it for ten years, the account would reach $1,628.89, yet deflated by the CPI, it bought only what $705.57 had bought in 1972. That is a loss of about 29 percent in buying power, even though the balance rose.

Economists call the money you can buy with your balance its real value and the number on the statement its nominal value. A real return is roughly the interest rate minus the inflation rate, and more exactly one plus the interest rate, divided by one plus inflation, minus one. When inflation is higher than the rate paid, a saver is shrinking.

The lesson is not that savings are pointless. It is that the number on the statement is only half of the answer, and the other half is what prices did over the same years.

# The check that clears and then bounces
@src Federal Trade Commission consumer advice on fake checks; Expedited Funds Availability Act, 1987
@conf solid

In a fake check scam, a stranger sends a check, often for more than the amount owed, and asks you to deposit it and send part of the money somewhere else. The reasons vary: a prize, supplies for a job, an overpayment for something you sold. The check is fake, but the money shows up in your account within a day or two. The Federal Trade Commission warns that seeing the money does not mean the check is good, that banks must make deposited funds available quickly, before they can verify a check, and that it can take weeks for a bank to figure out that a check is fake. When it does, you owe the money back to the bank, and the scammer keeps what you sent.

Why does the bank release funds before it knows? Congress passed the Expedited Funds Availability Act in 1987, and the Act establishes maximum permissible hold periods for checks, which limits how long a bank may keep a customer waiting. The Federal Reserve's Regulation CC puts the funds-availability rules in one part and the check-return rules in another, and the return rules govern how an unpaid check comes back to the bank that took it. Availability is a promise about when you may use the money. It is not a statement that the check has cleared.

The arithmetic is short. A $3,000 check arrives, and you are asked to wire back $2,400. A week later the check is returned as counterfeit and the bank takes back the $3,000. You are down $2,400 of your own money. If the account held nothing else, it is now overdrawn by that amount, and Python agrees with the sum: 0 plus 3,000 minus 2,400 minus 3,000 is minus 2,400.

Scammers often ask for payments that are hard to reverse, such as wire transfers, which is why the request to send money back comes quickly. The same structure appears in many versions, each with a different story.

The usable rule is to separate two questions that a bank balance blurs together. One is whether you can use the money. The other is whether the check has actually cleared. A person who has been sent a check by someone they have not met has no reason to send anything back before the bank confirms the second answer, and any request to hurry is part of the pattern.

# The interest rate hidden in an installment price
@src Stango and Zinman, Journal of Finance, 2009; Truth in Lending Act, 1968; APR computed in Python
@conf solid

A store advertises a $600 laptop for $55 a month for 18 months. The $55 is easy to picture, and the total, $990, takes a moment of multiplication. The extra $390 is 65 percent of the price. What annual percentage rate is that? A common shortcut divides 65 percent by the 1.5 years and gets about 43 percent. The true rate, which finds the interest rate at which 18 payments of $55 have a present value of exactly $600, is about 70.8 percent. Python solves it and then checks the answer by discounting each payment, which returns $600.00.

The shortcut falls short because it treats the entire $600 as borrowed for the entire 18 months. In fact you pay it down every month, so the amount you owe on average is much less, and the same $390 is a heavier charge on that smaller amount. The size of the markup alone does not tell you the rate. Six payments of $110 total $660, only $60 above the price, yet the APR is about 33.5 percent, because the loan is so short. Eighteen payments of $55 carry a much larger markup and a rate more than twice as high.

In a 2009 paper, Victor Stango and Jonathan Zinman showed that this kind of misjudgment is systematic. They call it exponential growth bias, the tendency to linearize exponential functions when assessing them intuitively. It leads people to underestimate an interest rate given the other terms of a loan, such as the payment and the term, and to underestimate a future value given the terms of an investment. In their data, households with more bias borrowed more, saved less and preferred shorter maturities for debt and assets, and the measure did not seem to be merely a proxy for general financial sophistication.

The law gives one defense. The Truth in Lending Act of 1968 pushed lenders toward stating an APR, so the figure usually exists, and it is worth asking for it when it is not on the sign. When it is missing, the rate can be found by solving for it. A spreadsheet's RATE function does it, and so does a few lines of code.

Not every installment plan is costly. Some stores run promotions at zero percent, and the arithmetic is the same. The point is to make the rate visible before you compare the monthly payment with what you feel you can afford.

