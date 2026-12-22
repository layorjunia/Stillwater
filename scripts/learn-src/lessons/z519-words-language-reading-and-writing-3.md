@series words
@conf mixed

# The 1954 translation demo that promised a quick fix
@src Georgetown-IBM experiment, Jan 7, 1954; ALPAC report, Language and Machines, 1966
@conf solid

In January 1954 a computer in New York turned Russian sentences into English while journalists watched. On January 7 an IBM 701 mainframe, in a demonstration developed jointly by Georgetown University and IBM, translated more than sixty Russian sentences. They were typed in Romanized form by an operator who knew no Russian. Leon Dostert of Georgetown, whose interpreting system had made a strong impression at the Nuremberg war crimes trials, led the project, and the linguist Paul Garvin did most of the linguistic work. The demonstration followed an MIT conference of 1952, and it was staged to attract government and public interest and money.

The system itself was tiny. It had six grammar rules and 250 lexical items, counting stems and endings, in fields such as politics, law, mathematics, chemistry, metallurgy, communications and military affairs, with a leaning toward organic chemistry. It had no analysis of sentence structure. It turned each Russian word into a numerical code and then ran a case analysis on each code to choose between English words, reorder them or drop some. The sentences were carefully selected, and many of the operations were fitted to particular words and sentences.

The press treated it as a success, and it did encourage governments to invest in computational linguistics. The authors claimed that within three or five years machine translation could well be a solved problem. It was not. In April 1964 the United States government set up the Automatic Language Processing Advisory Committee, known as ALPAC, with seven scientists under John R. Pierce of Bell Telephone Laboratories. Its members included the psychologist John Carroll and the linguists Eric Hamp and Charles Hockett. Its 1966 report, Language and Machines, was very skeptical of the machine translation research done so far and stressed the need for basic research in computational linguistics. Funding for machine translation then fell sharply.

The demonstration was not a fraud, since the machine did what it showed. The problem was what it implied. Translating sixty chosen sentences with a system fitted to them says little about translating arbitrary text, where ambiguity and structure are far beyond what six rules can capture. ALPAC was not a flat verdict of failure either. It recommended supporting practical aids, such as ways to evaluate translations, ways to speed up human translators and better glossaries for them.

A useful question for any demonstration of a new technology follows from this. Who chose the examples, and how many that were tried were left out? A system that works on prepared material has shown that it can work, which is a different thing from showing that it does.

# How translation software learned from parliaments
@src Brown et al., IBM, 1990; Wikipedia, Statistical machine translation and IBM alignment models; Wu et al., 2016
@conf solid

The first machine translators tried to write out the rules of grammar by hand. In the late 1980s and early 1990s researchers at IBM's Thomas J. Watson Research Center revived a different idea, statistical machine translation, which treats translation as a matter of probabilities learned from texts that people had already translated. The approach uses Bayes' theorem. To translate a foreign sentence f into English e, it weighs two quantities: a translation model, which says how likely the foreign sentence is as a rendering of the English one, and a language model, which says how likely the English string is on its own. The IBM alignment models, published in parts in 1988 and 1990 and as a complete series in 1993, underpinned most statistical systems for almost twenty years.

The data came from parallel texts, with the same material in two languages. One standard source was the Canadian Hansard, the record of Parliament, which is published in both English and French. A model learns links between words from such a corpus by counting, not by knowing what they mean, which can mislead. In the Hansard, the shout hear, hear is often paired with Bravo, so a model built on it and used on ordinary conversation would translate the word hear as Bravo. Google Translate itself launched on April 28, 2006 as a statistical service, drawing at first on United Nations and European Parliament documents.

In November 2016 Google announced that it was switching to neural machine translation, which translates whole sentences at a time and not piece by piece. In the paper describing the system, Yonghui Wu and colleagues report a deep network with 8 encoder layers and 8 decoder layers, built from long short-term memory units and joined by a mechanism called attention, which lets the network refer back to the source sentence. In side-by-side evaluations by human raters, on a set of simple sentences, the neural system cut errors by an average of 60 percent compared with the earlier phrase-based system.

