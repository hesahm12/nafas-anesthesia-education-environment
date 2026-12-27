# Day 11: the oxygen cascade

Block: physiology and ventilation (Days 11 to 15). Page: `day11-simulator/index.html`.
Everything on the page is adult physiology at a steady state. The cases are fictional.

## The six steps the page teaches

| Step | Typical value, healthy adult at sea level | Where it comes from |
|---|---|---|
| Dry air outside | PO2 about 160 mmHg | 0.21 × 760 mmHg |
| In the windpipe (inspired, humidified) | about 150 mmHg | 0.21 × (760 − 47); water vapour takes 47 mmHg at 37 °C |
| In the alveolus | about 100 mmHg | PAO2 = PiO2 − PaCO2 / 0.8 (alveolar gas equation, R = 0.8) |
| In the artery | about 95 mmHg | alveolar value minus the shunt and the normal A–a difference |
| Mixed venous | about 40 mmHg, SvO2 70 to 75% | after the tissue takes about 25% of the oxygen delivered |
| In the mitochondria | about 1 to 5 mmHg | intramyocyte PO2 20 to 30 mmHg at rest, 2 to 5 mmHg at maximal exercise; mitochondria keep working down to about 0.5 to 4 mmHg |

## The equations the page uses

- **Alveolar gas equation**: PAO2 = FiO2 × (PB − 47) − PaCO2 / R, with R = 0.8.
- **Shunt**: Qs/Qt = (CcO2 − CaO2) / (CcO2 − CvO2), rearranged on the page as
  CcO2 − CaO2 = shunt × VO2 / ((1 − shunt) × 10 × CO).
- **Oxygen content**: CaO2 = 1.34 × Hb × SaO2 + 0.003 × PaO2 mL per 100 mL.
  (1.34 mL/g is the usual clinical figure; 0.0031 mL/dL/mmHg is the same dissolved term in other texts.)
- **Delivery**: DO2 = CaO2 × cardiac output × 10, about 1000 mL/min in a resting adult.
- **Extraction**: O2ER = VO2 / DO2, about 0.25 at rest.
- **Dissociation curve**: Severinghaus 1979, SO2 = 1 / (23400 / (PO2³ + 150 × PO2) + 1), for normal pH, temperature and 2,3-DPG. P50 is 26.8 mmHg; the Hill coefficient is about 2.7.
- **Air pressure with height**: PB = 760 × e^(−altitude / 7990 m).

## Numbers used on the page, with sources

- **Atelectasis under general anesthesia**: detected on CT in about 90% of patients; 20 to 25% of lung
  poorly aerated or collapsed. Anesthesiology review 2022, https://pmc.ncbi.nlm.nih.gov/articles/PMC9869183
- **FRC falls 15 to 20% at induction**, and 30 to 40% inspired oxygen is usually enough to correct the
  resulting hypoxaemia in healthy lungs. Lumb, BJA Education 2019, https://pmc.ncbi.nlm.nih.gov/articles/PMC7807960
- **Shunt under anesthesia is commonly 5 to 10% of the cardiac output.** Same 2022 review.
- **Capillary transit time** about 0.25 to 0.75 s at rest; equilibration takes roughly a third of it.
  https://pmc.ncbi.nlm.nih.gov/articles/PMC8315793
- **Extraction ratio**: whole body about 25% at rest, heart about 60%, kidney under 15%; the critical
  value for the whole body is about 70%, after which consumption follows delivery and lactate rises.
  LITFL, https://litfl.com/oxygen-extraction-ratio/ (a teaching summary, not a study).
- **Mitochondrial PO2**: intramyocyte 20 to 30 mmHg at rest, 2 to 5 mmHg at maximal exercise; critical
  mitochondrial PO2 about 0.5 to 4 mmHg. https://pmc.ncbi.nlm.nih.gov/articles/PMC8890444
- **Anaemia with a normal saturation**: halving haemoglobin halves content with an unchanged curve.
  Collins 2015, https://pmc.ncbi.nlm.nih.gov/articles/PMC4666443
- **Healthy volunteers at Hb 5 g/dL**: 32 resting healthy adults, isovolaemic haemodilution to 5 g/dL
  with no sign of inadequate oxygen delivery; a separate 2000 study found worse memory at 5 g/dL but not
  at 6. Weiskopf, JAMA 1998, https://pubmed.ncbi.nlm.nih.gov/9438742/ — read as abstract and summaries
  only. **This is not a transfusion threshold for a sick patient.**
- **Everest**: four climbers at 8,400 m breathing air had a mean PaO2 of 24.6 mmHg (3.3 kPa, range 2.5
  to 3.9) with a mean alveolar-to-arterial difference of 5.4 mmHg. Grocott, NEJM 2009,
  https://pubmed.ncbi.nlm.nih.gov/19129527/ — read as abstract and summaries only.
  Barometric pressure at the summit is about 253 mmHg, giving an inspired PO2 of about 43 mmHg (West).
- **Histotoxic hypoxia (cyanide)**: oxygen arrives and is not used, so venous saturation is high while
  lactate rises; lactate above 10 mmol/L after smoke inhalation supports the diagnosis. Treatment follows
  local protocol. LITFL, https://litfl.com/cyanide-poisoning-ccc/
- **Carbon monoxide**: a standard pulse oximeter reads falsely high. Collins 2015 (above).

## What the model cannot show

- A steady state only. It does not move in time, so it cannot show preoxygenation, apnoea or the speed
  of desaturation (that is Day 5 and Day 9 work).
- Diffusion is assumed complete, so diffusion-limited disease is out of reach.
- One shunt compartment, no V/Q scatter, so it cannot show why extra oxygen helps low V/Q but not shunt
  beyond saying so in words.
- The dissociation curve is fixed: no shift for pH, temperature, 2,3-DPG, carbon monoxide or
  methaemoglobin. The page says so under the controls.
- VO2 is set by the learner rather than following delivery, except that blocked cells drop it to 70 mL/min.
  The 70 mL/min figure is a teaching choice, not a measurement.
- The mitochondrial step on the chart is drawn as a range (1 to 5 mmHg), not calculated.

## Not confirmed

- The exact shape of the "critical oxygen delivery" knee in people. The page uses extraction above 70%
  as the point where lactate rises, which is the usual teaching figure, not a measured threshold for an
  individual patient.
- Whether 1.34 or 1.39 mL/g is right for Hüfner's constant; both are in print. The page uses 1.34.
- The dissolved term is written 0.003 mL/dL/mmHg on the page and 0.0031 in some texts.

## How to teach it

1. Start with the cascade chart, not the equation. Break one step and let the learner watch the rest fall.
2. Ask: "SpO2 is 100%. Name three patients whose cells are still starving." (anaemia, low output, blocked cells)
3. Shunt is the step extra oxygen cannot fix. Everything else gives way to oxygen, at least a little.
4. End with the four causes of tissue hypoxia: hypoxaemic, anaemic, stagnant, histotoxic.
