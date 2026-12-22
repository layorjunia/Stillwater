@series num
@src Standard statistics and economics texts, named per card
@conf solid

# Mean, median and mode
@src Gould, The Median Isn't the Message, Discover, 1985; US Census Bureau income reports
@conf solid

The mean, the median and the mode are three ways of saying what is typical, and they can give very different answers. The mean is the usual average, found by adding everything up and dividing by how many there are. The median is the middle value when you line them all up from smallest to largest. The mode is the value that turns up most often, which is the only one of the three that works for things that are not numbers, such as the most common eye color in a room.

When the numbers are spread evenly, all three land in about the same place. When a few values are huge, the mean gets dragged toward them and the median does not. If Bill Gates walks into a small bar, the average wealth of the people inside jumps by billions of dollars, while the median hardly changes. Income and house prices work this way. In the United States the mean household income is well above the median, because a small number of very high earners pull the mean up, which is why the median is the figure usually quoted in headlines.

The median can matter for life-and-death reasons. In 1982 the biologist Stephen Jay Gould was diagnosed with abdominal mesothelioma, and he learned that the median survival after diagnosis was only eight months. Instead of despairing, he reasoned that survival times were stretched out toward the long end, with some people living for years, and that his youth and good care put him in that tail. He lived nearly twenty more years and died in 2002 of an unrelated cancer. He wrote about it in an essay titled The Median Isn't the Message.

So when you read the word average in a news story, it is fair to ask which one is meant, and what shape the numbers have. A different choice can paint a very different picture of how people are doing. The median says what the person in the middle has, and the mean says what each person would have if everything were shared out equally, and neither one tells you how far apart the extremes are.

# Standard deviation
@src Pearson, 1893 lecture and 1894 paper; Wechsler IQ scaling; CDC height data
@conf solid

An average on its own does not tell you how spread out the numbers are. The standard deviation does, and it is one of the most used numbers in all of statistics. You find it by taking how far each value is from the average, squaring those distances, averaging them and then taking the square root. Karl Pearson introduced the name in a lecture in 1893, and the Greek letter sigma, which is its usual symbol, came into use in his papers soon afterward.

Imagine two classes that both average 70 on a test. In one the standard deviation is 5, so almost everyone scored between 60 and 80. In the other it is 20, so there are students at 30 and others at 100. The averages match, but the two classes are very different places to teach. For data that follow a bell curve, about 68 percent of values fall within one standard deviation of the average, about 95 percent within two, and about 99.7 percent within three.

That rule gives the number a practical meaning. Adult men in the United States average about 69 inches tall, with a standard deviation of roughly 3 inches, so about two thirds of them are between 66 and 72 inches. IQ tests are built to have an average of 100 and a standard deviation of 15, which is why a score of 130, two deviations up, is reached by only about 2 percent of people.

Manufacturers use the same idea to judge quality. The Six Sigma method aims to make a process so consistent that the nearest limit of acceptable quality lies six standard deviations from the average, which by convention works out to about 3.4 defects per million. Whenever you see an average, it is worth wondering about the spread around it, since a number with a wide spread tells you much less about any one case.

# What a confidence interval means
@src Hoekstra et al., Psychonomic Bulletin and Review, 2014; Neyman, 1937
@conf solid

Studies often report a 95 percent confidence interval, and it sounds as if there is a 95 percent chance that the true value lies inside the range. That is not quite what it means. The claim is about the method. If you repeated the study many times, each time drawing a fresh sample and building an interval the same way, about 95 percent of those intervals would capture the true value and about 5 percent would miss it. Any single interval either contains the truth or does not, and you cannot tell which. The idea was set out by the statistician Jerzy Neyman in the 1930s.

The difference is subtle, and even experts trip over it. In a 2014 study, Rink Hoekstra and colleagues gave 120 researchers and 442 students six statements about a confidence interval, all of which were false. On average each group endorsed more than three of them, and the researchers did no better than the students.

A practical way to read an interval is as the range of values that the data cannot rule out. A narrow interval means a precise estimate, and a wide one means a lot of uncertainty. The width shrinks only with the square root of the sample size, so to cut an interval in half you need about four times as much data. A drug that lowers blood pressure by 5 points, with an interval from 1 to 9, is a very different finding from one with an interval from 4.5 to 5.5, even though the headline number is the same.

A result reported as a single number with no interval should be treated as unfinished. It is fair to ask how much it could vary, and whether the range includes values that would change the conclusion, such as no effect at all.

# The margin of error
@src Pew Research Center, response-rate report, 2019; standard polling formulas
@conf solid

News stories about polls often mention a margin of error, usually about plus or minus 3 percentage points for a poll of around 1,000 people. It comes from a simple formula. For a sample of 1,000 and a result near 50 percent, the margin works out to about 3.1 points at the usual 95 percent level. It measures one thing only, which is the random luck of who happened to be picked for the sample.

It does not cover badly worded questions, people who could not be reached, or people who refuse to answer, and these can matter far more. Pew Research Center reported that telephone response rates fell from about 36 percent in 1997 to about 6 percent in 2018. When so few people answer, the ones who do may differ from the ones who do not, and no margin of error captures that. In the 2016 presidential election, polls in several states missed by more than their stated margins, partly for reasons of this kind.

