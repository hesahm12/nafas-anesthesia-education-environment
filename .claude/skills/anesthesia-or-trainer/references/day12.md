# Day 12: preoxygenation

Block: physiology and ventilation (Days 11 to 15). Page: `day12-simulator/index.html`.
This is the first page in the project that moves in time. The learner fills the lung with oxygen,
stops the breathing, and watches the clock. All cases are fictional.

## What the page teaches

1. The lung is a small oxygen tank. On air it holds about 310 mL of oxygen in a 2.5 litre lung
   (LITFL gives about 450 mL for an average healthy adult: the figure follows the FRC), against a body
   that uses about 250 mL a minute.
2. Oxygen washes the nitrogen out and makes the same lung hold four to six times as much.
3. A full tank buys about 8 minutes of apnoea in a healthy adult, about 35 seconds without.
4. Three minutes of tidal breathing and eight vital capacity breaths reach the same end-tidal oxygen.
5. SpO2 cannot tell you whether the tank is full; end-tidal oxygen can. Aim for 90%, above 85% is adequate.
6. A leak is the usual reason a preoxygenated patient desaturates. The bag and the EtO2 plateau show it.
7. Sitting the patient up makes the tank bigger before you start filling it.
8. Oxygen left at the nose keeps the tank filling during apnoea, while the airway is open. It buys
   oxygen, not ventilation: the PaCO2 climbs regardless.

## The model behind the page

Forward Euler, 0.25 s steps, recomputed from the start state whenever the learner changes anything.

- **Breathing**: dPAO2/dt = (VA × (FiO2 × (PB − 47) − PAO2)) / FRC − VO2 × PB / FRC, and the same form
  for nitrogen. PB = 760 mmHg, water vapour 47 mmHg.
- **Store** = FRC × alveolar oxygen fraction (shown in mL).
- **Apnoea**: uptake = cardiac output × (CaO2 − CvO2). With an open airway, gas is drawn up from the
  pharynx at (uptake − CO2 returned), carrying whatever is waiting there; with a blocked airway nothing
  is drawn in and the FRC shrinks instead. Mixed venous content falls as the body keeps taking its VO2.
- **PaCO2** rises 8 mmHg in the first minute, then 2 mmHg a minute. The slow rate was
  chosen to match the trial below (measured 0.23 kPa, about 1.7 mmHg, a minute); the first-minute jump is a
  teaching figure without a checked source.
- **Saturation**: Severinghaus 1979, as on Day 11.
- **Patients**: healthy FRC 2.50 L, VO2 250 mL/min, Hb 14, shunt 5%, cardiac output 5.0 L/min;
  obesity (BMI 45) 1.45 L, 360 mL/min, shunt 12%; 38 weeks pregnant 1.95 L, 320 mL/min, Hb 11.5;
  critically ill 1.90 L, 340 mL/min, Hb 9, shunt 24%. Sitting up adds 33% to the FRC in obesity,
  24% in pregnancy, 18% otherwise, and takes 30% off the shunt.
- **Induction drops the FRC by 18%**, at induction and not before, so preoxygenation is done on the
  awake lung. This is a modelling choice made to match the measured times; the real fall is 15 to 20%.
- **Devices** (effective inspired oxygen): sealed mask 0.96 falling with the leak, non-rebreather 0.70,
  nasal cannula 0.94 with the mouth shut and 0.62 open, high-flow nasal oxygen 0.96 and 0.80.

## How the model was calibrated, and against what

| What | Model | Published |
|---|---|---|
| Healthy adult, 3 min, time to SpO2 90% | 469 s | up to 8 min (LITFL) |
| No preoxygenation, from room air | 34 s | about 1 min (LITFL) |
| EtO2 after 1 / 2 / 3 / 4 min | 76 / 87 / 89 / 90% | 2 min 86% (SD 5), 3 min 90% (SD 3) |
| Eight vital capacity breaths (72 s) | 91% | 90% (SD 4) in 72 s (SD 23) |
| Big mask leak | EtO2 40%, 186 s | expired oxygen plateaus 50 to 80% (LITFL) |
| Nasal prongs, mouth open | EtO2 55% | closed mouth 50 L/min gave 88% (SD 5) |
| Non-rebreather at 15 L/min | EtO2 63% | gives 60 to 70% FiO2 |
| Obesity flat / ramped | 185 / 246 s | 162 (38) / 214 (28) s; 155 / 201 s |
| 38 weeks pregnant | 289 s | simulation 4 min 52 s against 7 min 25 s |
| Critically ill | 212 s | no single figure; shorter than healthy |
| Nasal oxygen in apnoea, obesity | no fall in 20 min | median apnoea 18 min, most above 92% |
| PaCO2 at 18 minutes of apnoeic oxygenation | 82 mmHg (10.9 kPa) | mean 10.7 (1.1) kPa |
| Mask off after 3 min, time to EtO2 baseline | faster than measured | all below 70% within 25 s, baseline by 160 s |

## Numbers used on the page, with sources

- **Renitrogenation after the mask comes off**: 80 volunteers; mean EtO2 86% (95% CI 85 to 88) after
  preoxygenation, all below 70% within 25 seconds, more than half the gain lost in under a minute,
  back to baseline by 160 seconds, no difference sitting or supine. WestJEM 2022, read in full,
  https://pmc.ncbi.nlm.nih.gov/articles/PMC9683758
