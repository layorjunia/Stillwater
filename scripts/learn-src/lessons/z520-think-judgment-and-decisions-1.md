@series think
@conf mixed

# What an algorithm would have done with bail
@src Kleinberg, Lakkaraju, Leskovec, Ludwig and Mullainathan, Quarterly Journal of Economics, 2018
@conf mixed

A judge deciding bail has to settle, often in a short hearing, whether a person who has just been arrested goes home or waits in jail for trial. The law asks mostly about risk: will the person come back to court, and will they commit another crime while free. In 2018 Jon Kleinberg, Himabindu Lakkaraju, Jure Leskovec, Jens Ludwig and Sendhil Mullainathan asked how those judgments compare with a statistical model trained on past cases. They used New York City arrests between November 2008 and November 2013, of which about 758,000 reached a release decision.

The model saw only what sits on a record, such as age, the current charge and prior history, and it was not given the defendant's race. It was trained on one part of the data and tested on cases it had not seen. In the working set of about 555,000 cases, judges released roughly 74 percent of defendants. The authors then simulated what would happen if the model's ranking decided who went free. Releasing the same number of people, crime among those released could fall by as much as 24.7 percent. Or, holding crime where it was, the number jailed could fall by as much as 41.9 percent, and the simulated policies also narrowed racial disparities.

One result stood out. Among the 1 percent of defendants the model ranked riskiest, those who were released failed to appear in court about 56 percent of the time and were arrested again about 63 percent of the time. Judges had released nearly half of that group, about 48.5 percent.

The limits matter. The gains are simulated, not observed, because a defendant who was jailed leaves no record of what would have happened on release, so the authors had to estimate those outcomes with methods that rest on assumptions. A judge also sees things a database does not, such as the person in the room and the lawyer's argument. And a model trained on past arrests inherits whatever shaped those arrests, including who was policed most heavily. Nobody has shown that putting this model into courtrooms would deliver the simulated numbers.

The finding is not that a computer should decide. It is that a call made hundreds of thousands of times, with outcomes that can later be checked, is a good place to hold a plain rule up next to human judgment. If you make the same kind of decision often, such as approving requests or screening applicants, write down what you decided and what happened afterward. A few months of that record will show whether your hunches earn their place.

# Strangers online versus a risk score
@src Dressel and Farid, Science Advances, 2018; ProPublica analysis of Broward County, 2016
@conf mixed

COMPAS is a commercial program used in American courts to score a defendant's chance of being arrested again within two years. It draws on 137 pieces of information, and its inner workings are not public. In 2018 Julia Dressel and Hany Farid asked a plain question: could people with no legal training do as well? They took data on 7,214 defendants from Broward County, Florida, who were scored in 2013 and 2014, and picked 1,000 of them. Online workers recruited through Amazon Mechanical Turk each read short descriptions of 50 defendants and guessed whether each would be arrested again within two years, and twenty workers saw each set of 50. They were paid $1, with a $5 bonus for beating 65 percent accuracy, and were told after every answer whether they were right.

Each description held seven facts: sex, age, the current charge and its degree, the number of prior crimes, and the number of juvenile felonies and misdemeanors. Race was not shown. The average worker was right 62.1 percent of the time, against 65.2 percent for COMPAS on the same 1,000 defendants. When the twenty guesses about each defendant were combined by majority vote, the crowd reached 67.0 percent. A second group of 400 workers, who were also told each defendant's race, averaged 62.3 percent.

Then the authors built a plain formula, a logistic regression, that used only two facts, age and the number of prior convictions. It matched COMPAS at about 66 percent. A tool built on 137 inputs was no better than two. Dressel and Farid wrote that their results cast "significant doubt" on the entire effort of algorithmic recidivism prediction, and they reported that more elaborate models did not improve accuracy either.

The limits are just as important. About 65 percent is far from a crystal ball, and the human guessers were not much better. The thing being predicted is a new arrest, which reflects policing as well as behavior. And accuracy is not the only test. In 2016 ProPublica reported that among people who did not go on to reoffend, Black defendants were labeled higher risk more often than White defendants, and the tool's maker replied that the score was equally accurate for both groups. Both statements can be true, because a score can be equally accurate for two groups and still make different kinds of errors for each.