The margin also applies to each number separately, and the gap between two candidates has a margin roughly twice as large. If a poll shows 52 percent to 48 percent with a margin of 3 points, the true lead could be anywhere from about minus 2 to plus 10, so the race is a statistical tie even if the headline says someone is ahead.

Getting a smaller margin is costly. Because it shrinks with the square root of the sample size, going from 1,000 people to 4,000 only halves it, to about 1.5 points. The next time you see a close poll, remember that it cannot tell you who is leading.

# The Literary Digest fiasco
@src Squire, Public Opinion Quarterly, 1988; Bradley et al., Nature, 2021
@conf solid

In 1936 the magazine Literary Digest mailed out about ten million ballots, got back more than 2.3 million and predicted that the Republican Alf Landon would beat Franklin Roosevelt, with 57 percent of the vote. Roosevelt won with about 61 percent, carrying every state except Maine and Vermont. The magazine had called the previous elections correctly, and its failure helped end it. It was folded into another magazine in 1938.

Its mailing lists came from its own subscribers, telephone directories and car registrations. In the Depression, people who had a phone or a car were richer than average, and richer voters leaned toward Landon. In 1988 Peverill Squire showed that something else was also at work, because even among those who received a ballot, Landon's supporters were more likely to send it back. George Gallup polled a far smaller sample that was chosen to reflect the whole electorate, and correctly predicted a Roosevelt win.

The lesson is that how a sample is chosen matters more than how big it is. A huge sample that is biased can be worse than a small one that is fair, because its size makes you more confident in a wrong answer. A modern case came in 2021, when two large online surveys of Americans overestimated how many adults had been vaccinated against COVID by about 17 and 14 percentage points, as measured against the official count of shots given. One of them had about 250,000 responses a week. Size could not rescue them from the way their respondents were chosen.

No amount of data can repair a lopsided way of collecting it. Before trusting a number from a big survey, it is worth asking who was able to respond and who was left out.

# Effect size
@src Cohen, 1988; Physicians' Health Study, 1988 and 1989; Rosnow and Rosenthal, 1989
@conf solid

A study can find that something works and still tell you nothing about how much. Effect size measures how large a difference is, in a way that can be compared across studies. The most common version, called Cohen's d, is the gap between two group averages divided by the standard deviation. The psychologist Jacob Cohen suggested rough benchmarks in 1988: 0.2 is small, 0.5 is medium and 0.8 is large. In his own illustration, the difference in average height between 15 and 16 year old girls is about 0.2, between 14 and 18 year olds about 0.5, and between 13 and 18 year olds about 0.8. He warned that the labels were conventions, not laws.

A statistically significant result with a tiny effect may be of no practical use. In a study with enough participants, even trivial differences can be detected. A diet that makes people lose a few ounces over a year might be significant with 100,000 volunteers, but nobody would care. Significance tells you that a difference is probably not due to chance, and it says nothing about whether the difference is big enough to matter.

The reverse is also true, and a small effect can be worth a lot when it applies to millions of people or to a matter of life and death. In the Physicians' Health Study, reported in 1988 and 1989, more than 22,000 male doctors took either aspirin or a placebo every other day. In the early report there were 104 heart attacks in the aspirin group and 189 in the placebo group, a drop of about 44 percent. Yet in the units statisticians use to measure how much one thing explains another, the effect was tiny, a correlation of only about 0.03. Because heart attacks are common and serious, the result changed medical practice.

Put in plain terms, just under 1 percent of the aspirin group had a heart attack, against about 1.7 percent of the placebo group, over roughly five years. Whenever a result is called significant, look for the effect size or the actual numbers in each group, because that is what tells you whether it matters.

# Statistical power
@src Button et al., Nature Reviews Neuroscience, 2013; Cohen, 1962; Sedlmeier and Gigerenzer, 1989
@conf solid

Statistical power is the chance that a study will detect an effect that is really there. A study with too few participants has low power, and it can easily miss a real effect. The conventional target is 80 percent, a figure suggested by Jacob Cohen. A coin that lands heads 60 percent of the time is fairly easy to spot as unfair, but it takes roughly 200 flips to have an 80 percent chance of noticing, and ten flips would almost never be enough.

Studies often fall far short of the target. In 1962 Cohen surveyed one psychology journal and found that the average study had only about a 48 percent chance of detecting a medium sized effect. A follow-up in 1989 by Peter Sedlmeier and Gerd Gigerenzer found that nothing had improved in 27 years. In 2013 Katherine Button and colleagues estimated that the median power of neuroscience studies was only about 21 percent, which means that most real effects would be missed.

Low power has a second, less obvious cost. When a small study does find a significant result, it tends to be one that overstates the truth, because only the lucky overestimates cross the threshold. This is called the winner's curse. It also means that a significant result from a weak study is more likely to be a fluke than the same result from a strong one. It is one reason why many findings from small studies do not hold up when they are repeated.

When a surprising result comes from a few dozen people, it is wise to wait for a bigger study before taking it seriously. A good report states how many participants were needed to detect the effect it was looking for, and how that number was chosen.

# How to make music make you younger
@src Simmons, Nelson and Simonsohn, Psychological Science, 2011; Open Science Collaboration, 2015
@conf solid

In 2011 Joseph Simmons, Leif Nelson and Uri Simonsohn published a paper in Psychological Science reporting that listening to the Beatles song When I'm Sixty-Four made people nearly a year and a half younger. It was absurd, and it was done on purpose. In the study, 20 students listened either to that song or to a control tune, and were then asked for their birth date and their father's age. A statistical test, with the father's age taken into account, gave a significant result.

