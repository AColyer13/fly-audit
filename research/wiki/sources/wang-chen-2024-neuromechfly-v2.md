# Wang-Chen et al. 2024, NeuroMechFly v2

- Wiki audit: reopened 2026-11-06, 2026-11-12, and 2026-11-13. The Nature Methods results HTML is still a subscription preview. The author PDF of the same DOI was read on 2026-11-13. The publisher's supplementary PDF was read on 2026-11-12. The earlier full-text read is bioRxiv version 4, posted 28 September 2024.
- Legacy ledger: [[legacy-claim-inventory]] F022–F025, all legacy `kept`.
- Raw: missing from `research/raw/`. Preprint read: https://www.biorxiv.org/content/10.1101/2023.09.18.556649v4.full. Published page, abstract and captions: https://www.nature.com/articles/s41592-024-02497-y. DOI: https://doi.org/10.1038/s41592-024-02497-y. Author PDF of that DOI: https://gizemozd.github.io/assets/pdf/2024_neuromechflyv2.pdf. Supplementary PDF: https://media.springernature.com/original/springer-static/esm/art%3A10.1038%2Fs41592-024-02497-y/MediaObjects/41592_2024_2497_MOESM1_ESM.pdf.

## Citation

Sibo Wang-Chen, Victor Alfred Stimpfling, Thomas Ka Chung Lam, Pembe Gizem Özdil, Louise Genoud, Femke Hurtak, and Pavan Ramdya. NeuroMechFly v2: simulating embodied sensorimotor control in adult Drosophila. Nature Methods. Published 12 November 2024. The matching preprint is bioRxiv doi:10.1101/2023.09.18.556649, version 4, posted 28 September 2024.

## Core thesis

v2 adds vision, odor sensors, ascending feedback, and leg adhesion to the [[lobato-rios-2022-neuromechfly]] body, and moves the physics engine from PyBullet to MuJoCo. Flight, egg laying, and feeding are not implemented. See [[neuromechfly]].

## Verified Facts & Numbers

- **F022** — KEEP. Published abstract, 12 November 2024: v2 enables "vision, olfaction, ascending motor feedback and complex terrains that can be navigated using leg adhesion," then path integration, head stabilization, a reinforcement-learning multimodal task, "complex odor plume navigation, and fly–fly following using a connectome-constrained visual network." The same list is in the 28 September 2024 preprint introduction. Preprint section "Changes to the simulation framework": the package is FlyGym, the engine moves from PyBullet to MuJoCo, and adhesion is a MuJoCo actuator. Figure 2b uses an adhesion force of 40 mN. Adhesion is an added normal force, turned on in stance and off in swing, because the lift-off mechanism in Drosophila is not known.
- **F023** — KEEP from the preprint results, and the field of view is also on the published Extended Data Fig. 3 caption. Results: a fly eye has "∼700–750" ommatidia; each camera image is transformed "into 721 bins" on a hexagonal grid; combined azimuth 270° with "∼17° binocular overlap." Extended Data Fig. 3: each eye spans ∼144° horizontally, the eyes overlap by ∼17°, and the combined horizontal field is ∼270°. Methods: yellow-type and pale-type ommatidia are at a 7:3 ratio and are made sensitive to the simulator's green and blue channels. "this type of ommatidia is not implemented" for the dorsal rim area. Methods also say FlyGym and FlyVision both use a hexagonal grid with side length 16, which is the same lattice as the 721 bins.
- Published supplementary PDF, visual-inputs bullet — KEEP. "Light intensity readings from all 721 ommatidia on each eye, R 2×721×2." The same sentence: "70% of the ommatidia are yellow-type and 30% are pale-type." A later linear-layer line prints "2 × 2 × 721 = 2,884 inputs." The 721 is per eye. The note does not print 70% or 30% as a cell count. The 9-of-100 plume sentence is not in this PDF. The results HTML remains a subscription preview and still does not print 9 of 100.
- **F024** — KEEP in the published article as well as the preprint. Author PDF of doi:10.1038/s41592-024-02497-y, results section "Using more bio-realistic algorithms for sensorimotor control": "the fly successfully reached within 15 mm of the odor source (Fig. 6c and Supplementary Video 13) with a low (9 of 100 trials), albeit similar, success rate comparable to what was seen in real flies in a larger arena over a longer time period." The PDF header is that DOI, with received 18 September 2023, accepted 30 September 2024, and published online 12 November 2024. Fig. 6c caption: "Fly trajectories for nine successful trials when the odor source (dashed circle) was reached." The caption does not restate the 100. The algorithm is "a previously proposed Drosophila plume navigation algorithm," reference 51, not a new measurement. The published abstract names complex plume navigation and does not print 9 of 100. The preprint sentence was "9 out of 100 trials" at Figure 6c and Video 13.
- **Fly following** — KEEP as an embodied use of someone else's network. The preprint passes retinal images into "a recently constructed connectome-constrained model [31]" (FlyVision commit 056e4aa). It reads out T1–T5, Tm, and TmY activities for object detection, then drives a hybrid locomotor controller. Head stabilization was needed on rugged terrain and not on flat terrain (Figure 6h and Extended Data Fig. 7, 11 trials each). This paper does not rebuild the connectome.

## Contested Claims

The 9 October 2023 preprint of the same doi says olfactory chemotaxis is "simplified by the absence of complex plumes." That sentence is SUPERSEDED by the 28 September 2024 plume experiment. It is not a second measurement of the 9-of-100 rate.

## Disproven Ideas / Dead Ends

- **F025** — KEEP as a limit, not as a dropped error. Discussion: "behaviors like those involving the control of wings/halteres (e.g., flight), abdomen (e.g., egg-laying), and proboscis (e.g., feeding) are not yet implemented, they are supported within this framework." The body from v1 can represent those parts. These behaviors are not run.

Adversarial check on the 9-of-100 result: Fig. 5c is a different task. Its caption says "The trajectories of the fly in nine examples (eight successful; one failed)." That is the reinforcement-learning obstacle task, not the plume rate. The plume rate is the results sentence tied to Fig. 6c. The authors call the rate low, the real-fly comparison is qualitative and cites a larger arena and a longer time, and the controller is imported. It is not a human-preference score. Color channels are the renderer’s green and blue, not measured ultraviolet spectra. The dorsal-rim polarization ommatidia are absent.

## Next Open Hypothesis

The published article PDF now prints both 721 bins per eye, in the results section "Vision and olfaction enable sensory navigation," and the 9-of-100 plume rate. The Nature Methods HTML remains a subscription preview. The supplementary PDF prints 721 and does not print 9 of 100.
