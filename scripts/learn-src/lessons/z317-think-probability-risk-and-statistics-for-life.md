@series think
@src Standard probability and statistics references; each lesson gives its own source
@conf solid

# When odds are mistaken for chances
@src Schulman et al., NEJM 1999; Schwartz, Woloshin and Welch, NEJM 1999
@conf solid

A chance, or probability, is the share of cases in which something happens: 80 out of 100 is an 80 percent chance. Odds compare the two sides against each other, the 80 that do against the 20 that do not, which is 4 to 1. The two describe the same facts, but they agree closely only when the event is rare. A 1 percent chance is odds of about 1 to 99, nearly the same number. As the event gets more common the odds race ahead of the chance: 50 percent is 1 to 1, 90 percent is 9 to 1, and 99 percent is 99 to 1.

This matters because many studies report an odds ratio, the odds in one group divided by the odds in another, and readers treat it as a ratio of chances. In 1999 Kevin Schulman and colleagues published a study in the New England Journal of Medicine in which several hundred physicians watched recorded interviews with actors playing patients who described chest pain, and then said whether they would send the patient for cardiac catheterization. The patients told the same story but differed in race, sex and a few other details such as age. The paper reported an odds ratio of about 0.6 for Black patients compared with white patients, and some of the coverage read that as "40 percent less likely" to be referred.

Lisa Schwartz, Steven Woloshin and H. Gilbert Welch pointed out in the same journal that year that the actual referral rates were about 85 percent for Black patients and about 91 percent for white patients. Turn those chances into odds and you get roughly 5.5 to 1 and 9.6 to 1, and dividing one by the other gives about 0.6. So the odds ratio was correct arithmetic and still gave the wrong impression. The ratio of the chances was about 0.93, a relative difference of 7 percent, or a gap of six percentage points. Six points is worth knowing about, and it is a very different statement from "40 percent less likely."

The distortion grows as the outcome becomes common. Take two groups where 90 percent and 80 percent have the outcome. The ratio of chances is 0.89, an 11 percent drop. The odds are 9 to 1 and 4 to 1, so the odds ratio is 0.44, which sounds like a 56 percent drop. When the outcome is rare, say under 10 percent in the comparison group, the odds ratio and the ratio of chances are nearly the same, which is why the confusion rarely matters in studies of rare diseases. Odds ratios are not a mistake. Case-control studies and logistic regression produce them naturally, because those designs often cannot compute chances at all.

When you meet an odds ratio, ask how common the outcome was in the comparison group. If it was rare, read it as a ratio of chances. If it was common, translate it yourself: out of 100 people in each group, how many had the outcome? The same care applies to betting talk. "Three to one against" means a 25 percent chance, one win in four tries, not one in three.

# Why your friends have more friends than you do
@src Feld, American Journal of Sociology, 1991; Ugander et al., Facebook, 2011
@conf solid

In 1991 the sociologist Scott Feld published an article in the American Journal of Sociology titled "Why Your Friends Have More Friends Than You Do." It is not a claim about your popularity or about social media. It is arithmetic that holds in any network of mutual links, a set of people where every friendship runs both ways: on average, the people you are linked to have more links than you have.

The reason is easiest to see in a tiny case. Take five people where one person knows the other four, and the four know only her. The friend counts are 4, 1, 1, 1 and 1, so the average person has 1.6 friends. Now list the friends of everyone, counting each friend once for every person who has them. The hub appears on four lists and has 4 friends each time. Each of the four others appears once and has 1 friend. Averaging those eight entries gives 20 divided by 8, or 2.5. The average friend has 2.5 friends, against 1.6 for the average person.

What happened is that people with many friends show up on many friend lists, so you are more likely to be linked to them, while a person with no friends never shows up on anyone's list at all. The general rule is that the average friend count among friends equals the ordinary average plus the variance of the friend counts divided by that average. The more unequal the connections, the bigger the gap. In the small example the variance is 1.44, which divided by 1.6 is 0.9, and 1.6 plus 0.9 is the 2.5 found above.

Real networks are very unequal, so the gap is large. In 2011 researchers at Facebook and their university collaborators published an analysis of the whole Facebook network, then about 721 million active users. They reported that the average user had about 190 friends, that the average friend had roughly three times as many, and that more than nine in ten users had fewer friends than their friends had on average. Nicholas Christakis and James Fowler used the same effect in 2010 as a tool. They followed a group of Harvard students chosen at random and a second group made up of friends those students named, and the flu showed up in the friends' group about two weeks earlier, because well-connected people meet the virus sooner.