The point was to show how researchers can find significant results in nonsense. The authors made ordinary choices that many researchers make without noticing: when to stop collecting data, which measurements to include, which comparisons to test, and whether to adjust for other variables. Through computer simulations they showed that, with such flexibility, a false result could be reported as significant more than 60 percent of the time, instead of the 5 percent that the p-value is supposed to guarantee. They named the flexibility researcher degrees of freedom, and the practice of exploiting it, even unintentionally, is called p-hacking.

They proposed simple rules. Decide in advance how many participants you will use. Collect at least 20 per condition. Report every measure and every condition you tried, and say what the result would be without any data you excluded. Many journals and researchers now go further, by publishing a plan before collecting data, which is called preregistration. In 2015 a large team called the Open Science Collaboration tried to repeat 100 psychology studies. About 97 percent of the originals had found significant results, but only about 36 percent of the repeats did.

The Beatles paper is a landmark in the movement to make research more reliable. It showed that a result can be statistically significant and still be completely meaningless.

# The dead salmon
@src Bennett, Baird, Miller and Wolford, 2009; Eklund, Nichols and Knutsson, 2016
@conf solid

In 2009 a team led by Craig Bennett presented a poster at the annual meeting of the Organization for Human Brain Mapping with an odd subject, a dead Atlantic salmon. They put the fish in an fMRI scanner, showed it photographs of people in social situations, and "asked" it to judge what emotion each person was feeling. When they analyzed the scan with an uncorrected statistical threshold, the kind some published studies still used, the software reported a cluster of active voxels in the region of the salmon's brain and upper spine. A dead fish appeared to be thinking about human feelings.

The reason is arithmetic. An fMRI scanner tracks small changes in blood oxygen, and the head is divided into voxels, three-dimensional pixels a few millimeters on a side. A whole-brain scan holds tens of thousands of them, often more than a hundred thousand. The analysis asks the same question of every voxel separately: did its signal rise and fall with the task? Scanner electronics and slow drifts make every voxel noisy, so some will match the task by luck. At the customary 5 percent cutoff, a test run on 100,000 voxels of pure noise should flag about 5,000 of them, and because neighboring voxels share noise, the false alarms tend to arrive in clumps that look like a real region.

The cure is a correction for multiple comparisons, which raises the bar in proportion to the number of tests. The simplest is the Bonferroni correction, which divides the cutoff by the number of tests, so 0.05 across 100,000 voxels becomes 0.0000005. That is safe but harsh, and it can hide real activity, so imaging researchers also use methods that control the false discovery rate, introduced by Yoav Benjamini and Yosef Hochberg in 1995, or that judge the size of a whole cluster instead of single voxels. With a correction applied, the salmon's activity disappeared. The team received the 2012 Ig Nobel Prize in neuroscience, an award from the magazine Annals of Improbable Research for work that first makes people laugh and then makes them think.

Correction is not a finished fix. In 2016 Anders Eklund, Thomas Nichols and Hans Knutsson ran thousands of mock group analyses on resting scans of real people who were doing no task, so every "finding" had to be false. They reported that the most common cluster-based methods, in three widely used software packages, flagged false effects far more often than the promised 5 percent, in some settings about 70 percent of the time. The noise did not have the shape the methods assumed, and the packages have since been updated.

The same arithmetic runs through every field that tests many things at once. Test 20 unrelated foods, genes or drugs at the 5 percent cutoff, and the chance that at least one passes by luck is about 64 percent. The webcomic xkcd made that joke in 2011 with jelly beans, one color of which "caused" acne. A report that X is linked to Y means much less when X was one of many things examined, so ask how many comparisons were made and whether the authors corrected for them.

# Pre-registration
@src Kaplan and Irvin, 2015; Scheel, Schijen and Lakens, 2021
@conf solid

Pre-registration means writing down a study's plan before the data exist and filing it, with a date stamp, where other people can see it. The plan names the hypothesis, the main outcome to be measured, how many participants will be recruited, who will be excluded and which statistical test will be run. Medicine moved first. The US registry ClinicalTrials.gov opened in 2000, and in 2005 the International Committee of Medical Journal Editors, a group of leading journals, began refusing to publish trials that had not been registered when they started.

The reason is a quiet problem that the statisticians Andrew Gelman and Eric Loken called the garden of forking paths. A dataset can be analyzed in dozens of reasonable ways: which outcome counts as the main one, which outliers to drop, which groups to compare, when to stop collecting. If those choices are made after seeing the results, even in good faith, the 5 percent false-positive rate that a test promises no longer holds. The psychologist Norbert Kerr named one version in 1998. He called it HARKing, hypothesizing after the results are known, where a pattern noticed afterward is written up as if it had been predicted.

The cleanest evidence comes from heart research. In 2015 Robert Kaplan and Veronica Irvin examined large trials funded by the US National Heart, Lung, and Blood Institute that tested drugs or supplements for cardiovascular disease. Of 30 trials published before 2000, 17 reported a benefit on their main outcome. Of 25 published after 2000, when registration began and the main outcome had to be declared in advance, only 2 did. That is 57 percent against 8 percent. Other things changed in those years, so the comparison cannot prove the cause, but the authors suggested that registration was the main reason.