The 60 percent figure comes from the developers' own tests on simple sentences, and fewer errors do not mean that the machine understands anything. Like the statistical systems before them, neural ones learn from examples of existing translations, so they do best on kinds of text that resemble what they were trained on.

For a reader, the practical point is that a translation tool is a model of what text usually looks like. It is most reliable where the usual case applies and least reliable on names, jargon, jokes, and anything where one wrong word has a cost. For those, a person who knows both languages should check the result.

# Do programming languages shape how coders think?
@src Iverson, Notation as a Tool of Thought, 1980; Stefik and Siebert, ACM Trans. Computing Education, 2013
@conf mixed

Computer coders have their own version of the Whorf hypothesis. Kenneth Iverson, who developed the language APL and received the Turing Award in 1979, gave a lecture called Notation as a Tool of Thought, published in 1980. He is described as having believed that the Sapir-Whorf hypothesis applied to computer languages, though he did not name it. The entrepreneur Paul Graham added the Blub paradox in his essay Beating the Averages. Blub is a hypothetical language of middling power, and the paradox says that someone who uses one language will know it is more powerful than some others, but cannot see that it is less powerful than still others. In a 2003 talk Yukihiro Matsumoto, who created the language Ruby, said that one of his inspirations was Babel-17, a 1966 science fiction novel by Samuel Delany based on the Whorf hypothesis.

These are claims from lectures, essays and talks, and none of them is a measurement. The nearest thing to a test came in 2013, when Andreas Stefik and Susanna Siebert published four studies on programming language syntax. Two were surveys of students about which words and symbols seemed intuitive. The other two measured how accurately novices could write code in six languages: Ruby, Java, Perl, Python, Quorum and a language called Randomo. Randomo was built as a placebo, with its keywords chosen at random from the ASCII character table.

The result surprised the authors. Perl and Java, which share a traditional C-style syntax, did not give novices significantly higher accuracy than the random-keyword language. Quorum, Python and Ruby, which depart from that style, did. The authors suggested that the findings might help teachers of introductory courses choose a first language.

That is evidence for something, but not for the Whorfian claim. The study tested novices, writing short pieces of code, and it measured accuracy. A hard-to-learn syntax is a cost at the start of learning. The stronger claim is that a language narrows or widens which solutions a coder can imagine, and that would need studies of experienced coders solving problems in different languages. Their own reports cannot settle it, since people who choose a particular language may already tend to think alike.

A usable distinction is between the surface and the structure. Keywords and punctuation affect how quickly a beginner gets things right, and there is some evidence for that. Whether the structure of a language, its idea of what a function or a data type is, changes how its users think remains an open question.

# Why some words strike people as funny
@src Engelthaler and Hills, Behavior Research Methods, 2018; Westbury and Hollis, J. Exp. Psych. General, 2019
@conf solid

Ask people to rate words for humor, and they agree more than you might expect. In 2018 Tomas Engelthaler and Thomas Hills published humor ratings for 4,997 English words. The ratings were collected online from 821 participants, each of whom rated 211 words on a scale from 1, humorless, to 5, humorous. The words were drawn from a set that other researchers had already rated for properties such as arousal, valence, concreteness and age of acquisition. Booty, nitwit and twerp were among the highest rated. The ratings were as reliable as those in earlier norms, and they were not well predicted by any of the existing norms, so funniness is not simply a side effect of how arousing or concrete a word is.

In 2019 Chris Westbury and Geoff Hollis asked what does predict it. They analyzed the semantic, phonological, orthographic and frequency properties of the words. Their model predicted the original ratings, and ratings for words that had not been rated before, with greater reliability than the split-half reliability of the original norms, which was estimated by splitting those norms along gender or age lines. Two findings stood out. Words were judged funnier if they were less common and had an improbable orthographic or phonological structure, meaning letter and sound sequences that are unusual in English.

