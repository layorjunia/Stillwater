@series sci
@conf mixed

# How a silicon solar cell makes a current
@src Chapin, Fuller, Pearson, J Applied Physics, 1954; Ohl, patent 1946; solar cell overview
@conf solid

A solar cell starts with the photoelectric effect inside a semiconductor. Silicon's band gap is 1.12 electron volts, the energy needed to lift an electron out of the bonds that hold the crystal together. A photon's wavelength in nanometers is 1,239.84 divided by its energy in electron volts, so the gap corresponds to a wavelength of 1,107 nanometers in the near infrared. Light with a longer wavelength passes through. A photon with more energy than the gap frees one electron and leaves behind a hole, a missing bond that acts like a positive charge, and the extra energy turns to heat within picoseconds.

Freed electrons and holes would just recombine and warm the crystal if nothing separated them. The separation comes from a p-n junction. One side of the silicon is doped with a trace of boron, which has one fewer outer electron than silicon and creates mobile holes, called p-type. The other side is doped with phosphorus, which has one more and creates mobile electrons, called n-type. At the boundary, electrons diffuse from the n side into the p side and fill holes, leaving fixed positive charges behind on one side and fixed negative charges on the other. That charge layer is a built-in electric field.

Any electron or hole created near the junction gets swept by that field, electrons toward the n side and holes toward the p side. Connect the two sides through a wire and the charge flows around the circuit as current. A single silicon cell gives well under one volt, which is why panels wire dozens of cells in series.

The history shows how long the idea took. Edmond Becquerel observed a photovoltaic effect in 1839. Charles Fritts built a solar cell in 1883 by coating selenium with a thin layer of gold, and it converted only about 1 percent of the light. Russell Ohl at Bell Labs found the light-sensitive silicon junction around 1940, applied for a patent in 1941 and was granted it in 1946, while working on the path that led to the transistor. In 1954 Daryl Chapin, Calvin Fuller and Gerald Pearson, also at Bell Labs, reported a silicon p-n junction cell that was 6 percent efficient, in the Journal of Applied Physics.

A panel's rating describes output under a standard test of 1,000 watts per square meter of sunlight, so a rooftop in weaker light gives less than the label. The cell does not store or create energy: it separates charges that sunlight has freed, and its output follows the light closely.

# The 33 percent ceiling on a solar cell
@src Shockley and Queisser, J Applied Physics, 1961; Richter, Hermle, Glunz, IEEE J Photovoltaics, 2013
@conf solid

In 1961 William Shockley and Hans-Joachim Queisser asked what the best possible single-junction solar cell could do if it lost energy only in ways that physics forbids anyone to avoid. Their answer was about 30 percent at a band gap near 1.1 electron volts, treating the Sun as a 6,000 kelvin blackbody. With the real solar spectrum at the ground the limit is about 33 percent, at a gap of 1.34 electron volts. Silicon, at 1.12, sits close to the best spot.

The losses can be counted. A calculation with a 5,772 kelvin blackbody for the Sun and a 1.12 electron volt gap puts 23 percent of the sunlight's power in photons too weak to free an electron, which pass through. Another 33 percent is lost as heat, because a blue photon with 2.5 electron volts frees only one electron and the 1.4 electron volts of excess are shed within picoseconds. That leaves 44 percent, the ultimate efficiency that Shockley and Queisser also found. The cell then delivers a voltage below the gap, about 0.88 volts against 1.12, a factor of roughly 0.79, and the current and voltage at the best operating point fall short of their maxima by a fill factor near 0.87. Their own factors, 44 percent, 77 percent and 86.5 percent, multiply to about 29 percent.

The shape of the curve explains the choice of gap. In the same blackbody calculation, the efficiency is 24.9 percent at a gap of 0.8 electron volts, 28.8 percent at 1.0, 30.0 percent at 1.12, 30.4 percent at 1.2 and at 1.34, 28.5 percent at 1.6 and 23.1 percent at 2.0. A small gap absorbs nearly all the light but wastes it as heat and gives low voltage. A large gap gives high voltage but passes most of the photons. The best compromise is broad and flat between about 1.1 and 1.4.