Registered Reports go one step further. The journal Cortex introduced the format in 2013 under the psychologist Chris Chambers. Reviewers judge the question and the method before any data are collected, and if the plan is sound the journal promises to publish the result whatever it turns out to be. In 2021 Anne Scheel, Mitchell Schijen and Daniel Lakens compared a sample of Registered Reports in psychology with a sample of ordinary papers. In the ordinary papers about 96 percent of the tested hypotheses were supported, and in Registered Reports about 44 percent were. The gap suggests that ordinary journals were printing mostly the studies that worked.

Pre-registration has limits. A plan can be vague, and authors can depart from it without saying so. A 2021 audit of early preregistered psychology papers by Claesen and colleagues found that departures from the plan were common and often unreported. Nor does a registration make a study well designed, and it does not forbid exploring the data, only labeling that work as exploration. When you read a study, check three things: whether it was registered before data collection, whether the main outcome in the paper is the one on file, and whether extra analyses are marked as exploratory.

# The meta-analysis
@src Glass, 1976; Smith and Glass, 1977; Turner et al., 2008
@conf solid

A meta-analysis is a study of studies. It takes the numbers from every available study of one question and combines them statistically, instead of having a reviewer read them and offer an impression. The method was named in 1976 by Gene Glass, an educational researcher, in his presidential address to the American Educational Research Association. It had a target. In 1952 the psychologist Hans Eysenck had argued that psychotherapy did no better than no treatment, and reviewers on both sides of that fight were picking the studies they liked or simply counting how many had reached statistical significance.

Glass converted every study into the same unit, the effect size, which is the gap between treated and untreated groups measured in standard deviations. With his colleague Mary Lee Smith he gathered 375 studies of psychotherapy and counseling and extracted 833 effect sizes. The average was about 0.68, which put the typical treated person ahead of roughly three quarters of the untreated people. That was a direct answer to Eysenck's claim. The idea itself was older. In 1904 Karl Pearson pooled results from several groups of British soldiers to judge whether typhoid inoculation worked.

The pooling is not a plain average. Each study is weighted by its precision, roughly the inverse of the variance of its estimate, so a trial of 5,000 patients counts for far more than a trial of 40. The pooled estimate has a narrower confidence interval than any single study, which lets many small trials that could not individually rule out zero show together that an effect is real. Analysts also measure heterogeneity, how much the studies disagree beyond what chance explains, because when they disagree widely a single pooled number can mislead.

The weakness is what goes in. If studies with disappointing results stay in a drawer, the pool is biased, a problem Robert Rosenthal named the file drawer problem in 1979. In 2008 Erick Turner and colleagues compared 74 antidepressant trials registered with the US Food and Drug Administration against the published record. The agency judged 38 trials positive and 36 not. Nearly all the positive trials were published. Of the 36 others, 22 were never published and 11 appeared in a form that read as positive. The published record therefore showed 94 percent positive trials against 51 percent in the agency's files, and pooling only the published ones made the drugs look about a third more effective. In the full data they were still better than placebo on average, just by less.

Eysenck replied in 1978 that meta-analysis was "mega-silliness," because it lumps unlike treatments and measures together, the apples-and-oranges objection. It is a fair warning that a pooled number is only as meaningful as the similarity of what was pooled. Good reviews, such as those of the Cochrane Collaboration, founded in 1993, state their search method in advance, hunt for unpublished trials, rate each study's quality and draw a funnel plot, where a lopsided shape hints at missing studies. When someone cites "one study," ask whether a systematic review exists, then ask what it included.

# Relative versus absolute risk
@src Gigerenzer, Calculated Risks (2002); Rossouw et al., 2002
@conf solid

Any claim about risk can be told in two ways. Absolute risk is the chance that something happens to a person over a stated period, such as 1 in 7,000 per year. Relative risk is a ratio comparing two groups, such as people who take a drug against people who do not. "Doubles your risk" is a relative statement, a ratio of 2, and it says nothing about where you start, which decides everything. Doubling a risk of 1 in 7,000 gives 2 in 7,000. Doubling a risk of 1 in 10 gives 1 in 5.

In October 1995 the UK Committee on Safety of Medicines warned doctors that "third-generation" contraceptive pills, which contain the hormones desogestrel or gestodene, carried about twice the risk of venous thrombosis, a blood clot in a deep vein, compared with older pills. The warning reached the newspapers. In absolute terms, as Gerd Gigerenzer later laid out in Calculated Risks, the risk rose from about 1 in 7,000 women a year to about 2 in 7,000. That is one extra case per 7,000 women per year, and a clot, though serious, is usually treatable.

Many women stopped taking the pill. The following year brought more unwanted pregnancies and more abortions in England and Wales, by estimates running into the thousands. Pregnancy itself raises the risk of clots, and abortion has its own costs, so the swap was not free of danger. Gigerenzer and others have argued that the panic did more harm than the pills it targeted. The warning was true as a ratio. What was missing was the second number that would have shown how small the change was.

The same trap works for benefits. A treatment that "cuts your risk of a heart attack by half" gives a small gain if your risk was 2 in 100, falling to 1 in 100, and a large one if it was 40 in 100, falling to 20. It also works when the absolute number is small but the population is huge. In 2002 the Women's Health Initiative reported that estrogen plus progestin raised the rate of invasive breast cancer by 26 percent, which in absolute terms was about 8 more cases per 10,000 women per year. Eight in 10,000 is small for one woman, but across millions of women it is a real number of people.

