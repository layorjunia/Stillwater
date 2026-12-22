@series think
@conf mixed

# Why the polls missed in 1948
@src Mosteller et al., Social Science Research Council, 1949; Gallup; Chicago Daily Tribune, 1948
@conf solid

The first edition of the Chicago Daily Tribune dated November 3, 1948, carried the banner DEWEY DEFEATS TRUMAN. A change in how the paper made its printing plates had pushed its deadline several hours earlier, so it went to press before most results were in, and about 150,000 copies were printed with the error. The paper was repeating what the polls had said. The national pollsters, George Gallup, Elmo Roper and Archibald Crossley among them, had Thomas Dewey ahead, and Gallup's final published poll had his lead at about 5 points, with Roper's showing a larger one. Harry Truman won the popular vote, 49.6 percent to 45.1 percent, and the electoral vote, 303 to 189 with 39 going to a third candidate.

The pollsters had used quota sampling. Interviewers were told how many people to find in each category, so many men and women, so many in each age group and income bracket, so that the sample would mirror the country. Within a quota, though, the interviewer decided whom to stop, and people who are easy to reach and willing to talk are not a random slice of anyone. In 1949 a committee of the Social Science Research Council, with the statistician Frederick Mosteller as a leading author, concluded that the polls had also stopped too soon and had assumed that undecided voters would divide the way decided voters did. Gallup, who blamed the early stop for the miss, had ended his polling a few weeks before Election Day, and so missed a late move toward Truman.

The miss pushed the industry toward probability sampling, in which every person in the population has a known chance of being chosen, and toward polling closer to the vote. The surprise was real because quota sampling had worked for Gallup before, in 1936 and in the elections after it. A flawed method can look excellent for years if its biases happen to be small or to cancel out, and it fails when they do not.

The usable lesson is about reading any poll. It is a snapshot of the people who were reached, on the dates they were asked. Three questions help: how were people chosen, when were they asked, and what was done with the undecided. The margin of error printed beside a poll is computed on the assumption of random selection, so it says nothing reliable about a sample whose members were picked by interviewers' judgment.

# Add the casualties and support falls
@src Pew Research Center, guide to writing survey questions; Schuman and Presser, 1981
@conf solid

In January 2003, as the United States weighed an invasion of Iraq, the Pew Research Center asked Americans about military action to end Saddam Hussein's rule. Sixty-eight percent were in favor and 25 percent opposed. When the question was reworded to say that US forces might suffer thousands of casualties, 43 percent were in favor and 48 percent opposed. The two wordings were tested in the same month, so the country's mood had not changed in between. The second question simply named a cost that the first left out, and it measured something different: support for a goal, against support for a goal at a stated price.

Small changes in wording move answers on other topics too. In 2005 Pew found 51 percent in favor of making it legal for doctors to give terminally ill patients the means to end their lives, and 44 percent in favor of making it legal for doctors to assist terminally ill patients in committing suicide. In a 2008 post-election survey Pew asked voters what one issue mattered most in deciding how they voted for president. When people answered in their own words, 35 percent volunteered the economy. When the economy was one choice on a list, 58 percent picked it. Forty-three percent of the open answers named something that was not on the closed list, against 8 percent who went outside the list when one was offered.

Even the labels on the options matter. In a January 2002 comparison, domestic policy beat the broad category foreign policy by 52 percent to 34 percent, but when the second choice was narrowed to the war on terrorism, domestic policy fell to 33 percent and the war on terrorism rose to 52 percent.

Survey researchers measure such effects with a split-ballot design, in which random halves of a sample receive different wordings. Reputable pollsters publish the exact wording and order of their questions, because an earlier question can color a later one. When you read a poll result, find the question itself. If it contains an argument, a number, a cost or a loaded phrase, ask how the answer might change without it. A single wording tells you how people answer that question, not necessarily what they would say to another.

# Significant here, not there
@src Gelman and Stern, American Statistician, 2006; Nieuwenhuis et al., Nature Neuroscience, 2011
@conf solid

Take a made-up case. A drug lowers blood pressure by 25 points in men, with a standard error of 10, and by 10 points in women, also with a standard error of 10. For the men, the estimate is 2.5 standard errors from zero, which gives a p value of about 0.012. For the women it is 1 standard error, and p is about 0.32. The tempting headline is that the drug works in men and not in women. But the two estimates differ by 15 points, and the standard error of a difference between two independent estimates is the square root of 100 plus 100, about 14. That puts the difference about 1.06 standard errors from zero, with a p value near 0.29. The data are quite compatible with the same effect in both groups.

In 2006 Andrew Gelman and Hal Stern put the point in the title of a short paper in The American Statistician: the difference between significant and not significant is not itself statistically significant. Significance is a verdict about one estimate set against zero. A claim that two groups differ needs a test of the difference between them, usually called a test of interaction.

