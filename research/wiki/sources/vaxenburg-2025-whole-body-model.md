# Vaxenburg et al. 2025, whole-body physics model

- Wiki audit: reopened 2026-11-06 from the open Nature HTML. Supplementary Tables 1 and 2 were read from the publisher SI PDF on 2026-11-16. The article body does not use the capitalized name FlyBody. The code-availability line does print the repository slug `flybody`.
- Legacy ledger: [[legacy-claim-inventory]] F026–F030, all legacy `kept`.
- Raw: missing from `research/raw/`. Remote primary: https://doi.org/10.1038/s41586-025-09029-4 and https://www.nature.com/articles/s41586-025-09029-4. PMC12310536.

## Citation

Roman Vaxenburg, Igor Siwanowicz, Josh Merel, and colleagues. Whole-body physics simulation of fruit fly locomotion. Nature. Open access. Published 23 April 2025. doi:10.1038/s41586-025-09029-4.

## Core thesis

One female Drosophila body in MuJoCo walks and flies under learned controllers. The actuators are not muscles, and the flight imitation clips are from Drosophila hydei. This is not [[neuromechfly]] and not a connectome. See [[neuromechanical-model]].

## Verified Facts & Numbers

- **F026** — KEEP. Results, body construction: confocal imaging of one adult female; "67 body components" simplified and linked "at 66 identified joint locations," "yielding 102 degrees of freedom." Methods: 9 body-axis segments, a 4-segment proboscis, 6 segments for antennae, wings and halteres, and 6 × 8 leg segments. Actuators: "torque actuators for the wings and position actuators for the remaining joints." The same paragraph: "we caution against interpreting the control signals sent to these actuators as biologically meaningful, because muscles do not function as pure position or torque actuators." Measured masses sum to 0.983 mg (head 0.15 mg, thorax 0.34 mg, abdomen 0.38 mg, each leg 0.0162 mg, each wing 0.008 mg). Body length 0.297 cm. Wing span 0.604 cm.
- **F026 masses** — KEEP. Methods, "MuJoCo model of body physics," open Nature HTML: the masses come from "52 female flies weighed in bulk in two batches of 22 and 30." The balance is a "Meter Toledo XS104" with "a readability of 0.1 mg and a linear deviation of 0.2 mg." Supplementary Table 1 of the SI PDF, page 12 of 24, caption "Empirical masses of the fly body parts. Averaged over 52 female flies," reprints head 0.15, thorax 0.34, abdomen 0.38, leg (each) 0.0162, wing (each) 0.008, and fly total 0.983 mg. Adding the printed parts gives 0.9832 mg. The table's total is that sum rounded to three decimals. SI: https://media.springernature.com/original/springer-static/esm/art%3A10.1038%2Fs41586-025-09029-4/MediaObjects/41586_2025_9029_MOESM1_ESM.pdf.
- **F026 actuators** — KEEP. Supplementary Table 2, same SI page 12. Default configuration, "# of actuators": torque at the wings 6; position at the neck 3, proboscis 5, antennae 6, and legs excluding tarsi 42; position coupled by a tendon at the tarsi 6 and the abdomen 2; adhesion at the leg tips 6 and the labrum 2; total 78. The caption says each actuator drives one degree of freedom except in the coupled category, where one actuator drives several degrees of freedom, and that a task may remove actuators. Those eight rows sum to 78.
- **F027** — KEEP. Walking results: test set of 3,200 trajectories, "median position error, 0.4 cm; median orientation error, 4°; Fig. 3b." Fig. 3 caption: the policy imitates "13,000 snippets (around 64 min)." The results paragraph says the whole walking dataset is "around 16,000 trajectories, 80 min," which is the training snippets plus that test set. At 4 cm s−1 an average of 3.1 legs were in stance, and at 1 cm s−1 an average of 3.9. Poses were regularized inverse kinematics from 150 fps top-view video of female flies, not a full 3D capture.
- **F028** — KEEP. Flight results: test set of 56 centre-of-mass trajectories, "median position error of 0.25 mm and a median orientation error of less than 5° (Fig. 2h)." Fig. 2 caption: training used "216 trajectories of freely flying Drosophila (around 43 s)." The results text says the source set had 272 trajectories (around 53 s) and the controller imitated the 216 training trajectories. Those clips are Drosophila hydei, not melanogaster. "Although D. hydei is larger than D. melanogaster, their body and wing kinematics are expected to be similar." Wing flapping is "around 200 Hz."
- **F029** — KEEP. Vision tasks, Fig. 4. Eyes are 32 × 32 cameras with a 150° field of view, "an inter-ommatidial angle of 4.6°." After the initial acceleration, the bumps task had "a median height error of 0.045 cm and a median speed error of 2.2 cm s−1." The trench task had "a median height error of 0.032 cm and a median speed error of 0.16 cm s−1."
- **F030** — KEEP. Walking results: commanded turns of 1–3 cm s−1 and a 1 cm radius shortened the stride on the turning side and lengthened it on the other side, "consistent with real fly behaviour." "However, unlike real flies, the model exhibited an asymmetric forelimb modulation, adjusting the front-leg stride length more during left turns than right turns."

## Contested Claims

None between two papers. Inside this article, the walking "13,000 snippets" and the flight "216 trajectories / around 43 s" are the training subsets. The larger "around 16,000" and "272 trajectories / around 53 s" counts include the held-out tests. They are not rival measurements.

The discussion's phrase "actuated through torques at the joints" is coarser than the methods sentence that assigns torque actuators only to the wings.

## Disproven Ideas / Dead Ends

No commercial QA customer is named. A walking or flight tracking error is not evidence that a person would like a product. The model does not include muscle actuation. The discussion says that step "will require substantial effort."

Adversarial check on the 0.4 cm / 4° walking result: the poses start from 2D key points, the controller was trained to imitate this dataset, and the same paper reports a left–right foreleg asymmetry that real flies do not show. The flight errors are imitation of a different species on this body.

Adversarial check on the 78-actuator total: Supplementary Table 11 gives the vision-guided flight policy 12 actions (head 3, wings 6, abdomen 2, wing-pattern frequency 1). Supplementary Table 9 gives the walking policy 59 actions (head 3, abdomen 2, legs 6 × 8, leg adhesion 6). The section 1.3 text says flight imitation disables the leg degrees of freedom and reduces the action dimension to 12. The 78 count is the default model in Table 2, not either trained policy. Code availability in the article HTML prints https://github.com/TuragaLab/flybody. That slug is not the capitalized name FlyBody.

## Next Open Hypothesis

Supplementary Tables 1 and 2 are now read. Later SI tables (sensors, task hyperparameters, fluid coefficients) were opened with them and were not the question. The pairwise reason the walking policy is asymmetric remains the authors' note that they did not constrain left and right adhesion.
