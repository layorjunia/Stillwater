@series learn
@conf mixed

# A programming test its author took back
@src Dehnadi and Bornat, 2006; Caspersen et al., 2007; Bornat, retraction, 2014
@conf mixed

In 2006 Richard Bornat, a computer scientist at Middlesex University in London, circulated a paper called The camel has two humps. It described an experiment by his doctoral student Saeed Dehnadi. Before their first programming course, students answered a questionnaire about short programs that they had never been taught to read. A typical question gave two variables, a set to 10 and b set to 20, then the statement a = b, and asked for the new values of both. Dehnadi worked out which mental model each answer fit: copy from right to left, copy from left to right, swap the two, and so on. A student who used the same model on at least eight of twelve questions counted as consistent. The paper claimed that consistent students did well in the course and the rest did badly, so the test sorted people into those who can program and those who cannot, like a camel with two humps.

Other researchers tried the test. In 2007 Michael Caspersen and colleagues in Denmark gave it to 142 students before a course. Of the 124 who were consistent, 120 passed. Of the 18 who were not, 14 passed, and in interviews those 14 said that they had used a model but switched models partway through the test. A team at the University of Toronto tested 59 of 229 beginners and reported no sign that the test predicted a mark above the median. In July 2014 Bornat posted a retraction titled Camels and humps. He wrote that many of the claims in his 2006 text could not be supported, that Dehnadi had not found a programming aptitude test, and that nothing had shown the world to be divided into programming sheep and non-programming goats.

A smaller finding survived. Dehnadi's 2009 thesis combined results from several institutions and found that students who answered consistently before the course were more likely to pass, although many who did not also passed, and the test did not predict how well anyone would do. Bornat concluded that something real had been found, namely that beginners arrive with some picture of what an assignment does, even with no teaching, but he stopped claiming that the test measures talent.

Two uses follow. When a test seems to divide people into two kinds, ask how much the groups overlap and whether other teams get the same result. And if you are learning to code, use the finding directly. Before running a short program, write down what you think each variable holds after every line, then run it and compare. A mismatch shows which model of the machine you have been carrying, and fixing it early is cheaper than hunting bugs later.

# Why a first course splits in two
@src Robins, Computer Science Education, 2010; Bornat, Dehnadi and Barton, 2012; Bornat, 2014
@conf mixed

Teachers of introductory programming have long reported that marks pile up at both ends. A large group does very well, a large group fails, and few land in the middle. The usual explanation is that people come in two kinds, those who can program and those who cannot. In 2010 Anthony Robins, a computer science educator at the University of Otago in New Zealand, published a different account in the journal Computer Science Education. He pointed out that decades of research had found little or no support for the idea that students sort naturally into two groups.

Robins proposed what he called learning edge momentum. Mastering one concept makes closely linked concepts easier to learn, and struggling with one makes the next ones harder. Programming concepts are tightly linked, since loops depend on variables and arrays depend on loops, so a course is a chain in which each topic rests on the earlier ones. A student who grasps the first topic has a better chance with the second, and the advantage compounds. A student who misses the first meets the second with a handicap, and the gap compounds in the other direction. Robins introduced the idea through a simulation, and a chain of topics, each depending on the earlier ones, was enough to produce a two-humped distribution of marks. A simulation is a model of a course, though, and not a measurement of real classes.

Some support came from elsewhere. Bornat, Dehnadi and David Barton tested a group of 14-year-old school students in 2012 and found that about half of them seemed to use a consistent mental model of assignment before being taught, which they linked to Robins's explanation. The account is still a hypothesis. Two humps can also arise when some students arrive with earlier programming experience and others do not, or from the way an exam is built, so the shape of a grade curve alone cannot settle why it looks as it does.

The idea is useful well beyond programming. In any subject where topics build on one another, such as algebra, grammar or statistics, a small gap early on does not stay small. When something later feels impossible, the useful question is what it rests on. Test yourself on the idea just beneath it, patch that first, and only then go back up, because the trouble is often one link down the chain.

# The hidden mind in a beginner's program
@src Pea, Bank Street College technical report, 1984; Pea, J. Educational Computing Research, 1986
@conf solid

In the 1980s Roy Pea, a researcher at the Bank Street College of Education in New York, collected the mistakes of people learning to program, from primary school pupils to college students. He noticed that the same errors turned up whatever language the learners were using, and he called them language-independent conceptual bugs. They sorted into three families. The first he called parallelism, the belief that different lines of a program can be active at the same time. The second was intentionality, the habit of crediting a program with goals or foresight. The third was egocentrism, the assumption that the code contains more of its author's intended meaning than it actually does.