Two cautions keep the idea honest. It is a statement about averages, so plenty of people do have more friends than their friends do. And it says nothing about how good anyone's friendships are. The usable lesson is about sampling: whenever you reach people through their connections, you oversample the well connected. It is the same reason the average airline passenger sits on a fuller flight than the average flight, because a crowded plane contributes more passengers to the count than an empty one.

# What a hundred-year flood really means
@src USGS and FEMA definitions of annual exceedance probability; probability arithmetic
@conf solid

A hundred-year flood is not a flood that arrives once a century. Hydrologists use the label for a flood so large that it has a 1 percent chance of being equaled or exceeded in any given year. The US Geological Survey and FEMA both describe it in those terms, and the more exact name is a flood with a 1 percent annual exceedance probability. The old phrase suggested a schedule, and a river keeps no schedule.

Each year is a fresh draw. The river does not remember last year's flood, so having one this year does not lower the chance of another next year. Two 1 percent floods in two named years in the same spot is a 1 in 10,000 combination, which sounds absurd until you remember how many rivers and gauges there are, so somewhere an unlikely pair is nearly guaranteed to occur.

The useful move is to turn the yearly chance into a chance over the years you will be there. The chance of at least one such flood in n years is 1 minus 0.99 raised to the power n. Over 10 years that is about 10 percent. Over a 30-year mortgage it is 26 percent, roughly one in four. Over 100 years it is 63 percent. The so-called 500-year flood has a 0.2 percent chance each year, which works out to about 6 percent over 30 years and 18 percent over 100 years. These are not remote events for a family that plans to stay.

The 1 percent line also drives policy. FEMA's flood maps mark the 1 percent annual chance floodplain as a Special Flood Hazard Area, and owners there with federally backed mortgages are required to carry flood insurance. A house just outside the line is not safe, only less exposed. Flooding happens outside mapped zones as well.

One more fact deserves care. Nobody has watched a hundred-year flood happen a hundred times. Stream gauges often have records of 30 to 100 years, so the 1 percent flood is estimated by fitting a curve to the floods that were recorded and extending the curve past them. The federal method for this fits a log-Pearson Type III distribution. It assumes the river's behavior is stable, and paving, levees and heavier rainfall can all change it. Houston had damaging floods in 2015, 2016 and 2017, and more than one was described at the time as a 500-year event. Whether that was bad luck or an estimate that had gone stale is hard to say from three events. The practical habit is to translate any "once in so many years" label into a yearly percentage and then multiply by the years you will be exposed.

# Why repeated screening piles up false alarms
@src Elmore et al., NEJM 1998; Hubbard et al., Annals of Internal Medicine, 2011
@conf solid

A false positive is a test result that flags a problem in someone who does not have it. For one screening test the rate looks small. In the United States roughly one screening mammogram in ten leads to a recall for further imaging that turns out to be nothing. A one in ten chance sounds tolerable. But screening is repeated, often every year or two for decades, and the chances add up in a way that is easy to underestimate.

The arithmetic is the chance of avoiding the problem every time. If each test has a 10 percent chance of a false alarm and the tests were independent, the chance of no false alarm in one test is 0.9, in ten tests it is 0.9 multiplied by itself ten times, which is about 35 percent. So the chance of at least one false alarm across ten tests is about 65 percent. At 7 percent per test the figure is about 52 percent. The number of rounds matters as much as the rate per round.

Real data lands in the same range. In 1998 Joann Elmore and colleagues reported in the New England Journal of Medicine that after ten mammograms a woman had roughly a 50 percent cumulative chance of at least one false positive. In 2011 Rebecca Hubbard and colleagues estimated in the Annals of Internal Medicine that a woman screened every year from age 40 for ten years had a cumulative risk of about 60 percent, and that screening every two years lowered it but left it large. The simple calculation is only a guide, because risk differs between women. Dense breast tissue, for example, makes a false alarm more likely at every visit.

The same arithmetic applies to blood work. A laboratory reference range is usually set to cover the middle 95 percent of healthy people, so by design one healthy value in twenty falls outside it. A panel of 20 independent tests would flag at least one value in 1 minus 0.95 to the twentieth power, about 64 percent of healthy people. The tests are not fully independent, so the real figure differs, but it stays high. That is why a single mildly abnormal value in someone with no symptoms is so often simply repeated.

