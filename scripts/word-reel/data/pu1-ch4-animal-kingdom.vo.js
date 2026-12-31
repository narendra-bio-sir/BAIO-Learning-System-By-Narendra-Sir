/* Voice-over lines for the Animal Kingdom word reel (Hindi in Devanagari, science terms in English).
   One clip per line: hook, then per group [word intro, one line per row, optional chip line], drill, cheat card, outro. */
var window = typeof window !== "undefined" ? window : {}; window.REEL_VO = {
  hook: 'Animal Kingdom के phyla mix हो जाते हैं? रट्टा बंद! बस नौ words याद करो, हर letter एक N C E R T point.',
  groups: [
    { w: 'पहला word: SPONGE.', r: ['S: Spongocoel, जो choanocytes, यानी collar cells से lined है.', 'P: Pores से पानी अंदर, osculum से बाहर. यही canal system है.', 'O: Organisation, cellular level का.', 'N: Not separate sexes, यानी hermaphrodite.', 'G: Gametes. Fertilisation internal, development indirect.', 'E: Examples: Sycon, Spongilla, Euspongia.'], c: 'NEET twenty seventeen में choanocytes पूछा गया था!' },
    { w: 'दूसरा word: CORAL.', r: ['C: Cnidoblasts, tentacles पर stinging cells.', 'O: One opening. Gastro-vascular cavity, mouth hypostome पर.', 'R: Radial और diploblastic, tissue level.', 'A: Alternation, polyp और medusa. Metagenesis, जैसे Obelia.', 'L: Lime, यानी calcium carbonate का skeleton, corals में.'] },
    { w: 'तीसरा word: COMB.', r: ['C: Comb plates की आठ rows, locomotion के लिए.', 'O: Only sexual reproduction.', 'M: Marine only.', 'B: Bioluminescence, जैसे Pleurobrachia.'] },
    { w: 'चौथा word: FLAT.', r: ['F: Flame cells, excretion के लिए.', 'L: Life as parasites, hooks और suckers के साथ.', 'A: Acoelomate, और dorsoventrally flattened.', 'T: Taenia, Fasciola. और Planaria में high regeneration.'] },
    { w: 'पाँचवा word: ROUND.', r: ['R: Cross-section में round.', 'O: Organ-system level.', 'U: Unisexual. Females लंबी होती हैं.', 'N: No true coelom, यानी pseudocoelomate.', 'D: Development direct या indirect. Ascaris, Wuchereria, Ancylostoma.'] },
    { w: 'छठा word: RINGS.', r: ['R: Ring-like segments, यानी metamerism.', 'I: Inside, true coelom और closed circulation.', 'N: Nephridia, excretion के लिए.', 'G: Gliding muscles. Nereis, parapodia से swim करता है.', 'S: Sexes. Nereis dioecious, earthworm और leech monoecious.'] },
    { w: 'सातवाँ word: LEGS.', r: ['L: Largest phylum, दो-तिहाई species.', 'E: Exoskeleton chitin का, jointed appendages.', 'G: Gills से tracheae तक. Book gills, book lungs.', 'S: Sense organs, open circulation, Malpighian tubules.'] },
    { w: 'आठवाँ word: SOFT.', r: ['S: Shell calcareous. Mantle cavity में feathery gills.', 'O: Organ-system level, unsegmented.', 'F: Foot muscular, साथ में head और visceral hump.', 'T: Teeth-like radula, feeding के लिए.'] },
    { w: 'आखिरी word: STAR.', r: ['S: Spiny skin, calcareous ossicles.', 'T: Tube feet, और water vascular system.', 'A: Adults radial, larvae bilateral.', 'R: Reproduction. Sexes separate, external fertilisation.'] }
  ],
  drill: { i: 'अब test! बिना देखे answer सोचो.', q: [['Choanocytes कहाँ मिलते हैं?', 'Porifera!'], ['Comb plates की कितनी rows?', 'आठ! Ctenophora!'], ['Flame cells किस phylum में?', 'Platyhelminthes!'], ['Radula किस phylum में?', 'Mollusca!']] },
  cheat: 'ये cheat card screenshot कर लो. Sponge, Coral, Comb, Flat, Round, Rings, Legs, Soft, Star. Save करो, और दोस्त को भेजो!',
  outro: 'पूरा chapter, P Y Qs के साथ, बायो app में free. Link bio में!'
};
if (typeof module !== 'undefined') module.exports = window.REEL_VO;