A typical case of the second family is a beginner who names a variable total and expects the computer to know what is meant by the name. A typical case of the third is an author who rereads their own code and sees it work, because they supply the missing meaning from memory. Pea argued that all three come from one underlying belief, which he described as a hidden, intelligent mind in the language that interprets what you write. Pea called this belief the superbug.

The belief is natural. Everyday speech works because listeners fill gaps. If you ask a friend to pass the salt and say nothing else, you rely on them to supply the rest, and almost everyone learns to talk to people this way before they ever meet a machine. A computer supplies nothing. It does exactly what the lines say, in order, and cannot tell what you meant. A beginner who treats it like a cooperative listener will write code that depends on help that never comes.

Pea's finding gives practical tools. Trace a program by hand, line by line, writing down only what the machine knows at that moment, with no credit for your intentions. Explain the code aloud to someone or something that cannot guess, which is the idea behind the coders' habit of talking a bug through with a rubber duck. When a program does something absurd, the first question is rarely what the computer is doing wrong. It is what the computer was actually told.

# Hands that help a lesson stay
@src Cook, Mitchell and Goldin-Meadow, Cognition, 2008
@conf solid

Most people move their hands when they explain something. In 2008 Susan Wagner Cook, Zachary Mitchell and Susan Goldin-Meadow asked whether moving the hands also helps a person learn. They worked with 84 children in third and fourth grade who were learning mathematical equivalence, the idea behind problems such as 4 + 3 + 6 = __ + 6. Children often get these wrong by adding every number they see, or by adding the numbers before the equals sign. The lesson taught an equalizer strategy: make both sides of the equation equal.

The children were divided into three groups. One group was taught to say the strategy aloud and was told not to gesture. A second was taught a hand movement that went with the strategy. A third did both, speaking and gesturing. Groups were small, 29, 30 and 25 children. On a test right after the lesson, the groups scored about alike, with averages of 2.0 problems solved in the speech group, 2.6 in the gesture group and 2.7 in the group that did both, and these differences were not statistically reliable.

Four weeks later the picture changed. Children who had gestured kept, on average, 85 percent of what they had gained on the posttest, while children who had only spoken kept 33 percent. Among the children who had clearly learned the strategy, with more than half of the problems right on the posttest, all 11 in the speech-and-gesture group and 11 of 13 in the gesture group still scored above half at follow-up, against 3 of 9 in the speech-only group. The authors suggested that gesture may offer an extra, physical way to represent a new idea, so that it is held in more than one form.

The study has limits. It involved children, one kind of problem and a single follow-up, so it does not show that gesturing helps adults with everything, and it cannot say exactly how the effect works. Still, the pattern teaches something general. A method can look no better than another on the test that follows the lesson and still show its worth weeks later. If you are learning something that has steps or parts, such as a process, a diagram or a proof, try tracing it in the air or pointing to the pieces as you explain them, and check what you can still do after a month.

# The expert who forgot what was hard
@src Nathan and Petrosino, Am. Educational Research J., 2003; Koedinger and Nathan, J. Learning Sciences, 2004
@conf solid

Experts are often poor judges of what is hard for beginners. In 2003 Mitchell Nathan and Anthony Petrosino studied 48 people training to teach secondary school and asked them about the difficulty of algebra problems for students. Those with more advanced mathematics education were more likely to say that students should master symbols and equations before tackling word equations and story problems. The researchers called this the expert blind spot, a case in which deep knowledge of a subject gets in the way of knowing how novices learn it. They saw a similar pattern in several other subject areas as well.

The beliefs did not match what students do. In 2004 Kenneth Koedinger and Nathan gave beginning algebra students simple problems stated either as a short story or as an equivalent equation. The students were more successful on the story versions than on the equations. The authors did not credit this mainly to the comfort of real-world settings. They concluded that the main obstacle for beginners was the formal notation itself, which is the part that an experienced mathematician finds most natural. For those teachers, equations came first because equations are how they now think about the subject, so they assumed that was the easiest way in.

The explanation is that expertise reorganizes memory. Once the symbols are fluent, they feel like the plain description of the problem, and the long path that led there fades from view. An expert's sense of what is easy reflects the way the knowledge is stored now, and not the order in which it was learned. The same distortion appears whenever someone who has mastered a skill tries to teach it, from a software developer explaining a command line to a parent explaining fractions.

Both sides can use this. If you are teaching, do not rely on your own feeling for what is hard. Give a few learners a short task and watch where they actually stumble, and begin with the concrete form they can already handle before moving to the abstract one. If you are learning, be cautious about an expert's claim that something is easy or obvious. It describes their present view, and it is not a forecast of your path, so use your own mistakes as the guide to what to work on next.