The mistake is common in professional work. In 2011 Sander Nieuwenhuis, Birte Forstmann and Eric-Jan Wagenmakers examined 513 papers in behavioral, systems and cognitive neuroscience from five top journals. Of the 157 that set one effect against another, 78 used the correct test of the difference and 79 used the incorrect procedure of comparing a significant result with a nonsignificant one. The authors suggested that the error may be still more common in cellular and molecular neuroscience.

It is tempting because a threshold turns a continuous quantity into a yes or no. A result with a p value of 0.049 and one with 0.051 are nearly the same evidence, yet one gets called a finding and the other a null. The error also hides in subgroup claims in the news, such as a treatment that works for older patients and not for younger ones. The smaller subgroup usually has the larger standard error, so it is the one more likely to miss significance, even when its estimate is as large as the other's.

When a report says an effect is present in one group and absent in another, look for the two estimates and their uncertainty. If they are of similar size and only the error bars differ, the honest summary is that the groups have not been shown to differ.

# The outcomes that changed after the trial began
@src Goldacre et al., Trials, 2019; CONSORT statement, 1996 and 2010
@conf solid

Before a clinical trial enrolls its first patient, its designers are supposed to name the outcome that will decide whether the treatment worked, called the primary outcome, along with a handful of secondary ones. The rule exists because a trial that measures twenty things will, by chance alone, show a statistically significant difference on about one of them. If the authors can pick the winners afterward, report those, and leave out the rest, nearly any trial can be made to look like a success. The CONSORT guidelines, first published in 1996 and revised in 2010, ask journals to insist that papers report the planned outcomes and explain any changes.

A team at the University of Oxford led by the physician and researcher Ben Goldacre tested whether this works. In a project called COMPare, they checked every trial published over six weeks in five journals that endorse CONSORT: the New England Journal of Medicine, The Lancet, JAMA, the BMJ and the Annals of Internal Medicine. For each of 67 trials they compared the published paper with the protocol or the registry entry. Only 9 trials matched their plan. The other 58, or 87 percent, had at least one discrepancy. On average a trial correctly reported 76 percent of its primary outcomes and 55 percent of its secondary outcomes, and it added about five outcomes that its plan had never mentioned, without declaring them.

The team sent a letter to the journal for each misreported trial. Of the 58 letters, 23 were published, which is 40 percent, after a median delay of 99 days. Only 29 of the 67 trials, 43 percent, had a protocol that readers could see. The authors concluded that editors often misunderstood what correct outcome reporting requires, and that all five journals showed extensive breaches of the guidance they endorse.

A switched outcome does not prove that a finding is false. A plan can change for good reasons, and a good paper says what changed and why. The problem is silence. You can check for yourself, because most trials are listed in a public registry, including the United States registry of clinical trials, which shows the primary outcome that was declared at the start. If a paper's headline result is about a different outcome, or a different time point, treat it as a hypothesis the trial suggests, not as the thing the trial set out to test.

# The trial that three patients could undo
@src Walsh et al., Journal of Clinical Epidemiology, 2014
@conf solid

Suppose a trial gives a new drug to 100 patients and a placebo to 100, and 10 patients on the drug have a heart attack, compared with 24 on the placebo. A standard test, Fisher's exact test, gives a p value of about 0.014, comfortably below the usual cutoff of 0.05. Now change three of the drug patients who did not have a heart attack into patients who did. The drug group has 13 events against 24, and p becomes about 0.068, no longer significant. The number of patients whose outcomes would have to change to cancel significance, here three, is called the fragility index.

In 2014 Michael Walsh and colleagues calculated it for 399 randomized trials in high-impact medical journals, all of which had reported a significant result for at least one outcome in their abstracts. The typical trial enrolled 682 patients and recorded 112 events, and 53 percent reported a p value below 0.01. Even so, the median fragility index was 8, and a quarter of the trials had an index of 3 or less. In 53 percent of trials the fragility index was smaller than the number of patients lost to follow-up, which means that if the missing patients had turned out differently, the result might have gone away.

The index makes visible something that a p value hides. A p value mixes the size of the effect with the number of events, and a result built on few events can look strong while resting on a handful of people. A trial of 20,000 patients with 2,000 events is hard to flip, while a trial with 30 events is easy to flip, though both could report the same p value.

The measure has limits. It is defined for outcomes counted as yes or no events, it is tied to the 0.05 cutoff and the choice of test, and a low index does not mean the treatment fails. A small trial of a drug with a dramatic benefit can be fragile and correct. A high index also does not guard against bias in how the trial was run. Still, it supplies a practical pair of questions for any trial report: how many events were there in each group, and how many patients dropped out? If a handful of people could reverse the conclusion, hold the conclusion loosely.

