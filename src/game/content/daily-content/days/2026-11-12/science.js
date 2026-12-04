import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('science', 'pasteur'),
  T('em-spectrum', 'The Electromagnetic Spectrum', [
    F("Which waves have the longest wavelength?", "radio waves", ["X-rays", "gamma rays", "ultraviolet"], "Of all, radio waves have the longest wavelength."),
    F("Which waves have the shortest wavelength?", "gamma rays", ["radio waves", "microwaves", "infrared"], "At the other end, gamma rays have the shortest wavelength."),
    F("What is the only part of the spectrum we can see?", "visible light", ["infrared", "ultraviolet", "X-rays"], "The only part of the spectrum we can see is visible light."),
    F("Which rays do doctors use to see bones?", "X-rays", ["radio waves", "microwaves", "infrared"], "Doctors use X-rays to see bones."),
    F("Which radiation do we feel as heat?", "infrared", ["ultraviolet", "gamma", "radio"], "We feel infrared as heat."),
    F("Who showed light is an electromagnetic wave?", "James Clerk Maxwell", ["Isaac Newton", "Albert Einstein", "Max Planck"], "James Clerk Maxwell showed theoretically that light is an electromagnetic wave."),
  ]),
  T('stem-cells', 'Stem Cells', [
    F("What can stem cells turn into?", "other cell types", ["bacteria", "viruses", "minerals"], "Stem cells can turn into other cell types."),
    F("Where in bones are blood stem cells found?", "bone marrow", ["cartilage", "skin", "enamel"], "Blood stem cells live in bone marrow."),
    F("Which treatment replaces bone marrow stem cells?", "bone marrow transplant", ["vaccination", "dialysis", "chemotherapy"], "A bone marrow transplant can replace a patient’s blood-forming stem cells."),
    F("Who made skin cells act like stem cells in 2006?", "Shinya Yamanaka", ["Ian Wilmut", "James Thomson", "Craig Venter"], "Shinya Yamanaka reprogrammed mouse skin cells to act like stem cells in 2006."),
    F("What are reprogrammed adult stem cells called?", "iPS cells", ["T cells", "B cells", "red cells"], "Stem cells are called iPS cells."),
    F("Which flatworm regrows its whole body using stem cells?", "planarian", ["tapeworm", "leech", "earthworm"], "The planarian regrows its body from stem cells."),
  ]),
  T('dark-matter', 'Dark Matter', [
    F("Does dark matter give off or reflect light?", "neither", ["both", "only gives off", "only reflects"], "Dark matter does neither, so it is invisible."),
    F("How do we know dark matter exists?", "its gravity", ["its light", "its sound", "its smell"], "Astronomers detect dark matter by its gravity, since it gives off no light."),
    F("Which astronomer found that galaxies spin too fast?", "Vera Rubin", ["Edwin Hubble", "Carl Sagan", "Henrietta Leavitt"], "Vera Rubin found galaxies spin too fast."),
    F("Who first proposed dark matter in 1933?", "Fritz Zwicky", ["Albert Einstein", "Edwin Hubble", "Stephen Hawking"], "In 1933, Fritz Zwicky proposed that unseen mass, now called dark matter, could account for the motions of galaxies in the Coma Cluster."),
    F("About how much of all matter is dark matter?", "85 percent", ["5 percent", "25 percent", "50 percent"], "Dark matter is about 85 percent of all matter."),
    F("What is the bending of light by unseen mass called?", "gravitational lensing", ["refraction", "diffraction", "red shift"], "Unseen mass bends light by gravitational lensing."),
  ]),
  T('anesthesia', 'Anesthesia', [
    F("What does anesthesia stop you feeling?", "pain", ["hunger", "cold", "joy"], "Anesthesia stops you feeling pain."),
    F("Which gas was called laughing gas?", "nitrous oxide", ["oxygen", "chlorine", "helium"], "Laughing gas is nitrous oxide."),
    F("Which chemical was first publicly used for surgery in 1846?", "ether", ["chloroform", "alcohol", "opium"], "In 1846, ether was first used in public."),
    F("Which dentist gave that 1846 demonstration?", "William Morton", ["Horace Wells", "John Snow", "Joseph Lister"], "Dentist William Morton demonstrated ether anesthesia publicly in 1846 at Massachusetts General Hospital."),
    F("Which queen used chloroform during childbirth?", "Queen Victoria", ["Queen Elizabeth I", "Marie Antoinette", "Queen Anne"], "Queen Victoria used chloroform in childbirth."),
    F("Which Boston hospital room hosted the 1846 surgery?", "Ether Dome", ["Morton Hall", "Pain Room", "Lister Theatre"], "The public demonstration of ether anesthesia during surgery in 1846 took place in the Ether Dome at Massachusetts General Hospital in Boston."),
  ]),
  T('plastics', 'Plastics', [
    F("What raw material are most plastics made from?", "oil", ["wood", "sand", "salt"], "Most plastics are made from oil."),
    F("What was the first fully synthetic plastic?", "Bakelite", ["nylon", "PVC", "Teflon"], "Bakelite was the first fully synthetic plastic."),
    F("Who invented Bakelite?", "Leo Baekeland", ["Wallace Carothers", "Alexander Parkes", "John Hyatt"], "Leo Baekeland invented Bakelite."),
    F("Which non-stick plastic coats pans?", "Teflon", ["Bakelite", "Kevlar", "Velcro"], "Teflon coats non-stick pans."),
    F("What are tiny plastic bits in nature called?", "microplastics", ["nanobeads", "plastichips", "polybits"], "Tiny plastic bits are microplastics."),
    F("Which plastic is used for most drink bottles?", "PET", ["PVC", "nylon", "Bakelite"], "Most drink bottles use PET."),
  ]),
  T('schrodinger', 'Erwin Schrödinger', [
    F("Which country, with Vienna as capital, was Schrödinger's homeland?", "Austria", ["Germany", "Denmark", "Hungary"], "Schrödinger was from Austria."),
    F("Which famous animal thought experiment is named after him?", "Schrödinger's cat", ["Pavlov's dog", "Maxwell's demon", "Newton's apple"], "The thought experiment called Schrödinger's cat uses an imaginary animal to illustrate a puzzle about quantum measurement."),
    F("In the thought experiment, the cat is both alive and...?", "dead", ["asleep", "hungry", "missing"], "The cat is both alive and dead until observed."),
    F("Which field of physics did Schrödinger help found?", "quantum mechanics", ["relativity", "optics", "acoustics"], "Erwin Schrödinger helped found quantum mechanics."),
    F("Which prize did Schrödinger win in 1933?", "Nobel Prize", ["Fields Medal", "Copley Medal", "Turing Award"], "Erwin Schrödinger won the Nobel Prize in 1933."),
    F("Which 1944 book by Schrödinger inspired DNA researchers?", "What Is Life?", ["The Selfish Gene", "Cosmos", "On Growth and Form"], "The 1944 book What Is Life? inspired DNA researchers."),
  ]),
];