# A new word needs a night
@src Gaskell and Dumay, Cognition, 2003; Dumay and Gaskell, Psychological Science, 2007
@conf mixed

Learning a new word has two stages. In the first you can say it and pick it out of a list. In the second the word becomes part of your vocabulary in the fuller sense, linked to the other words you know, so that it takes part in recognizing them. Researchers can test the second stage through competition between similar words. When you hear the beginning of cathedral, the mind weighs candidates that begin alike, so a stored look-alike makes recognizing the real word a little slower. In 2003 Gareth Gaskell and Nicolas Dumay taught adults made-up words built on real ones, such as cathedruke, and asked whether the new words would slow recognition of the old ones.

The answer depended on time. Right after learning, people could recognize the new words, but the real words were not slowed. The competition appeared only after a delay, over five days in one experiment and a week in another. In 2007 Dumay and Gaskell, in a paper in Psychological Science, set out to find whether sleep was the reason. Words learned at 8 p.m. produced no competition right away, but they did after 12 hours that included a night of sleep, and the effect was still there at 24 hours. Words learned at 8 a.m. showed no effect immediately or after 12 hours awake, and appeared only at 24 hours, after sleep had intervened.

The authors read this as support for models in which new information is held first in the hippocampus and later transferred to long-term memory in the neocortex, with sleep helping the transfer. In practical terms, a word you have just studied can feel secure because you can retrieve its form. Whether it behaves like an old word, quickly activated and competing with neighbors during listening, may take a night. A 2013 study by Lindsay and Gaskell found competition effects within a single day when learners also had spaced exposure to the real look-alike words, so sleep helps but is not a strict requirement.

For a learner the implication is modest and sensible. Do not judge a new word by a test taken the same evening, and do not be discouraged if it feels fragile at first. Studying vocabulary shortly before sleep, and then meeting the words in listening or conversation the next day, fits what the experiments suggest. The studies used adults and invented words in a laboratory, so they show a pattern of memory more than a schedule to follow.

# Does a semester abroad do the work?
@src Segalowitz and Freed, Studies in Second Language Acquisition, 2004
@conf mixed

Living in a country where a language is spoken is widely believed to be the quickest way to learn it. In 2004 Norman Segalowitz and Barbara Freed tested the belief with 40 native speakers of English who were studying Spanish for one semester. Some took classes at their home university and others studied abroad. The researchers measured oral fluency, including pauses and hesitations in speech, and a speaking score from a standard interview called the Oral Proficiency Interview. They also measured how fast and how efficiently students recognized Spanish words, how well they controlled their attention, and how many hours a week students spent in contact with Spanish outside class.

The students who went abroad made larger gains in some areas, but not all, and the spread among individuals was wide. The article's title names the three things the authors thought mattered: context, contact and cognition. Context is where you are. Contact is how much Spanish you actually hear and speak. Cognition is what you bring, such as the speed with which words come to you and your ability to control attention. The authors argued that the three interact in complicated ways, so the same plane ticket does not produce the same result for everyone.

The finding fits an ordinary observation about people abroad. A student can spend a semester surrounded by Spanish and still speak English with other foreigners, shop with a few memorized phrases and watch English television. What the experience supplies is chances for contact, and the chances only count if they are taken. The study had limits too, since it covered one language, one semester and a small group, so it speaks to a pattern more than to a rule about how much abroad will help.

The practical advice runs in both directions. If you cannot move abroad, you can raise your contact at home with a conversation partner each week, a podcast you must follow without subtitles, or a group that meets in the language. If you can go, the useful measure is your weekly hours of real speaking and listening, and not your address. Count them honestly, and aim to grow the number, because that is the part of the experience you control.

# Do adults learn differently?
@src Knowles, The Adult Learner, 1973; Hanson, 1996; Kapp, 1833
@conf contested

The word andragogy was used in 1833 by a German teacher, Alexander Kapp, to describe the education of adults. In the United States it was popularized by Malcolm Knowles, who learned the term in the 1960s and built a theory around it, developed in books that include The Adult Learner: A Neglected Species, published in 1973. He contrasted it with pedagogy, the teaching of children, and argued that adults learn in different ways. His list, in its later form, has six assumptions. Adults need to know why they are learning something. They bring a lot of experience. They see themselves as self-directing. They are ready to learn when a life situation calls for it. They want to learn in order to solve problems, and not to master subjects for their own sake. And they are motivated more from inside than by outside rewards.

