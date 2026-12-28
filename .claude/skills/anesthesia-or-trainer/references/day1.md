# Day 1: my first day inside the operating room

Goal: recognise the machine, follow the gas, check it, and rescue the patient when it fails.

## 1. Recognise, following the gas

O2 pipeline (hose and probe), backup cylinder, pressure gauges, flowmeters, vaporiser, O2 flush, inspiratory valve and limb, Y-piece, expiratory limb and valve, reservoir bag, APL valve, bellows, soda lime, scavenging. Then suction and the self-inflating bag.

## 2. Monitoring

Continuous clinical observation by the anesthetist comes first. Core monitors: SpO2, ECG, NIBP, capnography, inspired oxygen, airway pressure, agent monitoring when a volatile is used, neuromuscular monitoring when a blocker is used, and temperature when indicated.

## 3. Checks

Paraphrased teaching list. The device manual and hospital checklist win.

1. Self-inflating bag present and working, with an independent oxygen source.
2. Power, battery and the manufacturer's self-test.
3. Gas: pipelines seated (tug test), pressures normal, cylinder checked then closed, hypoxic guard, oxygen analyser and O2 failure alarm.
4. Suction working and within reach.
5. Vaporisers seated, filled, filler port closed.
6. Breathing system: no leak or obstruction, valves move, soda lime fresh, APL works.
7. Ventilator, scavenging, monitors with alarm limits set.
8. Airway equipment with a backup plan, and drugs labelled.
9. Two-bag test after the individual checks: a test lung on the patient end, ventilate manually and check patency, valves and APL, then by ventilator. Repeat the breathing system check before each case.

## 4. Faults

Rule for every fault: patient first, call for help early. If you cannot fix it at once, ventilate with the self-inflating bag from an independent oxygen source and keep anesthesia going intravenously.

| Fault | Clue | Action |
|---|---|---|
| O2 pipeline loss | Pipeline pressure falls, O2 alarm | Open the backup cylinder fully, confirm FiO2, low fresh gas flow, manual ventilation if the ventilator is oxygen driven, call engineering |
| Pipeline crossover | FiO2 falls while pipeline pressure is normal | Disconnect the wall hose first, then open the cylinder. Opening it alone fails because pipeline pressure is higher than the regulated cylinder pressure |
| Disconnection | Flat capnogram, low pressure alarm | Trace from patient to machine and reconnect. Bag if not found at once. Flat EtCO2 can also be cardiac arrest: check the pulse |
| Exhausted soda lime | Capnogram baseline above zero | Raise fresh gas flow, change the absorbent |
| Kinked tube | High peak pressure, shark-fin or falling capnogram | Hand ventilate, check tube, pass a suction catheter, then think bronchospasm and pneumothorax |

## Sources

- Disconnect before opening the cylinder: OpenAnesthesia, https://www.openanesthesia.org/wall-oxygen-failure/
- AAGBI Safety Guideline: Checking Anaesthetic Equipment 2012. doi:10.1111/j.1365-2044.2012.07163.x. The Association lists it as under review.
- ASA Recommendations for Pre-Anesthesia Checkout Procedures, 2008. https://www.apsf.org/article/new-guidelines-available-for-pre-anesthesia-checkout/
- Association of Anaesthetists: Standards of monitoring during anaesthesia and recovery, 2021.
- University of Florida Virtual Anesthesia Machine, hypoxic pipeline discussion. https://vam.anest.ufl.edu/hypoxicpipediscussion2.html

These were checked on 2026-12-24 through search excerpts, not full text. Read the originals before relying on details.

## Day 1 web simulator

A hosted copy that opens only for its owner: https://claude.ai/artifact/NDGM49DcUbUSiFNR6PFpUX (slug `abc64b54-b59f-4cba-a48d-2dc6a657f008`). Its database collection `errors` holds the web notebook: question, lesson, misses, stage, due. Read it with the artifact database tools before planning a review. Document ids starting `p-` are machine parts, `f1` to `f5` are the faults in the table above.
