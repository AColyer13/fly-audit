# Szigeti et al. 2014, OpenWorm

- Wiki audit: reopened 2026-11-06 from the Frontiers HTML. The 302-neuron count was then read in the connectome paper Szigeti cites.
- Legacy ledger: [[legacy-claim-inventory]] F031–F032 legacy `kept`.
- Raw: missing from `research/raw/`. Remote primary: https://doi.org/10.3389/fncom.2014.00137 and https://www.frontiersin.org/journals/computational-neuroscience/articles/10.3389/fncom.2014.00137/full.

## Citation

Balázs Szigeti, Padraig Gleeson, Michael Vella, Sergey Khayrulin, Andrey Palyanov, Jim Hokanson, Michael Currie, Matteo Cantarelli, Giovanni Idili, and Stephen Larson. OpenWorm: an open-science approach to modeling Caenorhabditis elegans. Frontiers in Computational Neuroscience. 03 November 2014. doi:10.3389/fncom.2014.00137.

## Core thesis

OpenWorm is a modular C. elegans simulator, not a fly model and not a product test. See [[openworm]] and [[caenorhabditis-elegans]]. The connectome numbers it uses are in [[varshney-2011-celegans-connectome]].

## Verified Facts & Numbers

- **F031** — KEEP for Szigeti's own sentences. Section 2: "The NeuroML language was used to encode the multi-compartmental structure of each of the 302 neurons, along with information on the locations and types of chemical and electrical synapses known to exist." The data are "from the C. elegans connectome (Varshney et al., 2011)." The next sentence: "the model does not yet incorporate realistic active membrane conductances." Figure 1C caption: the preliminary Sibernetic body "includes a hydrostatic skeleton" and "There are 95 body wall muscles which can receive signals from artificial neurons." Figure 1D caption: "the NeuroML translation of the 302 reconstructed neurons."
- **F032** — KEEP for this paper. The HTML does not name a commercial product-QA customer or a product-acceptance metric. The only "product" sentence is about macroscopic behavior as "the end product of all the nervous system's activity." Competing interests: "the research was conducted in the absence of any commercial or financial relationships that could be construed as a potential conflict of interest." That line is about conflicts, not a customer list.

## Contested Claims

Szigeti's introduction says the connectome was mapped by "White, 1985; Varshney et al., 2011; Jarrell et al., 2012." The reference list's White 1985 is a Trends in Neurosciences review, not the reconstruction. [[varshney-2011-celegans-connectome]] cites White, Southgate, Thomson, and Brenner 1986, Philosophical Transactions B 314:1–340, for the 302 identifiable hermaphrodite neurons. White 1986 was not opened. The two White citations are different papers.

Figure 1A shows one single-compartment cell with Hodgkin–Huxley conductances. That screenshot is not the 302-neuron connectome model, which the text says still lacks realistic active conductances.

## Disproven Ideas / Dead Ends

The 2014 paper does not claim a finished worm with realistic active conductances, and it does not name a commercial QA customer.

Adversarial check on the 302-neuron encoding: Varshney's analyzed somatic graph is 279 neurons, after dropping CANL/R and VC06 from 282 somatic neurons. The full nervous system in that paper is 302, split as 20 pharyngeal and 282 somatic. Szigeti's 302 is that full count, not the 279-neuron analysis set. The 95 muscles are a preliminary body, not a count of neurons.

## Next Open Hypothesis

Open White et al. 1986 before treating 302 as a sentence in the original reconstruction. The Royal Society page is subscription-only and did not open.