The ideas became very popular in training, nursing education and workplaces. They sound right, because many adults do come to a class with a job, a family and limited time, and they will not tolerate wasted hours. But the evidence behind andragogy as a theory is thin. There seems to be little research testing whether these principles fit adults better than they fit children, and some scholars question whether andragogy is a theory of learning or a set of teaching principles. Knowles himself later described pedagogy and andragogy as ends of a continuum rather than as separate worlds, and acknowledged that each approach can suit learners of either age. In 1996 Hanson argued that differences in how people learn track context, culture and power more than age.

The sensible reading is that the six points describe good teaching for anyone, and that they point to real features of adult life. Experience helps, since new ideas can be tied to what you already know. It can also hurt, since old habits and wrong beliefs resist change, which is why a confident adult can be harder to teach than a curious child.

You can use the list as a set of questions rather than a theory. Before starting a course or a project, ask why you need this, what you already know that connects to it, and what real problem it will let you solve. If you cannot answer, you may be spending effort on the wrong thing, or you may need to find the link yourself, because nobody will do it for you.

# Study skills taught apart from the subject
@src Hattie, Biggs and Purdie, Review of Educational Research, 1996
@conf mixed

Many schools and colleges offer a course on how to study, with sessions on note taking, time management and memory. Do such courses help students learn the things that they study afterward? In 1996 John Hattie, John Biggs and Nola Purdie combined 51 studies of interventions designed to improve learning by strengthening one or more learning skills. They sorted the interventions in two ways. One was the structural complexity of the training, from simple tips to approaches that changed how students organized their thinking. The other was whether the training carried over near to the original setting or far from it.

Their results supported what is called situated cognition, the view that skills are tied to the setting in which they are practiced. In the pattern they reported, training worked best when it was taught in the context of the real subject and measured on that subject, and the gains were weaker when a general skill was tested on unrelated material. A study skills course taught in the abstract risks teaching what to do without teaching when and where it applies.

Metacognition researchers, among them Schraw in 1998 and Garner in 1990, have a name for the missing piece. Knowing a strategy exists is declarative knowledge, being able to carry it out is procedural knowledge, and knowing when and why it fits a particular task is conditional knowledge. Self-testing works wonderfully for vocabulary lists, and awkwardly for a proof, and a student has to learn the difference in each subject. A generic course can hand over the first two kinds but often cannot supply the third, which comes through trying a strategy on real material and seeing what happens.

The review dates from 1996 and covers studies of that period, so it is not the last word. Its message has held up well alongside later work on transfer, though. If you want to study better, do not stop at reading about techniques. Pick the actual chapter, problem set or language you are working on this week, apply one technique to it, and check afterward with a test of that same material a few days later. Then adjust the method, because that is how conditional knowledge is built.

# Reading smoothly without taking it in
@src Nation, Clarke, Marshall and Durand, J. Speech, Language, and Hearing Research, 2004
@conf solid

A person can read a passage aloud without a stumble and still be unable to say what it was about. In 2004 Kate Nation, Paula Clarke, Chloe Marshall and Michelle Durand studied children of eight with exactly this profile. These children read words accurately and fluently, had normal nonverbal ability, and yet understood what they read poorly. The researchers wanted to know what lay behind the difficulty, and they tested the children's spoken language in three areas: sounds, word meanings and grammar.

They compared the poor comprehenders with children of the same age and the same word-reading skill. The poor comprehenders did worse on nearly all the spoken-language measures, the exception being those that tapped the sounds of language. A substantial minority looked as though they had a specific language impairment, which is a persistent difficulty with language that is not explained by hearing, intelligence or other conditions, and none of them had been identified as having a language or reading problem before. The authors concluded that serious language difficulties can go unnoticed in children who read well on the surface.

The finding shows that reading has two parts. One is decoding, which turns print into words. The other is language comprehension, which turns words into meaning, and relies on vocabulary, grammar and knowledge about the topic. A learner can be strong in the first and weak in the second, and the person who reads smoothly gives no outward sign of trouble. Because a teacher hears fluent reading, the problem can be missed for years.

Adults meet the same split in other settings. A legal contract, a research paper in an unfamiliar field or a book in a second language can be read aloud perfectly and still leave nothing behind. A quick check is to stop after a paragraph and, without looking, say in your own words what it claimed. If you cannot, more reading speed will not help. The remedy is usually to look up the words that carry the meaning, to rephrase the hard sentences yourself, or to read an easier text on the same topic first to build the background. If a child or an adult reads easily but has trouble following spoken explanations and written texts alike, a speech-language professional or reading specialist can look into it.