Silicon's own limit is lower. Armin Richter, Martin Hermle and Stefan Glunz reported in 2013 that once Auger recombination, where one electron-hole pair gives its energy to a third carrier, is included, crystalline silicon cannot exceed 29.4 percent. Good silicon cells in practice already reach the mid 20s percent.

The ceiling can be raised only by changing the recipe. Stack cells with different gaps so that each layer takes the photons it handles best, and the theoretical limit rises to about 42 percent for two layers, 49 percent for three and 68.7 percent for infinitely many under ordinary sunlight. The 33 percent figure is therefore a limit on one junction and one gap, not on sunlight.

# Why no wind turbine can capture more than 59 percent
@src Betz, 1919; Lanchester, 1915; Zhukovsky, 1920; Betz's law overview
@conf solid

A wind turbine takes kinetic energy from air and leaves slower air behind it. If it took all of the energy the air would stop, and stopped air would block the air behind it and divert the stream around the rotor. If it took almost none, the air would pass through unaffected. The best amount lies in between, and in 1919 Albert Betz showed it is 16 divided by 27, or 59.3 percent of the energy in the wind passing through the area swept by the blades. Frederick Lanchester in Britain had reached the same result in 1915, and Nikolai Zhukovsky in Russia in 1920.

The derivation is short. Treat the rotor as a disk across which the wind speed falls from v to v times 1 minus a at the disk and to v times 1 minus 2a far downstream, where a is the fraction by which the disk slows the wind. The power taken is the wind power, one half times air density times area times v cubed, multiplied by 4a times the square of 1 minus a. Setting the derivative to zero gives a equal to one third. The power coefficient is then 4 times one third times 4 ninths, which is 16 over 27, 0.5926, and the air leaving the rotor is moving at one third of the incoming speed.

Numbers make it concrete. With air density 1.225 kilograms per cubic meter and a 10 meters per second wind, a rotor 100 meters across sweeps 7,854 square meters and the wind carries 4.81 megawatts through it. The Betz limit allows 2.85 megawatts. A turbine achieving a power coefficient of 0.45 delivers 2.16 megawatts. For a 50 meter rotor the figures are 1.20, 0.71 and 0.54 megawatts, and for a 150 meter rotor they are 10.8, 6.41 and 4.87.

Two scaling rules follow from the formula. Power rises with the cube of wind speed, so doubling the wind gives eight times the power, and it rises with the square of the rotor diameter, so doubling the diameter gives four times. Those are the reasons turbines are placed on windy ridges and offshore, and why rotors keep getting longer.

Modern large turbines reach power coefficients of 0.45 to 0.50 at their best operating point, about 75 to 85 percent of the limit. The gap comes from drag on the blades, swirl in the wake and losses in the machinery. The limit applies to a single rotor in open flow. A rotor at the Betz maximum leaves a wake still moving at a third of the wind speed, so a second rotor behind it can take some of what remains.

# What one fission releases, and what a kilogram means
@src Meitner and Frisch, Nature, 1939; Hahn and Strassmann, 1939; nuclear fission overview
@conf solid

In December 1938 the chemists Otto Hahn and Fritz Strassmann in Berlin found barium among the products of uranium bombarded with neutrons, which should not have been possible if neutron capture only built heavier elements. Lise Meitner, a physicist who had been forced to leave Berlin and was in Sweden, worked out with her nephew Otto Frisch that the nucleus had split. They published in Nature on 11 February 1939 under the title "Disintegration of Uranium by Neutrons: a New Type of Nuclear Reaction." Frisch took the word fission from the dividing of biological cells.