# Seeing, doing and imagining
@src Pearl and Mackenzie, The Book of Why, 2018; Wright, 1921; Rubin, 1974
@conf solid

The computer scientist Judea Pearl, who received the Turing Award, computing's top prize, for 2011 in recognition of work on probabilistic and causal reasoning, argues that questions about cause come in three kinds that form a ladder. In The Book of Why, written with Dana Mackenzie and published in 2018, he calls the rungs association, intervention and counterfactuals, which can be put plainly as seeing, doing and imagining. Each rung answers questions that the one below cannot, however much data you have.

Seeing is the rung of correlation and regression. A falling barometer goes with a coming storm, as a rooster's crow goes with sunrise. Knowing one lets you predict the other, and that is all it does. Doing asks a different question: what happens to the storm if I push the barometer needle down by hand? Nothing, because the barometer did not cause the weather. In Pearl's notation the two questions are different probabilities, the chance of a storm given that the barometer reads low, and the chance of a storm given that I make the barometer read low. Passive data about the first cannot settle the second unless you add a causal model of how the variables are produced. That is why a randomized trial works: the experimenter does the doing.

Imagining is the third rung: what would have happened had things been different? Would my headache have gone without the aspirin? Would the president be alive if the assassin had missed? These questions drive blame, credit, regret and the legal test of whether harm would have happened but for someone's act. A trial can tell you the average effect of aspirin across a population, but not what would have happened to you. Statisticians in the tradition of Donald Rubin, who built a formal language of potential outcomes in the 1970s, handle the same rung with different notation.

Pearl's tools are drawings. Each variable is a dot, an arrow means that one variable directly affects another, and the rules of the diagram tell you which comparisons are fair. The geneticist Sewall Wright drew diagrams of this kind in 1921 to study the inheritance of traits in guinea pigs.

A usable habit follows. When you read a causal claim, ask which rung the question is on and which rung the evidence is on. People who take vitamin X live longer is a rung-one finding. Taking vitamin X will make you live longer is a rung-two claim, and it needs either an experiment or a defensible argument about what else produces both.

# Reading a paper in three passes
@src Keshav, ACM SIGCOMM Computer Communication Review, 2007
@conf solid

A typical researcher will likely spend hundreds of hours a year reading papers, and the skill is rarely taught. In 2007 S. Keshav, a computer scientist at the University of Waterloo, published a short note in a networking journal, ACM SIGCOMM Computer Communication Review, called How to Read a Paper. His advice was to stop reading from the first line to the last and to read in up to three passes, each with a specific goal.

The first pass is a bird's-eye view and should take five to ten minutes. Read the title, abstract and introduction carefully. Read the section headings and ignore everything else. Read the conclusions, and glance over the references, ticking off those you know. Then try to answer what Keshav calls the five Cs: the category of paper, the context of other work it relates to, whether its assumptions look correct, what its contributions are, and whether it is clearly written. Often that is reason enough to stop, because the paper is not relevant or you lack the background.

The second pass takes up to an hour. Read with more care but skip details such as proofs, jot notes in the margin, and look hard at the figures. Keshav's checklist is plain: are the axes labeled, and are results shown with error bars so that you can judge whether they are statistically significant? He says that such small mistakes separate rushed work from excellent work. After this pass you should be able to summarize the paper's main thrust, with its supporting evidence, to someone else.

The third pass is for papers that matter to you or that you must review. You try to virtually re-implement the paper: make the authors' assumptions, re-create their work, and compare your version with theirs. It takes four or five hours for a beginner and about an hour for an experienced reader, and it exposes hidden assumptions and failings.

The method was written for computer science, but it fits other fields. Most papers deserve only the first pass. The abstract and conclusion are written to persuade, so a good second pass checks that the figures and tables say what the abstract claims. In medicine the first pass can add a few questions of its own, about who the participants were, what was compared, what was measured, and how many people took part.

# Calibrated and no use
@src Brier, 1950; Murphy, Journal of Applied Meteorology, 1973
@conf solid

A forecaster in a city where it rains on 30 percent of days announces 30 percent every single morning. Over a year the forecaster is perfectly calibrated: rain comes on 30 percent of the days labeled 30 percent. Yet the forecasts tell you nothing you could not learn from a climate table. Calibration and usefulness are different qualities.

In 1973 the meteorologist Allan Murphy showed that the Brier score, the squared-error measure that Glenn Brier had devised in 1950, breaks into three parts. Reliability measures how far the stated probabilities sit from the observed frequencies, which is calibration. Resolution measures how much the forecaster's different statements actually separate days that differ in outcome. Uncertainty is the built-in unpredictability of the weather itself, set by the base rate. The score is reliability minus resolution plus uncertainty, and lower is better. So a forecaster can improve in two ways: by making the stated odds match the real ones, and by sorting cases into groups that really do behave differently.