When a tool is costly and its reasoning is hidden, it is fair to ask what two numbers can do, and what a crowd of ordinary people would say. If the answers match, the extra complexity has bought nothing you can see.

# One hundred fifteen pathologists, the same slides
@src Elmore et al., Journal of the American Medical Association, 2015
@conf solid

Breast biopsies are read by pathologists, who study a stained slice of tissue under a microscope and decide whether it shows cancer, a precancerous change, or neither. That reading is treated as the firm answer on which later treatment decisions rest. In a 2015 study in the Journal of the American Medical Association, Joann Elmore and colleagues asked how consistent it really is. They assembled 240 breast biopsy cases, one slide each, and had a panel of three expert pathologists settle a reference diagnosis for each: 23 invasive cancers, 73 cases of ductal carcinoma in situ, 72 of atypia, and 72 benign.

Then 115 practicing pathologists in eight states each read one set of 60 of those cases, which produced 6,900 individual readings. Overall, their diagnoses matched the reference 75.3 percent of the time. Agreement depended heavily on the category. Invasive cancer matched 96 percent of the time and benign tissue 87 percent. Ductal carcinoma in situ matched 84 percent, with 13 percent read as less serious than the reference. Atypia, the borderline category between benign and cancer, matched only 48 percent: 17 percent were read as more serious and 35 percent as less serious. Readings were also less consistent for women whose earlier mammograms showed denser breasts, 73 percent against 77 percent.

The experts did not always agree with each other either. The three panel members reached the same diagnosis independently only 75 percent of the time, and each individually matched the final reference about 90 percent of the time. The reference itself was a product of discussion, not a measurement from an independent instrument.

Several limits apply. Each pathologist saw a single slide and had no colleague to consult, whereas hard cases in practice often get a second opinion. The test sets were weighted toward borderline and precancerous cases, so 75 percent is not an estimate of everyday error. The pathologists were volunteers. And the reference diagnosis is the experts' best judgment, not a final truth.

What the study shows is where disagreement lives. Clear cancer and clear benign tissue were read consistently, and the trouble sat at the borders, especially atypia. That is a point about how a system is built, not advice about any one result. Where a decision hangs on a borderline category, an independent second reading is a sensible feature, and the weaker the agreement on a category, the more a single opinion deserves to be treated as one reading among several.

# Fingerprint examiners shown the same prints twice
@src Ulery, Hicklin, Buscaglia and Roberts, PNAS, 2011; Ulery et al., PLoS ONE, 2012
@conf solid

A fingerprint examiner compares a smudged print lifted from a scene with a clean print on file and reaches one of three calls: the same finger made both, a different finger made them, or the pair cannot be decided. For decades the method was described as close to error free. In 2011 Bradford Ulery and colleagues reported the first large test of how often it goes wrong. They gave 169 latent print examiners about 100 pairs each, drawn from a pool of 744 pairs in which the true answer was known.

Wrongly declaring a match, a false positive, was rare. Five examiners made false positive errors, six in all, which came to about 0.1 percent of the comparisons in which the prints came from different fingers. Missing a true match, a false negative, was much more common: 85 percent of examiners made at least one, and 7.5 percent of the true matches were wrongly excluded. A second examiner reviewing the work caught all of the false positives and most of the false negatives.

In 2012 the same group asked whether examiners agree with themselves. About seven months later, 72 of the original examiners were given 25 pairs each that they had judged before. They repeated 89.1 percent of their earlier "same finger" calls and 90.1 percent of their "different finger" calls. Most of the changes moved toward "inconclusive." None of the earlier false positives was repeated, but 30 percent of the false negatives were. Disagreement gathered in the borderline and difficult pairs, not across the whole set.