The energy released is easy to compute from the masses. A fission of uranium-235 gives about 200 million electron volts in total, of which about 168 million appear as motion of the two fragments and about 5 million as the kinetic energy of the prompt neutrons, the rest as gamma rays, neutrinos and later decays. One electron volt is 1.602 times 10 to the minus 19 joules, so one fission yields 3.2 times 10 to the minus 11 joules. That is about 0.09 percent of the mass of the uranium atom, since 200 megaelectron volts is small next to the 235 times 931.5 megaelectron volts of its rest energy.

A kilogram of uranium-235 contains 1,000 grams divided by 235 grams per mole times 6.022 times 10 to the 23rd atoms per mole, which is 2.56 times 10 to the 24th atoms. Multiplying by 3.2 times 10 to the minus 11 joules gives 8.2 times 10 to the 13th joules. Since a kiloton of TNT is defined as 4.184 times 10 to the 12th joules, that is about 19.6 kilotons. In coal at 24 to 29.3 million joules per kilogram it matches the burning of 2.8 to 3.4 million kilograms of coal.

In reactor terms a gram fissioned yields about 0.95 megawatt days of heat. A reactor producing 3,000 megawatts of heat therefore has to fission about 3,160 grams, or 3.2 kilograms, of uranium-235 per day, though real fuel use is higher once capture without fission is counted. A coal plant of the same thermal power burns roughly 9,000 to 11,000 metric tons of coal a day.

What makes uranium-235 usable is that it fissions with slow neutrons. It has an odd number of neutrons, so absorbing one produces uranium-236 with an extra pairing energy that is enough to shake it apart, even from a neutron of thermal energy. Uranium-238 has no such bonus and fissions only with fast neutrons carrying roughly a million electron volts or more, which is why natural uranium, with 0.7 percent uranium-235, needs a moderator to sustain a chain reaction.

# Why reactors slow neutrons: Fermi's paraffin
@src Fermi group 1934; Chicago Pile-1, 1942; neutron moderator overview
@conf solid

In 1934 Enrico Fermi's group in Rome, later nicknamed the Via Panisperna boys, bombarded elements with neutrons to make them radioactive. They noticed that results changed depending on the table the experiment sat on, with a wooden bench giving stronger effects than a marble slab. Fermi remembered that paraffin wax had been reported to slow neutrons, and he tried it. Placed around the target, it made the silver they were irradiating a hundred times more radioactive. His reasoning was that the hydrogen atoms in the wax slow the neutrons by collisions, and slow neutrons are captured far more readily. Fermi received the 1938 Nobel Prize in Physics in part for this work on slow neutrons.

The physics is elastic collisions. A neutron striking a hydrogen nucleus, which has nearly the same mass, can lose most of its energy in one hit, while one striking a heavy nucleus bounces off with almost no loss, like a ball off a wall. A moderator's average logarithmic energy loss per collision is 1.0 for hydrogen, 0.725 for deuterium and 0.158 for carbon. A neutron born from fission carries about 2 million electron volts, and a thermal neutron at room temperature carries 0.025 electron volts, a ratio of 80 million, whose natural logarithm is 18.2. Dividing 18.2 by the loss per collision gives about 18 collisions with hydrogen, 25 with deuterium and 115 with carbon. Uranium-238 itself would need about 2,170, so it can barely slow a neutron at all. The tabulated counts for water and heavy water, about 16 and 29, cover only the drop from 2 million to 1 electron volt, so they are not comparable with the figures above.

The speed change is large too. A 2 million electron volt neutron moves at about 19.6 thousand kilometers per second, while a thermal neutron moves at 2.2 kilometers per second, about 8,900 times slower. Slow neutrons are far likelier to be absorbed by uranium-235 and cause fission, by a factor of hundreds, which is why a reactor running on natural uranium needs a good moderator. Most of the world's power reactors use light water as the moderator, with heavy water and graphite reactors making up a much smaller share.

