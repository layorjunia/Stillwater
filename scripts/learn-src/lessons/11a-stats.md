@series num
@src Standard statistics and economics texts, named per card
@conf solid

# Mean, median and mode
@src Standard statistics text

These are three ways of saying "typical," and they can give very different answers. The mean is the usual average, found by adding everything up and dividing. The median is the middle value when you line them all up, and the mode is the most common one.

If Bill Gates walks into a bar, the average wealth of the people in it shoots up, but the median hardly moves. For things like income or house prices, where a few huge values pull the mean, the median is usually the more honest summary. When you read that the "average" family earns some amount, it's worth asking which average is meant. A different choice can paint a very different picture of how people are doing.

# Standard deviation
@src Pearson, 1893

The average on its own doesn't tell you how spread out the numbers are. The standard deviation does. Karl Pearson gave it its name in 1893, and it's one of the most widely used numbers in all of statistics.

Imagine two classes that both average 70 on a test. In one, the standard deviation is 5, so almost everyone scored between 60 and 80. In the other it's 20, so you have students at 30 and others at 100. The averages match, but the classes are very different places to teach. Whenever you see an average, it's worth wondering about the spread around it, since a number with a wide spread tells you much less about any one case.

# What a confidence interval means
@src Hoekstra et al., 2014

Studies often report a "95% confidence interval." It sounds like there's a 95 percent chance the true value is inside the range, but that's not quite what it means. It means that the method used would capture the true value in 95 percent of repeated studies.

The difference is subtle, and surveys have found that many researchers get it wrong, including trained scientists. A practical reading is that the interval shows the range of values the data can't rule out. A narrow interval means a precise estimate, and a wide one means a lot of uncertainty. When a result is reported as a single number with no interval, it's fair to ask how much it could vary.

# The margin of error
@src Standard polling reference

News stories about polls often mention a margin of error, usually about plus or minus 3 percentage points for a poll of around 1,000 people. It reflects only random chance in picking the sample.

It doesn't cover badly worded questions, or people who didn't respond, which can matter more. If a poll shows 52 percent to 48 percent with that margin, the two sides are statistically tied, even if the headline says someone's ahead. Note that the margin applies to each number separately, so the gap between two candidates has an even larger margin. The next time you see a close poll, it's good to remember that it can't tell you who is leading.

# The Literary Digest fiasco
@src Squire, 1988

In 1936 the magazine Literary Digest mailed out ten million ballots and got back more than 2.4 million, and predicted that Alf Landon would beat Franklin Roosevelt in a landslide. Roosevelt won in one of the biggest landslides in history, carrying all but two states.

The magazine had drawn its sample from its own readers and from telephone and car-owner lists, which in the Depression skewed richer. George Gallup, polling a much smaller but representative sample, got it right. The lesson is that how a sample is chosen matters far more than how big it is. A huge sample that's biased is worse than a small one that's fair, and no amount of data can fix a lopsided way of collecting it.

# Effect size
@src Cohen, 1988

A study can find that something "works" and still tell you nothing about how much. Effect size measures how large the difference is. Jacob Cohen suggested rough benchmarks for a standardized difference: 0.2 is small, 0.5 is medium and 0.8 is large.

A "statistically significant" result with a tiny effect may be of no practical use, particularly in large studies where even trivial differences can be detected. For example, a diet that makes people lose a few ounces over a year might be "significant" with enough participants, but nobody would care. So when you read about a finding, it's good to ask two questions. Is it real? And how big is it? The second question is the one that tells you whether it matters.

# Statistical power
@src Button et al., 2013

A study with too few participants may fail to detect a real effect. That's low statistical power. A 2013 review of neuroscience studies estimated that the typical study had a power of only about 21 percent, which means it would miss most real effects.

Worse, low power also means that the results that do cross the threshold of significance tend to exaggerate the true effect. A small study that finds a big result is more likely to be a fluke or an overstatement than a large study. It's one reason why many findings from small studies don't hold up when they're repeated. If a surprising result comes from a few dozen people, it's wise to wait for a bigger one.

# How to make music make you younger
@src Simmons, Nelson & Simonsohn, 2011

In 2011 Joseph Simmons, Leif Nelson and Uri Simonsohn published a paper claiming that listening to the Beatles song "When I'm Sixty-Four" made people nearly a year and a half younger. It was absurd, and it was done on purpose.

It was a deliberate demonstration of how researchers, by making flexible choices about which data to include and which tests to run, can find "significant" results in nonsense. They then proposed rules to stop that kind of p-hacking, such as stating in advance how many participants you will use. The paper was a landmark in the movement to make research more reliable. It showed that a result can be statistically significant and still be completely meaningless.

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

The pictures are not alike. Set one is what the numbers suggest, a loose cloud around a rising line. Set two is a smooth arc, so a straight line is the wrong shape entirely. In set three, ten points lie exactly on one line with a slope of about 0.35, and a single outlier drags the fitted line up to a slope of 0.5. In set four, ten of the eleven points share the same x value, 8, and one point at 19 alone fixes the slope. Remove that point and no slope can be computed at all. A correlation of 0.82 cannot tell you whether a line is the right shape, whether one point is doing all the work, or whether a line makes sense.

