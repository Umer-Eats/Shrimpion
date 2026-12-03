import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'mobydick'),
  T('odyssey', 'The Odyssey', [
    F("Which Greek poet is credited with the Odyssey?", "Homer", ["Hesiod", "Virgil", "Sophocles"], "The Odyssey is credited to the Greek poet Homer."),
    F("Who is the hero of the Odyssey?", "Odysseus", ["Achilles", "Agamemnon", "Aeneas"], "The Odyssey follows Odysseus on his ten-year journey home after the Trojan War."),
    F("Which island kingdom is the hero trying to reach?", "Ithaca", ["Crete", "Sparta", "Troy"], "Odysseus is trying to sail home to his island kingdom of Ithaca."),
    F("Who is the hero's faithful wife, who unweaves a shroud each night?", "Penelope", ["Helen", "Circe", "Calypso"], "Odysseus’ wife Penelope keeps her suitors waiting by unweaving a burial shroud each night."),
    F("Which one-eyed giant does the hero blind to escape his cave?", "Polyphemus", ["Argus", "Typhon", "Antaeus"], "Odysseus blinds the Cyclops Polyphemus to escape from his cave."),
    F("What is the name of the hero's old dog, who recognizes him after 20 years?", "Argos", ["Laelaps", "Cerberus", "Orthrus"], "The old dog Argos recognizes his master after 20 years, then dies."),
  ]),
  T('poe', 'Edgar Allan Poe', [
    F("In which Poe poem does a bird answer every question with Nevermore?", "The Raven", ["The Bells", "Annabel Lee", "The Crow"], "In Poe's The Raven, a bird answers every question with Nevermore."),
    F("In which Poe story does a murderer hear his victim's heart under the floor?", "The Tell-Tale Heart", ["The Black Cat", "The Pit and the Pendulum", "The Cask of Amontillado"], "In The Tell-Tale Heart, a murderer imagines he hears his victim's heart beating under the floorboards."),
    F("Poe's first detective story is set on which Paris street?", "Rue Morgue", ["Rue de Rivoli", "Rue Saint-Denis", "Rue de la Paix"], "Poe's The Murders in the Rue Morgue, from 1841, is often called the first modern detective story."),
    F("What is the name of Poe's detective?", "C. Auguste Dupin", ["Hercule Poirot", "Father Brown", "Inspector Lestrade"], "Poe's detective C. Auguste Dupin inspired later sleuths like Sherlock Holmes."),
    F("In which city did Poe die mysteriously in 1849?", "Baltimore", ["Richmond", "Boston", "Philadelphia"], "Poe died mysteriously in Baltimore in 1849 after being found delirious in the street."),
    F("What was the anonymous visitor who left roses and cognac at Poe's grave called?", "the Poe Toaster", ["the Raven Man", "the Night Mourner", "the Gray Visitor"], "For decades an anonymous visitor called the Poe Toaster left roses and cognac at Poe's grave on his birthday."),
  ]),
  T('macbeth', 'Macbeth', [
    F("Who wrote Macbeth?", "William Shakespeare", ["Christopher Marlowe", "Ben Jonson", "John Webster"], "William Shakespeare wrote Macbeth around 1606."),
    F("In which country is Macbeth set?", "Scotland", ["England", "Denmark", "Ireland"], "Macbeth is set in medieval Scotland."),
    F("How many witches prophesy that Macbeth will be king?", "three", ["two", "four", "seven"], "Macbeth meets three witches who prophesy that he will become king."),
    F("Which king does Macbeth murder in his sleep?", "Duncan", ["Malcolm", "Banquo", "Edward"], "Macbeth murders King Duncan in his sleep."),
    F("What does Lady Macbeth cry while sleepwalking and scrubbing her hands?", "Out, damned spot", ["Is this a dagger", "Double, double toil", "Tomorrow, and tomorrow"], "Sleepwalking, Lady Macbeth cries Out, damned spot! as she scrubs at imaginary blood."),
    F("Which wood must come to Dunsinane before Macbeth can be beaten?", "Birnam Wood", ["Sherwood Forest", "Forest of Arden", "Ettrick Wood"], "Macbeth believes he is safe until Birnam Wood comes to Dunsinane."),
  ]),
  T('emily-dickinson', 'Emily Dickinson', [
    F("In which Massachusetts town did Emily Dickinson live?", "Amherst", ["Concord", "Salem", "Lowell"], "Emily Dickinson lived nearly all her life in Amherst, Massachusetts."),
    F("Which punctuation mark is famous in Dickinson's poems?", "dash", ["semicolon", "ellipsis", "exclamation mark"], "Dickinson's poems are known for their frequent dashes."),
    F("About how many of her nearly 1,800 poems were published in her lifetime?", "about ten", ["about fifty", "about two hundred", "about a thousand"], "Only about ten of Dickinson's nearly 1,800 poems were published while she lived."),
    F("Complete Dickinson's line: Because I could not stop for ___.", "Death", ["Love", "Time", "Life"], "Emily Dickinson’s poem Because I could not stop for Death imagines a carriage ride with a courteous suitor."),
    F("According to Dickinson, Hope is the thing with what?", "feathers", ["wings", "roots", "thorns"], "Dickinson wrote that Hope is the thing with feathers that perches in the soul."),
    F("Which sister found Dickinson's hidden poems after her death?", "Lavinia", ["Susan", "Mabel", "Martha"], "After Emily's death, her sister Lavinia found her hidden poems and pushed for them to be published."),
  ]),
  T('sherlock-holmes', 'Sherlock Holmes', [
    F("At which London address does Sherlock Holmes live?", "221B Baker Street", ["10 Downing Street", "32 Windsor Gardens", "4 Privet Drive"], "Sherlock Holmes lives at 221B Baker Street in London."),
    F("Who created Sherlock Holmes?", "Arthur Conan Doyle", ["Agatha Christie", "Wilkie Collins", "G. K. Chesterton"], "Arthur Conan Doyle created Sherlock Holmes in 1887."),
    F("Which doctor is Holmes's friend and chronicler?", "Watson", ["Lestrade", "Mycroft", "Hudson"], "Dr. John Watson narrates most of Holmes's adventures."),
    F("Which professor is called the Napoleon of crime?", "Moriarty", ["Moran", "Milverton", "Adler"], "Professor Moriarty is called the Napoleon of crime."),
    F("In which story does Holmes first appear?", "A Study in Scarlet", ["The Sign of Four", "A Scandal in Bohemia", "The Red-Headed League"], "Holmes first appears in the novel A Study in Scarlet."),
    F("Over which Swiss waterfall did Doyle send Holmes in 1893?", "Reichenbach Falls", ["Rhine Falls", "Staubbach Falls", "Giessbach Falls"], "Doyle sent Holmes over the Reichenbach Falls in 1893, then revived him after a public outcry."),
  ]),
  T('aesop', "Aesop's Fables", [
    F("Who wins the race in Aesop's fable of the tortoise and the hare?", "tortoise", ["hare", "fox", "both"], "In Aesop's fable, the slow and steady tortoise beats the boastful hare."),
    F("Which fable gave us the phrase sour grapes?", "The Fox and the Grapes", ["The Crow and the Pitcher", "The Lion and the Mouse", "The Ant and the Grasshopper"], "In The Fox and the Grapes, a fox decides that grapes he can't reach must be sour."),
    F("Which insect works all summer while the grasshopper sings?", "ant", ["bee", "beetle", "cricket"], "In one fable, the ant works all summer while the grasshopper sings."),
    F("Which fable teaches that liars aren't believed even when they tell the truth?", "The Boy Who Cried Wolf", ["The Milkmaid and Her Pail", "The North Wind and the Sun", "The Goose That Laid the Golden Eggs"], "The Boy Who Cried Wolf teaches that liars aren't believed even when they tell the truth."),
    F("Aesop is said to have been what in ancient Greece?", "slave", ["king", "priest", "general"], "Aesop is said to have been an enslaved storyteller in ancient Greece around 600 BC."),
    F("Which thirsty bird drops pebbles into a pitcher to raise the water?", "crow", ["magpie", "pigeon", "owl"], "Aesop's thirsty crow drops pebbles into a pitcher until the water rises high enough to drink."),
  ]),
];
