@series tech
@conf mixed

# The auction that runs while a page loads
@src Real-time bidding overview; Marotta, Abhishek and Acquisti, WEIS, 2019; Belgian DPA decision, 2022
@conf mixed

On many pages the ad is not chosen in advance. As the page loads, it sends out a bid request, a small packet that describes the opening: the page being viewed, your approximate location and details such as your browsing history and demographics. A supply-side platform, which manages ad space for the publisher, passes the request to an ad exchange, and the exchange offers it to demand-side platforms that bid for advertisers. Each decides in a fraction of a second whether the opening is worth a bid, and a demand-side platform can value an impression in under 100 milliseconds. The highest bidder's ad is drawn onto the page while it finishes loading. The system is called real-time bidding.

It is big business. One industry estimate put US spending on real-time bidding at about 57 billion dollars in 2023, up from 23.5 billion dollars in 2018. It also spreads personal information widely, since every bidder sees the request, including the losers. Britain's Information Commissioner's Office raised concerns about sensitive categories of data, such as health, circulating in the system. In February 2022 the Belgian data protection authority found that parts of the industry's Transparency and Consent Framework, used to record people's consent, broke European privacy law.

The remaining question is whether all this data pays. In 2019 Veronica Marotta, Vibhanshu Abhishek and Alessandro Acquisti analyzed millions of advertising transactions at one large media company. They compared sales in which the user's cookie was available, which lets advertisers target on behavior, with sales in which it was not. When the cookie was available, the publisher's revenue was higher by only about 4 percent, or about 0.00008 dollars per ad. An industry group, the Network Advertising Initiative, had reported from a 2009 study that targeted ads earned an average of 2.7 times as much, so the two sources point in different directions.

Neither is the last word. The 2019 paper was a preliminary draft, it used data from a single company, and it measured what publishers earned, not what advertisers gained, which could be larger. Measuring targeting is hard in any case, because people who are targeted are already more likely to buy.

What you can take from it is a different picture of a free page. Each load is a sale of a description of you, made in the time it takes to blink, and in one study the description added only about 4 percent to what the publisher earned. Blocking third-party trackers, switching off location sharing for apps that do not need it, and resetting the advertising ID on your phone all shrink what goes into the bid request.

# What audits of YouTube's recommendations found
@src Ribeiro et al., FAT*, 2020; Hosseinmardi et al., PNAS, 2021; Chen et al., Science Advances, 2023
@conf mixed

A common claim holds that YouTube's recommendations lead viewers step by step toward ever more extreme videos, a rabbit hole. The company's data is private, so researchers have to audit from outside, and the answers have depended on how they looked. In 2019 Manoel Horta Ribeiro and colleagues examined 330,925 videos on 349 channels, which they sorted into four types: mainstream media, the alt-lite, the Intellectual Dark Web and the alt-right. Using more than 72 million comments, they found that the channel types increasingly shared the same commenters and that users did migrate over time from milder to more extreme channels. When they probed the recommendation system itself, with over 2 million recommendations collected between May and July 2019, they found alt-lite videos easily reachable from Intellectual Dark Web channels, while alt-right videos could be reached only through channel recommendations.

A second study used a different method. In 2021 Homa Hosseinmardi, Duncan Watts and colleagues followed a representative panel of more than 300,000 Americans and their browsing, on and off YouTube, from January 2016 to December 2019. The researchers found no evidence that the recommendations systematically caused engagement with far-right content, and no clear evidence that milder anti-woke channels served as a gateway. Their reading was that far-right viewing on YouTube appears to reflect individual preferences that extend across the web as a whole.

A third study, in 2023 by Annie Chen, Brendan Nyhan and colleagues, paired browsing records with surveys of a representative sample of 1,181 people recruited in 2020. Exposure to alternative and extremist channels was heavily concentrated in a small group with high prior levels of gender and racial resentment. These viewers often subscribed to the channels, which prompts recommendations of their videos, and followed links to them from other sites. People who were not subscribers rarely saw or followed such recommendations. The authors concluded that the algorithm was not sending people down rabbit holes during their observation window, possibly because of changes YouTube made to its recommender in 2019, though the platform still helped dedicated audiences find this material.

The studies do not strictly contradict each other. They measured comments, browsing and survey answers, in different years, on a platform that kept changing, and an audit can capture only a moment.