The authors read that result as consistent with incongruity theory, which says that humor grows with the degree to which expectations are violated. The meanings of funny words fit partly with a second theory, superiority theory, which treats humor as scorn. Many funny words name a person who deserves a small put-down, as nitwit and twerp do. A word like table has neither feature, so it is a poor candidate for a laugh.

The limits are clear. The ratings come from online participants who saw each word alone, without a sentence around it, and they measure judged funniness and not laughter. Predicting a rating shows that the properties go with the feeling, not that they cause it, and the authors themselves say that the established theories are too narrow to account for the full pattern. Rarity and odd spelling do not make every unusual word funny either.

What can be taken from this is a way to ask. When a word feels funny, check whether it is rare, odd in its sounds or letters, or a mild insult. Those are the properties that went with high ratings in these studies.

# Is the Indus script writing or something else?
@src Wikipedia, Indus script; Farmer, Sproat and Witzel, 2004; Rao et al., Science, 2009
@conf contested

Short strings of signs appear on seals made by the Indus Valley civilization, and nobody can read them. The first publication of a seal with the signs was a drawing by Alexander Cunningham in 1875. By 1977 at least 2,906 inscribed objects with legible inscriptions had been found, and by 1992 about 4,000, showing more than 400 distinct signs. The average inscription is around five signs long, many are on stamp seals only 2 to 3 centimeters across, and no bilingual text is known. Many of the inscriptions date to the Mature Harappan period, about 2600 to 1900 BC.

The question is whether the signs record a language at all. In 2004 Steve Farmer, Richard Sproat and Michael Witzel argued that they do not. They suggested that the symbols were nonlinguistic signs, similar to components of coats of arms or totem poles, standing for families, clans, gods and religious concepts. Their main arguments were the extreme brevity of the inscriptions, the existence of too many rare signs, a number that grows over the 700 years of the Mature Harappan period, and the lack of the random-looking sign repetition typical of language.

The other side responded with statistics of its own. In 2009 Rajesh Rao and colleagues, including the epigrapher Iravatham Mahadevan, reported in Science that the script's conditional entropy was closer to that of natural languages than to various types of nonlinguistic systems. Conditional entropy measures how predictable the next sign is once the previous one is known, and the authors used it to separate natural languages from nonlinguistic systems. Asko Parpola, who led a Finnish team that used computer analysis on the inscriptions, concluded that the Harappan language most likely belonged to the Dravidian family, and replied to Farmer and his colleagues in print.

Neither side has the decisive evidence. The entropy result shows a statistical resemblance to language, which is not the same as showing that the signs record speech, and the case against rests largely on how short the inscriptions are, which makes every measure uncertain. A long text or a bilingual inscription would change the situation, and none has turned up.

For a reader, the lesson is about what a decipherment must do. A proposed reading counts only if it explains the patterns in the signs and holds up on inscriptions not used to build it. Until then, undeciphered means that the question is open.

# Why speech software makes more errors for some voices
@src Koenecke et al., Proceedings of the National Academy of Sciences, 2020
@conf solid

Speech recognition software turns spoken words into text for captions, dictation and voice assistants. Its accuracy is usually reported as a word error rate, the share of words in a correct transcript that the system gets wrong, whether by substituting a different word, leaving one out or adding one. In 2020 Allison Koenecke and colleagues, including the sociolinguist John Rickford and the computer scientist Dan Jurafsky, tested five systems, from Amazon, Apple, Google, IBM and Microsoft.

They used structured interviews with 42 white speakers and 73 black speakers, drawn from five United States cities and totaling 19.8 hours of audio, with the two groups matched on age and gender. All five systems showed large racial disparities. The average word error rate was 0.35 for black speakers and 0.19 for white speakers. In plain terms, roughly one word in three was wrong for the first group and about one in five for the second.

The researchers then asked where the gap comes from. Language models, which predict likely word sequences, might be failing on the vocabulary or grammar of African American English. To test that, they compared a subset of identical phrases spoken by black and white individuals in their corpus. The race gap was just as large. They traced the disparity to the acoustic models, the part of a system that maps sound to speech sounds. Their proposed remedy was more diverse training data, including African American English, which points to training sets that under-represent such speakers.