Chicago Pile-1, the first self-sustaining chain reaction, went critical on 2 December 1942 beneath the stands of the University of Chicago's Stagg Field. It held about 45,000 blocks of ultra-pure graphite weighing roughly 360 to 400 short tons, with about 5 to 6 short tons of uranium metal and 45 to 50 short tons of uranium oxide. The purity mattered. German researchers had tested graphite contaminated with boron and cadmium, which absorb neutrons, concluded it would not work, and so pursued scarce heavy water. Leo Szilard and Fermi asked suppliers about impurities and had graphite of unusual purity made.

# The delayed neutrons that make a reactor controllable
@src Delayed neutron physics and reactor kinetics overview; IAEA delayed-neutron group data
@conf solid

When a uranium-235 nucleus splits, it releases 2.43 neutrons on average, and nearly all of them, 99.35 percent, appear essentially at once, within about 10 to the minus 14 seconds. The remaining 0.65 percent come later, up to a minute or more, from the radioactive decay of certain fission products. In only about 2.6 percent of the decays of bromine-87, whose half-life is 55 seconds, the daughter nucleus is left with enough energy to eject a neutron. The delayed share of all fission neutrons, written beta, is 0.0065 for uranium-235 and only about 0.0021 for plutonium-239.

Why this small fraction decides whether a reactor can be controlled shows up in the arithmetic. In a thermal reactor the time between neutron generations is about 0.0001 second. Suppose the chain reaction is only slightly supercritical, with each generation producing 1.001 neutrons for each one before it. If only prompt neutrons existed, the population would be multiplied by 1.001 raised to the 10,000th power every second, about 22,000, and no mechanical rod could keep up.

The delayed neutrons stretch the effective generation time. Reactor analysis lumps the more than 45 precursors into six groups with half-lives of about 56, 23, 6, 2.3, 0.6 and 0.2 seconds. Averaging the mean lifetimes of the six groups, weighted by their yields, gives roughly 13 seconds, and 0.0065 of the neutrons times 13 seconds adds about 0.08 second to the average generation time. With the same 1.001, growth falls to about 1.2 percent per second. In a simple one-group model the reactor period, the time to grow by a factor of e, is the delayed fraction minus the extra reactivity divided by the decay constant, about 0.08 per second, times the reactivity. For extra reactivity equal to 0.1, 0.5 and 0.9 of beta, the period is about 117, 13 and 1.4 seconds.

Beyond that lies the cliff. If the extra reactivity exceeds beta, the reactor is critical on prompt neutrons alone, called prompt critical. With reactivity 1.1 times beta and a generation time of 0.0001 second the period is about 0.15 second, and it shortens quickly as the excess grows. A reactor is designed and operated so that the extra reactivity stays far below beta, which makes the rate of rise slow enough for control rods and safety systems to respond.

The same numbers show why the reactivity margin is stated as a fraction of beta, and why fuel with a smaller beta, such as plutonium, gives operators less time. The slowest group, from the longest-lived precursors, is what keeps a power reactor within human reach.

# Why a critical mass depends on shape and density
@src Critical mass overview; Metropolis and Ulam, J Am Stat Assoc, 1949
@conf solid

A critical mass is the least amount of fissile material that sustains a chain reaction, and it is not one number. For a bare sphere of pure uranium-235 it is about 52 kilograms, for plutonium-239 about 10 kilograms. The reason it exists at all is that neutrons are produced throughout the volume but escape through the surface. Volume grows with the cube of the radius and surface with the square, so a larger piece loses a smaller share of its neutrons. A chain reaction starts when each fission leads on average to one more.

Criticality can be written in terms of the areal density, the mass per unit area seen by a neutron crossing the piece. For a bare solid sphere the critical value is about 550 kilograms per square meter for uranium-235 and 320 for plutonium-239. For a sphere of radius R and density rho, the areal density is R times rho divided by 3. With uranium at about 19 grams per cubic centimeter, setting this equal to 550 gives a radius of 8.7 centimeters and a mass of 51.9 kilograms. With plutonium at about 19.8, it gives 4.8 centimeters and 9.5 kilograms.