A usable idea follows. A feed is partly a mirror of what you have watched, subscribed to and clicked, so you can steer it. Subscribing on purpose, pruning your watch history and telling the service when a video is not wanted all change what comes next.

# How human ratings turned GPT-3 into an assistant
@src Ouyang et al., Training language models to follow instructions with human feedback, 2022
@conf solid

A language model trained only to continue internet text is not an assistant. Ask it a question and it may continue with more questions, because that is what text on the internet often does, or answer in a way that is untruthful or toxic. In a 2022 paper, Long Ouyang and colleagues at OpenAI wrote that making language models bigger does not inherently make them better at following a user's intent. The first stage of training, called pretraining, teaches fluency, facts and style, but its goal is to imitate text, not to be helpful.

Their remedy had three steps. First, human labelers wrote examples of the behavior wanted in response to a set of prompts, some of which the labelers wrote and some of which came from people using OpenAI's service. GPT-3 was fine-tuned on these examples with ordinary supervised learning. Second, the model produced several answers to each prompt and labelers ranked them from best to worst, and these rankings were used to train a separate reward model that predicts which answer a person would prefer. Third, the language model was trained further with reinforcement learning, which nudges it toward answers that the reward model scores highly. The general method is called reinforcement learning from human feedback, and the resulting models were named InstructGPT.

The result was striking. In human evaluations on their set of prompts, the outputs of a 1.3 billion parameter InstructGPT model were preferred to those of the 175 billion parameter GPT-3, even though it was more than a hundred times smaller. The new models were also more truthful and less toxic, and lost little on standard benchmark tests. A smaller model that had been taught what people want beat a far larger one that had not. The same recipe, with many refinements, sits behind the chat assistants that followed.

The method has limits, and the authors said so. The models still made simple mistakes. The ratings reflect the preferences and instructions of a particular group of labelers, not of everyone. An answer that sounds complete and confident can be rated well even when it is wrong, so the training may reward the look of helpfulness as well as the substance. And the feedback stage mostly changes behavior and manner. The facts still come from pretraining, which is why a polite chatbot can be wrong in a pleasant voice.

The practical point is that an assistant's agreeable style is a trained feature and not evidence of knowledge. When the answer matters, ask for a source and check it.

# Why a chatbot's cutoff date is blurrier than it sounds
@src Cheng et al., Dated Data: Tracing Knowledge Cutoffs in Large Language Models, 2024
@conf solid

A language model learns from text collected up to some point. Then training ends, the numbers inside it are frozen, and the model is released, often months later and used for a year or more after that. Nothing that happened after collection stopped is in it. When the first public version of ChatGPT appeared in November 2022, its training data had ended in 2021, so it knew little about later events. A bare model therefore cannot know today's date, last week's news or a recently published study. Apps often give the model the date in hidden instructions, or let it search the web, and in that case it is reading new material and not remembering it.

Companies announce a cutoff date, but the date turns out to be blurrier than it sounds. In 2024 Jeffrey Cheng, Benjamin Van Durme and colleagues defined an effective cutoff, the date up to which a model's knowledge actually reaches, which can differ for different sources and topics. They estimated it by probing models against versions of the data from different dates, and found that effective cutoffs often differ from the cutoffs reported by the makers. In open training datasets they found two causes. One is that the snapshots of the web used for training contain a non-trivial amount of old material, so a new snapshot is not all new. The other is that the methods used to remove duplicate documents run into trouble with near-copies that differ slightly or in wording.

The consequence is that a model's knowledge of its most recent months is thin and uneven, and it may state something that was true when it learned it without noticing that it has changed. Software versions, prices, officeholders, laws and the latest research are the likeliest to be stale, and the model will fill in with the last version it saw. The answer may sound as sure as one about something that never changes.

There are simple ways to handle it. If the date matters, say so in your question, and ask what the model's information is based on. If you can paste in the current document, the model will use it, since text in the conversation takes precedence over what it remembers. When a tool lets it search, check which sources it used.

The picture to keep is of a printed encyclopedia of uncertain edition. It can be very good on what was settled long ago, and it cannot tell you what happened last month.

# Making a picture by removing noise
@src Sohl-Dickstein et al., 2015; Ho, Jain and Abbeel, 2020; Rombach et al., 2022; Carlini et al., 2023
@conf solid