Several limits apply. The recordings were interviews, which are one kind of speech, and the test covered five commercial systems. Commercial systems change, so the numbers describe those systems when they were tested, and not later versions. The paper identifies a gap and its source in the acoustic models. It does not measure how those errors affect people in particular uses such as captioning or medical dictation.

The practical point is that an accuracy figure belongs to a population. A system that works at a 0.19 error rate for one group of speakers may be far worse for another, and an average over everyone can hide the difference. When a transcription is important, whoever reads it should expect to correct it, and the more so when the speaker's accent or dialect is unlike the one the machine was trained on.

# Do toddlers who talk late catch up by their teens?
@src Rescorla, J. Speech, Language, and Hearing Research, 2002 and 2009
@conf mixed

A late talker is a toddler of about two who has few words but who understands language normally and has normal nonverbal ability. Many parents are told that such children will catch up, and many do. Leslie Rescorla followed one group of them for fifteen years to see what catching up means.

In her first report, from 2002, she compared 34 children who had been late talkers at 24 to 31 months with 25 typically developing children, matched at the start on age, family socioeconomic status and nonverbal ability. By age 5 the late talkers scored in the average range on most language tasks. Even so, their scores stayed significantly lower than those of the comparison group on most language measures through age 9. The groups did not differ in reading at ages 6 and 7, but the late talkers were slightly less skilled at reading at ages 8 and 9. She suggested that slow early language development reflects a predisposition for slower acquisition and a lower final level in a wide range of language-related skills.

In 2009 she reported on the same children at age 17, with 26 late talkers and 23 comparison children. The late talkers were within the average range on all the language and reading tasks. They still had significantly lower scores on the Vocabulary and Grammar factor and on the Verbal Memory factor. The vocabulary score at age 2, from the Language Development Survey, explained 17 percent of the variance in the age 17 scores for those two factors. Rescorla described the results as supporting a dimensional view of language delay, in which late talking sits at the low end of a continuum and not in a separate category.

The numbers call for care. The samples were small, and groups were compared on averages, so they say nothing certain about any one child. Many late talkers do score within the normal range later, and the study did not ask what, if anything, would have raised the scores. Only an evaluation can tell whether a particular child has a language disorder.

The usable reading is balanced. Catching up into the average range and keeping a small average difference can both be true of the same group. A child's early vocabulary is one piece of information about later language, and not a sentence in either direction.

# Do special dyslexia typefaces help children read?
@src Wery and Diliberto, Annals of Dyslexia, 2017; Joseph and Powell, Dyslexia, 2022
@conf mixed

Several typefaces have been designed for readers with dyslexia, on the idea that letters shaped to look more distinct will be harder to confuse. They have been offered as additional or alternative support. The studies below are small, and none of them showed a gain in reading words or passages.

In 2017 Wery and Diliberto tested OpenDyslexic with elementary school students identified as having dyslexia. They used a single-subject alternating treatment design, in which each student reads material in different fonts in alternation, and compared OpenDyslexic with Arial and Times New Roman on letter naming, word reading and nonsense word reading. They found no improvement in reading rate or accuracy for individual students or for the group as a whole. Some students said the font was new or different, but none reported preferring to read in it, and the authors concluded that there may be no benefit in converting print materials to it.

A larger comparison came in 2022 from Joseph and Powell, who tested the typeface Dyslexie against Calibri with 71 children aged 8 to 12, 37 of whom had a diagnosis of dyslexia. The spacing between letters and words was kept constant, so that the shapes of the letters were the only difference. There was no difference in word reading or passage reading between the two typefaces. Letter naming was more fluent in Dyslexie than in Calibri, for all the children and not only those with dyslexia. The authors suggested that letters designed to be more distinct from each other may help with letter identification, and that teaching children letters in such a typeface may be worth considering.

A 2025 preliminary study of adults with dyslexia, by Machado, Elmore and Hall, reported no significant differences in reading accuracy or efficiency across font types, although participants varied in which fonts they preferred.

