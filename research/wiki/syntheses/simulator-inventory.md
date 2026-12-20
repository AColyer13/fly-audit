# Simulator inventory

What each published system models. The FlyWire and Shiu neuron counts were reread on 2026-11-06. The other rows are still the legacy ledger. `research/raw/` has no PDFs.

| System | Page | What the legacy ledger says it models | Validated against, as logged | Commercial QA customer |
| --- | --- | --- | --- | --- |
| FlyWire wiring diagram | [[dorkenwald-2024-flywire]] | Version 783, read from PMC: 139,255 neurons; 54.5 million synapses between them; abstract rounds that to 5 × 10^7. Earlier v630 print: 127,978 neurons and 53 million synapses | Postsynapse attachment 44.7% (F006). The paper does not run the simulation it says the connectome enables (F005) | None in F032 |
| Hemibrain | [[scheffer-2020-hemibrain]] | Part of one female central brain. Introduction: around 25,000 neurons and about 20 million chemical synapses. Figure 1: 21,734 uncropped, 4,456 large cropped, 71,710 small cropped | Not a behavior simulator; gap junctions excluded (F011). 9.5 million T-bars and 64 million PSDs are not the 20 million synapses | None in F032 |
| Shiu spiking model | [[shiu-2024-brain-model]] | Methods: all 127,400 proofread neurons from FlyWire materialization v630. Lin prints 127,978 neurons for that snapshot | Supplementary Table 10: 150 of 164 correct (0.9146341463414634); 49 of 58 when Figure 2A is excluded (0.8448275862068966). Prose rounds those to 91% and 84% (F015). Supplementary Table 11A: 30% lower weight, 139 of 164 correct (0.8475609756097561) | None in F032 |
| NeuroMechFly | [[lobato-rios-2022-neuromechfly]] | Preprint v3: 65 segments; 7 DoFs and 11 hinges per leg; 42 angles; one adult female; length 2.8 mm; mass 1 mg | CTr roll reduced pose error on n=2,400 samples from 4 s of video (F020). Replay has no muscles or neurons (F021). p-value cells unread | None in F032 |
| NeuroMechFly v2 | [[wang-chen-2024-neuromechfly-v2]] | 28 Sep 2024 preprint: prior body on MuJoCo, 721 bins per eye, odor sensors, ascending feedback, adhesion at 40 mN in the wall example | Plume task: 9 of 100 trials within 15 mm, using an imported algorithm (F024). Flight, egg laying, and feeding not implemented (F025) | None in F032 |
| Vaxenburg MuJoCo body | [[vaxenburg-2025-whole-body-model]] | Open Nature HTML: 67 parts; 66 joints; 102 DoFs. Supplementary Table 2: 78 default actuators (6 wing torques, 64 position or coupled, 8 adhesion). Masses from 52 females, 0.983 mg | Walking test 3,200: 0.4 cm and 4°. Flight test 56: 0.25 mm and under 5°, imitating D. hydei. Walking policy width 59; flight policy width 12 | None in F032 |
| OpenWorm | [[szigeti-2014-openworm]] | 302 C. elegans neurons in NeuroML; preliminary 95 body-wall muscles. Varshney's analyzed graph is 279 somatic neurons | No realistic active conductances yet (F031) | None named in the 2014 paper (F032) |

[[theflybrain-vendor]] is not in this table. F033 dropped it.

A business cannot yet point any row at human product acceptance. See [[human-liking-premise]].