Relative risk is not dishonest. It is how studies compare groups, and a large ratio such as the many-fold lung cancer risk of smokers is alarming for good reason. It just cannot tell you how worried to be on its own. Ask three questions of any risk figure: compared with what, out of how many people, and over how long? Gigerenzer's remedy is to restate the figure as counts, such as "out of 10,000 women like me, this many with the drug and this many without."

# Number needed to treat
@src Laupacis, Sackett and Roberts, 1988; 4S Study Group, 1994
@conf solid

The number needed to treat, or NNT, is how many people must receive a treatment for one of them to avoid the bad outcome it targets. It equals 1 divided by the absolute risk reduction, the drop in the event rate written as a fraction. Andreas Laupacis, David Sackett and Robin Roberts proposed it in the New England Journal of Medicine in 1988, at McMaster University in Canada, where Sackett helped found evidence-based medicine. Suppose a drug cuts the chance of an event over five years from 2 percent to 1 percent. The relative reduction is 50 percent, but the absolute reduction is 0.01, so the NNT is 100.

Spell out what 100 means. Among 100 people treated, two would have had the event without the drug, and the drug spares one of them. Ninety-eight were never going to have it, and one has it anyway. All 100 take the pills, pay for them and run the risk of side effects. That is why the number clarifies: it turns a relative claim into the count of people who do the work for one person's gain.

An NNT belongs to a trial population, an outcome and a follow-up time, never to the drug alone. In the Scandinavian Simvastatin Survival Study, published in 1994, 4,444 people with existing heart disease were followed for a median of 5.4 years. About 12 percent of those on placebo died, against about 8 percent on simvastatin, a 30 percent relative reduction and an NNT of roughly 30 to prevent one death. The same class of drug given to people without heart disease, whose starting risk is much lower, gives a relative reduction of broadly similar size but an NNT for preventing a heart attack that is commonly estimated at 100 or more. A handy rule is that NNT equals 1 divided by the product of baseline risk and relative reduction. A 50 percent cut gives an NNT of 100 at a 2 percent baseline and 20 at a 10 percent baseline.

An NNT of 1 would mean everyone benefits, and 2 or 3 is very strong. Reviews of pain trials have put the NNT of a 400 milligram dose of ibuprofen, for at least half relief of moderate or severe pain after surgery, at about 2.5. Prevention trials look different, because most people would never have had the event. An NNT of 30 or 100 over years can still be worth it when the outcome is death.

There is no cutoff for "good." Weigh the NNT against how serious the outcome is, what the treatment costs and what it does to the people who gain nothing. The mirror image is the number needed to harm, 1 divided by the rise in risk of a side effect. NNT is also an average, so it cannot say which of the 100 will be helped, and NNTs from different trials compare fairly only when outcomes and follow-up times match. Useful questions for a doctor are what your own baseline risk is and over how many years the benefit would show.

# Sensitivity and specificity
@src Yerushalmy, 1947; standard clinical epidemiology texts
@conf solid

A medical test is judged against a reference standard, such as a biopsy, a culture or long follow-up, and two numbers describe how closely it matches. Sensitivity is the share of people who truly have the condition whom the test catches. Specificity is the share of people who truly do not have it whom the test correctly clears. A sensitivity of 90 percent means 10 of every 100 sick people are missed. A specificity of 91 percent means 9 of every 100 healthy people get a false alarm. The statistician Jacob Yerushalmy is usually credited with bringing the pair into medicine in a 1947 paper on assessing diagnostic methods such as X-rays.

Neither number tells a patient what a positive result means. Take 10,000 people, of whom 1 percent, or 100, have the condition, and a test with 90 percent sensitivity and 91 percent specificity. Among the 100 sick, 90 test positive and 10 are missed. Among the 9,900 healthy, 9 percent, or 891, test positive by mistake. That makes 981 positives, of which only 90 are real, about 9 percent or roughly 1 in 11. The share of positives that are real is the positive predictive value. A test that sounds "90 percent accurate" is wrong about nine times in ten when it says positive, in this setting.

The predictive value depends on how common the condition is among the people tested. Run the same test on a group where 10 percent have the condition. Of 1,000 sick people 900 are caught, and of 9,000 healthy people 810 are falsely flagged, so 900 of 1,710 positives are real, about 53 percent. The test has not changed, but the same positive is weak evidence in broad screening of a healthy population and much stronger in a clinic full of symptomatic patients. In the 1 percent setting a negative is almost always right, with 9,009 true negatives against 10 missed cases. Studies by Gerd Gigerenzer and others have found that many physicians, given such numbers as percentages, put the chance far too high, often near the test's sensitivity.

Many tests produce a number, such as blood sugar or an antibody level, and a cutoff turns it into positive or negative. Moving the cutoff trades one error for the other: lower it and the test catches more disease and flags more healthy people. Screening tests are usually set to be sensitive, with a more specific test used to confirm positives. Clinical epidemiologists use two mnemonics. SnNout means a highly sensitive test that comes back negative rules the condition out, and SpPin means a highly specific test that comes back positive rules it in.

Rapid antigen tests for COVID-19 show the pattern. Reviews of the evidence found specificity above 99 percent but sensitivity of roughly three quarters in people with symptoms and clearly lower in people without, so a positive was usually real while a negative left the question open. Both numbers are also only as good as the reference standard they were measured against. Treat a screening positive as a lead, not a verdict, and ask what the false positive rate is, how common the condition is among people like you, and which confirming test comes next.