Letter naming was tested in both studies, and only Dyslexie showed a benefit there. In none of these studies did a typeface help with reading words or passages. The samples are small and the studies short, so they cannot rule out a benefit for some readers, and a typeface a child likes may be worth using for that reason. What they do suggest is that a font is not a substitute for teaching. Joseph and Powell point out that phonics-based interventions already have a strong evidence base.

# Do flickering lamps and glasses help dyslexic readers?
@src Lubineau, Watkins, Glasel and Dehaene, Proceedings of the Royal Society B, 2023
@conf solid

Products that flicker have been marketed for dyslexia in several countries, among them glasses and lamps whose light pulses at a high rate, with claims that they can help most dyslexic readers. In 2023 Lubineau, Watkins, Glasel and Stanislas Dehaene tested the idea in four experiments, and their paper begins by noting a lack of scientific evidence for it.

Two experiments used a computer task in which readers decide whether a letter string is a real word, with the words either shown steadily or flickering at a low rate, 10 or 15 hertz. Among 375 regular adult readers, flicker noticeably slowed down word recognition, and it slightly biased decisions toward calling strings pseudowords. In 20 dyslexic children no significant effect was observed.

In a third experiment, 22 dyslexic children were tested with a Lexilight lamp and with Lexilens glasses, which operate at higher frequencies. The researchers measured reading fluency, letter identification and the processing of mirror letters. They found no detectable impact. In a fourth experiment, two participants who said they benefited from flickering glasses were tested with a design that separated two things: whether the glasses were actually on, and whether the participant thought they were on. Only a small placebo effect appeared, in one participant. The authors noted that their findings contrast starkly with marketing claims that such tools can help 90 percent of dyslexic people.

The limits matter as much as the results. The experiments were small, with 22 children in the key test, and short, so they show no benefit in these tests and cannot exclude one in a longer period of use or in a particular individual. They tested the devices as marketed, at the frequencies used.

A reader who is told that a gadget will help with dyslexia can ask three things. Was it tested against the same device switched off, with the participant unable to tell which was on? Were the people tested like the people it is sold to? And were reading skills measured, not just opinions? By those standards this product did not show a benefit, and the paper concludes by stressing the role of rigorous research in helping dyslexic people make informed choices.

# Do people who read books live longer?
@src Bavishi, Slade and Levy, Social Science and Medicine, 2016
@conf mixed

In 2016 Bavishi, Slade and Levy published a study titled A Chapter a Day, which asked whether people who read books live longer than people who do not. They used the Health and Retirement Study, a nationally representative survey of older Americans, and followed 3,635 participants for up to 12 years. At the start, participants reported how much they read and what: books, or newspapers and magazines.

The people were sorted into thirds by how much they read books, and the advantage grew with the amount. After adjusting for age, sex, race, education, illnesses, self-rated health, wealth, marital status and depression, the hazard ratio for dying during the follow-up was 0.83 in the middle third and 0.77 in the top third. Book reading gave an advantage significantly greater than reading newspapers or magazines. Without adjustment, book readers had a 23-month survival advantage at the point where 80 percent of each group was still alive. With full adjustment, book readers had a 20 percent lower risk of dying over the 12 years than non-book readers, with a hazard ratio of 0.80. Cognition partly explained the link, in a statistical analysis whose result had a p value of 0.04.

This is an observational study, and that restricts what it can say. People who read books may differ from those who do not in ways that the survey did not capture, such as lifelong habits, curiosity and the kind of work they did. Reverse causation is a real possibility too. People in declining health may read fewer books, so the apparent protection could partly be the effect of illness on reading. Reading was self-reported at one time point, and a hazard ratio of 0.80 describes groups. It does not describe what would happen to one person who started reading.

The one mechanism the paper tested was cognition, and it accounted for part of the link. That is a statistical mediation, which does not by itself show how reading would act on the body.

For a reader, the findings suggest a modest conclusion. Reading books goes along with longer survival in this sample, even after adjustment for many other characteristics, and the study cannot say whether reading is the cause. The finding fits the idea that reading helps, and it fits just as well the idea that healthier people read more.