- **Methods compared in 20 volunteers** (crossover): facemask 3 min tidal 90% (SD 3); eight vital capacity
  breaths through the same facemask 90% (SD 4), taking 72 (23) s; seven breaths matched 3 min;
  2 min tidal 86% (SD 5); HFNO at 50 L/min with the mouth closed 90% (SD 6); nasal cannula at 50 L/min
  with the mouth closed 88% (SD 5). European Journal of Anaesthesiology 2024, read in full,
  https://pmc.ncbi.nlm.nih.gov/articles/PMC11064899
  The paper's "3 minutes beats 8 vital capacity breaths" line is about the bi-nasal cannulae, not the facemask.
- **Apnoeic oxygenation in morbid obesity**: 80 patients, apnoea continued on purpose; median apnoea time
  18 minutes in both arms; desaturation to 92% in 5 of 41 with high-flow nasal oxygen against 14 of 39 with
  15 L/min by a sealed facemask (hazard ratio 0.27, 95% CI 0.11 to 0.65); PaCO2 rose to a mean of 10.7 (1.1) kPa.
  British Journal of Anaesthesia 2023, read in full, https://pmc.ncbi.nlm.nih.gov/articles/PMC9875910
- **Obesity airway guideline 2025**: ramped position of at least 30 degrees, Grade A; start preoxygenation as
  early as is practical, Grade D; nasal oxygen alongside the facemask, Grade A; discuss the BMI at the team
  brief, Grade D. Written by SOBA UK, endorsed by the Difficult Airway Society. Preoxygenation sections read, https://pmc.ncbi.nlm.nih.gov/articles/PMC12351209
- **Head-up preoxygenation in obesity**: 40 patients, 214 (28) s against 162 (38) s to a saturation of 90%
  (Altermatt 2005); 25 degrees head-up gave 201 against 155 s and a higher PaO2 (Dixon 2005).
  Abstracts and search results only, https://pubmed.ncbi.nlm.nih.gov/15915022/ and
  https://pubmed.ncbi.nlm.nih.gov/16306734/ Dixon timed the fall to 92%, not 90%.
- **Obesity and safe apnoea time**: 24 patients, 364 s at normal weight, 247 s obese, 163 s morbidly obese.
  Jense 1991, abstract only, https://pubmed.ncbi.nlm.nih.gov/2003967/
- **Pregnancy**: a computer simulation (three pregnant, three non-pregnant subjects) gave a median of 4 min 52 s
  (range 3:43 to 6:17) against 7 min 25 s (5:49 to 9:42) to a saturation below 90%. McClelland 2008, abstract
  only, https://pubmed.ncbi.nlm.nih.gov/18289232/
- **Tank sizes, consumption and the apnoea rule**: lung oxygen about 450 mL on air and about 3,000 mL on
  100% oxygen; VO2 about 250 mL/min; in apnoea only 8 to 20 mL/min of carbon dioxide returns, which is why
  gas is drawn in. LITFL, https://litfl.com/preoxygenation/ and https://litfl.com/apnoeic-oxygenation/
- **Oxygen on haemoglobin**, 800 to 900 mL: worked out, not quoted (1.34 x Hb 14 g/dL x about 5 litres of blood).
- **Target**: an end-tidal oxygen of 90%, with above 85% called adequate, is the figure used throughout
  the sources above. A non-rebreather at 15 L/min gives only 60 to 70% inspired oxygen.

## What the model cannot show

- One alveolar compartment. No V/Q scatter, no atelectasis forming during apnoea, no hypoxic pulmonary
  vasoconstriction, and the shunt is a fixed fraction per patient.
- The circulation does not respond: cardiac output and haemoglobin are fixed, and the model has no
  bradycardia, no arrhythmia and no arrest, so it will keep running past the point where a real patient
  would be in serious trouble. The page says so.
- Carbon dioxide is a straight line, with no acidosis and no effect on the dissociation curve.
- Denitrogenation absorption atelectasis from 100% oxygen is not modelled: the page notes it in words only.
- Washout when the mask comes off is faster in the model than in the 80 volunteers (71% at 10 s and 51%
  at 25 s, against all below 70% by 25 s). The direction and the lesson are right; the exact seconds are not.
- The 18% fall in FRC at induction is applied to every patient, which is a simplification.

## Not confirmed

- Only the three papers marked "read in full", and the LITFL preoxygenation page, above were read from start to end. The others were searched
  for the facts quoted, and four (Jense, Altermatt, Dixon, McClelland) are abstracts only.
- Edmark 2003 (36 women, 100 / 80 / 60% oxygen) is often quoted with times of 411 / 303 / 213 seconds.
  Those exact figures were found only on a blog, so they are **not** stated on the page.
- The exact FiO2 of a nasal cannula with an open mouth varies widely between people; 0.62 is a
  teaching value chosen to sit inside the published range, not a measurement.
- LITFL is a teaching site, not a primary source. Where it is the only reference, the page says "LITFL".

## The chart on the page

Saturation and end-tidal oxygen against time, one axis (both are percentages), with the 90% line dashed
and a dot at the moment the saturation falls through it. Each line is named at its end, which is the
required second encoding: the two house colours (#b23413 and #1c7d82) pass the colourblind separation,
normal-vision and contrast checks of the project's validator, but the teal fails its chroma floor
(C about 0.09) and the dark-mode orange sits just outside the lightness band. The house colours were
kept for consistency across all twelve days; this is a deliberate deviation, recorded here.

## How to teach it

1. Let the learner watch the saturation sit at 100% for four minutes of apnoea, then fall in under a minute.
2. Ask: "Your patient has been on a mask for three minutes and the SpO2 is 100%. How full is the tank?"
   The only honest answer is: look at the end-tidal oxygen.
3. Give them the leak case before the obesity case. The leak is commoner and is the one they can fix.
4. End on apnoeic oxygenation: it buys oxygen, not ventilation, and only while the airway is open.