# Lead-time bias
@src National Lung Screening Trial, 2011; standard epidemiology texts
@conf solid

Survival statistics such as five-year survival count from the day of diagnosis, not from the day the disease began. Screening moves the day of diagnosis earlier, so measured survival can lengthen without anyone dying later. Picture a tumor that a scan could find at age 60 but that, left alone, would cause symptoms at 67 and death at 70. Without screening, the patient is diagnosed at 67 and dies at 70, three years later, and counts as a five-year failure. With screening, the patient is found at 60 and still dies at 70, ten years after diagnosis, and counts as a five-year survivor. The seven years gained on the clock are the lead time.

A real example came in 2007, when Rudolph Giuliani, campaigning for president, said his chance of surviving prostate cancer was 82 percent in the United States and only 44 percent in England. Both figures were five-year survival rates. But American men are tested far more often with the PSA blood test, so their cancers are found earlier, often years before symptoms, and many are found that would never have caused trouble. Death rates from prostate cancer in the two countries were nearly the same, in the mid-20s per 100,000 men. Higher survival with equal deaths is the signature of lead time and overdiagnosis.

Two related distortions stack on top of it. Length-time bias arises because screening at intervals preferentially catches slow-growing tumors, which sit for a long time in the stage where they can be detected but cause no symptoms, while aggressive ones tend to surface between screenings. Screen-detected cases therefore look like they do better. Overdiagnosis means finding abnormalities that would never have caused symptoms in the person's lifetime. Those people are counted as survivors because they do not die of the disease. All three can raise survival figures even when screening saves no lives.

The fair test is a randomized trial that compares deaths, from the disease or from all causes, in a screened group and an unscreened group, counting time from the day people were randomized. Nobody gets a head start on the clock, so these biases cannot enter. The US National Lung Screening Trial randomly assigned 53,454 current or former heavy smokers aged 55 to 74 to three yearly scans, either low-dose CT or chest X-ray. Lung cancer deaths ran at 247 per 100,000 person-years in the CT group against 309 in the X-ray group, a 20 percent reduction reported in 2011. About 320 people had to be screened to prevent one lung cancer death. Lead time could not explain that result, because it counted deaths, not survival after diagnosis.

When you read that survival has improved since a screening program began, or that a test "catches it earlier," ask whether deaths from the disease fell across the whole population. Rising five-year survival with flat mortality is a warning sign. Earlier detection has value only if it changes the outcome, for example because treatment works better on an early tumor.

# Always plot your data: Anscombe and the Datasaurus
@src Anscombe, 1973; Matejka and Fitzmaurice, 2017
@conf solid

In 1973 the Yale statistician Francis Anscombe published a short paper, "Graphs in Statistical Analysis," in The American Statistician. He was answering an attitude he thought common among colleagues, that calculations are exact and respectable while graphs are rough and a bit like cheating. To show otherwise he built four small data sets, each with eleven pairs of numbers. All four have the same average x, 9, and the same average y, about 7.5. They have the same spreads, a correlation of about 0.82, and the same best-fit straight line, y equals 3 plus 0.5 times x. A statistics program prints the same output for all four.

The pictures are not alike. Set one is what the numbers suggest, a loose cloud around a rising line. Set two is a smooth arc, so a straight line is the wrong shape entirely. In set three, ten points lie almost exactly on one line with a slope of about 0.35, and a single outlier drags the fitted line up to a slope of 0.5. In set four, ten of the eleven points share the same x value, 8, and one point at 19 alone fixes the slope. Remove that point and no slope can be computed at all. A correlation of 0.82 cannot tell you whether a line is the right shape, whether one point is doing all the work, or whether a line makes sense.

Anscombe's sets were built by hand. In 2016 the data visualization writer Alberto Cairo circulated a set of 142 points that, when plotted, draw a dinosaur, while its summary numbers describe a shapeless cloud, with means near 54 and 48 and a correlation near zero. In 2017 Justin Matejka and George Fitzmaurice of Autodesk Research showed how to produce such sets on demand. Their program starts from the dinosaur, nudges one random point a tiny distance, and keeps the move if the means, standard deviations and correlation still match the original to two decimal places and the cloud is slightly closer to a chosen target shape.

Repeating that nudge many times turned the dinosaur into a star, a bullseye, an X, rows of parallel lines and others, a dozen shapes beyond the dinosaur, all with the same summary statistics. The lesson of both demonstrations is that a summary squeezes a data set down to a few numbers, and enormous numbers of different data sets squeeze to the same few. The summary cannot tell you which one you have. A plot can.

In practice, plot before computing anything: a histogram for one variable, a scatterplot for two. After fitting a model, plot the residuals, the leftovers, which should look like patternless noise. Plots catch typing errors such as an age of 250, outliers, curves, two hidden subgroups blended into one trend, and ceilings where scores pile up at the maximum. Graphs can mislead too, through a cropped axis or thousands of overlapping dots, so the habit is to plot, check the numbers, and plot again.

# Truncated graphs
@src Tufte, The Visual Display of Quantitative Information, 1983; Huff, How to Lie with Statistics, 1954
@conf solid

