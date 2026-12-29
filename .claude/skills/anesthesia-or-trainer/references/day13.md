# Day 13: dead space and shunt

Block: physiology and ventilation (Days 11 to 15). Page: `day13-simulator/index.html`.
This page is built around one contrast. Dead space is air that meets no blood, and it is a carbon
dioxide problem. Shunt is blood that meets no air, and it is an oxygen problem. They look different
on the monitor, they need opposite repairs, and the commonest error in theatre is treating one as
if it were the other.

## What the page teaches

- Riley's three compartments: units with blood and no air, units with air and no blood, and units
  where the two match. Everything else is a mixture of the three.
- Dead space widens the gap between PaCO2 and end-tidal CO2. Apparatus dead space is the exception:
  it raises both numbers together, because it sits before any gas exchange.
- Shunt lowers the oxygen and stops answering the oxygen knob above about 30%. Low V/Q still answers,
  which is how the two are told apart at the bedside.
- The carbon dioxide numbers take minutes to settle after any change, because the body holds a large
  store of carbon dioxide. The oxygen numbers settle in seconds. This is why a clot drops the
  capnograph at once but raises the blood gas slowly.
- Hypoxic pulmonary vasoconstriction moves blood away from lung with no air, and volatile agents
  weaken it.
- Eight steps, six cases, two worked sums (Bohr–Enghoff and the shunt equation), and six results.

## The model behind the page

The lung is solved as a steady state, not as a sequence of breaths.

- **21 compartments** of ventilation to blood flow ratio, with perfusion spread log-normally over
  log(V/Q). Log SD of the perfusion distribution is 0.4 in a healthy lung, which is the figure a
  2021 computational V/Q paper quotes for a healthy reference subject (PMC8083177). Each patient
  and each fault adds to it.
- Plus a **shunt** compartment (perfusion, no ventilation) and a **wasted ventilation** compartment
  (ventilation, no perfusion).
- Ventilation shares between compartments are fixed by mechanics; hypoxic vasoconstriction moves
  **blood**, not gas, so the V/Q ratios are recomputed after the blood moves.
- Each compartment is solved from the two mass balances, with contents in mL/dL:
  `PIO2 − PAO2 = 8.63 × (CcO2 − CvO2) / r` and `PACO2 = 8.63 × (CvCO2 − CcCO2) / r`,
  by bisection on PACO2 with a nested bisection on PAO2.
- The mixed venous point is iterated until the Fick principle holds for both gases.
- Arterial blood is the flow-weighted mix of every compartment's end-capillary blood plus the shunt.
  Alveolar gas is the ventilation-weighted mix, including the unperfused units, whose PACO2 is zero.
  End-tidal CO2 is that alveolar value; mixed expired CO2 is it diluted by the airway and apparatus
  dead space.
- **Oxygen saturation**: Severinghaus 1979, `S = 1 / (23400 / (P³ + 150P) + 1)`, with his own
  correction of PO2 for pH and PCO2. Content is `1.34 × Hb × S + 0.003 × PO2`.
- **Carbon dioxide content**: Douglas, Jones and Reed 1988, as reproduced in PMC10219326:
  `plasma CCO2 = 2.226 × S × PCO2 × (1 + 10^(pH − pK'))`, then
  `CCO2 = plasma CCO2 × [1 − 0.0289 × Hb / ((3.352 − 0.456 × SO2) × (8.142 − pH))]`.
  The original fit had a mean difference of 0.02 ± 1.19 mL/100 mL, r = 0.98, in nine healthy men.
- **Two pH relations, because they are not the same thing.** The arterial pH the patient's blood gas
  shows comes from acute whole-body buffering: bicarbonate moves 0.1 mmol/L per mmHg above 40 and
  0.2 below it, which gives 7.26 at PaCO2 60 and 7.49 at 30, matching the clinical rules. The pH of
  one sample of blood as it picks up CO2 in a capillary follows the blood's own, much flatter buffer
  line, from the Van Slyke equation with the base excess held through the pass. Using the whole-body
  line inside the lung made the arterial-venous CO2 content difference about 40% too small and
  inflated every dead-space number by the same proportion. With Van Slyke the model reproduces the
  textbook pair: 48 mL/dL at PaCO2 40 and pH 7.40, 52 mL/dL at PCO2 46 and pH 7.37.
- **Hypoxic pulmonary vasoconstriction** is a resistance multiplier on each compartment,
  `1 + G/(1 + exp((PsO2 − 55)/9))`, with G = 2 at full strength, normalised so total flow is
  conserved — so a normal lung shows no redistribution. The stimulus is the weighted average of
  alveolar and mixed venous PO2, `PAO2^0.62 × PvO2^0.38`.