A false alarm is not harmless. It can mean a recall visit, more imaging, sometimes a biopsy, and weeks of worry. That cost has to be weighed against the benefit of finding real disease early, and that weighing is a decision to make with a doctor. What you can do alone is ask the right questions about any screening plan. How many rounds will there be? How many false alarms should I expect by the end? What happens after a positive result?

# The brewer who published as Student
@src Student (W. S. Gosset), Biometrika, 1908; standard t tables
@conf solid

William Sealy Gosset was a chemist who joined the Guinness brewery in Dublin in 1899. His job was to help decide which barley, which hops and which recipes made better beer, and the evidence he had was always small. A field trial gave a handful of plots, and a brewing trial gave a handful of batches, because each one took a season or cost real money. The statistics of his day came from Karl Pearson's group in London and assumed large samples. Gosset needed a method that worked with five or ten measurements.

The trouble is this. To say how far a sample average may sit from the true average, you need the spread of the data. With a large sample you can estimate the spread well, so you act as if you knew it and use the normal curve, where a 95 percent interval runs about 1.96 standard errors either side of the average. With five measurements the spread is itself estimated from five numbers, so it can easily come out too small or too large. Ignoring that makes a small study look more certain than it is. Gosset worked out how much wider the interval must be, and he checked his mathematics by drawing small groups from a published table of about 3,000 body measurements.

He published the result in 1908 in the journal Biometrika, in a paper called "The Probable Error of a Mean," under the pen name "Student." The usual explanation is that Guinness did not allow employees to publish under their own names, and accounts differ on exactly why. The curve he found is still called Student's t distribution, and Ronald Fisher later took it up, gave it a rigorous derivation and helped make its tables widely used.

The size of the correction is concrete. For a 95 percent interval, the multiplier is 1.96 in the normal curve. With 5 observations the t multiplier is 2.78, which makes the interval about 42 percent wider. With 10 observations it is 2.26, with 30 it is 2.05, and it keeps shrinking toward 1.96 as the sample grows. That is why the two curves give close answers once a sample passes about 30.

The t-test is now among the most widely used tools in research, and the idea behind it is a good habit of mind. When data are few, the uncertainty about the spread adds to the uncertainty about the average. A report that gives a tight interval from eight people has either a lot of other evidence behind it or an interval that is too narrow. The honest response to a small sample is a wider range, not a more confident sentence.

# Why even a fair game ruins the small gambler
@src Dubins and Savage, How to Gamble If You Must, 1965; roulette arithmetic
@conf solid

Imagine two players tossing a fair coin for a dollar a round, and the game ends when one of them has no money left. The coin favors nobody, so you might expect each player to be equally safe. The mathematics says otherwise. If you hold a certain stake and your opponent holds another, the chance that you are the one who goes broke equals your opponent's stake divided by the combined total. With $100 against $900, you face a 90 percent chance of ruin even though every toss is perfectly fair. The player with the bigger purse is simply more likely to outlast the swings. Against a casino with money far beyond yours, ruin becomes nearly certain if you keep playing. The puzzle goes back to the earliest work on probability in the 1650s.

Real games are not fair. An American roulette wheel has 38 pockets, 18 red, 18 black and two green zeros. A one dollar bet on red wins with chance 18 in 38, which is 47.4 percent, so the house keeps an edge of 2 in 38, or 5.26 percent: on average you lose about five cents for every dollar wagered. A European wheel has one zero and an edge of 2.70 percent.

Now suppose you start with $100, bet $1 on red each spin, and plan to stop when you have doubled your money or gone broke. In a fair game your chance of reaching $200 would be 50 percent. On a European wheel it falls to about 0.45 percent, roughly one in 220. On an American wheel it is about 0.003 percent, roughly one in 38,000. The method of many small bets gives the law of large numbers time to pull your results toward the average loss, and a small edge, repeated, becomes a wall.

The best plan for a target in an unfavorable game is the opposite one, as Lester Dubins and Leonard Savage proved in their 1965 book How to Gamble If You Must. It is bold play: stake as much as you need to reach your goal and no more, and so keep the number of bets as small as possible. Putting the whole $100 on red once gives you 47.4 percent of doubling, and no betting plan on red or black can do better than that.

The popular doubling system, the martingale, tries to beat this by doubling the bet after each loss so that one win recovers everything. It wins a dollar in most sequences and fails rarely, but the failure is large. Seven straight losses on red happens about once in 90 sequences, leaves you $127 down, and requires a $128 bet to continue, and tables have maximum bets that stop the doubling. The same structure appears outside casinos in any business or portfolio with thin reserves. Ruin is a state you cannot recover from, so with a small bankroll, surviving comes before averaging.