A bar chart is supposed to show quantities in proportion to the height of the bars. If the vertical axis starts at 95 instead of at zero, a difference between 97 and 99 makes the second bar look twice as tall as the first, since the visible parts are 2 and 4 units. The real difference is about 2 percent. Chopping off the bottom of the axis is one of the oldest ways of making small differences look dramatic. Darrell Huff called it the gee-whiz graph in his 1954 book How to Lie with Statistics.

Sometimes it is done on purpose, and sometimes it is an accident of the software, which often picks an axis that starts near the lowest value in the data. Edward Tufte, in his 1983 book, proposed a lie factor, which is the size of the effect shown in the graphic divided by the size of the effect in the data. A value near 1 means an honest picture. He gave the example of a New York Times graph of the fuel economy standards for American cars, which were to rise from 18 to 27.5 miles per gallon, an increase of 53 percent. The line in the graph grew by 783 percent, a lie factor of about 14.8.

The rules differ by chart type. For bars the length itself carries the meaning, so the axis should start at zero. For a line chart, the slope and the pattern matter more than the size, and it is often acceptable not to start at zero, for example in a chart of body temperature, where a zero axis would hide every change that matters. Other tricks to watch for include pictures whose area grows with the square of the number, so that doubling a value makes a figure four times as large, and a stretched or squeezed chart that exaggerates a slope.

A quick glance at the numbers along the side of a chart can save you from being misled. Ask where the axis starts, and compare the printed values to the heights you see.

# The law of truly large numbers
@src Diaconis and Mosteller, JASA, 1989; Samuels and McCabe, 1986; Littlewood, 1953
@conf solid

When there are enough chances, even extremely unlikely things are bound to happen. The statisticians Persi Diaconis and Frederick Mosteller put it this way in a 1989 paper on coincidences: with a large enough sample, any outrageous thing is likely to happen. If an event has a one-in-a-million chance on a given day, then among the 250 million or so Americans of that time, it should happen to about 250 people every day, and to about 100,000 a year.

A famous example came in 1986, when the New York Times reported that Evelyn Adams had won the New Jersey lottery twice in four months. The paper quoted odds of one in 17 trillion. That number is the chance that one particular person, buying one ticket for each of two drawings, wins both. The better question is how likely it is that somebody, somewhere, wins twice, given the millions of people who buy tickets in many lotteries over many years. By the estimate of Stephen Samuels and George McCabe of Purdue, the chance of a double winner somewhere in the United States in a four-month span was about 1 in 30, and over seven years it was close to even.

So coincidences are not strange. They are expected, when you consider how many opportunities there are. A person who dreams about a friend and gets a call from that friend the next morning feels something uncanny, but among millions of dreamers it will happen to many of them every week. The mathematician J. E. Littlewood made the same point with his law of miracles. If you take in about one event a second for eight hours a day, that is a million events in 35 days, so a one-in-a-million miracle should come along about once a month.

That does not make a coincidence any less memorable for the person it happens to. It just means that a rare event cannot be taken as proof of anything if it could have happened to any of millions of people, and that the right question is how likely it is to happen to someone, not to me.

# The Prussian cavalry
@src Bortkiewicz, Das Gesetz der kleinen Zahlen, 1898; Clarke, J. Institute of Actuaries, 1946
@conf solid

In 1898 the Russian-born statistician Ladislaus Bortkiewicz, who worked in Germany, published a short book on what he called the law of small numbers. His data were the official Prussian army records of soldiers killed by a kick from a horse, for 14 army corps over 20 years, which makes 280 corps-years in all. In most of them nobody died. In some, one soldier did, and in a few, two or three. Each death looked like a random accident, and nothing about the whole set suggested a pattern.

Bortkiewicz showed that the counts fit a mathematical curve that the French mathematician Siméon Denis Poisson had worked out in 1837. The total was 196 deaths, an average of 0.7 per corps per year. A Poisson curve with that average predicts that about 139 of the 280 corps-years should have no deaths, about 97 should have one, about 34 two, about 8 three and about 1 four. The real counts were 144, 91, 32, 11 and 2.

The Poisson distribution describes events that happen independently, one at a time, at a steady average rate. Besides horse kicks, it fits the number of calls arriving at a switchboard in a minute, the number of typing mistakes on a page and the number of radioactive atoms that decay in a second. During the Second World War, R. D. Clarke used it to study the flying bombs that fell on south London. He divided a map into 576 small squares and found that the 537 hits were scattered just as chance would scatter them, with some squares hit several times and many not at all, which suggested that the bombs were not being aimed at particular spots.

Randomness, it turns out, has a shape, and the shape includes clumps. Random events do not space themselves out evenly, so a cluster of three or four in one place, or a run of bad luck, is what chance looks like, and it is not by itself evidence of a cause.

# The lady tasting tea
@src Fisher, The Design of Experiments, 1935; Box, R. A. Fisher: The Life of a Scientist, 1978
@conf solid

In the 1920s, at the Rothamsted agricultural research station in England, a scientist named Muriel Bristol was offered a cup of tea with milk and declined it, saying she preferred it when the milk had been poured in first. Her colleagues scoffed that the order could not matter once the two were mixed. A colleague, William Roach, who later married her, suggested that the statistician Ronald Fisher, who was there, test her. Fisher later turned the story into the central example of his 1935 book The Design of Experiments.

