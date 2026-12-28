# Day 5: ECG, NIBP and arterial line

Goal: compare the ECG with the pulse waves before acting, and know when a pressure reading is false.

## ECG

- Three questions: how fast, how regular, is there a pulse with every beat?
- ECG normal, arterial and finger waves flat, CO2 falling: pulseless electrical activity. Feel a central pulse, start CPR. Adrenaline as soon as possible in a non-shockable rhythm, after three shocks in a shockable one.
- ECG chaotic but pulse waves normal: artefact, often diathermy. Do not shock. Rarely, diathermy causes real VF.
- Bradycardia at the start of insufflation: stop the gas, deflate, then atropine (UK: 500 micrograms IV per dose).
- Ischaemia found by each lead in a 1988 study of 105 patients: II 33%, V4 61%, V5 75%, II + V5 80%, V4 + V5 90%.
- High potassium: tall T, wide QRS, lost P. IV calcium does not lower potassium. The UK guideline downgraded the evidence for calcium in July 2026.

## NIBP

- The largest oscillation marks the mean pressure. Small cuff reads high, large cuff reads low. Bladder width about 40% of arm circumference.
- At least every 5 minutes (ASA). A European consensus advises every 3 minutes under general anesthesia. Less reliable in atrial fibrillation, movement and severe hypotension.

## Arterial line

- Level at the fourth intercostal space, mid-axillary line. Each 10 cm of height error is about 7.4 mmHg (one source rounds to 8). Transducer low reads high.
- Overdamped: low systolic, high diastolic. Underdamped: high systolic, low diastolic. The mean is nearly unchanged in both.
- Pulse pressure variation: mean threshold 11.5% in a meta-analysis of 40 studies. Needs full ventilation, tidal volume above 7 ml/kg, sinus rhythm and a closed chest.
- Arrest in a monitored patient under anesthesia (NAP7, UK): small first adrenaline dose, 50 micrograms IV in adults, then 1 mg doses if the heart has not restarted after about 4 minutes of CPR.

## Sources

- Association of Anaesthetists monitoring standards 2021. https://discovery.dundee.ac.uk/ws/files/58767375/anae.15501.pdf
- Resuscitation Council UK, adult ALS 2025. https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-advanced-life-support-guidelines
- UK military guideline, bradyarrhythmia. https://cgo.mod.uk/clinical-guidelines-for-operations/resuscitation-guidelines/bradyarrhythmia/
- LITFL, arterial line. https://litfl.com/arterial-line-and-pressure-transducer/
- University of Maryland, transducer level. https://www.medschool.umaryland.edu/em/cme/umem-educational-pearls/?id=4720
- Damping. https://derangedphysiology.com/main/cicm-primary-exam/cardiovascular-system/Chapter-734/resonance-damping-and-frequency-response and https://rebelem.com/damping-and-arterial-lines/
- Pulse pressure variation. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10702003/ and https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4372274/
- Cuff size, AAFP. https://www.aafp.org/pubs/afp/afp-community-blog/entry/for-accurate-blood-pressure-measurement-cuff-size-matters.html
- Gaps in cuff readings, AHRQ. https://psnet.ahrq.gov/web-mm/no-bp-during-nibp
- Ischaemia by lead, 1988. https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_miscellaneous_78385993
- ECG artefact, 2023. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10168523/
- VF from electrocautery. https://www.em-consulte.com/article/1186009/ventricular-fibrillation-caused-by-electrocautery-
- Bradycardia during insufflation. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7294365/
- UK Kidney Association, hyperkalaemia, July 2026. https://www.ukkidney.org/sites/default/files/documents/FINAL%20VERSION%20-%20UKKA%20CLINICAL%20PRACTICE%20GUIDELINE%20-%20MANAGEMENT%20OF%20HYPERKALAEMIA%20IN%20ADULTS%20-%20UPDATED%20JULY%202026_0.pdf
- NAP7, cardiac arrest during surgery. https://pubmed.ncbi.nlm.nih.gov/38733063/

Checked on 2026-12-26 through search excerpts, not full text. Standard teaching that was not looked up: CM5 electrode positions, causes and first treatment of atrial fibrillation and ST depression, insulin with glucose, synchronised shock for VT with a pulse, that low CO2 narrows brain arteries, and why the arterial notch appears. The live machine uses a simple formula for CO2 (150 ml dead space per breath) and example values for bleeding. The cuff error sizes are examples. Use the hospital protocol for doses.

## Day 5 web page

A hosted copy that opens only for its owner: https://claude.ai/artifact/EwSDvHf2rDj7FPtnKQcjVN (slug `70e0829e-06e0-4a3b-ad5c-e93c70bcee3d`). Its database collection `errors` holds misses, stage and due for cases `c1` to `c6`: pulseless electrical activity, diathermy noise, transducer height, insufflation bradycardia, ventricular fibrillation, overdamped line.
