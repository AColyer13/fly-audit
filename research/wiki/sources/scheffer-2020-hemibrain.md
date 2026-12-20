# Scheffer et al. 2020, hemibrain connectome

- Wiki audit: published PDF reopened 2026-11-06, including the Figure 1 image. Analyses in the article are hemibrain v1.1 unless noted.
- Legacy ledger: [[legacy-claim-inventory]] F007–F011 legacy `kept`; F012 legacy `dropped`.
- Raw: missing from `research/raw/`. Remote article: https://elifesciences.org/articles/57443. PDF read: https://cdn.elifesciences.org/articles/57443/elife-57443-v3.pdf (83 pages, created 8 October 2020). DOI: https://doi.org/10.7554/eLife.57443.

## Citation

Louis K. Scheffer, C. Shan Xu, Michal Januszewski, and colleagues. A connectome and analysis of the adult Drosophila central brain. eLife 2020;9:e57443. Received 31 March 2020. Accepted 01 September 2020. Published 07 September 2020.

## Core thesis

The hemibrain is a dense chemical-synapse map of part of one female central brain. It is not the whole brain and not a behavior simulator. See [[hemibrain]] and [[dorkenwald-2024-flywire]].

## Verified Facts & Numbers

- **F007** — KEEP. PDF page 1: Received 31 March 2020; Accepted 01 September 2020; Published 07 September 2020.
- **F008** — KEEP. PDF page 2, introduction: a dense reconstruction of a portion of the central brain, not the whole brain. Figure 1 caption, PDF page 3: "For simplicity, we will often state that the hemibrain contains ≈25K neurons." Methods, PDF page 8: "We started with a 5-day-old female of wild-type Canton S strain G1 x w1118." Appendix 1, PDF page 63, repeats the genotype Canton S G1 x w1118. Imaging is FIB-SEM at a final 8 × 8 × 8 nm voxel size (PDF page 9).
- **F009** — KEEP. PDF page 2: "around 25,000 neurons, most of which were rigorously clustered and named, with about 20 million chemical synapses between them, plus portions of many other neurons truncated by the boundary of the data set (details in Figure 1)." PDF page 7: the connectivity "could be reasonably summarized by a graph with ≈25,000 nodes and ≈3 million edges." The eLife digest on the HTML page says "around 20 million connections," which is looser than the introduction's "chemical synapses." The 3 million edges are not the synapse count.
- **Published Figure 1 table** — KEEP from the image in elife-57443-v3.pdf, page 3. The HTML text does not print these digits.
  - Neurons traced, most arbors in volume (uncropped): 21,734.
  - Neurons traced, large (≥1000 connections) but cropped by the edge of the volume: 4,456.
  - Remaining traced, small (<1000 connections) and cropped: 71,710.
  - Presynaptic sites (T-bars) in uncropped/traced/total: 6M/8.6M/9.5M.
  - Postsynaptic densities in uncropped/traced/total: 19M/23M/64M.
- **F010** — KEEP. PDF page 12, Figure 4 caption: "We identified in total 64 million PSDs and 9.5 million T-bars in the hemibrain volume (Figure 1). Thus the average number of PSDs per T-bar in our sample is 6.7." The Figure 1 total column matches those two totals.
- **F011** — KEEP. PDF page 6, "What is not included": gap junctions, glia, and mitochondria are not in the reconstruction. "Gap junctions ... are ... not detectable at the low (for EM) resolution needed to complete this study." PDF page 7: most putative autapses are false positives and are not included.

## Contested Claims

The bioRxiv preprint table previously read for this project printed 21,662 uncropped, 4,495 large cropped, and 67,475 small cropped neurons, with PSDs 18M/23M/64M. The published Figure 1 prints 21,734 / 4,456 / 71,710 and PSDs 19M/23M/64M. T-bar columns 6M/8.6M/9.5M match. The preprint row is SUPERSEDED as the published census. It is not a misreading of the published image. The article says its analyses use hemibrain v1.1. It does not print a sentence that lists the preprint integers and then revises them.

## Disproven Ideas / Dead Ends

- **F012** — DROP. The hemibrain does not contain exactly 20,000 neurons and 14 million synapses. The published figure's uncropped count is 21,734. [[dorkenwald-2024-flywire]] later says the hemibrain has around 20,000 uncropped neurons and 14 million synapses between them. That later sentence is a qualified subset, not this figure.

Adversarial check on the "≈25K" slogan: Figure 1 does not contain a row equal to 25,000. Uncropped plus large cropped is 21,734 + 4,456 = 26,190. Adding the 71,710 small cropped neurons gives 97,900 traced entries. The caption says the cropped definition is subjective and that some small fragments are distinct neurons. "Around 25,000" and "more than 25K traced neurons" (PDF page 37) are the authors' rounded description of the main traced set, not the sum of all three rows. The about 20 million chemical synapses are not the 9.5 million T-bars, not the 64 million PSDs, and not the ≈3 million graph edges.

## Next Open Hypothesis

Whether neuPrint hemibrain:v1.1 still returns these Figure 1 counts was not queried. The preprint page was not re-downloaded in this batch; its earlier digits are the comparison above.