This was a test, and the examiners knew they were being studied, so casework with its pressure, context and review routines is different. The pairs were chosen to cover a range of quality, including difficult ones, so the rates are not a forecast for any single court case. Nor does the study show that false positives never happen. It shows them rare in this sample, and the 2004 Madrid case is a documented real one.

The study replaced a strong claim, no errors, with a more useful one. Errors run in both directions, fall mostly on hard pairs, and an examiner's call on a hard pair may not survive a second look from the same person. When an expert's call carries weight, the question to ask is not only whether the expert is good but whether an independent second look is built into the process.

# The print that matched a lawyer in Oregon
@src US Department of Justice Inspector General, 2006; Dror, Charlton and Peron, 2006
@conf solid

On March 11, 2004, bombs on commuter trains in Madrid killed nearly two hundred people. Spanish police sent the FBI images of a partial fingerprint connected to the attack. A search of the FBI's fingerprint database returned a list of candidates, and by March 19 examiners at the FBI laboratory had concluded that the print belonged to Brandon Mayfield, a lawyer in Portland, Oregon. A second examiner verified the match and a unit chief agreed.

Spanish police were not convinced. On April 13 the Spanish National Police wrote that the match was negative. Mayfield was nonetheless arrested on May 6 as a material witness, and an independent fingerprint expert appointed by the court, Kenneth Moses, also testified that the print was his. On May 19 the Spanish police matched the print to Ouhnane Daoud, an Algerian man, and Mayfield was released after about two weeks. The FBI apologized, and the government later paid him a settlement of $2 million.

In 2006 the Justice Department's Office of the Inspector General published a review of what went wrong. It found that the database search had produced a rare near twin, a print from a different person that looked alike on many points. Then the examiners fell into what the report called circular reasoning. Having seen Mayfield's known print, they "found" extra features in the smudged print that his print suggested, and they gave weight to tiny details. When differences appeared, they explained them away, for instance with a theory that the print was a double touch. Each step looked reasonable from the inside.

The case connects to experiments. In 2006 Itiel Dror, David Charlton and Ailsa Peron took fingerprint experts and showed them prints that they had earlier judged to be matches, this time with context suggesting that the prints did not match. Most of the experts changed their earlier judgment. The study was small, and it shows that context can sway experts, not how often it does so in real work.

One case does not show that fingerprints are unreliable in general, and the large error-rate study found false positives to be rare. What the case shows is how a confident, checked, wrong answer can be built. When knowing the suspect shapes what you see, the order of information matters. One remedy, called linear sequential unmasking and proposed by Itiel Dror and colleagues in 2015, is to record what is visible in the unknown print before looking at any known print.

# Same autopsy findings, a different caretaker
@src Dror et al., Journal of Forensic Sciences, 2021
@conf mixed

When a small child dies of an injury, a forensic pathologist signs the death certificate, and one choice on it is the manner of death: accident or homicide. That judgment should rest on the body. In 2021 Itiel Dror and colleagues asked whether it also rests on who brought the child in. They first looked at Nevada death certificates from 2009 to 2019 for children under six whose deaths were classed as accident or homicide, 1,024 in all. Homicide had been ruled for 24 percent of the White children and 36 percent of the Black children. Real cases differ in many ways and the truth about each is unknown, so those figures alone settle nothing.

So the team ran an experiment. They sent 133 board certified forensic pathologists the same medical findings for a young child who had died. The only change was the story around the findings. In one version the child was Black and had been brought in by the mother's boyfriend. In the other the child was White and had been brought in by the grandmother. Sixty-five pathologists received the first version and 68 the second.

Many declined to commit, and 78 of the 133 ruled the death undetermined. Among the rest the split was sharp. With the Black child and the boyfriend, 23 of 65 pathologists ruled homicide and 4 ruled accident. With the White child and the grandmother, 9 of 68 ruled homicide and 19 ruled accident. The authors reported an odds ratio of about 12 between the two versions.

The experiment changed two things at once, the child's race and the caretaker, so it cannot say which one mattered. Who brought the child in is a legitimate part of an investigation, and context is not worthless. The participants were members of a professional association of medical examiners who agreed to take part, and a written vignette is not a real case. The finding is narrower than a charge of prejudice. It shows that background details that should not change a reading of the body did change what the pathologists concluded.