- **PEEP** has four separate effects, which are teaching rules, not measurements. Closed lung
  reopens as `exp(−PEEP/8)`, scaled so that PEEP 5 with no recruitment leaves each patient at the
  shunt the literature reports for them; a recruitment manoeuvre leaves a quarter of what is closed,
  but only holds if PEEP is at least 5. Each patient has a recruitable share of their shunt
  (healthy 0.03 of 0.08, obesity 0.14 of 0.20, COPD 0.01 of 0.06, child 0.02 of 0.06); the rest is
  anatomical and never answers PEEP. Wasted ventilation grows by 0.015 of the lung per cmH2O above
  10. Cardiac output falls 1.5% per cmH2O above 5.
- **Time.** The model gives the steady state. The page then moves PaCO2 towards it with a time
  constant of 300 s rising and 150 s falling, and reads end-tidal CO2 off the *present* PaCO2 and
  the *present* alveolar dead space fraction. Oxygen uses 20 s, and the pulse oximeter a further
  12 s. This is why the capnograph falls within a breath of a clot while the blood gas takes
  minutes.

## How the model was calibrated, and against what

These are the checks that matter. Every figure in the right-hand column was read back out of the
built page, not out of a separate script, so it is what a learner sees.

| Check | Published | This model |
|---|---|---|
| Saturation at PO2 26.8 (P50) | 50% | 49.9% |
| Arterial CO2 content at 40 mmHg, pH 7.40 | about 48 mL/dL | 47.5 |
| Venous CO2 content at 46 mmHg, pH 7.37 | about 52 mL/dL | 51.8 |
| PaO2 on FiO2 1.0, no shunt | about 660 minus the A-a difference | 653 |
| PaO2 on FiO2 1.0, shunt 20% | iso-shunt lines, about 250 | 245 |
| PaO2 on FiO2 1.0, shunt 30% | under 100 | 93 |
| Alveolar dead space from shunt 30%, PaCO2 held at 40 | 0.071 (Niklason 2008) | 0.079 |
| The same at shunt 40% | 0.11 | 0.117 |
| The same at shunt 50% | 0.15 | 0.168 |
| The same at shunt 40% with cardiac output 3 L/min | 0.16 | 0.185 |
| Effect of FiO2 0.4 to 1.0 at shunt 30% | 0.071 to 0.079 | 0.074 to 0.079 |
| PaCO2 rise at shunt 50% with ventilation unchanged | 15 to 30% | 27% |
| Flow left in a collapsed lung with the reflex intact | about 20% | 23.8% |
| Shunt during one-lung ventilation, intravenous | 27% | 27.4% |
| The same with a volatile agent | 33% | 32.4% |
| PaO2 difference between the two | 27 mmHg | 59 mmHg |
| Arterial to end-tidal gap, healthy anaesthetised adult | about 0.5 kPa, 3.8 mmHg | 3.5 mmHg |
| Dead space fraction under anaesthesia | 0.36 to 0.37 | 0.39 |

The Niklason comparison is run with the V/Q scatter turned almost off (log SD 0.05), because that
paper's model is a two-compartment one. With this page's normal scatter the figures are about three
percentage points higher, which is the scatter's own contribution and is real.

## Numbers used on the page, with sources

- Physiological dead space 0.20 to 0.35 of the tidal volume; about 0.36 to 0.37 under anaesthesia.
  Airway dead space 2.2 mL/kg. Volumetric capnography review, Critical Care 2016 (PMC4918076).
- Bohr 1891 used alveolar PCO2; Enghoff 1938 substituted arterial PCO2, which brings the shunt into
  the number. Enghoff exceeded Bohr by 31 ± 18% after cardiac surgery and 52 ± 15% in ARDS
  (PMC4857382).
- Arterial to end-tidal difference about 0.5 kPa in healthy anaesthetised adults, range 0 to 1.5 kPa
  (Nunn and Hill 1960, cited second-hand in the Critical Care review).
- Awake shunt 0.3 ± 0.7% of cardiac output; after induction on 100% oxygen it rises from 2.6 (5.2)%
  to 9.8 (5.7)%, and correlates with CT atelectasis at r = 0.91 (PMC9869183).
- Iso-shunt: a shunt under 15 to 20% is correctable with oxygen; above 20% the gains shrink; at 30%
  FiO2 1.0 still gives a PaO2 under 100 mmHg (PMC8579502, PMC9796039). The lines come from Benatar,
  Hewlett and Nunn, BJA 1973;45:711, who assumed an arterial-venous content difference of 5 mL/100 mL;
  Petros, Doré and Nunn 1994 found that estimate unreliable below FiO2 0.35.
