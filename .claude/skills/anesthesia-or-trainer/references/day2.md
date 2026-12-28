# Day 2: gas supply and vaporisers

Goal: know what a cylinder gauge can and cannot tell you, and what a vaporiser really delivers.

## Gas supply

- O2 stays a compressed gas, so pressure follows contents. E size: about 680 L at 137 bar. Litres left = 680 x pressure / 137. Plan to keep a reserve. An O2-driven ventilator uses far more.
- N2O is a liquid with vapour above it. The gauge stays steady until the liquid is gone. Weigh the cylinder. Sources quote 44 to 51 bar for a full one.
- Pipeline is about 4 bar in the UK and Europe. The regulated cylinder pressure is lower, so the pipeline wins if both are open.
- Pin index: O2 2 and 5, N2O 3 and 5, air 1 and 5. Wall hoses use gas-specific probes and threads.
- The O2 failure alarm senses pressure and the hypoxic guard links flows. Neither identifies the gas. Only the inspired O2 analyser does.

## Vaporisers

- Variable bypass: part of the gas passes through the chamber and leaves saturated, the rest bypasses it. Each vaporiser is calibrated for one agent.
- SVP at 20 C in mmHg, and MAC in O2 at age 30 to 60: sevoflurane 157 and 1.8%, isoflurane 238 and 1.17%, desflurane 669 and 6.6%.
- Colours: sevoflurane yellow, isoflurane purple, desflurane blue.
- Wrong agent: isoflurane in a sevoflurane vaporiser gives too much, the reverse gives too little. Calculated from vapour pressure as SVP/(760-SVP): a 2% dial gives about 3.5% isoflurane, near 3 MAC. This is an estimate, not a published measurement.
- Tipped vaporiser: liquid may enter the bypass and give a very high output. Take it out of service and follow the manufacturer.
- Desflurane is heated to 39 C at about 2 atmospheres. At altitude its percentage is constant and partial pressure falls: setting = sea level setting x 760 / ambient mmHg. Variable bypass types keep partial pressure about constant.
- Agent reads zero and the patient is light: deepen with an IV drug first, then check level, seating, filler cap and leaks.

## Sources

- NHS (Liverpool Heart and Chest) medical gases resource. https://www.lhch.nhs.uk/resources/download/lhch-64ba54f8d0d488.33507682
- OpenAnesthesia: cylinder contents, inhaled anesthetics in clinical use, vapor pressure. https://www.openanesthesia.org/
- LITFL Part One: vaporisers. https://partone.litfl.com/vaporisers.html
- University of Detroit Mercy: vaporizers, fail-safe and hypoxic guard. https://healthprofessions.udmercy.edu/academics/na/agm/05.htm
- University of Florida Virtual Anesthesia Machine. https://vam.anest.ufl.edu/algorithms.html

Checked on 2026-12-25 through search excerpts, not full text. Tipping and colour codes came partly from informal teaching sources. Read a textbook and the device manual before relying on details.

## Day 2 web page

A hosted copy that opens only for its owner: https://claude.ai/artifact/ViSk9nJq8CaDGJL9sj6Ur9 (slug `e8893e0a-742f-4ad5-86ce-3d4a8d234716`). Its database collection `errors` holds misses, stage and due for cases `c1` to `c6`: N2O gauge, cylinder time, wrong gas, tipped vaporiser, wrong agent, no agent delivered.