One remedy for forensic work, called linear sequential unmasking and proposed by Itiel Dror and colleagues in 2015, is to sequence the information. Ask for a reading of the physical findings first, record it, and add the story afterward. For any judgment that should rest on one kind of evidence, it helps to ask who sees which parts of the file, and in what order.

# Forty-three reviewers and twenty-five grants
@src Cole, Cole and Simon, Science, 1981; Pier et al., PNAS, 2018; Fang, Bowen and Casadevall, eLife, 2016
@conf mixed

Research money is handed out by peer review: experts read a proposal, score it, and the best scores win. In 1981 Stephen Cole, Jonathan Cole and Gary Simon tested how stable that process is. They took 150 proposals submitted to the US National Science Foundation and had each one evaluated again, independently, by a new set of reviewers. They concluded that getting a grant depends to a significant extent on chance, because whether a proposal is funded depends in a large proportion of cases on which reviewers happen to be chosen for it. They found no evidence of systematic bias in how reviewers were selected.

In 2018 Elizabeth Pier and colleagues looked at agreement more closely. They reproduced the National Institutes of Health review process and had 43 reviewers rate the same group of 25 grant applications, in written critiques and in numeric scores. The authors reported no agreement among reviewers about the quality of the applications, in either form. Reviewers also differed in how they turned a list of strengths and weaknesses into a number. The outcome appeared to depend more on the reviewer assigned than on the research proposed.

A third study looked at the other end. In 2016 Ferric Fang, Anthony Bowen and Arturo Casadevall re-analyzed data on 102,740 funded NIH grants with percentile scores of 20 or better. An earlier analysis had found that better scores went with more citations of the resulting papers. Fang and colleagues concluded that within this funded range the scores were a poor discriminator of productivity.

Several things temper these results. Review panels discuss applications and settle on a score together, which can raise agreement or can simply make a group converge, and the Pier study looked at individual reviewers. When nearly every application is good, ranking among them is hard for anyone. Citations are also an imperfect yardstick of what a grant produced. None of this shows that review is worthless, only that its fine rankings are less reliable than the decimal points on the scores suggest.

The practical lesson concerns false precision. A score of 2.1 against 2.4 looks like a measurement, but if different reviewers give the same proposal very different numbers, a small gap between two nearby scores tells you little. When you rely on ratings from one or two people, as in hiring, grading or judging entries, it helps to ask how much a second rater would differ before reading much into small gaps.

# The wine judges who tasted the same bottle
@src Hodgson, Journal of Wine Economics, 2008
@conf mixed

At a large American wine competition, judges taste dozens of wines in a day and score them, and the scores decide who gets a gold, silver or bronze medal. In 2008 Robert Hodgson published a test of whether a judge who tastes the same wine again gives it the same score. Between 2005 and 2008 the competition's wines were arranged in flights of 30, and panels of four expert judges tasted each flight. Within a flight, the same wine appeared three times, poured from the same bottle. Hodgson reported tests on 65 to 70 judges a year.

The results were not flattering to the medals. About 10 percent of the judges gave the same wine scores that stayed within a single medal category across the three pours. Another 10 percent, on occasion, scored the very same wine anywhere from bronze to gold. Judges were more consistent in what they disliked, so a poor wine was picked out more steadily than a great one. Only about half of the panels awarded medals in a pattern that quality alone could explain.

Several cautions apply. This is one competition, and the abstract does not name it. Judges tasted a large number of wines in a day, which is not how most people choose a bottle. Consistency is also not the same as being right, since a judge could be steadily reflecting a taste for one style. The popular version of the story, that wine experts cannot tell wines apart, goes further than these data do. When it came to wines the judges disliked, they agreed with themselves more.