- Niklason 2008, Critical Care (PMC2447607): alveolar dead space created by shunt; VdAS/VtA 0.15 at
  Qs/Qt 0.5 under basal conditions, 0.11 at Qs/Qt 0.4 with cardiac output 5 L/min and 0.16 at 3 L/min;
  PaCO2 rises 15 to 30% at a 50% shunt if ventilation is not increased.
- Hypoxic pulmonary vasoconstriction: threshold PsO2 83 ± 5 mmHg, half-maximal at 55 ± 4, maximal at
  19 ± 3 for exposures up to 10 minutes; maximum response about a 198 ± 52% rise in resistance;
  first phase within seconds, peak 5 to 20 minutes, a second phase from 40 minutes plateauing at
  2 hours; flow diversion falls as the hypoxic region grows (67% from one lobe, 22% from a lung and
  a lobe, in dogs); strongest around V/Q 0.4 and weaker in frank atelectasis; veins contribute about
  20% of the resistance rise (PMC8579502, PMC9469196, PMC137269).
- One-lung ventilation: hypoxaemia below SpO2 90% in about 5% of cases; PaO2 falls 30 to 50% when it
  starts; the reflex cuts flow to the non-ventilated lung by 40 to 50%, leaving it about 20% of the
  cardiac output; supine split 55% right and 45% left; PVR is lowest at FRC; PEEP above 8 to 10 and
  airway pressure above 25 cmH2O divert flow and depress output; rescue order FiO2 1.0, recheck the
  tube, support the output, recruit, PEEP, CPAP 1 to 5 cmH2O to the other lung, then clamp the
  pulmonary artery; tidal volume 4 to 5 mL/kg predicted weight at 15 to 20 breaths a minute
  (PMC10435364, PMC7808029).
- Volatile agents against intravenous during one-lung ventilation: shunt 33% against 27%, PaO2
  27 mmHg lower, meta-analysis of 23 randomised trials (PMC8579502). Thoracic epidural and
  intravenous agents preserve the reflex and reduce shunt by 20 to 40%. Almitrine was abandoned for
  lactic acidosis, pulmonary hypertension and liver dysfunction. Sildenafil worsens shunt.
- Pulmonary embolism: alveolar dead space fraction under 20% with a negative D-dimer raises
  sensitivity for exclusion to 98.4% (Kline 2001); capnography alone has 80% sensitivity and 49%
  specificity across 14 studies and 2,291 patients; AVDSf = (PaCO2 − ETCO2)/PaCO2 (PMC8744424,
  LITFL). In 146 reported intraoperative embolisms, mortality was 51.4% overall, 30.2% where
  capnography raised the alarm against 72.2% where only the vital signs did, P below 0.0001; right
  ventricular dilatation, wall-motion abnormality and tricuspid regurgitation predicted death, but
  seeing the thrombus did not (PMC4195963). A case report records SpO2 100 to 66%, airway pressure
  22 to 33 cmH2O and PETCO2 34 to 22 mmHg while the PaCO2 rose to 66.9 (PMC5446758).
- Shibutani 1994: the percentage fall in PETCO2 tracks the percentage fall in cardiac output with a
  slope of 0.33, r² = 0.82, in 24 patients and 33 paired measurements.
- Apparatus dead space in children (Kwon 2012, PMC3366307): 20 children aged 1 to 96 months; removing
  a 22 mL filter dropped the PaCO2 from 46.1 ± 6.9 to 37.9 ± 4.3 mmHg, P below 0.001, and the pH rose
  from 7.32 to 7.37; the predicted rise is about 5 mmHg at 18 kg, 10 at 11 kg and 20 at 3.5 kg, and
  above 25 kg it hardly shows. A 4 month old of 8.2 kg with a 12 mL filter reached PIP 46 cmH2O,
  ETCO2 74 mmHg, SpO2 87% and pH 7.195; both numbers were normal within minutes of removing it
  (PMC6393002). Five paediatric filters averaged about 12 mL.
- Endobronchial intubation: about 4% of reported anaesthesia incidents, a third of them during
  positioning; first-year residents missed it by auscultation in 55% of cases; tube depth was 88%
  sensitive against 65% for auscultation and 43% for chest movement, and all three together found
  every case; neck flexion moves the tip about 0.5 cm towards the carina in children.