The numbers show the difference. With a base rate of 0.3, the always-30-percent forecaster has no reliability error and no resolution, so the Brier score equals the uncertainty, 0.3 times 0.7, which is 0.21. Another forecaster says 60 percent on half the days and 0 percent on the other half, and the 60 percent days really do see rain 60 percent of the time while the 0 percent days stay dry. This forecaster is also perfectly calibrated, and the score falls to 0.12. The gain of 0.09 is all resolution: the forecaster separated days when rain was likely from days when it was impossible.

Two things follow for judging forecasters, yourself included. Calibration is easy to fake by hedging toward the middle, so a record of calibrated forecasts proves little unless the forecasts also varied. And boldness is not the same as resolution: a forecaster who says 90 percent and 10 percent but is right only half the time has plenty of spread and no reliability. The skilled combination is to be willing to say 5 percent or 95 percent when the evidence supports it, and to be right at about those rates. When you score your own predictions, check both: whether your 70s come true seven times in ten, and whether what happens after your 70s differs from what happens after your 30s.

# Does 63 percent differ from 65?
@src Friedman, Baker, Mellers, Tetlock and Zeckhauser, International Studies Quarterly, 2018
@conf solid

Intelligence agencies and many organizations prefer to report likelihoods in words, such as unlikely, likely or almost certain, and some publish guides that tie each word to a band of numbers. Words feel honest because they avoid false precision. If a forecaster says 63 percent when the real knowledge is only that something will probably happen, the number can look like more than anyone knows. A natural proposal is therefore to round forecasts into a few bands.

In 2018 Jeffrey Friedman, Joshua Baker, Barbara Mellers, Philip Tetlock and Richard Zeckhauser tested it with a large geopolitical forecasting tournament, the kind run for the US intelligence research agency IARPA. They took 888,328 forecasts and rounded each one to match common verbal categories, including categories recommended for intelligence analysts. They then compared the accuracy of the rounded forecasts with the originals. Rounding made predictions consistently less accurate. The result did not depend on how extreme the forecasts were, how soon the questions closed, which scoring rule was used, or forecaster traits that are hard to cultivate.

The interpretation is that small differences between forecasts carried real information. A forecaster who said 60 percent on one question and 70 percent on another was often seeing something about the two situations, and flattening both into likely threw that away. The loss on any single question is small, which is why it is easy to miss, but it adds up across many questions.

This is not a license for decimals. The finding came from forecasts scored over a great many questions, where the extra detail averaged out into better accuracy. A single claim that a recession has a 73.4 percent chance does not become more reliable because it has a decimal, and quoting it invites trust that the evidence cannot support. The sensible reading is narrower. When you track your own predictions, do not squeeze them into three boxes. Use steps of five near the middle and finer steps near the ends, since the gap between 1 percent and 5 percent is a fivefold difference in how often something will happen, even though both would be described as unlikely.

# Betting on red every time
@src Koehler and James, Cognition, 2009; Gaissmaier and Schooler, Cognition, 2008
@conf mixed

A light flashes red on 70 percent of trials and green on 30 percent, in random order, and before each flash you must predict the color. The best strategy is to say red every time, which makes you right 70 percent of the time. Many people do something else. They say red about 70 percent of the time and green about 30 percent, scattering their guesses to mirror the pattern. Their expected accuracy is 0.7 times 0.7 plus 0.3 times 0.3, which is 58 percent, twelve points worse. The behavior is called probability matching, and it has been seen in learning experiments for many decades.

It is not just laziness or confusion. In 2009 Derek Koehler and Greta James ran experiments with real money at stake and found that matching persisted even when people could not find any pattern to exploit. Many of the matchers, when the maximizing strategy was described to them, rated it as the better one. The authors concluded that matching reflects a mistaken intuition, which deliberate thought can override but often does not.

Why would a mistaken intuition be so common? In 2008 Wolfgang Gaissmaier and Lael Schooler argued that matching may be an adaptive response, because outcomes in real environments often do follow patterns. Searching for a pattern makes guesses vary from trial to trial, and the search pays off when patterns are real, as they often are outside the laboratory. The habit helps where patterns exist and misleads where the sequence is random, as it was in the lab.

Everyday cases are easy to find. A route is faster by highway on 70 percent of days and by side streets on 30 percent, and nothing you can see in advance tells you which day is which. Alternating at random gets you the faster route 58 percent of the time, while always taking the highway gets it 70 percent of the time. Two cautions apply. If there really is a pattern, such as a day of the week when the side streets win, searching for it can beat 70. And if you are still learning how often each option wins, varied choices are informative, which is why trying the less likely option now and then can be sensible. The error is mixing the two situations up: spreading your guesses when you already know the odds and only need to act.