What the study does show is that a medal is weaker evidence than a gold sticker on a bottle implies. The score comes from a person at the end of a long tasting day, and a second pour might have produced a different one. A few habits follow from that. Treat an award as a loose signal, prefer a pattern across several judges to a single medal, and when the choice matters to you, do your own blind comparison. Taste two or three bottles with the labels hidden and then check your notes against the labels, which also shows how stable your own preferences are.

# Lovemaking minus quarrels
@src Howard and Dawes, PSPB, 1976; Thornton, PSPB, 1977; Dawes, American Psychologist, 1979
@conf mixed

In 1976 J. W. Howard and Robyn Dawes reported a prediction rule so simple that it sounded like a joke. They wanted to predict how happy married people say they are. Two samples of married people kept track of how often they had sex and how often they had arguments. The rate of lovemaking minus the rate of quarrels turned out to predict self-rated marital happiness well. There were no weights and no long questionnaire about feelings, just two counts and a subtraction.

The joke was serious because of a point Dawes spent his career on. Paul Meehl had argued in 1954 that simple formulas can match or beat clinical judgment. Dawes and Bernard Corrigan argued in 1974 that in many problems the exact weights in such a formula barely matter, and that choosing sensible cues and getting each one's direction right does most of the work. Dawes's 1979 article was titled "The robust beauty of improper linear models in decision making." An improper model, in his sense, is one whose weights are not fitted to the data, such as adding up standardized scores or, as here, subtracting one count from another. A model like that is easy to use and hard to argue with, and it can predict nearly as well as a carefully fitted one.

A 1977 replication by Billy Thornton confirmed that the combined measure predicted happiness, and it added a deflating detail: either frequency alone could serve as the predictor. So the subtraction itself was not essential to the result. That is typical of improper models. Their strength is that they are cheap and robust, not that they uncover a hidden law.

The limits are plain. Both the counts and the happiness ratings came from the same people, so a happy person may simply report more sex and fewer fights. The relation is correlational, so it says nothing about whether adding one and removing the other would make anyone happier. It is a prediction rule, not a theory of marriage, and it was tested on married people in one period and place.

The takeaway is about method. When you must predict something fuzzy, such as whether a project is going well or a new hire is working out, try counting two or three observable things, give them equal weight, and compare the result with your gut feeling. If the count and the gut disagree, find out why before you decide.

# The handicappers who asked for forty facts
@src Slovic, 1973, as described in Heuer, Psychology of Intelligence Analysis, CIA, 1999
@conf mixed

How much information does a good judgment need? Richards Heuer, a longtime CIA analyst, raised the question in his 1999 book Psychology of Intelligence Analysis. To answer it he described an experiment by the psychologist Paul Slovic from 1973. Eight experienced horse race handicappers were given a list of 88 variables found on a typical racing form, such as the weight a horse carried or the jockey's record. Each handicapper first chose the five variables he found most useful. Then, for each of 40 past races, disguised so that the horses and actual races could not be identified, he ranked the top five horses in order of expected finish and said how confident he was, from 0 to 100 percent. They repeated the task with their top 5 variables, then 10, 20 and 40.

Accuracy did not improve. On average it stayed the same however many variables the handicappers had. Three got worse as the information grew, two improved, and three did not change. Confidence, however, climbed steadily with every added variable. With 5 items of information their confidence was well matched to how often they were right. With more information they became overconfident, no more accurate but more sure.

Several cautions are in order. This was eight handicappers, in a task from the early 1970s, and the account comes only through Heuer, who cites an unpublished manuscript. It does not show that information is useless. The extra variables may have overlapped with the five already chosen, and a single fact that decides a question, like a lab result, is a different kind of thing. What it shows is that adding more of the same kind of fact can raise confidence faster than it raises accuracy.

You can see the same pattern in everyday choices. Someone buying a used car reads forty reviews, compares ten more specifications, and feels very sure, even though the first five facts did most of the work. The feeling of being well informed comes partly from the volume of facts, and that feeling is a poor gauge of whether the decision has improved.

Two habits follow. Before collecting more, ask what result would change your choice, and stop when nothing plausible would. And write your confidence down before and after you gather more. If only the confidence moved, you gained familiarity, not accuracy.