- PEEP: Suter 1975 defined the best PEEP as the one with the best compliance, the lowest Enghoff dead
  space and the highest oxygen transport. Maisch 2008 found 10 cmH2O optimal in 20 anaesthetised
  patients with healthy lungs, by compliance and dead space fraction together, and noted that neither
  PaO2 nor FRC can detect overdistension. In dogs, PEEP 15 cmH2O raised dead space and PaCO2 mainly
  by compressing alveolar capillaries rather than by lowering cardiac output (PubMed 2451091).
- Dead space fraction in ARDS is an independent risk factor for death (Nuckton 2002, NEJM 346:1281);
  a later secondary analysis gives an odds ratio of 1.36 per 0.05.

## What the model cannot show

- Airway resistance, auto-PEEP, flow or pressure waveforms, or anything that happens within a breath.
  There is no capnogram shape on this page: the model gives one alveolar value, not a phase III slope.
- A patient breathing for themselves, or any response of their own to a rising PaCO2.
- Diffusion limitation. Every compartment is assumed to equilibrate fully.
- Anything over hours: no renal compensation, no second phase of hypoxic vasoconstriction, no
  atelectasis forming while the case goes on, no lung injury.
- The heart never slows or stops, and the cardiac output only changes where a fault or PEEP changes
  it. A real patient at the numbers this page can reach would be in danger.
- Regional differences by gravity are not modelled directly; collapse is placed at the back and the
  base in the picture, but the model has no zones.
- Nitrous oxide, carbon monoxide, methaemoglobin, and anything that changes the shape of the
  dissociation curve beyond pH and PCO2.

## Not confirmed

- **The hypoxic vasoconstriction stimulus equation.** Both reviews print it as
  `PsO2 = PAO2^0.62 + PmvO2^0.38`, which read literally gives about 21.5 for a normal lung — not a
  tension at all. In words both describe a weighted average, 0.62 alveolar and 0.38 mixed venous, so
  this page uses the product `PAO2^0.62 × PmvO2^0.38`, which gives 70.7 mmHg for PAO2 100 and PvO2 40.
  The original Marshall paper was not read. If a consultant or a second reviewer can check it, this
  is the first thing to check.
- **Benatar, Hewlett and Nunn 1973** and **Petros, Doré and Nunn 1994** were read only as abstracts
  and search results. The journal returned 403 for the full text. The iso-shunt figures on this page
  were taken from reviews that reproduce them, and from this page's own model, not from the originals.
- **Nunn and Hill 1960** for the arterial to end-tidal difference under anaesthesia is cited
  second-hand from the Critical Care review.
- **Nuckton 2002**: the abstract was not read in full; the odds ratio comes from a later analysis and
  a review.
- **The child with the filter.** The model predicts a rise of about 15 mmHg in a 10 kg child, where
  the published regression gives about 11 and the measured mean across all weights was 8.2. Two
  reasons are likely and neither is proved here: the measurements were taken at 15 minutes, before
  the body's carbon dioxide store had filled, and a filter's internal volume is not all true dead
  space. The page shows the model's own number and the published figures side by side in the results
  tab. A consultant should decide which to teach.
- **The PEEP rules** (recruitment, overdistension, the fall in cardiac output) are teaching choices
  fitted to the direction and rough size of published effects, not to any single dataset.
- The model gives a much larger PaO2 difference between volatile and intravenous one-lung
  anaesthesia than the meta-analysis found: 59 mmHg against 27, for the shunt figures the
  meta-analysis itself reports (27% and 33%). The shunts match; the oxygen tensions do not. The
  iso-shunt curve is very steep in that region, so a small difference in where a study's patients sat
  on it changes the gap a lot. Treat the direction as taught and the size as this model's own.

## The charts on the page

Two, both to the left of the controls.

1. **Carbon dioxide against time**, over ten minutes from the last change. The red line is PaCO2,
   the blue line is end-tidal CO2, and the dashed line between them at the current moment is the
   alveolar dead space. This is the chart that teaches the separation.
2. **Oxygen in the blood against the oxygen you give**, the iso-shunt picture. Thin lines for shunt
   0, 10, 20, 30 and 50%, a thick line for this patient, and a dot where they are now. Every line is
   computed by this page's own model at the patient's own haemoglobin and cardiac output, so the dot
   always sits on the thick line.

## How to teach it

Start on the Watch tab and let it run to the end: it builds the whole contrast in eight scenes.
Then set a clot on the Your turn tab and make the learner predict both numbers before letting the
clock run; almost everyone gets the end-tidal direction wrong the first time. Then give them the
obese patient with no PEEP and let them try to fix it with oxygen alone, and watch them discover the
iso-shunt curve for themselves. Case 2 and case 4 are the two to argue about: both have a high
PaCO2, and only the gap tells them apart.
