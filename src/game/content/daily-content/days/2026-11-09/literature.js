import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'grapes'),
  T('tale-of-genji', 'The Tale of Genji', [
    F("Which country is The Tale of Genji from?", "Japan", ["China", "Korea", "India"], "The Tale of Genji is from Japan."),
    F("Who wrote The Tale of Genji?", "Murasaki Shikibu", ["Sei Shonagon", "Matsuo Basho", "Natsume Soseki"], "Murasaki Shikibu wrote The Tale of Genji."),
    F("Around which year was it written?", "1000", ["500", "1500", "1800"], "The Tale of Genji was written around the year 1000."),
    F("What is The Tale of Genji often called?", "the first novel", ["the first play", "the first poem", "the first diary"], "The Tale of Genji is often called the first novel."),
    F("What is Genji's title in the story?", "the Shining Prince", ["the Moon King", "the Dragon Lord", "the Silent Emperor"], "Genji is known as the Shining Prince."),
    F("In which Japanese era was it written?", "Heian", ["Edo", "Meiji", "Kamakura"], "The Tale of Genji was written in the Heian era."),
  ]),
  T('zora-neale-hurston', 'Zora Neale Hurston', [
    F("Who is the heroine of Their Eyes Were Watching God?", "Janie Crawford", ["Sethe", "Celie", "Pecola"], "Zora Neale Hurston’s Eyes Were Watching God follows Janie Crawford."),
    F("Which cultural movement was Hurston part of?", "Harlem Renaissance", ["Beat Generation", "Lost Generation", "Romanticism"], "Zora Neale Hurston was part of the Harlem Renaissance."),
    F("Which subject did Hurston study besides writing?", "anthropology", ["chemistry", "law", "medicine"], "Zora Neale Hurston studied anthropology."),
    F("In which Florida town did Hurston grow up?", "Eatonville", ["Miami", "Tampa", "Orlando"], "Zora Neale Hurston grew up in Eatonville."),
    F("Which writer found Hurston's unmarked grave in 1973?", "Alice Walker", ["Toni Morrison", "Maya Angelou", "Langston Hughes"], "In 1973, writer Alice Walker located Zora Neale Hurston’s unmarked grave and arranged for a marker."),
    F("Which Hurston book about a survivor of the last slave ship was published in 2018?", "Barracoon", ["Dust Tracks", "Tell My Horse", "Seraph"], "Zora Neale Hurston’s Barracoon, published in 2018, recounts the life of a survivor of the last known slave ship to arrive in the United States."),
  ]),
  T('oedipus-rex', 'Oedipus Rex', [
    F("Who wrote Oedipus Rex?", "Sophocles", ["Euripides", "Aeschylus", "Aristophanes"], "Sophocles wrote Oedipus Rex."),
    F("Of which city is Oedipus king?", "Thebes", ["Athens", "Sparta", "Corinth"], "Oedipus is king of Thebes."),
    F("What terrible prophecy does Oedipus fulfill?", "killing his father", ["losing his crown", "burning the city", "losing his sight"], "Oedipus fulfills the prophecy by killing his father."),
    F("Whom does Oedipus unknowingly marry?", "his mother", ["his sister", "his aunt", "a goddess"], "Oedipus unknowingly marries his mother."),
    F("What does Oedipus do to himself at the end?", "blinds himself", ["exiles himself", "kills himself", "crowns himself"], "Oedipus blinds himself."),
    F("Which blind prophet tells Oedipus the truth?", "Tiresias", ["Cassandra", "Calchas", "Helenus"], "The blind prophet Tiresias tells him the truth."),
  ]),
  T('lord-byron', 'Lord Byron', [
    F("Which country was Lord Byron from?", "England", ["Scotland", "Ireland", "Wales"], "Lord Byron was from England."),
    F("Which long comic poem is about a famous lover?", "Don Juan", ["Childe Harold", "Manfred", "The Corsair"], "Lord Byron's comic epic is Don Juan."),
    F("Which country's independence war did Byron join?", "Greece", ["Italy", "Poland", "Spain"], "Byron died in Greece fighting for its independence."),
    F("Which famous mathematician was Byron's daughter?", "Ada Lovelace", ["Mary Somerville", "Emmy Noether", "Sophie Germain"], "Ada Lovelace was Lord Byron's daughter."),
    F("What pet did Byron keep at Cambridge, against the rules?", "a bear", ["a wolf", "a monkey", "a parrot"], "Lord Byron kept a bear at Cambridge, against the rules."),
    F("Which word comes from Byron's brooding heroes?", "Byronic", ["Gothic", "Romantic", "Heroic"], "A brooding, dashing hero is called Byronic."),
  ]),
  T('philip-k-dick', 'Philip K. Dick', [
    F("Which genre did Philip K. Dick write?", "science fiction", ["romance", "westerns", "poetry"], "Philip K. Dick wrote science fiction."),
    F("Which film came from Do Androids Dream of Electric Sheep?", "Blade Runner", ["Total Recall", "Minority Report", "The Matrix"], "Do Androids Dream of Electric Sheep? became Blade Runner."),
    F("Which side wins WWII in The Man in the High Castle?", "the Axis", ["the Allies", "no one", "the Soviets"], "In Philip K. Dick's The Man in the High Castle, the Axis powers win World War II."),
    F("Which Tom Cruise film about stopping crimes before they happen came from Dick?", "Minority Report", ["Total Recall", "Oblivion", "Edge of Tomorrow"], "Minority Report came from a Philip K. Dick story."),
    F("Which Arnold Schwarzenegger film about fake memories came from Dick?", "Total Recall", ["The Running Man", "Predator", "Commando"], "Total Recall came from a Philip K. Dick story."),
    F("What do the androids in Blade Runner's source novel lack?", "empathy", ["strength", "speech", "memory"], "Philip K. Dick's androids lack empathy."),
  ]),
  T('wild-things', 'Where the Wild Things Are', [
    F("Who wrote Where the Wild Things Are?", "Maurice Sendak", ["Dr. Seuss", "Eric Carle", "Shel Silverstein"], "Maurice Sendak wrote Where the Wild Things Are."),
    F("What is the boy's name?", "Max", ["Sam", "Jack", "Tom"], "The boy at the center of Where the Wild Things Are is named Max."),
    F("What costume does Max wear?", "a wolf suit", ["a bear suit", "a lion suit", "a dragon suit"], "In Where the Wild Things Are, Max wears a wolf suit."),
    F("What do the Wild Things make Max?", "their king", ["their dinner", "their slave", "their prisoner"], "The Wild Things make Max their king."),
    F("What is waiting for Max when he returns home?", "his supper", ["his mother", "a present", "a dog"], "When Max returns, his supper is still hot."),
    F("What do the Wild Things start at Max's command?", "the wild rumpus", ["a war", "a feast", "a race"], "Max orders the wild rumpus to start."),
  ]),
];