The same formula shows the role of density. Because radius is proportional to 1 over rho, mass is proportional to 1 over rho squared. Double the density and the critical mass drops to a quarter, from 51.9 kilograms to 13 kilograms. The underlying reason is the neutron's mean free path, the distance it travels between collisions, which is inversely proportional to the density of nuclei. A denser piece has a shorter path and a smaller critical radius.

Shape matters because a sphere has the least surface for its volume. A 52 kilogram uranium cube would be 14.0 centimeters on a side and have a surface of 0.117 square meters, against 0.094 for the sphere, about 24 percent more, so it would lose more neutrons and would be subcritical. Surroundings matter too. A neutron reflector sends escaping neutrons back. A bare sphere of uranium enriched to 19.75 percent uranium-235 needs over 780 kilograms, and a 5 centimeter beryllium reflector brings that down to 403.

Calculating these quantities for real shapes is the kind of problem the Monte Carlo method was made for. Stanislaw Ulam, John von Neumann and Nicholas Metropolis developed it at Los Alamos in the 1940s, and it follows many random neutron histories through the material. Criticality is a property of an arrangement, not of a lump: mass, density, shape, enrichment and surroundings all enter, and the same material can be safe in one configuration and not in another.

# How a pinch of phosphorus turns silicon into a switch
@src Bardeen and Brattain, 1947; Shockley, 1948; Teal and Sparks, 1950; doping overview
@conf solid

Pure silicon is a poor conductor at room temperature. Each atom shares its four outer electrons with four neighbors, and only a rare thermal jolt frees one. At 300 kelvin the density of free electrons, equal to the density of holes, is about 1.08 times 10 to the 10th per cubic centimeter in a crystal that holds about 5 times 10 to the 22nd atoms per cubic centimeter. That is one free electron for every 4.6 trillion atoms, and the resistivity works out to about 300,000 ohm centimeters, using electron and hole mobilities of 1,400 and 450 square centimeters per volt second.

Doping changes this by orders of magnitude. Replace one silicon atom in 5 million with phosphorus, which has five outer electrons, and four go into bonds while the fifth is only loosely held and frees itself at room temperature. That gives 10 to the 16th free electrons per cubic centimeter, about 926,000 times as many as the pure crystal. With the same mobility, the resistivity falls to about 0.45 ohm centimeters. Boron, with three outer electrons, leaves a missing bond that moves like a positive charge, and gives p-type silicon.

Putting the two types in contact creates the junction, and two junctions back to back create a transistor. In an n-p-n transistor, a thin p-type layer, the base, lies between two n-type regions, the emitter and the collector. A small current into the base lets a much larger flow of electrons go from emitter to collector, because the electrons injected from the emitter cross the thin base before they recombine. A small signal controls a large current, which is amplification and also switching.

John Bardeen and Walter Brattain at Bell Labs made the first working transistor, a point-contact device in germanium, in December 1947, and demonstrated it on 23 December. William Shockley's junction design, patented from an application filed on 26 June 1948, was first realized as a grown-junction transistor by Gordon Teal and Morgan Sparks in 1950, and Bardeen, Brattain and Shockley shared the 1956 Nobel Prize in Physics. The practical meaning is that the conductivity of silicon is an adjustable setting: a few parts per ten million of the right impurity, laid down in chosen regions, changes it by a factor of nearly a million.

# The radio frequency that MRI listens for
@src Lauterbur, Nature, 1973; Mansfield; 2003 Nobel Prize in Physiology or Medicine; MRI overview
@conf solid

The nucleus of a hydrogen atom, a single proton, behaves like a tiny spinning magnet. In a magnetic field B it wobbles around the field direction at the Larmor frequency, which for protons is 42.577 megahertz per tesla times B. A 1.5 tesla scanner therefore works at 63.9 megahertz, a 3 tesla scanner at 127.7, and a 7 tesla research scanner at 298. Earth's own field of about 50 microtesla would give 2.1 kilohertz. These frequencies are in the radio band, and an MRI scanner is a very sensitive radio receiver for the protons in water and fat.