# The median is not the message
@src Gould, "The Median Isn't the Message," Discover, 1985
@conf solid

In July 1982 the evolutionary biologist Stephen Jay Gould, then 40, learned that he had abdominal mesothelioma, a rare cancer of the membrane lining the abdomen. He went to the medical library, and what he found was one number: median survival after diagnosis was eight months. The median is the middle value. Half of patients die before it and half live longer. Gould wrote about what he did next in a 1985 essay in Discover magazine titled "The Median Isn't the Message."

His point was that a median is one location on a distribution and says nothing about the distribution's shape. Survival times cannot be shorter than zero, so the short side of the distribution is squeezed against a wall, while the long side can stretch for years. That is a right-skewed distribution. Picture nine patients who survive 3, 4, 5, 6, 8, 9, 14, 40 and 60 months. The median is 8 months, and the average is about 16.6. Half of this group lies in the long tail, and the single number "8 months" hides it completely.

Gould then asked where he was likely to stand. He was young, the disease had been found early, and he had access to good hospital care and an experimental treatment. Those facts argued for the long tail, not the first half. The medical literature showed that some patients had lived for years, so the tail existed. He lived another twenty years and died in May 2002 of a different cancer, a lung cancer that was unrelated to the mesothelioma.

His survival is a single case and proves nothing about anyone else, so do not read the story as "a hopeful attitude beats the odds." His argument was statistical, and what carries over is the reasoning. A median describes a group and is not a forecast for one person. It also compares only the middle of the group, so a treatment that helps some patients enormously can leave the median almost unchanged, and a treatment that adds a couple of months to the median can hide a few people who gained years and many who gained nothing.

Medians are used in this way for income, house prices and survival because those quantities are skewed, and in skewed data the average and the median can sit far apart. When someone quotes a median survival, ask for the survival curve instead: what fraction were alive at one year, two years and five years, and how that differs by age and stage. What the numbers mean for one particular patient is a question for that patient's doctor.

# What a 30 percent chance of rain means
@src National Weather Service PoP definition; Gigerenzer et al., Risk Analysis, 2005
@conf solid

A forecast of a 30 percent chance of rain does not mean it will rain for 30 percent of the day or over 30 percent of your town. In the United States the National Weather Service defines the "probability of precipitation" for a point in the forecast area. It is the chance that a given spot will receive measurable precipitation during the forecast period, and measurable means at least 0.01 inch, one hundredth of an inch. The intended meaning is that on 100 days with the same weather setup as today, about 30 would bring measurable rain at your spot.

Forecasters build the number from two parts. The Weather Service writes it as confidence times area: the forecaster's confidence that precipitation will occur somewhere in the area, multiplied by the share of the area that would get it if it does. Suppose a forecaster is sure rain will fall on 30 percent of the county and nowhere else: 1.0 times 0.3 gives 30 percent. Suppose instead she is 30 percent sure a storm will form, and it would cover the whole county if it does: 0.3 times 1.0 is also 30 percent. And 60 percent sure of a storm that covers half the county gives 30 percent again. The three days look very different, and the printed number is the same.

In 2005 the psychologist Gerd Gigerenzer and colleagues asked people in five cities in Europe and North America what "a 30 percent chance of rain tomorrow" means. Only in New York, where probability forecasts have long been part of the weather report, did a majority give the standard meaning, that on days like this one it rains about 3 times in 10. In each European city that reading was judged the least appropriate, and the most common answer was that it would rain 30 percent of the time tomorrow, followed by rain over 30 percent of the area. They concluded that the trouble was not the number 30 but the reference class, the thing the 30 percent is a percentage of. Different people filled in different answers to "30 percent of what?"

The number also leaves things out. It says nothing about how much rain or how long it lasts, so a brief sprinkle and an all-afternoon downpour can carry the same percentage. And a forecast is not shown wrong by a dry day: a well-calibrated forecaster's 30 percent days should be wet about three times in ten.

For deciding what to do, the percentage is only half of the answer. Say that carrying an umbrella costs you one unit of annoyance and getting soaked costs five. You come out ahead on average by carrying it whenever the chance of rain exceeds one in five, which is 20 percent. At 30 percent you take it, but with a waterproof jacket the cost of getting wet is lower and you would reasonably leave it at home. The rule is to compare the chance with the ratio of the cost of precaution to the cost of the loss.