Image generators such as Stable Diffusion and DALL-E 2 start from a screen of random static and end with a picture. The idea behind most of them, diffusion, was proposed in 2015 by Jascha Sohl-Dickstein and colleagues, who borrowed it from physics. First, you destroy structure in data slowly through a forward process. Then you teach a model the reverse process that restores structure. For images, the forward process is easy to picture: take a photograph, add a little random noise, then a little more, over many steps, until nothing but static remains.

Training uses that process. The model is shown a photo with some noise added and learns to predict the noise, so that it can subtract it. After millions of images at every noise level, it has become good at one question: what plausible image could be under this mess? To generate a new picture, the process runs backward. Start with pure noise, apply the denoiser, and repeat for many steps, each pass leaving a clearer picture. A different starting noise gives a different image, even for the same instruction. In 2020 Jonathan Ho, Ajay Jain and Pieter Abbeel showed that diffusion models of this kind could produce high-quality images, reporting a state-of-the-art score on a standard small-image test.

A written prompt steers the denoising. The link between words and images came from CLIP, a model that OpenAI researchers led by Alec Radford trained in 2021 on 400 million image and text pairs collected from the internet, to match captions with pictures. In 2021 and 2022 Robin Rombach and colleagues made the approach practical with latent diffusion. Instead of working on raw pixels, the model works in a compressed representation, which cuts the computing needed, and layers called cross-attention let it follow text. In October 2022 a nonprofit group, LAION, described LAION-5B, an open set of 5.85 billion image and text pairs filtered with CLIP, and showed that Stable Diffusion could be replicated with it.

The model does not keep a gallery to copy from, but it can memorize. In 2023 Nicholas Carlini and colleagues generated large numbers of images and filtered them, and extracted over a thousand training examples from state-of-the-art models, from photographs of individual people to trademarked logos. They concluded that diffusion models are much less private than earlier image generators.

The useful picture is that a generated image is not a retrieved photograph but a plausible guess, refined step by step. Details that the prompt did not fix are supplied by statistical habit, and whether a result resembles something real is not something the process checks.

# A million-dollar contest to spot fake videos
@src Dolhansky et al., DFDC Dataset, 2020; Kobis et al., iScience, 2021; Nightingale and Farid, PNAS, 2022
@conf solid

In December 2019 Facebook, now Meta, launched the Deepfake Detection Challenge, with one million dollars in prizes. To train and test detectors, its researchers built a dataset of more than 100,000 video clips featuring 3,426 paid actors, who agreed to have their faces swapped using several different methods. The contest ran from December 11, 2019 to March 31, 2020, and 2,114 participants submitted 35,109 models.

The results were sobering. The top model scored 82.56 percent on a public set of videos. But on a hidden set of videos that no entrant had seen, the best accuracy was 65.18 percent, achieved by Selim Seferbekov and announced on June 12, 2020. That is far from a dependable detector. The researchers concluded that detecting deepfakes is extremely difficult and still an unsolved problem, though a model trained on their data did generalize to some real deepfakes found online, and could serve as a tool for analysts.

Researchers point to a problem of generalizing: detectors tend to learn the flaws of particular methods, such as odd blending at the edge of a face, and new generators do not have those flaws. Compression and re-uploading blur traces further. It is a moving target, because every improvement in detection gives forgers something to train against. People are not a better filter. In a 2021 pre-registered experiment with 210 participants, Nils Köbis, Barbora Doležalová and Ivan Soraperra found that people could not reliably detect deepfakes, and that a financial reward for accuracy did not help. They tended to judge fakes to be authentic, and they overestimated their own ability. In 2022 Sophie Nightingale and Hany Farid reported that AI-synthesized faces were indistinguishable from real ones and were rated as more trustworthy.

A different approach is to prove where a file came from, instead of guessing whether it is fake. The Coalition for Content Provenance and Authenticity, formed on February 22, 2021 by Adobe, Arm, the BBC, Intel, Microsoft and Truepic, defines Content Credentials, tamper-evident information that is cryptographically bound to a file and records where it came from and how it was edited. It only helps where cameras, editing tools and platforms adopt it, and a file without credentials proves nothing either way.

For everyday decisions, the sensible test is not whether a clip looks right. Check where it came from, whether trusted outlets carry it, and, when a voice or video asks for money, confirm by calling a number that you already know.