In his version, eight cups are prepared, four with the milk added first and four with the tea first, and they are presented in random order. She is told that there are four of each and asked to pick them out. If she is only guessing, there are 70 possible ways to choose four cups out of eight, and only one of them is entirely right, so the chance of a perfect score by luck is 1 in 70, or about 1.4 percent. Getting six or more right would happen by luck about one time in four, which would not convince anybody.

The example shows the logic of a good experiment. Decide in advance what would count as evidence. Randomize the order so that no hidden pattern, and no wish of the experimenter, can steer the result. Keep everything else the same, such as the temperature and the amount of milk. Then ask how likely the result would be if nothing were going on, which Fisher called the null hypothesis. If the answer is small enough, usually below 5 percent, a cutoff he suggested in the 1920s as a convenient rule of thumb, the result is called statistically significant.

According to colleagues who were there, she got every cup right. Fisher's book does not say how the real test came out, and the method has outlived the story, since the same logic now sits behind drug trials and many other experiments.

# A/B testing
@src Siroker, Obama campaign tests, 2007; Kohavi and Thomke, HBR, 2017; Bowman, 2009
@conf mixed

When a website wants to know which version of a page works better, it can show version A to some visitors and version B to others, chosen at random, and compare what each group does. It is the same logic as a medical trial and as Fisher's experiments with crops. Because visitors are assigned by chance, the only systematic difference between the two groups is the version they saw, so a difference in sign-ups or sales can be credited to the change.

It lets companies settle arguments with data instead of opinions, and the results are often surprising. In 2007 the Obama campaign tested its sign-up page with different photos and buttons. A plain button that said Learn More beat one that said Sign Up, and the best combination of photo and button raised sign-ups by about 40 percent, which the team estimated brought in roughly 2.8 million extra email addresses and some 60 million dollars in donations. At Microsoft, researchers who run thousands of tests have reported that only about a third of ideas improved the measure they were aimed at, while another third did nothing and the last third made things worse. Even experts cannot predict which ideas will work.

It has limits. An A/B test answers only the question you ask, and it favors small, safe changes. In 2009 the designer Douglas Bowman left Google and wrote that it had become so data-driven that a team could not decide between two blues and was testing 41 shades between them. He felt that testing was replacing design judgment. It also takes care to do well. If you check the results every day and stop the moment one version looks ahead, you will often declare a winner that is only luck, so the sample size and the stopping point should be set in advance.

Some of the best ideas are the ones nobody thinks of testing, and a test can tell you which of two options is better without telling you whether either of them is any good.

# Lottery odds
@src Multi-State Lottery Association; US National Weather Service lightning statistics
@conf solid

The chance of winning the Powerball jackpot is about 1 in 292 million. You pick five numbers from 69 and one more from 26, which gives 292,201,338 possible combinations, only one of which wins. With drawings three times a week, if you bought a ticket for every drawing you would expect to wait nearly two million years to win once. Picking the winning ticket is like picking one particular second out of the last nine years.

On average a ticket is worth less than you pay for it. Roughly half of the money from ticket sales goes back as prizes, so a two dollar ticket returns about a dollar in the long run. A huge jackpot can look like a bargain, since a billion dollars divided by 292 million is more than three dollars per ticket. But the advertised figure is paid out over 30 years, and taking the lump sum cuts it roughly in half. Federal tax takes a large share of what is left, and when the jackpot is huge, so many tickets are sold that there is a good chance of sharing it.

In November 2022 the Powerball jackpot reached 2.04 billion dollars, the largest ever, and the single winning ticket was sold in California. For comparison, the National Weather Service puts a person's lifetime chance of being struck by lightning at about 1 in 15,000, which is about 19,000 times better than the chance of winning with one ticket. Every set of numbers is equally likely, including 1, 2, 3, 4, 5, 6. Many players choose birthdays, which are 31 or lower, so picking larger numbers does not improve your chance, though it does lower the chance of splitting a prize.

People still play, and most of the pleasure is in the daydream. That is fair enough, as long as you think of it as the price of an entertainment and not as an investment, and spend only an amount you can afford to lose.

# The Kelly criterion
@src Kelly, A New Interpretation of Information Rate, 1956; Thorp, Beat the Dealer, 1962
@conf solid

If you are offered a bet that is in your favor, how much of your money should you put on it? In 1956 John Kelly, a physicist at Bell Labs, published a formula for the answer, working from the information theory of Claude Shannon. For a simple bet, the formula says to wager the fraction of your money equal to your edge divided by the odds. Suppose a bet pays even money and you win it 60 percent of the time. The rule says to bet 20 percent of what you have each time, and to bet nothing if you have no edge.

Bet too much, and a bad run can wipe you out even though the odds are on your side. Bet too little, and you waste the edge. Kelly's rule maximizes the long-run growth rate of your money, and it has a sharp cliff on one side. Betting twice the Kelly amount produces no long-run growth at all, and betting more than that loses money even with a winning edge.

The mathematician Edward Thorp used the idea to size his bets when he counted cards at blackjack, which he described in his 1962 book Beat the Dealer, and later when he ran a hedge fund. Many professional gamblers and investors bet only half the Kelly amount. Half of Kelly gives about three quarters of the growth, with far smaller swings, and it protects against the fact that the formula assumes you know your odds exactly, which in real life you rarely do.

The idea is a good reminder that, in a favorable game, the most important thing is to stay in the game long enough for the edge to work, and that your edge is only as good as your estimate of it.