The signal exists because of a slight imbalance. At body temperature, 310 kelvin, thermal motion nearly randomizes the proton alignments, and in a field of 1.5 tesla the surplus of protons aligned with the field is only 4.9 per million. At 3 tesla it is 9.9 per million, one reason higher fields give stronger signals. A cubic millimeter of water holds 6.7 times 10 to the 19th protons, so even that small fraction leaves a net alignment of about 3.3 times 10 to the 14th protons per cubic millimeter, enough to detect.

Position comes from changing the field on purpose. Paul Lauterbur reported in Nature in 1973 that adding a gradient, a field that varies steadily with position, makes each location radiate at its own frequency. A gradient of 10 millitesla per meter shifts the frequency by 426 hertz for every millimeter, so frequency becomes position. Lauterbur called his method zeugmatography. Peter Mansfield developed gradient methods that made fast imaging possible. They shared the 2003 Nobel Prize in Physiology or Medicine.

The picture comes from how long the protons keep their signal. After a radio pulse tips the protons, they relax back at rates that differ among tissues, and by choosing when to listen the scanner makes fat, water, gray matter or tumor look different. Raymond Damadian reported in 1971 that tumors and normal tissue differ in their relaxation times, an observation that suggested MRI could show disease, and Felix Bloch and Edward Purcell had discovered nuclear magnetic resonance itself in 1946.

An MRI uses no ionizing radiation, but it needs a strong, uniform field, which a superconducting magnet cooled by liquid helium provides, and the field must be uniform to within a few parts per million over the imaged region. The practical point for a patient is that a loud knocking is the gradient coils switching, and any loose steel object is a danger.

# Why bone shows on an X-ray and soft tissue barely does
@src NIST XCOM mass attenuation coefficients, ICRU-44 tissues; Rontgen, 1895
@conf solid

X rays pass through the body and are weakened following the Beer-Lambert law: the transmitted fraction is the exponential of minus the mass attenuation coefficient times the density times the thickness. The National Institute of Standards and Technology tabulates the coefficients. For soft tissue, with a density of 1.06 grams per cubic centimeter, the coefficient at 30 kiloelectron volts is 0.379 square centimeters per gram, and for cortical bone, with a density of 1.92, it is 1.331. Multiplying by density, bone attenuates 6.4 times more strongly than soft tissue per centimeter at that energy.

What follows from that is the contrast. One centimeter of bone at 30 kiloelectron volts transmits the exponential of minus 2.56, which is 7.8 percent of the beam, while one centimeter of soft tissue transmits 66.9 percent. At 60 kiloelectron volts, the numbers are 54.6 percent for bone and 80.5 percent for soft tissue. At 100 kiloelectron volts they are 70.0 and 83.6. The shadow of bone fades as the beam gets more energetic, and the ratio of the linear coefficients falls from 6.4 at 30 kiloelectron volts to 2.0 at 100.

The reason lies in two processes. At low energies the dominant process is photoelectric absorption, in which an atom swallows the photon and ejects an electron. It rises steeply with atomic number, and calcium, at 20, is far heavier than the hydrogen, carbon, nitrogen and oxygen of soft tissue, whose atomic numbers run from 1 to 8. It also falls steeply as the energy increases. At higher energies Compton scattering, in which a photon bounces off an electron, takes over, and it depends mostly on how many electrons there are per gram, which is nearly the same for bone and soft tissue. The mass coefficients, 3.5 times apart at 30 kiloelectron volts, differ by only 10 percent at 100.

The consequence is that beam energy sets the picture. A low-energy beam shows the difference between tissues well but is mostly absorbed in the body, and a high-energy beam passes through but with weak contrast, so the choice is a compromise between contrast and dose. Wilhelm Roentgen found in November 1895 that his rays cast shadows of bones, and the numbers here are the reason the shadow of a hand's skeleton stands out against the faint outline of the flesh around it.