# Sync is not backup, and what 3-2-1 adds
@src Honan, Wired, Aug 6, 2012; US-CERT, Data Backup Options; GitLab postmortem, 2017
@conf solid

Sync and backup look alike and do opposite jobs. A sync service, such as a cloud folder, keeps the same files on several devices by copying every change to all of them, including deletions and mistakes. A backup is a separate copy, kept as it was, that survives the destruction of the original. The writer Mat Honan learned the difference on August 3, 2012, when attackers got into his Apple ID by tricking support staff at Amazon and Apple. They used the account to remotely erase his iPhone, iPad and MacBook. He had not backed up the laptop, and he lost more than a year of photographs that covered his daughter's entire life, which he described in Wired on August 6.

A rule of thumb exists for avoiding such a loss. A US-CERT paper, Data Backup Options, by Paul Ruggiero and Matthew Heckathorn, recommends the 3-2-1 rule and credits it to the photographer Peter Krogh's book The DAM Book, second edition, 2009. Keep three copies of any important file, the original and two backups. Keep them on two different kinds of media, to guard against different hazards. Keep one copy offsite, away from your home or office. Each number answers a different failure: a dead drive, a flaw that hits one kind of device, and a fire, flood or theft.

Counting honestly matters. A photo on your phone and a synced copy in the cloud are one set of data in two places, because a deletion or a ransomware change follows it to both. A backup drive left plugged in beside the computer can be wiped by the same malware or power surge. A cloud backup service that keeps older versions counts as the offsite copy, with the caveat that it lives under an account that can be locked or hijacked.

The most important step is testing. On January 31, 2017, a GitLab engineer meant to wipe the data directory on a secondary database server and ran the command on the primary instead, removing about 300 gigabytes before it was stopped. The regular backup to cloud storage had been failing, and its storage was empty, the replication had broken, and recovery depended on a snapshot taken about six hours earlier, which took roughly 18 hours to copy back. At least 5,000 projects and about 700 user accounts were affected.

The conclusion is that a backup you have never restored is a hope. Once in a while, try to open a file from the copy.

# How flash storage wears out with every write
@src Schroeder, Lagisetty and Merchant, FAST, 2016; Wikipedia, flash memory and solid-state drive
@conf solid

Phones, solid-state drives, USB sticks and memory cards store data in flash memory, which holds bits as electric charge on a tiny insulated gate. Reading is far gentler. Writing is not, because a cell cannot simply be overwritten. A whole block must first be erased, using a strong electric field that pushes charge through a thin layer of silicon oxide. Each erase damages the oxide a little. The field breaks atomic bonds, electrons become trapped in the oxide, and the trapped charge makes erasing slower and the cell worse at keeping its value. After enough program and erase cycles, a cell stops being dependable.

Cells that hold more bits are more fragile, since more voltage levels must fit into the same range. Drive controllers compensate by wear leveling, which spreads writes across all blocks so that none is used up early, and by holding spare blocks in reserve. Makers rate endurance as terabytes written. A 1 terabyte Samsung 970 EVO from 2018, for example, was rated for 600 terabytes. If you write 20 gigabytes a day, that rating lasts about 30,000 days, or around 80 years, which is why wear itself is seldom what ends a drive in ordinary use.

Real fleets give a more nuanced picture. In a 2016 study, Bianca Schroeder, Raghav Lagisetty and Arif Merchant analyzed many millions of drive days across ten models of flash drives in Google's data centers over six years. Flash drives had a much lower replacement rate than hard disks, but a higher rate of uncorrectable errors. The raw bit error rate grew much more slowly with wear than the exponential rate usually assumed, and it did not predict uncorrectable errors. There was no sign that more expensive single-level cell drives were more reliable than multi-level ones within their normal lifetimes.

A different weakness gets less attention. Flash loses charge slowly even when nothing is happening, and faster when hot. Once an SSD has reached its rated write life, it may lose data left without power after about three months for an enterprise drive or about a year for a consumer drive, especially in heat, though newer drives may do better. Those figures describe drives at the end of their rated life, and a lightly used one is expected to hold data longer, but the point stands that flash is not a place to leave the only copy of something for years.

So do not worry about wearing out a solid-state drive with ordinary use. Do worry about leaving old drives and sticks in a drawer as an archive, and keep important files on more than one device.

