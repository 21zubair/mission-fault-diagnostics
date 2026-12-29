/* Lessons for the app. Text may hold **bold** and $formulas$.
   lab: id of a lab in assets/js/labs, act: what to do there.
   cards: [title, text]. quiz: [question, [right answer, wrong, wrong, ...], why]. The app shuffles the answers. */
window.LESSONS = [
{ id: 'machines-bearing', title: 'Rolling bearings', lab: 'bearing',
  hook: 'Every ball that rolls over a tiny pit gives the machine a small hammer blow. Count the blows and you know which part is damaged.',
  act: 'Move the defect from the outer race to the inner race. Watch the red line jump, and watch the hits swell and fade.',
  cards: [
    ['Four parts, four rhythms', 'A bearing has an **outer ring**, an **inner ring**, **rolling elements** and a **cage**. A defect on each one is struck at its own rate:\n\n**BPFO** outer race\n**BPFI** inner race\n**BSF** ball\n**FTF** cage, always the slowest'],
    ['Where the numbers come from', 'With $n$ balls, shaft speed $f_r$, ball diameter $d$ and pitch diameter $D$ (contact angle zero):\n\n$$\\text{BPFO}=\\tfrac{n f_r}{2}\\left(1-\\tfrac dD\\right)$$\n$$\\text{BPFI}=\\tfrac{n f_r}{2}\\left(1+\\tfrac dD\\right)$$\n\n**Quick check:** BPFO + BPFI always equals $n f_r$.'],
    ['Real bearings slip', 'The balls slide a little, so measured frequencies sit one or two percent away from the formula. Search near the value, not exactly on it.']],
  quiz: [
    ['A bearing has 9 balls and turns at 30 turns per second. BPFO is 107 Hz. What is BPFI?', ['163 Hz', '107 Hz', '270 Hz', '53 Hz'], 'BPFO + BPFI = n × shaft speed = 9 × 30 = 270 Hz, and 270 − 107 = 163 Hz.'],
    ['Why does an inner-race defect give hits that swell and fade once per turn?', ['The defect rides in and out of the load zone', 'The balls change size as they warm up', 'The outer ring turns with the shaft', 'The sensor loses its contact with the housing'], 'The inner ring usually turns, so the defect is pressed hard only while it passes through the loaded side.'],
    ['Your peak sits 1.5% below the calculated BPFO. What is the most likely reason?', ['The rolling elements slip a little', 'The bearing is completely healthy', 'The formula holds for gears only', 'The sampling rate is far too high for it'], 'One or two percent of slip is normal, so always search in a small band around the calculated line.']] },
{ id: 'machines-gear', title: 'Gear pairs', lab: 'gear',
  hook: 'A healthy pair of gears hums one steady tone. One bad tooth disturbs that tone once per turn, and the spectrum shows it.',
  act: 'Switch from healthy to a cracked tooth. Look for new lines on both sides of the mesh frequency.',
  cards: [
    ['The mesh frequency', 'Teeth meet at a steady rate, the same for both wheels:\n\n$$f_m = z_1 f_1 = z_2 f_2$$\n\nA pinion with 20 teeth at 20 turns per second hums at 400 Hz.'],
    ['Sidebands name the guilty shaft', 'A fault that acts once per turn puts lines on both sides of the mesh tone, at $f_m \\pm k f_1$ or $f_m \\pm k f_2$.\n\nThe **spacing** tells you which shaft carries the bad gear.'],
    ['The shape names the fault', '**Off-centre wheel:** one or two strong sidebands\n**Cracked tooth:** many low sidebands, widely spread\n**Broken tooth:** a hard knock that also rings the housing\n**Even wear:** harmonics of the mesh grow']],
  quiz: [
    ['A 25-tooth pinion turns at 10 turns per second. What is the mesh frequency?', ['250 Hz', '25 Hz', '2.5 Hz', '35 Hz'], 'Mesh frequency = teeth × shaft speed = 25 × 10.'],
    ['Sidebands around the mesh line are 8 Hz apart. The shafts turn at 20 Hz and 8 Hz. Where is the fault?', ['On the gear of the 8 Hz shaft', 'On the gear of the 20 Hz shaft', 'On both gears in equal measure', 'In the bearing next to the motor'], 'Sideband spacing equals the speed of the shaft that carries the damaged gear.'],
    ['Many low sidebands spread over a wide range suggest what?', ['A crack at the root of one tooth', 'Even wear across all of the teeth', 'A slightly bent shaft', 'A perfectly healthy pair'], 'A crack acts for a very short part of each turn. Short events spread over many frequencies.']] },
{ id: 'machines-planetary', title: 'Planetary gearboxes', lab: 'planetary',
  hook: 'Wind turbines and helicopters use planetary stages because they are small and strong. For diagnosis they are the hard case: the gears keep moving past your sensor.',
  act: 'Put the fault on the sun, then the planet, then the ring. Compare how often each one is hit.',
  cards: [
    ['Sun, planets, ring, carrier', 'The **sun** drives the **planets**, which roll inside the **ring** and carry the **carrier** round. With a fixed ring:\n\n$$f_c = f_s\\,\\frac{z_s}{z_s+z_r} \\qquad f_m = z_r f_c$$'],
    ['How often a bad tooth is hit', 'With $N$ planets:\n\n**Sun tooth** $N f_m / z_s$\n**Planet tooth, one flank** $f_m / z_p$\n**Ring tooth** $N f_c$\n\nThese lines appear **around** the mesh frequency, not alone.'],
    ['Why it is difficult', 'Even a healthy stage has many sidebands, because each planet is loud near the sensor and quiet far away. Always compare with a healthy record of the **same** gearbox at the same load.']],
  quiz: [
    ['Sun 20 teeth, ring 80 teeth, ring fixed, sun at 10 turns per second. How fast is the carrier?', ['2 turns per second', '4 turns per second', '10 turns per second', '40 turns per second'], '10 × 20 / (20 + 80) = 2.'],
    ['Why does a healthy planetary stage already show sidebands?', ['The planets move past the fixed sensor', 'The sun always has a cracked tooth', 'The ring gear turns faster than the sun', 'The oil changes the number of teeth'], 'The path from each planet to the sensor changes all the time, and that modulates the signal.'],
    ['Three planets roll over a cracked ring tooth. How often is it hit?', ['Three times per carrier turn', 'Once per carrier turn', 'Three times per sun turn', 'Once per planet turn'], 'Every planet passes the tooth once in each turn of the carrier.']] },
{ id: 'machines-wind-turbine', title: 'Wind turbines', lab: 'turbine',
  hook: 'The rotor turns 15 times a minute, the generator more than a thousand times. No single sensor or method covers both ends.',
  act: 'Pick the main bearing, then the high-speed shaft bearing. Compare their speeds at the same wind.',
  cards: [
    ['The chain', 'Wind, blades, main shaft and main bearing, planetary stage, two parallel stages, high-speed shaft, generator.\n\nDirect-drive turbines leave the gearbox out.'],
    ['Two worlds of data', '**SCADA:** one average every 10 minutes. It is already there on every turbine, but it warns late and shows no fault frequencies.\n\n**Vibration:** thousands of samples per second. It names the damaged part, but needs extra hardware.'],
    ['Watch the error, not the temperature', 'Train a model on healthy months to predict, say, bearing temperature. Then follow the difference:\n\n$$e(t)=T_{\\text{measured}}-T_{\\text{predicted}}$$\n\nA slow, lasting rise is a warning even while the temperature is within limits.']],
  quiz: [
    ['Which data can tell you which race of a bearing is damaged?', ['Fast vibration records', 'Ten-minute SCADA averages', 'Daily energy reports', 'Wind forecasts'], 'Fault frequencies are far too fast for one value every ten minutes.'],
    ['What does a normal-behaviour model learn from?', ['Healthy months of operation', 'Broken gearboxes from other sites', 'Pictures of the blades', 'Data from the future'], 'It learns what healthy looks like and then watches for a lasting difference.'],
    ['Why is the slow main bearing hard to monitor by vibration?', ['Its impacts are rare and weak', 'It has no rolling elements', 'It turns faster than the generator', 'It never carries any load'], 'At about 15 turns per minute impacts are far apart and carry little energy, so records must be long.']] },
{ id: 'machines-aero-engine', title: 'Aircraft engines', lab: 'engine',
  hook: 'Two shafts, one inside the other, turning at different speeds in hot gas. The bearing between them has no fixed housing to hold a sensor.',
  act: 'Choose the inter-shaft bearing. Bring the two shaft speeds together and watch its fault frequencies fall.',
  cards: [
    ['Two shafts', 'The **low-pressure turbine** drives the fan (speed N1). The **high-pressure turbine** drives the high-pressure compressor (speed N2). Most of the air passes around the core and makes thrust directly.'],
    ['The inter-shaft bearing', 'Both rings turn, so what counts is the **difference** of the two speeds:\n\n$$f_{\\text{outer}}=\\tfrac n2\\left(1-\\tfrac dD\\right)|f_2-f_1|$$\n\nIts signal reaches the casing weak and mixed with strong N1 and N2 lines.'],
    ['Listening to the gas', 'Pressures, temperatures and fuel flow show how efficient each module is. The best-known indicator is the **exhaust gas temperature margin**: how far the engine stays below its limit at take-off. It shrinks as the engine wears.']],
  quiz: [
    ['Which speed sets the fault frequencies of an inter-shaft bearing?', ['The difference between the two shaft speeds', 'The speed of the faster shaft alone', 'The number of blades times the fan speed', 'The speed of the aircraft'], 'Both rings turn, so the balls feel only the relative speed.'],
    ['What usually happens to the exhaust gas temperature margin as an engine wears?', ['It shrinks', 'It grows', 'It stays exactly constant', 'It becomes a vibration'], 'A worn engine burns more fuel for the same thrust, so it runs hotter and closer to its limit.'],
    ['C-MAPSS is a famous engine dataset. What must a paper say about it?', ['It is simulated', 'It is secret', 'It holds only photographs', 'It comes from one real airline'], 'It is excellent for comparing algorithms, but it says little about real sensors and maintenance.']] },
{ id: 'machines-rotor', title: 'Shafts and rotors', lab: 'rotor',
  hook: 'Before you blame a bearing, rule out the simple things. Unbalance, misalignment and looseness are the most common vibration problems.',
  act: 'Compare unbalance with misalignment. Look at the 1× and 2× lines and at the shape of the orbit.',
  cards: [
    ['Orders', 'Divide a frequency by the shaft speed and you get its **order**. Orders stay the same at any speed, so patterns are easy to compare.'],
    ['Read the pattern', '**Unbalance:** strong 1×, almost nothing else\n**Misalignment:** strong 2×, high axial vibration\n**Looseness:** many harmonics, often ½×\n**Rub:** fractional orders, orbit cut on one side\n**Oil whirl:** about 0.4 to 0.48×'],
    ['Speed makes it worse', 'An unbalanced mass pulls with\n\n$$F = m\\,e\\,\\omega^2$$\n\nTwice the speed means **four times** the force. Near a critical speed the motion grows strongly.']],
  quiz: [
    ['A fan shows one strong line at 1× and nothing else. What do you suspect first?', ['Unbalance', 'A cracked gear tooth', 'An outer-race defect', 'Electrical noise only'], 'A clean 1× line that grows with speed is the classic sign of unbalance.'],
    ['The speed doubles. What happens to the unbalance force?', ['It becomes four times as large', 'It becomes twice as large', 'It stays the same', 'It grows, but by less than twice'], 'The force grows with the square of the speed.'],
    ['Strong 2× and high axial vibration near a coupling point to what?', ['Misalignment', 'Unbalance', 'A dirty filter', 'A worn cage'], 'Misaligned shafts are bent twice per turn and push along the axis.']] },
{ id: 'signals-fourier', title: 'Fourier and sampling', lab: 'winding',
  hook: 'The Fourier transform asks one question: how much of each frequency is in this signal?',
  act: 'Watch the signal wrap around a circle. When the winding speed matches a tone, the red centre of mass jumps outwards.',
  cards: [
    ['Sample fast enough', 'To see a tone you must sample **more than twice** as fast. Anything above half the sampling rate folds back and pretends to be a lower frequency. This is **aliasing**, and no software can undo it later.'],
    ['Detail needs time', 'Two lines closer than about $1/T$ cannot be separated, where $T$ is the length of the record. A higher sampling rate does not help. Neither does adding zeros.'],
    ['A real example', 'You want to separate 135 Hz from 140 Hz with a Hann window. You need about $2/5 = 0.4$ s.\n\nAt 12 kHz that is 4800 samples. A window of 1024 samples lasts 0.085 s and can never show it.']],
  quiz: [
    ['You sample at 1000 Hz without a filter. A 900 Hz tone is present. Where does it appear?', ['At 100 Hz', 'At 900 Hz', 'At 450 Hz', 'Nowhere at all'], 'It folds around half the sampling rate: 1000 − 900 = 100 Hz.'],
    ['How can you separate two lines that lie very close together?', ['Record for longer', 'Sample faster', 'Add zeros at the end', 'Turn up the gain'], 'Frequency detail depends on the length of the record in seconds.'],
    ['1024 samples at 32 kHz last how long?', ['32 ms', '320 ms', '1 s', '3.2 ms'], '1024 / 32,000 = 0.032 s. At 500 rpm that is only about a quarter of a shaft turn.']] },
{ id: 'signals-envelope', title: 'Envelope analysis', lab: 'envelope',
  hook: 'Strike a bell 90 times a second. The sound sits at 3 kHz, but the interesting number, 90, is in the rhythm. The envelope finds the rhythm.',
  act: 'Press "Find the best band". Then move the band away from the hump and watch the fault line disappear.',
  cards: [
    ['Four steps', '**1.** Keep only the band where the structure rings\n**2.** Trace the outline of the ringing, the envelope\n**3.** Take the spectrum of the envelope\n**4.** Compare its peaks with BPFO, BPFI and BSF'],
    ['The band decides', 'Look for a hump in the raw spectrum, or let a **kurtogram** search for the most impulsive band.\n\nCareful: one single random knock can fool it.'],
    ['What counts as proof', 'One peak is not enough. Look for at least **two harmonics**, and for sidebands at the shaft speed if you suspect the inner race.']],
  quiz: [
    ['Why is the fault frequency hard to see in the plain spectrum?', ['The energy sits at the resonance instead', 'The fault makes no vibration', 'The sampling rate is always chosen too low', 'The shaft stops at every impact'], 'Each hit rings a structure at some kHz. The fault frequency is only the rhythm of the hits.'],
    ['What is the first step of envelope analysis?', ['Filter around a resonance', 'Average all channels', 'Remove the high frequencies', 'Train a neural network'], 'The impacts are clearest where the structure rings, so you keep that band first.'],
    ['Which finding is the best evidence for an outer-race fault?', ['Peaks at BPFO, 2× BPFO and 3× BPFO', 'One small peak that lies close to BPFO', 'A high value of RMS', 'A strong line at 50 Hz'], 'Several harmonics at the right spacing are hard to explain by chance.']] },
{ id: 'signals-time-frequency', title: 'Time-frequency maps', lab: 'spectrogram',
  hook: 'When a machine speeds up, one spectrum is not enough. Cut the signal into short pieces and place their spectra side by side.',
  act: 'Make the window very short, then very long. See which detail you gain and which you lose.',
  cards: [
    ['The trade you cannot escape', 'A **short** window is precise in time and vague in frequency. A **long** window is the reverse. No setting gives you both.'],
    ['How to read the map', '**Lines that rise with speed** belong to rotating parts\n**Horizontal lines** are resonances or electrical tones\n**Vertical stripes** are impacts\n**Bright crossings** are critical speeds'],
    ['Maps as pictures for networks', 'A picture of 224 × 224 pixels keeps little of a record with 100,000 samples. Compare with a network on the raw signal before you claim a benefit.']],
  quiz: [
    ['A line stays horizontal while the machine speeds up. What is it?', ['A resonance or an electrical tone', 'The mesh frequency of a gear', 'The shaft speed itself', 'The fault frequency of a bearing'], 'Rotating parts follow the speed. Resonances and mains tones do not.'],
    ['You use a longer window. What happens?', ['Frequency gets sharper, time gets blurred', 'Time gets sharper, frequency gets blurred', 'Both get sharper', 'Nothing changes'], 'Length buys frequency detail and costs time detail.'],
    ['What do vertical stripes show?', ['Impacts', 'Steady tones', 'Slow temperature drift', 'A healthy motor'], 'An impact is short in time and wide in frequency.']] },
{ id: 'signals-order-tracking', title: 'Order tracking', lab: 'orders',
  hook: 'At changing speed the spectrum smears. Sample at equal shaft angles instead of equal times, and the lines become sharp again.',
  act: 'Switch from equal times to equal shaft angles. The smeared hills turn into clear lines.',
  cards: [
    ['From hertz to orders', 'After resampling, the axis counts **events per shaft turn**. A 20-tooth gear sits at order 20 at every speed.'],
    ['For bearings, mind the sequence', '**First** filter and take the envelope in time, because the resonance is fixed in hertz.\n**Then** resample the envelope in angle, because the rhythm is fixed in orders.'],
    ['A cheap step before deep learning', 'Data at 900 and at 1500 rpm look different to a network. After angular resampling the fault pattern is the same. That removes much of the difference that complicated networks try to learn away.']],
  quiz: [
    ['What does order 3 mean?', ['Three events per shaft turn', 'Three hertz', 'The third sensor on the machine', 'Three seconds of signal'], 'Order = frequency divided by shaft speed.'],
    ['Why use equal shaft angles?', ['Rotation-related lines stay sharp when speed changes', 'It makes the recording much shorter and easier to store', 'It removes the need for a sensor', 'It raises the sampling rate'], 'Each turn then has the same number of samples, whatever the speed.'],
    ['For a bearing at changing speed, what comes first?', ['Filter and envelope in time', 'Resample the raw signal in angle', 'Average over all speeds', 'Compute the kurtosis of orders'], 'Resampling first would smear the resonance you need for the envelope.']] },
{ id: 'signals-wavelet', title: 'Wavelets', lab: 'wavelet',
  hook: 'A sine wave lasts forever. A bearing impact lasts a few milliseconds. Wavelets are short bursts, so they match impacts better.',
  act: 'Set the wavelet to 240 Hz, where the impacts ring. Then change the number of cycles.',
  cards: [
    ['Stretch and shift', 'A wavelet is stretched to test other frequencies and shifted to test other moments. High-frequency wavelets are short, low-frequency ones are long, so the resolution adapts by itself.'],
    ['The Haar split', 'The simplest version uses sums and differences of neighbours:\n\n$$a_i=\\frac{x_{2i}+x_{2i+1}}{\\sqrt2}\\qquad d_i=\\frac{x_{2i}-x_{2i+1}}{\\sqrt2}$$\n\nSums keep the slow half, differences keep the fast half. Hierarchical entropy uses the same idea.'],
    ['What they are good for', 'Removing noise, measuring energy or entropy in each band, and marking the exact moment of an impact. Always report the wavelet, the levels and the threshold.']],
  quiz: [
    ['Haar split of the pair 6 and 2: what is the difference part, before dividing by √2?', ['4', '8', '2', '12'], '6 − 2 = 4. The sum part is 8.'],
    ['Why do wavelets suit bearing impacts?', ['They are short bursts, like the impacts', 'They ignore everything at high frequency', 'They need no settings at all', 'They measure temperature'], 'A burst that looks like the impact responds strongly to it.'],
    ['Which half keeps the ringing of an impact?', ['The high-frequency half, the differences', 'The low-frequency half, the plain sums', 'Neither half', 'Only the mean value'], 'Impacts ring at high frequency, which the sums smooth away.']] },
{ id: 'signals-decomposition', title: 'Mode decomposition', lab: 'vmd',
  hook: 'A gearbox signal is a mixture. Decomposition splits it into parts that each have one centre frequency.',
  act: 'Set the number of modes to 2, then 3, then 5. Too few mixes sources, too many splits one source in two.',
  cards: [
    ['The family', '**EMD** peels off the fastest oscillation again and again.\n**EEMD and CEEMDAN** average over copies with added noise.\n**VMD** finds a chosen number of narrow bands together, by optimisation.'],
    ['Two knobs of VMD', '$K$ is the number of modes. $\\alpha$ sets how narrow each one is. Both must be chosen on **training data only**.'],
    ['Keep a simple rival', 'Many papers tune VMD with a clever search. Compare with a plain band-pass filter too. It is often close, and much cheaper.']],
  quiz: [
    ['What must you choose before running VMD?', ['The number of modes K', 'The exact fault type', 'The colour of the plot', 'The number of machines'], 'VMD looks for exactly K bands, so a wrong K mixes or splits sources.'],
    ['You tune K on the test records. What is the problem?', ['The test result is no longer honest', 'The modes become too quiet', 'The modes no longer add up to the signal', 'There is no problem'], 'Tuning on test data is a form of leakage.'],
    ['What is mode mixing?', ['One mode holds parts of several sources', 'Two sensors were connected the wrong way', 'The machine changes its speed', 'A mode has zero energy'], 'It is the best-known weakness of plain EMD.']] },
{ id: 'features-statistical', title: 'Time and frequency features', lab: 'lifefeat',
  hook: 'A feature squeezes thousands of samples into one number. No single number tells the whole story of a bearing.',
  act: 'Drag from new to failed. See kurtosis rise early and then fall, while RMS wakes up late.',
  cards: [
    ['Two you must know', '**RMS** measures overall energy. It reacts late, and it also reacts to load.\n\n**Kurtosis** measures rare, large values. It is near 3 for random noise and rises early, when impacts are sharp.'],
    ['Why kurtosis falls again', 'When damage spreads, impacts come so often that they are no longer rare. Kurtosis drops back towards 3 while the bearing is getting worse. Never use it alone.'],
    ['Physics features', 'The height of the lines at BPFO, BPFI and mesh, compared with the noise around them. They need geometry and speed, and an engineer can check them.']],
  quiz: [
    ['What is the kurtosis of a healthy, noise-like signal?', ['About 3', 'About 0.3', 'About 30', 'Exactly 0'], 'Gaussian noise has a kurtosis of 3. Some software subtracts 3 and reports 0, so check which one yours gives.'],
    ['Kurtosis fell from 9 to 3.5 and RMS doubled. What is likely?', ['Damage has spread', 'The bearing healed', 'The sensor was cleaned', 'The load was removed'], 'Late damage is rough and strong but no longer impulsive.'],
    ['Which feature does not change when the sensor gain changes?', ['Crest factor', 'RMS', 'Peak value', 'Signal energy'], 'Crest factor is peak divided by RMS, so the gain cancels.']] },
{ id: 'features-entropy', title: 'Entropy, step by step', lab: 'entropy',
  hook: 'Entropy measures how unpredictable something is. Every method answers one question differently: what do we count?',
  act: 'Choose "Permutation" and switch the signal from pure tone to white noise. Then try the other four. Watch the bars even out and the value rise.',
  cards: [
    ['Shannon first', '$$H=-\\sum_i p_i \\ln p_i$$\n\nA voltage has no outcomes until **you** define them. Cut the amplitude range into bins. An outcome is then "this sample fell into bin 2".'],
    ['Six things you can count', '**Amplitudes** in bins\n**Order** of neighbours: permutation, slope, bubble\n**Repetition** of pieces: approximate, sample, fuzzy\n**Classes** read as words: symbolic, dispersion, Lempel–Ziv\n**Distances and directions:** distribution, diversity, phase\n**Energy shares:** spectrum, wavelet bands, modes'],
    ['Why there are hundreds', 'You choose **what to look at** (signal, envelope, one band), **what to count**, the **formula**, **how many time scales** and **how many sensors**. Each combination has its own name.\n\nA new name is not yet a better method. Test it on the same windows as the simple ones.'],
    ['Higher does not mean worse', 'A healthy bearing sounds like noise and has **high** entropy. A single spall repeats and **lowers** it. Spread damage raises it again. Always compare with the healthy state.']],
  quiz: [
    ['Each sample gets one of c = 6 classes, and m = 3 neighbours form a pattern. How many patterns are possible?', ['216', '18', '729', '36'], '6³ = 216. A record of a few hundred samples would be too short.'],
    ['Which entropy cannot tell a big impact from a small ripple of the same order?', ['Permutation entropy', 'Dispersion entropy', 'Sample entropy', 'Shannon entropy of amplitude bins'], 'It keeps only the order of the neighbours and drops their size.'],
    ['What are the "outcomes" when you use Shannon entropy on a vibration signal?', ['Whatever bins or patterns you define', 'The names of the faults', 'The exact times at which you sample', 'The number of sensors'], 'A continuous signal has no natural outcomes, so the choice is yours and must be reported.'],
    ['A single early spall usually does what to entropy, compared with healthy?', ['Lowers it, because the impacts repeat', 'Raises it to the maximum', 'Makes it negative', 'Raises it, because every fault adds noise'], 'Repetition means the signal is more predictable.']] },
{ id: 'features-multiscale', title: 'Multiscale and hierarchical entropy', lab: 'scalesim',
  hook: 'One entropy value looks at one time scale and one sensor. Machines act on many scales and are heard by several sensors.',
  act: 'Compare "growing scales" with the "tree of low and high bands". Only the tree keeps the high bands, where impacts ring.',
  cards: [
    ['Multiscale', 'Average groups of $s$ neighbours and compute entropy again. You get a curve instead of one number.\n\nTwo weaknesses: averaging removes high frequencies, and only $N/s$ samples are left.'],
    ['Hierarchical', 'Split into averages and differences, then split again. High bands survive. The record halves at every level, so three or four levels are the usual limit.'],
    ['Multivariate', 'Build patterns from **all channels together**. A change in the relation between channels then becomes visible.\n\nThe price: with $D$ channels there are $c^{mD}$ joint patterns. For $c=3$, $m=2$ and 3 channels that is 729.']],
  quiz: [
    ['1024 samples, three hierarchical levels. How long is each piece at level 3?', ['128 samples', '341 samples', '512 samples', '1024 samples'], '1024 / 2³ = 128.'],
    ['c = 3, m = 2 and 3 channels coded together: how many joint patterns?', ['729', '9', '27', '18'], '3^(2×3) = 729. With only 128 samples most of them can never appear, so the value is limited by the record length.'],
    ['What does plain multiscale averaging lose?', ['High-frequency detail', 'The slow trend of the signal', 'The mean value', 'The healthy class'], 'Averaging neighbours is a low-pass filter. Impacts ring at high frequency.']] },
{ id: 'learning-machine-learning', title: 'Machine learning', lab: 'classify',
  hook: 'With good features, simple classifiers do very well on machine data. A better feature usually beats a better classifier.',
  act: 'Choose the envelope lines at BPFO and BPFI as the two features. Watch the accuracy climb.',
  cards: [
    ['The pipeline', 'Record, cut into windows, compute features, scale, select, train, test on **new** machines or bearings.\n\nEvery step that learns something must see training data only. That includes scaling and selection.'],
    ['Usual methods', '**k nearest neighbours:** copy the label of similar examples\n**Support vector machine:** widest margin, good with few samples\n**Random forest:** many trees vote, and features are ranked\n**Gradient boosting:** trees correct each other'],
    ['Most plants have no fault labels', 'Then the task is **anomaly detection**: learn what healthy looks like and measure the distance from it.']],
  quiz: [
    ['When do you compute the mean and spread used for scaling?', ['On the training part only', 'On all of the data together', 'On the test part only', 'After the final report'], 'Using test data here lets information leak into training.'],
    ['A plant has two years of healthy data and no faults. Which approach fits?', ['Anomaly detection', 'A 16-class classifier', 'Supervised fault ranking', 'No method can help'], 'You can still learn what healthy looks like.'],
    ['What usually helps most?', ['Features that match the physics', 'A much larger number of trees', 'More decimal places', 'A newer computer'], 'The lab shows it: envelope lines separate faults that RMS cannot.']] },
{ id: 'learning-deep-learning', title: 'Deep learning', lab: 'conv',
  hook: 'A deep network learns its own features. Its basic step, a small kernel sliding along the signal, is a filter you already know.',
  act: 'Try the three kernels. The impact detector fires only where the signal looks like a ringing impact.',
  cards: [
    ['Filters that are learned', 'A convolution layer slides many small kernels along the signal. For raw vibration, a **wide first kernel** of about 64 samples followed by small ones is a proven recipe, known as WDCNN.'],
    ['Which block sees what', '**CNN:** local patterns\n**LSTM and GRU:** order over time\n**Transformer:** relations over long distances\n**Autoencoder:** what healthy data looks like\n**Graph network:** links between sensors'],
    ['Before you write 99.8 percent', 'Is the split free of leakage? Does a random forest on ten features reach 99 percent too? What happens at another speed, or with another bearing?']],
  quiz: [
    ['What does the first layer of a good vibration network often resemble?', ['A bank of band-pass filters', 'A list of all known fault types', 'A table of sampling rates', 'A single average'], 'Training finds kernels that respond to certain frequency bands.'],
    ['Your network and a small random forest both reach 99%. What does it suggest?', ['The test may be too easy or may leak', 'The network is clearly the better method', 'Random forests cannot be trusted', 'The dataset is far too large'], 'When everything scores near 100, check the split first.'],
    ['Which network learns to rebuild healthy signals?', ['An autoencoder', 'A support vector machine', 'A kurtogram', 'A band-pass filter'], 'A large rebuilding error then points to something unusual.']] },
{ id: 'learning-transfer', title: 'Transfer and generalisation', lab: 'shift',
  hook: 'A model trained on one machine meets another speed, load or gearbox, and fails.',
  act: 'Raise the change of speed and load, then slide alignment up. Now choose "Mostly healthy" and see alignment do harm.',
  cards: [
    ['Name the setting', '**Few-shot:** a few labels from the new machine\n**Domain adaptation:** unlabelled data from it\n**Domain generalisation:** nothing from it at all\n**Zero-shot:** only a description of the fault'],
    ['How alignment works', 'The network learns features that solve the old task **and** look alike in both machines. The distance between them can be CORAL, MMD or a second network that tries to tell them apart.'],
    ['Negative transfer', 'New data from a real plant is nearly all healthy. Forcing both clouds together can push healthy points onto fault classes. Always report the result without adaptation too.']],
  quiz: [
    ['You have no data at all from the new machine. What is this setting called?', ['Domain generalisation', 'Domain adaptation', 'Fine-tuning', 'Few-shot learning'], 'Adaptation uses unlabelled data from the new machine. Generalisation uses none.'],
    ['What is negative transfer?', ['Adaptation makes the result worse', 'The model moves to a smaller computer', 'The labels are sorted backwards', 'The machine runs in reverse'], 'It happens, for example, when the mix of classes differs between the machines.'],
    ['Which cheap step should you try before a complicated network?', ['Resample to equal shaft angles', 'Add ten more layers to the network', 'Delete the healthy data', 'Copy the test labels'], 'It removes much of the difference caused by speed.']] },
{ id: 'learning-federated', title: 'Federated learning', lab: 'fedavg',
  hook: 'Every wind farm sees only a few faults and may not share its data. Federated learning trains one model without moving the raw signals.',
  act: 'Make the farms very different, then very alike. Compare the federated line with "all data pooled".',
  cards: [
    ['FedAvg', '**1.** The server sends the model to every client\n**2.** Each client trains on its own data\n**3.** The server averages the **weights**\n\n$$w \\leftarrow \\sum_k \\frac{n_k}{n}\\,w_k$$'],
    ['Clients differ', 'One farm has bearing faults, another gear faults. This is **non-IID** data, and it pulls the local models apart. More local steps save traffic but increase the drift.'],
    ['Say it correctly', 'Raw signals stay on site. That is useful, but it is **not proof of privacy**, because weights can reveal information.\n\nSending feature vectors to a server and training there is pooling, not FedAvg.']],
  quiz: [
    ['What does the server average in FedAvg?', ['The model weights', 'The raw signals', 'The fault labels', 'The sampling rates'], 'Raw data stays with the clients. Only weights travel.'],
    ['Clients send feature vectors to a server, which trains one classifier. What is this?', ['Pooling features centrally', 'FedAvg', 'Zero-shot learning', 'Order tracking'], 'Nothing is trained at the clients and no weights are averaged.'],
    ['Which sentence is safe to write in a paper?', ['Raw data stays local', 'Privacy is guaranteed', 'Nothing can be reconstructed', 'No information leaves the site'], 'Stronger claims need secure aggregation or differential privacy.']] },
{ id: 'learning-foundation-models', title: 'Foundation models', lab: 'mask',
  hook: 'Train one large model on many machines without labels, then adapt it to yours with a few examples.',
  act: 'Hide more and more of the gear signal. Then switch to pure noise, which nobody can guess.',
  cards: [
    ['The training game', 'Hide parts of the signal and guess them. Machine signals repeat, so a model that guesses well has learned their structure, without any fault label.'],
    ['Three jobs for a language model', '**Reader:** the signal becomes tokens and the model names the fault\n**Agent:** the model plans and calls ordinary tools, which do the calculating\n**Writer:** a classical method diagnoses and the model explains it'],
    ['Be careful', 'Language models give fluent reasons for wrong answers. Check every claim against the fault frequencies.']],
  quiz: [
    ['What does masked pretraining need?', ['Many signals, but no fault labels', 'A checked label for every sample', 'A photograph of the machine', 'Only one short record'], 'The hidden part of the signal itself is the answer to learn.'],
    ['Why can nobody fill in pure noise?', ['Its hidden parts do not depend on the rest', 'It is too loud', 'It holds too many tones', 'It was recorded at too low a sampling rate'], 'Without structure or repetition there is nothing to learn from the context.'],
    ['When a language model works as an agent, where should the numbers come from?', ['From ordinary signal-processing tools', 'From what it remembers of similar papers', 'From the most confident sentence', 'From the user’s first guess'], 'Tools compute, the model plans and explains.']] },
{ id: 'learning-evaluation', title: 'Honest evaluation', lab: 'leakage',
  hook: 'Many accuracies near 100 percent come from the way the data was split, not from the method.',
  act: 'Set the true effect of the fault to 0. The left bar stays high although there is nothing to learn.',
  cards: [
    ['How leakage happens', 'One recording is cut into hundreds of windows. A random split puts neighbours into training and test. The model recognises **that bearing**, not the fault. Overlapping windows even share the same samples.'],
    ['Ask what the split tests', '**Random windows:** can it remember this recording?\n**Time blocks:** does it work a few seconds later?\n**Another load:** does it work under new conditions?\n**Another bearing:** does it work on a new unit?'],
    ['One unit per class?', 'Many rigs have only that. Say so clearly, use no overlap across the split, hold out a whole speed or load, and repeat the study on a second dataset that allows a split by bearing.']],
  quiz: [
    ['You cut one record into windows with 50% overlap and split them at random. What is wrong?', ['Training and test share the same samples', 'The windows are too short for a clear plot', 'The classes become unbalanced', 'Nothing is wrong'], 'Neighbouring windows contain the same raw samples, so the test is not independent.'],
    ['Which split tells you whether a method works on a new bearing?', ['Split by physical bearing', 'Random windows', 'Time blocks of one record', 'Split by window number'], 'Only this one keeps every trace of the test bearing out of training.'],
    ['A paper reports 200 windows of one bearing as 200 independent samples. What follows?', ['Its p-values are far too small', 'Its accuracy must be too low', 'Its sampling rate is wrong', 'Its plots are too detailed'], 'Two hundred windows of one bearing are one independent unit.']] }
];
