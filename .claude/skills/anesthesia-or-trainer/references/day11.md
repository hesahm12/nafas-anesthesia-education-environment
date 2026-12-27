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
| Inside a hard-working muscle cell | 2 to 5 mmHg (20 to 30 at rest) | measured in human muscle; shown on the chart, not calculated |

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

- **Atelectasis under general anesthesia**: found on CT in 90% of patients without cardiopulmonary disease,
  with up to 20 to 25% of lung collapsed or poorly aerated. Anesthesiology review 2022,
  https://pmc.ncbi.nlm.nih.gov/articles/PMC9869183 Lumb gives 75 to 90%.
- **FRC falls 15 to 20%** within seconds of induction. Overall shunt fraction (atelectasis plus low V/Q) is
  about 10%. Going to 30 to 40% oxygen corrects low V/Q and hypercapnia, not atelectasis. PEEP limits
  atelectasis; a recruitment manoeuvre of 30 to 40 cm H2O re-opens it. Lumb, BJA Education 2019, read in full,
  https://pmc.ncbi.nlm.nih.gov/articles/PMC7807960
- **Time in the lung capillary**: about 0.75 s at rest and about 0.25 s in heavy exercise; oxygen is level with
  the alveolus in the first third. StatPearls, search excerpt only, https://www.statpearls.com/point-of-care/26710
- **Extraction ratio**: whole body 25% at rest, heart above 60%, kidney below 15%; the ceiling is believed to be
  about 70%, after which lactate rises. LITFL teaching summary, https://litfl.com/oxygen-extraction-ratio/
- **Oxygen inside human muscle cells**: 20 to 30 mmHg at rest, 2 to 5 mmHg in heavy exercise. The critical value
  quoted there from Chance 1978 is 0.1 to 0.5 mmHg. Review 2021, https://pmc.ncbi.nlm.nih.gov/articles/PMC8890444
- **Anaemia**: halving haemoglobin halves content with little or no change in saturation or PaO2.
  Collins 2015, https://pmc.ncbi.nlm.nih.gov/articles/PMC4666443
- **Haemoglobin 5 g/dL**: 32 conscious healthy resting people (11 before surgery, 21 volunteers), blood volume
  kept normal, no evidence of inadequate delivery. Weiskopf 1998, https://pubmed.ncbi.nlm.nih.gov/9438742/
  In 9 volunteers memory was worse at 5 g/dL but not at 6. Weiskopf 2000,
  https://pubmed.ncbi.nlm.nih.gov/10839915/ Abstracts only. **Not a transfusion threshold for a sick patient.**
- **Everest**: at 8,400 m, four samples had a mean PaO2 of 24.6 mmHg and a mean alveolar-arterial difference of
  5.4 mmHg; mean PaCO2 was 13.3 mmHg. Grocott 2009, abstract only, https://pubmed.ncbi.nlm.nih.gov/19129527/
  Summit values from West: pressure 253, inspired PO2 43, alveolar PO2 35, alveolar PCO2 7.5 mmHg (excerpts).
  The page's model gives an alveolar PO2 of 33 there.
- **Cyanide**: high venous saturation on oxygen with raised lactate; above 10 mmol/L supports it. Smoke
  inhalation is a cause, and carbon monoxide may be present too. LITFL, https://litfl.com/cyanide-poisoning-ccc/
- **Carbon monoxide**: most pulse oximeters read it as normal saturation. Collins 2015 (above).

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
- The last bar on the chart is a measured range (2 to 5 mmHg), not calculated.
- It has no hypoxic pulmonary vasoconstriction and holds cardiac output still, so 100% oxygen with a 25% shunt
  gives a PaO2 of about 150 mmHg. A real patient can differ a lot.

## Not confirmed

- Only Lumb 2019 was read from start to end. The other papers were searched for the facts above.
- The exact shape of the "critical oxygen delivery" knee in people. The page uses extraction above 70%
  as the point where lactate rises, which is the usual teaching figure, not a measured threshold for an
  individual patient.
- Whether 1.34 or 1.39 mL/g is right for Hüfner's constant; both are in print. The page uses 1.34.
- The dissolved term is written 0.003 mL/dL/mmHg on the page and 0.0031 in some texts.

## How to teach it

1. Start with the cascade chart, not the equation. Break one step and let the learner watch the rest fall.
2. Ask: "SpO2 is 100%. Name three patients whose cells are still starving." (anaemia, low output, blocked cells)
3. On 100% oxygen a shunt patient can show a normal SpO2. The clue is the gap between alveolar and arterial PO2.
4. End with the four causes of tissue hypoxia: hypoxaemic, anaemic, stagnant, histotoxic.