# When nothing went wrong in a hundred cases
@src Hanley and Lippman-Hand, JAMA, 1983; probability arithmetic
@conf solid

A surgeon has performed 100 operations of one kind with no deaths. It is tempting to say the risk is zero, and the data do not support that. Suppose the true death rate were 3 percent. The chance that a particular operation ends well is 0.97, and the chance that all 100 do is 0.97 multiplied by itself 100 times, about 4.8 percent. That is below the usual 5 percent line, so zero deaths in 100 cases is just barely enough to doubt a 3 percent risk, and not enough to doubt anything smaller.

In 1983 James Hanley and Abby Lippman-Hand published a short paper in JAMA titled "If Nothing Goes Wrong, Is Everything All Right?" that turned this into a rule of thumb, now called the rule of three. If an event has not occurred in n independent cases, the upper end of a 95 percent confidence interval for its true rate is about 3 divided by n. The reason is that the chance of seeing no events is 1 minus the rate, raised to the power n, and that drops to 5 percent when the rate is about 3 over n, because the natural logarithm of 20 is about 3.

The results are sobering for small samples. Zero events in 30 cases leaves a risk of up to about 10 percent unexcluded. Zero in 100 leaves up to about 3 percent, zero in 1,000 up to 0.3 percent, and zero in 5 cases leaves a risk as high as 45 percent, which tells you almost nothing. A person who has skipped a seat belt 50 times without a crash has learned very little about the danger, since the data are compatible with a risk of about 6 percent per trip.

The rule matters most in safety testing. A trial of 3,000 people with no case of a serious side effect cannot rule out one that strikes 1 in 1,000. Many serious drug and vaccine effects are rarer than that and become visible only after millions of people have used the product. In April 2021 US health agencies paused one COVID-19 vaccine after six reports of a rare clotting disorder among fewer than seven million doses, an effect of roughly one in a million that trials of tens of thousands of people could not have excluded.

Two cautions apply. The rule gives an upper limit, not a best guess, and the most likely true rate may be very close to zero. It also assumes independent cases with the same underlying risk. The use is to know what a clean record can and cannot prove: "no problems found" is a statement about the size of the sample as much as about the product.

# What a tiny correlation can hide
@src Physicians' Health Study Research Group, NEJM 1989; Rosenthal, 1990
@conf mixed

The Physicians' Health Study was a randomized trial run in the 1980s. About 22,000 male American physicians were assigned by chance to take a 325 milligram aspirin tablet every other day or a placebo, and they were followed for about five years. The 1989 report in the New England Journal of Medicine counted heart attacks. Among 11,037 men on aspirin there were 139, and among 11,034 on placebo there were 239. That is about 1.3 percent against 2.2 percent, a relative reduction of roughly 44 percent.

Now measure the same result with a correlation. The Pearson correlation coefficient, r, runs from minus 1 to plus 1 and describes how closely two quantities move together in a straight-line pattern. Squaring it gives the share of the variation in one quantity that the other accounts for. Code aspirin versus placebo as 0 or 1, code heart attack or not as 0 or 1, and r comes out near 0.03. Squared, that is about 0.1 percent. The psychologist Robert Rosenthal used the aspirin results as an example of this around 1990: by the variance measure, aspirin accounted for about a tenth of one percent of the difference between men who had heart attacks and men who did not.

Both statements are true. Heart attacks were rare in both groups, and whether any one man had one depended mostly on things the study did not control, such as age, cholesterol, smoking and family history. Most men in both groups never had a heart attack. A correlation measures how well one variable lets you predict another for an individual, and when the outcome is rare, individual prediction cannot be good. But spread across 11,000 men, the difference was 100 fewer heart attacks. The risk gap of about 0.9 percentage points means roughly 110 men had to take aspirin for five years for one heart attack to be avoided.

The warning runs both ways. A small r does not mean a small effect, and a large r does not mean a large one either. A correlation of 0.3 accounts for 9 percent of the variance, which sounds feeble, yet Rosenthal and Donald Rubin showed in 1982 that it can be presented as a 65 percent success rate in one half of a group against 35 percent in the other. That display assumes a 50 percent base rate, which real outcomes rarely have, so neither number settles the question alone.

The aspirin story also has a coda. Later trials in the 2010s, in older adults and in people at lower risk, found less benefit and more bleeding, and medical guidance has changed since. Whether to take aspirin is a decision for a person and a doctor. For reading any result, ask for the absolute counts, the baseline risk, and the size of the gap, and treat a correlation coefficient as one description among several.