Anscombe's sets were built by hand. In 2016 the data visualization writer Alberto Cairo circulated a set of 142 points that, when plotted, draw a dinosaur, while its summary numbers describe a shapeless cloud, with means near 54 and 48 and a correlation near zero. In 2017 Justin Matejka and George Fitzmaurice of Autodesk Research showed how to produce such sets on demand. Their program starts from the dinosaur, nudges one random point a tiny distance, and keeps the move if the means, standard deviations and correlation still match the original to two decimal places and the cloud is slightly closer to a chosen target shape.

Repeating that nudge many times turned the dinosaur into a star, a bullseye, an X, rows of parallel lines and others, a dozen shapes beyond the dinosaur, all with the same summary statistics. The lesson of both demonstrations is that a summary squeezes a data set down to a few numbers, and enormous numbers of different data sets squeeze to the same few. The summary cannot tell you which one you have. A plot can.

In practice, plot before computing anything: a histogram for one variable, a scatterplot for two. After fitting a model, plot the residuals, the leftovers, which should look like patternless noise. Plots catch typing errors such as an age of 250, outliers, curves, two hidden subgroups blended into one trend, and ceilings where scores pile up at the maximum. Graphs can mislead too, through a cropped axis or thousands of overlapping dots, so the habit is to plot, check the numbers, and plot again.

# Truncated graphs
@src Tufte, The Visual Display of Quantitative Information (1983)

A bar chart is supposed to show quantities in proportion to the height of the bars. If the vertical axis starts at 95 percent instead of zero, a difference between 97 and 99 can look like the second bar is several times as tall.

It's a common way to make small differences look dramatic, sometimes by accident. Always check where the axis starts. Edward Tufte called misleading graphs a violation of graphical integrity. For line charts, it's often acceptable not to start at zero, since the trend matters more than the size, but for bars it's a distortion. A quick glance at the numbers on the side of a chart can save you from being misled.

# The law of truly large numbers
@src Diaconis & Mosteller, 1989

When there are enough chances, even extremely unlikely things are bound to happen. The statisticians Persi Diaconis and Frederick Mosteller pointed out that if an event has a one-in-a-million chance on a given day, then with hundreds of millions of people in America, it should happen to hundreds of people every day.

So coincidences aren't strange. They're expected, when you consider how many opportunities there are. A person who dreams of a friend and gets a call the next morning feels something uncanny, but among millions of dreamers, it will happen to many. That doesn't make it any less memorable for the person it happens to. It just means that you can't take a rare event as proof of anything, if it could have happened to any of a million people.

# The Prussian cavalry
@src Bortkiewicz, 1898

In 1898 the Russian-Polish statistician Ladislaus Bortkiewicz looked at records of how many Prussian cavalry soldiers were killed by horse kicks each year, in 14 army corps over 20 years. The numbers were small, and each death seemed like a random accident.

He showed that the numbers fit a mathematical pattern known as the Poisson distribution, which describes rare events that occur independently at a steady average rate. It's a classic example of how even odd accidents follow statistical laws. The same pattern describes the number of calls arriving at a switchboard, the number of typos on a page and the number of meteorites that land in a field. Randomness, it turns out, has a shape.

# The lady tasting tea
@src Fisher, 1935

In the 1920s, at an English country research station, a woman claimed that she could tell whether the tea or the milk had been poured into a cup first. The statistician Ronald Fisher turned this into a famous experiment: eight cups, four of each kind, presented in random order.

If she's just guessing, the chance of getting all eight right is 1 in 70. The example became a model for randomization and significance testing. It shows the logic of a good experiment. Decide in advance what would count as evidence, take away every chance of bias by randomizing, and then ask how likely the result would be by luck alone. According to the story, she got all of them right.

# A/B testing
@src Bowman, 2009

When a website wants to know which version of a page works better, it can show version A to some visitors and version B to others, chosen at random, and compare the results. It's the same logic as a medical trial.

It lets companies settle arguments with data instead of opinions. In 2009 Google reportedly tested 41 shades of blue for a link bar, and a designer left the company partly because he felt that such testing was replacing design judgment. The case shows both sides. Testing can find what works, and it can also push toward small, safe changes. It's a powerful tool, but it only answers the questions you ask, and some of the best ideas are the ones nobody thinks of testing.

# Lottery odds
@src Multi-State Lottery Association

The chance of winning the Powerball jackpot is about 1 in 292 million. With three drawings a week, if you bought a ticket for every single drawing, you'd expect to wait nearly two million years to win once.

On average, a ticket is worth less than what you pay for it. People still play, and most of the pleasure is in the daydream. That's fair enough, as long as you think of it as the price of an entertainment and not as an investment. It helps to remember that you're far more likely to be struck by lightning than to win. If you do play, small amounts you can afford to lose are the sensible way.

# The Kelly criterion
@src Kelly, 1956

If you're offered a bet that's in your favor, how much of your money should you put on it? John Kelly, a physicist at Bell Labs, published a formula in 1956 for the answer. It tells you the fraction of your money to wager, based on your edge and the odds.

Bet too much, and a bad run can wipe you out, even though you have an edge. Bet too little, and you waste the edge. Many professional gamblers and investors use half the Kelly amount, to be safer, since the formula assumes you know your odds exactly, and in real life you don't. The idea is a good reminder that, in a favorable game, the most important thing is to stay in the game long enough for the edge to work.