# What a fleet of 300,000 drives says about failure
@src Backblaze Drive Stats for 2024; Schroeder and Gibson, FAST, 2007; Pinheiro, Weber and Barroso, FAST, 2007
@conf solid

Backblaze, an online backup company, has published failure figures for the hard drives in its data centers since 2013. At the end of 2024 it had 305,180 drives, of which 301,120 held customer data. Its main measure is the annualized failure rate: a 1 percent rate means that about one drive in 100 can be expected to fail in a year. For 2024 the company reported 1.57 percent, and 1.70 percent for 2023.

Those numbers can be compared with the promises on a data sheet. Makers quote a mean time to failure of one million hours or more, which implies a yearly failure rate of at most 0.88 percent. In a 2007 paper, Bianca Schroeder and Garth Gibson of Carnegie Mellon University studied replacement records for about 100,000 drives at large computing and internet sites. Annual replacement rates typically exceeded 1 percent, were commonly 2 to 4 percent, and reached as high as 13 percent on some systems. They found little of the early die-off expected at the start of a drive's life. Instead the rates climbed steadily with age, starting early, which contradicts the textbook bathtub curve with its long flat middle. Replacements also clustered in time, so failures were not independent events. The type of drive mattered less than expected, and rates were similar for the three interface types studied, including SATA.

A Google team found something similar about prediction. In 2007 Eduardo Pinheiro, Wolf-Dietrich Weber and Luiz André Barroso examined a very large drive population and reported that temperature and activity levels correlated with failure much less than earlier work had suggested. Several of the drives' own self-monitoring signals, called SMART, did correlate with failure, but the authors concluded that models using them alone are unlikely to predict individual failures. A drive can fail without any warning.

Context matters. Backblaze's drives spin around the clock in data centers and are a particular mix of models, while a drive in a home computer may be idle much of the day. Reliability for a single model can vary between years. And what counts as a failure differs between studies.

The takeaway is plain. A hard drive is a consumable with a risk of failure that rises with age, and nothing reliably warns you before it goes. At about 1.5 percent a year, a small share of drives will fail in any given year and you cannot know which. So plan on failure, with copies, instead of waiting for a sign.

# How to slow a phone battery's aging, with evidence
@src Apple battery documentation; Preger et al., J. Electrochemical Society, 2020
@conf mixed

A phone battery loses capacity through chemical aging, which depends on how many charge cycles it has gone through, how hot it has been and how it has been kept. Apple says that batteries in iPhone 14 models and earlier are designed to retain 80 percent of their original capacity after 500 complete charge cycles under ideal conditions, and those in the iPhone 15 after 1,000. A charge cycle is not one trip to the charger. As Apple explains in its documentation for laptops, a cycle happens when you have used an amount equal to the battery's whole capacity, which may take several days. Using half the battery one day and recharging, then doing the same the next day, counts as one cycle. By that count, topping up several times a day uses cycles at the same rate as one deep discharge.

Heat is the factor with the clearest official guidance. Apple gives 62 to 72 degrees Fahrenheit, or 16 to 22 Celsius, as the ideal comfort zone, and warns that exposure to temperatures above 95 degrees Fahrenheit, or 35 Celsius, can permanently damage battery capacity. Charging in high ambient temperatures can damage it further, and some cases trap heat during charging. For long storage it recommends leaving the battery at about 50 percent and keeping the device somewhere cool, under 90 degrees Fahrenheit. A phone left on a car dashboard or charged under a pillow is where those warnings apply.

Independent research agrees that conditions matter a great deal. In 2020 Yuliya Preger and colleagues at Sandia National Laboratories reported a multi-year study of commercial lithium cells of three chemistries, varying the discharge rate, the depth of discharge and the temperature. Even when the cells were run within the manufacturer's specifications, the range of conditions had a profound effect, with the time to fall to 80 percent of capacity differing by thousands of hours and by large numbers of cycles. Battery life is therefore not a single number but a result of use.

The software helps too. Since iOS 13, Apple has offered Optimized Battery Charging, which learns your daily routine and may delay charging to 100 percent until shortly before you need the phone, reducing the time spent at a full charge. The claimed benefit is Apple's own.

A few limits apply. The lab study tested cells, not phones, and the maker's cycle figures describe ideal conditions. The practical order of priority is to keep the phone cool, let the built-in charging feature work, and not worry about topping up. When the health screen shows capacity near 80 percent, a new battery is far cheaper than a new phone.

