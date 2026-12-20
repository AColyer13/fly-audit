# Lobato-Rios et al. 2022, NeuroMechFly

- Wiki audit: reopened 2026-11-06 from the preprint, and on 2026-11-15 from the author PDF of the Nature Methods article and its supplementary tables. The journal HTML remains a subscription preview.
- Legacy ledger: [[legacy-claim-inventory]] F018–F021, all legacy `kept`.
- Raw: missing from `research/raw/`. Preprint read: https://www.biorxiv.org/content/10.1101/2021.04.17.440214v3.full. Published page: https://www.nature.com/articles/s41592-022-01466-7. DOI: https://doi.org/10.1038/s41592-022-01466-7. Author PDF of that DOI: https://gizemozd.github.io/assets/pdf/2022_nmeth_neuromechfly.pdf. Supplementary tables: https://media.springernature.com/original/springer-static/esm/art%3A10.1038%2Fs41592-022-01466-7/MediaObjects/41592_2022_1466_MOESM1_ESM.pdf.

## Citation

Victor Lobato-Rios, Pembe Gizem Özdil, Shravan Tata Ramalingasetty, Jonathan Arreguit, Auke Jan Ijspeert, and Pavan Ramdya. NeuroMechFly, a neuromechanical model of adult Drosophila melanogaster. Nature Methods. Published 11 May 2022. The preprint of the same title was posted 11 November 2021 as bioRxiv version 3.

## Core thesis

NeuroMechFly is one adult female body in a physics engine. Kinematic replay uses the exoskeleton without muscles or neurons. A separate optimization adds coupled oscillators and spring-damper muscles. See [[neuromechfly]] and [[neuromechanical-model]].

## Verified Facts & Numbers

- **F018** — KEEP in the published article PDF as well as the preprint. Results: "We separated the body into 65 segments (Fig. 2e and Supplementary Table 1)." Methods: "We obtained 65 body segments (Supplementary Table 1)." The same methods paragraph then says each wing "was separated into an individual segment" and "The body model was separated into 63 segments as described below." The paper does not print 63 + 2. The PDF header is doi:10.1038/s41592-022-01466-7, received 17 May 2021, accepted 23 March 2022. Its publication line is the placeholder "Published: xx xx xxxx." The journal HTML date 11 May 2022 remains the date already read from that page.
- Supplementary Table 1, "Model body parts and degrees-of-freedom between each segment and its parent" — KEEP. Abdomen: A1A2, A3, A4, A5, A6, each 1 degree of freedom. Head capsule 3; eyes (×2) 0; antennae (×2) 1; rostrum 1; haustellum 1. Each leg: coxa (×6) 3, trochanter-femur (×6) 2, tibia (×6) 1, and tarsus1 through tarsus5-claw (×6) 1 each. Thorax: halteres (×2) 3, wings (×2) 3, thorax 0. Counting each (×N) as N segments gives 5 + 7 + 48 + 5 = 65. The leg degree-of-freedom column sums to 3 + 2 + 1 + 5 = 11 per leg. That is the hinge count in Extended Data Fig. 2, "Each leg is composed of 11 hinge joints," not the seven kinematic-replay degrees of freedom.
- **F019** — KEEP. Preprint methods: "We obtained 42 angles in total, seven per leg." Results, section 2.2: "accurate kinematic replay of Drosophila leg movements requires seven DoFs per leg: the previously reported six DoFs as well as a roll DoF near the CTr joint." The same preprint figure caption, and the published Extended Data Fig. 2 caption, both say: "Each leg is composed of 11 hinge joints. Joints with more than one DoF were modeled as a union of multiple hinge joints." Thorax-coxa joints with three DoFs are three hinges stacked on yaw, pitch, and roll.
- **F020** — KEEP for the authors' comparison, not for a single printed MAE. The published results say accurate replay "requires seven DoFs per leg: the previously reported six DoFs as well as a roll DoF near the CTr joint." Fig. 3 caption: body-length-normalized MAE, "n = 2,400 samples" across all six legs from 4 s of 100 Hz video. "Violin plots indicate the median" and do not print that median as a number. The same caption points the P-value matrices to Supplementary Tables 2 and 3. Those tables, in the publisher PDF, are Holm-corrected Conover tests. The caption says numbers in bold, except the identity, "indicate that the p-value > 0.001 (i.e., no statistical difference)." Walking, Base versus Base and CTr roll, is printed 0.00. Grooming, the same comparison, is printed 0.00. Walking, Base versus Base and TiTa roll, is printed 9.95e-01. Grooming, that comparison, is printed 1.00. Walking, Base versus Base and CTr yaw, is printed 7.08e-184.
- **F021** — KEEP. Section 2.3 closing sentence: "NeuroMechFly’s biomechanical exoskeleton−without muscle or neuron models−can be used to replay real 3D poses to estimate otherwise inaccessible physical quantities like joint torques, collisions, and reaction forces." Section 2.4 is a separate experiment: a coupled-oscillator network and Ekeberg-type "spring-and-damper" muscles optimized for forward distance and static stability. The preprint calls the oscillator outputs CPG activity, not recorded neurons. Replay is in PyBullet.

## Contested Claims

None between two papers. The May 2021 preprint wording "significantly and markedly" is an earlier draft. Version 3, the text read here, says "significantly and uniquely," which is the legacy sentence.

## Disproven Ideas / Dead Ends

This paper is not a whole-brain connectome simulation and names no commercial QA customer. The four modules in the abstract include muscle models and neural-network controllers, but those are not inside the kinematic-replay experiments.

Adversarial check on the CTr result: n = 2,400 is 4 seconds × 100 Hz × 6 legs from one representative clip per behavior, not 2,400 animals. The median MAE is plotted, not printed as one number. Supplementary Table 2 also prints Base versus Base and CTr yaw as 7.08e-184, so CTr roll is not the only addition that differs from Base. The printed 0.00 is the table's rounding, not a measured exact zero. "Most accurate" remains the authors' reading of the MAE violins. Counting each Supplementary Table 1 "(×N)" as one row instead of N segments does not reach the results sentence's 65. Joint limits are set to −180° to 180° because measured ranges "should be further refined once relevant data become available."

## Next Open Hypothesis

The published results body, Supplementary Table 1, and Supplementary Tables 2 and 3 are now read. A single median MAE is still not printed.
