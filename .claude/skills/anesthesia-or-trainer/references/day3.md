# Day 3: breathing systems and CO2 absorption

Goal: follow gas around the circle, and use inspired CO2 to tell an absorber fault from a valve fault.

## Circle

- Order: inspiratory valve, inspiratory hose, Y-piece, patient, expiratory hose, expiratory valve, bag and APL, absorber. Dead space starts at the Y-piece.
- Normal capnogram baseline is zero, even at low flow.
- Finished absorbent: inspired CO2 rises and high fresh gas flow lowers it.
- Expiratory valve that does not close: inspired CO2 rises and high fresh gas flow barely helps.
- Inspiratory valve that does not close: the trace can look nearly normal. Watch the disc.

## Absorbent

- Mostly calcium hydroxide with roughly 13 to 19% water and a small amount of strong base. Colour can fade back at rest. Judge by inspired CO2 and local policy.
- Dry absorbent (gas left flowing, idle weekend) can make carbon monoxide, most with desflurane. Replace it before use. Turn gas off between cases. Pulse oximetry can look normal.

## Low flow

- Adult oxygen uptake is about 250 ml/min (3 to 5 ml/kg/min is quoted). Estimate at steady state with no leak: inspired O2 = (flow x fraction - 0.25) / (flow - 0.25). 1 L/min of 50% gives about 33%. This is a mass balance estimate, not a published table.

## Mapleson

- Starting flows: A breathing alone and D ventilated, about 70 ml/kg/min. A ventilated and D breathing alone, about 2.5 times minute ventilation. Sources disagree (2 to 3 times, or 150 ml/kg/min), so adjust to CO2.

## Sources

- Expiratory valve case report. https://pmc.ncbi.nlm.nih.gov/articles/PMC3590513
- University of Detroit Mercy: CO2 absorption. https://healthprofessions.udmercy.edu/academics/na/agm/07
- APSF: absorbent desiccation conference, 2005. https://www.apsf.org/article/carbon-dioxide-absorbent-desiccation-safety-conference-convened-by-apsf/
- APSF: technology and low flow. https://www.apsf.org/article/technology-and-low-flow-anesthesia-practice/
- WFSA: anaesthetic breathing systems. https://resources.wfsahq.org/wp-content/uploads/uia-24-2-Anaesthetic-Breathing-Systems.pdf

Checked on 2026-12-25 through search excerpts, not full text. The normal pulse oximeter reading with carbon monoxide, and the filter dead space point, are standard teaching that was not looked up. The CO2 numbers in the web page simulator are invented to show the pattern.

## Day 3 web page

A hosted copy that opens only for its owner: https://claude.ai/artifact/NGUJ4kR1UCVshXuzqKanH9 (slug `ac38e39a-087c-49ab-957d-0e25791ad784`). Its database collection `errors` holds misses, stage and due for cases `c1` to `c6`: purple absorber, valve fault, low flow oxygen, dry absorbent, child dead space, faded indicator.
