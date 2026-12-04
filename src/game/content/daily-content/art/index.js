import { F, T } from '../../helpers.js';
import { rngFor, shuffle } from '../../../rng.js';
import { rotationSchedule, rotatingCategory } from '../rotation.js';

/*
 * Art: one topic per art piece (docs/card-guidelines.md, "Art"). Each topic teaches its creator,
 * where it is today, its origin, why it matters, a specific detail and a deep cut.
 *
 *   by, who, verb, role  the creator card: "<Ref> was <verb> by <who> <by>." (left out when a fact is tagged 'creator')
 *   at, city             the location card: "<Ref> is displayed today at the <at> in <city>." (left out when tagged 'place')
 *   wiki                 Wikipedia articles whose lead pictures illustrate the cards (scripts/find-art-images.mjs):
 *                        piece for the work, creator for the creator card, place for the location card,
 *                        origin for the card about where the piece was made
 *   facts                [tag, question, answer, distractors, sentence]; tag is creator, place, origin or piece
 */
export const ARTWORKS = [
  { id: 'mona-lisa', name: 'Mona Lisa', ref: 'the Mona Lisa', by: 'Leonardo da Vinci', who: 'the Italian Renaissance artist', verb: 'painted', at: 'Louvre', city: 'Paris',
    wiki: { piece: 'Mona Lisa', creator: 'Leonardo da Vinci', place: 'Louvre', origin: 'Florence' },
    facts: [
      ['origin', 'In which city did Leonardo da Vinci begin painting the Mona Lisa around 1503?', 'Florence', ['Milan', 'Rome', 'Venice'], 'Leonardo da Vinci began painting the Mona Lisa around 1503 in Florence.'],
      ['piece', 'Who stole the Mona Lisa from the Louvre in 1911, making it world famous?', 'Vincenzo Peruggia', ['Guillaume Apollinaire', 'Adam Worth', 'Pablo Picasso'], 'The Mona Lisa became world famous after Vincenzo Peruggia stole the painting from the Louvre in 1911.'],
      ['piece', 'On what kind of wooden panel is the Mona Lisa painted?', 'poplar', ['oak', 'walnut', 'pine'], 'Leonardo da Vinci painted the Mona Lisa in oil on a poplar wood panel.'],
      ['piece', 'Which Florentine woman is believed to be the sitter of the Mona Lisa?', 'Lisa Gherardini', ['Isabella d’Este', 'Caterina Sforza', 'Cecilia Gallerani'], 'The Mona Lisa is believed to portray Lisa Gherardini, wife of the Florentine merchant Francesco del Giocondo.'],
    ] },
  { id: 'starry-night', name: 'The Starry Night', by: 'Vincent van Gogh', who: 'the Dutch Post-Impressionist', verb: 'painted', at: 'Museum of Modern Art', city: 'New York City',
    wiki: { piece: 'The Starry Night', creator: 'Vincent van Gogh', place: 'Museum of Modern Art', origin: 'Saint-Paul-de-Mausole' },
    facts: [
      ['origin', 'In which French town’s asylum did Vincent van Gogh paint The Starry Night in 1889?', 'Saint-Rémy-de-Provence', ['Arles', 'Auvers-sur-Oise', 'Nuenen'], 'Vincent van Gogh painted The Starry Night in 1889 from his room at the asylum in Saint-Rémy-de-Provence.'],
      ['piece', 'Which flame-like tree rises in the foreground of The Starry Night?', 'cypress', ['poplar', 'pine', 'olive'], 'A dark cypress tree rises like a flame in the foreground of The Starry Night.'],
      ['piece', 'Which planet is thought to be the bright “star” near the horizon in The Starry Night?', 'Venus', ['Mars', 'Jupiter', 'Saturn'], 'The bright morning star near the horizon of The Starry Night is thought to be the planet Venus.'],
      ['piece', 'Through which bequest did the Museum of Modern Art acquire The Starry Night in 1941?', 'Lillie P. Bliss', ['Abby Rockefeller', 'Peggy Guggenheim', 'Gertrude Stein'], 'The Museum of Modern Art acquired The Starry Night in 1941 through the bequest of Lillie P. Bliss.'],
    ] },
  { id: 'last-supper', name: 'The Last Supper', by: 'Leonardo da Vinci', who: 'the Italian Renaissance artist', verb: 'painted',
    wiki: { piece: 'The Last Supper (Leonardo)', creator: 'Leonardo da Vinci', place: 'Santa Maria delle Grazie, Milan' },
    facts: [
      ['place', 'On the refectory wall of which Milan convent is The Last Supper painted?', 'Santa Maria delle Grazie', ['Sant’Ambrogio', 'San Lorenzo', 'Santa Maria Novella'], 'The Last Supper covers the refectory wall of the convent of Santa Maria delle Grazie in Milan.'],
      ['origin', 'Which Duke of Milan commissioned The Last Supper?', 'Ludovico Sforza', ['Lorenzo de’ Medici', 'Cosimo de’ Medici', 'Francesco Sforza'], 'Ludovico Sforza, Duke of Milan, commissioned The Last Supper, which Leonardo worked on from about 1495 to 1498.'],
      ['piece', 'Which apostle clutches a money bag in The Last Supper?', 'Judas', ['Peter', 'John', 'Thomas'], 'In The Last Supper, Judas clutches a small money bag as Jesus announces that one apostle will betray him.'],
      ['piece', 'On what surface did Leonardo paint The Last Supper instead of using true fresco?', 'dry plaster', ['wet plaster', 'a wood panel', 'canvas'], 'Leonardo painted The Last Supper on dry plaster instead of using true fresco, so the paint began flaking within decades.'],
      ['piece', 'Who led the restoration of The Last Supper that ended in 1999?', 'Pinin Brambilla Barcilon', ['Gianluigi Colalucci', 'Cesare Brandi', 'Bruno Zanardi'], 'Pinin Brambilla Barcilon led the restoration of The Last Supper, which ran from 1978 until 1999.'],
    ] },
  { id: 'birth-of-venus', name: 'The Birth of Venus', by: 'Sandro Botticelli', who: 'the Florentine Renaissance painter', verb: 'painted', at: 'Uffizi Gallery', city: 'Florence',
    wiki: { piece: 'The Birth of Venus', creator: 'Sandro Botticelli', place: 'Uffizi' },
    facts: [
      ['origin', 'In which decade did Sandro Botticelli paint The Birth of Venus?', '1480s', ['1440s', '1520s', '1560s'], 'Sandro Botticelli painted The Birth of Venus in Florence in the mid-1480s.'],
      ['piece', 'Which wealthy Florentine family is often linked to The Birth of Venus?', 'the Medici', ['the Strozzi', 'the Pazzi', 'the Sforza'], 'The Birth of Venus is often linked to the Medici family of Florence, though its patron is not documented.'],
      ['piece', 'What does the goddess stand on in The Birth of Venus?', 'a scallop shell', ['a lily pad', 'a dolphin', 'a cloud'], 'In The Birth of Venus, the goddess arrives at the shore standing on a scallop shell.'],
      ['piece', 'Which wind god blows the goddess ashore in The Birth of Venus?', 'Zephyrus', ['Boreas', 'Notus', 'Eurus'], 'In The Birth of Venus, the west wind Zephyrus blows the goddess toward the shore.'],
    ] },
  { id: 'pearl-earring', name: 'Girl with a Pearl Earring', by: 'Johannes Vermeer', who: 'the Dutch Golden Age painter', verb: 'painted', at: 'Mauritshuis', city: 'The Hague',
    wiki: { piece: 'Girl with a Pearl Earring', creator: 'Johannes Vermeer', place: 'Mauritshuis', origin: 'Delft' },
    facts: [
      ['origin', 'In which Dutch city did Johannes Vermeer paint Girl with a Pearl Earring?', 'Delft', ['Haarlem', 'Leiden', 'Utrecht'], 'Johannes Vermeer painted Girl with a Pearl Earring around 1665 in his home city of Delft.'],
      ['piece', 'What kind of Dutch study of an imaginary face is Girl with a Pearl Earring?', 'tronie', ['vanitas', 'still life', 'kermis'], 'Girl with a Pearl Earring is a tronie, a Dutch study of a face or character rather than a portrait of a known sitter.'],
      ['piece', 'Which costly blue pigment colors the turban in Girl with a Pearl Earring?', 'ultramarine', ['smalt', 'azurite', 'Prussian blue'], 'Vermeer painted the turban in Girl with a Pearl Earring with ultramarine made from lapis lazuli.'],
      ['piece', 'Who left Girl with a Pearl Earring to the Mauritshuis in 1902?', 'Arnoldus des Tombe', ['Abraham Bredius', 'Victor de Stuers', 'Jan Six'], 'Arnoldus des Tombe bought Girl with a Pearl Earring for two guilders in 1881 and left the painting to the Mauritshuis in 1902.'],
    ] },
  { id: 'night-watch', name: 'The Night Watch', by: 'Rembrandt', who: 'the Dutch Golden Age painter', verb: 'painted', at: 'Rijksmuseum', city: 'Amsterdam',
    wiki: { piece: 'The Night Watch', creator: 'Rembrandt', place: 'Rijksmuseum' },
    facts: [
      ['origin', 'In which year did Rembrandt complete The Night Watch?', '1642', ['1632', '1655', '1661'], 'Rembrandt completed The Night Watch in Amsterdam in 1642.'],
      ['piece', 'Which captain leads the militia company in The Night Watch?', 'Frans Banninck Cocq', ['Willem van Ruytenburch', 'Jan Six', 'Nicolaes Tulp'], 'The Night Watch shows the militia company of Captain Frans Banninck Cocq setting out.'],
      ['piece', 'What makes the daytime scene of The Night Watch look like night?', 'darkened varnish', ['black paint', 'candle smoke', 'a night sky'], 'The Night Watch is a daytime scene that looked like night for centuries because of darkened varnish.'],
      ['piece', 'Where was The Night Watch cut down in 1715 to fit between two columns?', 'Amsterdam Town Hall', ['Rembrandt House', 'Oude Kerk', 'Trippenhuis'], 'In 1715 The Night Watch was trimmed on all four sides to fit between two columns in Amsterdam Town Hall.'],
    ] },
  { id: 'the-scream', name: 'The Scream', by: 'Edvard Munch', who: 'the Norwegian Expressionist painter', verb: 'painted', at: 'National Museum', city: 'Oslo',
    wiki: { piece: 'The Scream', creator: 'Edvard Munch', place: 'National Museum of Norway' },
    facts: [
      ['origin', 'In which year did Edvard Munch paint the best-known version of The Scream?', '1893', ['1880', '1902', '1911'], 'Edvard Munch painted the best-known version of The Scream in 1893, in tempera and crayon on cardboard.'],
      ['piece', 'What fuller title did Edvard Munch first give The Scream?', 'The Scream of Nature', ['The Cry of Oslo', 'Despair', 'Anxiety'], 'Edvard Munch originally titled the work The Scream of Nature (Der Schrei der Natur).'],
      ['piece', 'Which fjord swirls behind the figure in The Scream?', 'Oslofjord', ['Sognefjord', 'Geirangerfjord', 'Hardangerfjord'], 'The swirling background of The Scream shows the Oslofjord seen from the hill of Ekeberg.'],
      ['piece', 'On the opening day of which 1994 event was The Scream stolen?', 'Lillehammer Olympics', ['Eurovision', 'Nobel ceremony', 'World Cup'], 'Thieves stole The Scream from Oslo’s National Gallery in 1994 on the opening day of the Lillehammer Olympics.'],
    ] },
  { id: 'guernica', name: 'Guernica', by: 'Pablo Picasso', who: 'the Spanish artist', verb: 'painted', at: 'Museo Reina Sofía', city: 'Madrid',
    wiki: { piece: 'Guernica (Picasso)', creator: 'Pablo Picasso', place: 'Museo Reina Sofía', origin: 'Guernica' },
    facts: [
      ['origin', 'For which 1937 world’s fair did Pablo Picasso paint Guernica?', 'Paris Exposition', ['Chicago World’s Fair', 'Brussels Expo', 'New York World’s Fair'], 'Pablo Picasso painted Guernica for the Spanish pavilion at the 1937 Paris Exposition.'],
      ['piece', 'Which war does Picasso’s Guernica protest?', 'Spanish Civil War', ['Rif War', 'Peninsular War', 'Carlist Wars'], 'Picasso’s Guernica protests the bombing of a Basque town during the Spanish Civil War.'],
      ['piece', 'Which colors did Picasso limit himself to in Guernica?', 'black, white and gray', ['red, blue and yellow', 'sepia and gold', 'green and brown'], 'Picasso painted Guernica only in black, white and gray, like a newspaper photograph.'],
      ['piece', 'Which museum kept Guernica until its return to Spain in 1981?', 'Museum of Modern Art', ['Tate Gallery', 'Louvre', 'Art Institute of Chicago'], 'Guernica stayed at New York’s Museum of Modern Art until 1981, when it returned to a democratic Spain as Picasso had wished.'],
    ] },
  { id: 'persistence-of-memory', name: 'The Persistence of Memory', by: 'Salvador Dalí', who: 'the Spanish Surrealist', verb: 'painted', at: 'Museum of Modern Art', city: 'New York City',
    wiki: { piece: 'The Persistence of Memory', creator: 'Salvador Dalí', place: 'Museum of Modern Art', origin: 'Cap de Creus' },
    facts: [
      ['origin', 'In which year did Salvador Dalí paint The Persistence of Memory?', '1931', ['1924', '1939', '1946'], 'Salvador Dalí painted The Persistence of Memory in 1931.'],
      ['piece', 'Which art movement does The Persistence of Memory represent?', 'Surrealism', ['Cubism', 'Fauvism', 'Futurism'], 'The Persistence of Memory became an icon of Surrealism, the movement of dreamlike imagery.'],
      ['piece', 'Which melting food inspired the soft watches in The Persistence of Memory?', 'Camembert cheese', ['butter', 'honey', 'chocolate'], 'Dalí said the soft watches in The Persistence of Memory were inspired by Camembert cheese melting in the sun.'],
      ['origin', 'Which Catalan headland forms the cliffs in The Persistence of Memory?', 'Cap de Creus', ['Montserrat', 'Sierra Nevada', 'Picos de Europa'], 'The cliffs in The Persistence of Memory are based on Cap de Creus on the Catalan coast near Dalí’s home.'],
    ] },
  { id: 'las-meninas', name: 'Las Meninas', by: 'Diego Velázquez', who: 'the Spanish Golden Age court painter', verb: 'painted', at: 'Prado Museum', city: 'Madrid',
    wiki: { piece: 'Las Meninas', creator: 'Diego Velázquez', place: 'Museo del Prado', origin: 'Royal Alcazar of Madrid' },
    facts: [
      ['origin', 'In which year did Diego Velázquez paint Las Meninas?', '1656', ['1630', '1648', '1665'], 'Diego Velázquez painted Las Meninas in 1656 at the royal Alcázar of Madrid.'],
      ['piece', 'Which princess stands at the center of Las Meninas?', 'Margaret Theresa', ['Maria Theresa', 'Isabella Clara Eugenia', 'Anne of Austria'], 'The Infanta Margaret Theresa stands at the center of Las Meninas, surrounded by her maids of honor.'],
      ['piece', 'Whose reflection appears in the mirror at the back of Las Meninas?', 'the king and queen', ['the painter’s parents', 'the Pope', 'two jesters'], 'The mirror at the back of Las Meninas reflects the king and queen, Philip IV and Mariana.'],
      ['piece', 'Which artist painted 58 variations on Las Meninas in 1957?', 'Pablo Picasso', ['Francis Bacon', 'Salvador Dalí', 'Édouard Manet'], 'Pablo Picasso painted 58 variations on Las Meninas in 1957.'],
    ] },
  { id: 'david', name: 'David', ref: 'the statue of David', by: 'Michelangelo', who: 'the Italian Renaissance sculptor', verb: 'carved', role: 'sculptor', at: 'Galleria dell’Accademia', city: 'Florence',
    wiki: { piece: 'David (Michelangelo)', creator: 'Michelangelo', place: 'Galleria dell\'Accademia', origin: 'Piazza della Signoria' },
    facts: [
      ['piece', 'Which giant does the biblical hero face in Michelangelo’s David?', 'Goliath', ['Samson', 'Og', 'Nimrod'], 'Michelangelo’s David shows the biblical hero before his fight with Goliath.'],
      ['piece', 'From which marble did Michelangelo carve David?', 'Carrara marble', ['Parian marble', 'travertine', 'alabaster'], 'Michelangelo carved David from a single block of Carrara marble that other sculptors had abandoned.'],
      ['piece', 'What nickname did Florentines give the abandoned block used for David?', 'the Giant', ['the Ghost', 'the Bone', 'the Old Man'], 'Florentines called the abandoned marble block used for Michelangelo’s statue of David the Giant.'],
      ['origin', 'In which Florence square did David stand from 1504 until 1873?', 'Piazza della Signoria', ['Piazza del Duomo', 'Boboli Gardens', 'Ponte Vecchio'], 'Michelangelo’s statue of David stood outside the Palazzo Vecchio in the Piazza della Signoria from 1504 until 1873.'],
    ] },
  { id: 'sistine-ceiling', name: 'Sistine Chapel Ceiling', ref: 'the Sistine Chapel ceiling', by: 'Michelangelo', who: 'the Italian Renaissance artist', verb: 'painted',
    wiki: { piece: 'Sistine Chapel ceiling', creator: 'Michelangelo', place: 'Sistine Chapel' },
    facts: [
      ['place', 'In which city-state is the Sistine Chapel ceiling?', 'Vatican City', ['San Marino', 'Monaco', 'Florence'], 'The Sistine Chapel ceiling is in the Apostolic Palace in Vatican City.'],
      ['origin', 'Which pope hired Michelangelo to paint the Sistine Chapel ceiling?', 'Pope Julius II', ['Pope Leo X', 'Pope Sixtus IV', 'Pope Paul III'], 'Pope Julius II commissioned Michelangelo to paint the Sistine Chapel ceiling, which he worked on from 1508 to 1512.'],
      ['piece', 'Which scene on the Sistine Chapel ceiling shows God’s finger nearly touching a man’s?', 'The Creation of Adam', ['The Last Judgment', 'The Fall of Man', 'The Flood'], 'The Creation of Adam, with God’s finger nearly touching Adam’s, is the best-known scene on the Sistine Chapel ceiling.'],
      ['piece', 'In which technique did Michelangelo paint the Sistine Chapel ceiling?', 'fresco', ['tempera on panel', 'oil on canvas', 'mosaic'], 'Michelangelo painted the Sistine Chapel ceiling in fresco, applying pigment to wet plaster.'],
      ['piece', 'Who led the 1980–1989 cleaning of the Sistine Chapel ceiling?', 'Gianluigi Colalucci', ['Cesare Brandi', 'Bruno Zanardi', 'Pinin Brambilla Barcilon'], 'Gianluigi Colalucci led the 1980–1989 cleaning of the Sistine Chapel ceiling, which revealed its bright original colors.'],
    ] },
  { id: 'the-thinker', name: 'The Thinker', by: 'Auguste Rodin', who: 'the French sculptor', verb: 'sculpted', role: 'sculptor', at: 'Musée Rodin', city: 'Paris',
    wiki: { piece: 'The Thinker', creator: 'Auguste Rodin', place: 'Musée Rodin' },
    facts: [
      ['origin', 'For which bronze doors did Auguste Rodin first design The Thinker?', 'The Gates of Hell', ['The Gates of Paradise', 'The Porta Sancta', 'The Door of Peace'], 'Auguste Rodin first designed The Thinker in 1880 to sit atop his bronze doors The Gates of Hell.'],
      ['piece', 'Which poet was The Thinker first meant to represent?', 'Dante', ['Virgil', 'Homer', 'Petrarch'], 'The Thinker was first meant to represent Dante pondering his poem the Inferno.'],
      ['piece', 'What is The Thinker called in French?', 'Le Penseur', ['Le Rêveur', 'Le Sage', 'Le Silence'], 'The Thinker is known in French as Le Penseur.'],
      ['piece', 'In which town near Paris does a cast of The Thinker mark Rodin’s grave?', 'Meudon', ['Giverny', 'Barbizon', 'Auvers-sur-Oise'], 'A cast of The Thinker stands over the grave of Auguste Rodin and Rose Beuret at Meudon.'],
    ] },
  { id: 'venus-de-milo', name: 'Venus de Milo', ref: 'the Venus de Milo', at: 'Louvre', city: 'Paris',
    wiki: { piece: 'Venus de Milo', place: 'Louvre', origin: 'Milos' },
    facts: [
      ['creator', 'To which Greek sculptor is the Venus de Milo attributed?', 'Alexandros of Antioch', ['Praxiteles', 'Phidias', 'Lysippos'], 'The Venus de Milo is attributed to the Hellenistic Greek sculptor Alexandros of Antioch.'],
      ['origin', 'On which Aegean island was the Venus de Milo found in 1820?', 'Milos', ['Delos', 'Naxos', 'Paros'], 'A farmer found the Venus de Milo in 1820 on the Aegean island of Milos.'],
      ['piece', 'Which Greek goddess is the Venus de Milo believed to depict?', 'Aphrodite', ['Athena', 'Hera', 'Artemis'], 'The Venus de Milo is believed to depict Aphrodite, the Greek goddess of love.'],
      ['piece', 'What is famously missing from the Venus de Milo?', 'her arms', ['her head', 'her feet', 'her base'], 'The Venus de Milo is famous for missing her arms, which have never been found.'],
      ['piece', 'Which French king received the Venus de Milo as a gift in 1821?', 'Louis XVIII', ['Charles X', 'Louis-Philippe', 'Napoleon I'], 'The Marquis de Rivière presented the Venus de Milo to King Louis XVIII in 1821, who gave the statue to the nation.'],
    ] },
  { id: 'winged-victory', name: 'Winged Victory of Samothrace', ref: 'the Winged Victory of Samothrace', at: 'Louvre', city: 'Paris',
    wiki: { piece: 'Winged Victory of Samothrace', place: 'Louvre', origin: 'Samothrace' },
    facts: [
      ['creator', 'Which goddess does the Winged Victory of Samothrace depict?', 'Nike', ['Athena', 'Iris', 'Nemesis'], 'The Winged Victory of Samothrace depicts Nike, the Greek goddess of victory, carved by an unknown Hellenistic sculptor.'],
      ['origin', 'Which French consul discovered the Winged Victory of Samothrace in 1863?', 'Charles Champoiseau', ['Jules Dumont d’Urville', 'Olivier Voutier', 'Auguste Mariette'], 'The French consul Charles Champoiseau discovered the Winged Victory of Samothrace in 1863.'],
      ['piece', 'At the top of which Louvre staircase does the Winged Victory of Samothrace stand?', 'Daru staircase', ['Henri II staircase', 'Mollien staircase', 'Lefuel staircase'], 'The Winged Victory of Samothrace stands at the top of the Louvre’s Daru staircase.'],
      ['piece', 'What does the Winged Victory of Samothrace stand on?', 'a ship’s prow', ['a chariot', 'a column', 'a globe'], 'The Winged Victory of Samothrace stands on a ship’s prow carved in gray marble.'],
      ['piece', 'In which year was a hand of the Winged Victory of Samothrace found?', '1950', ['1891', '1923', '1977'], 'A hand of the Winged Victory of Samothrace was found in 1950 and is displayed near the statue.'],
    ] },
  { id: 'the-kiss', name: 'The Kiss', ref: 'Klimt’s The Kiss', by: 'Gustav Klimt', who: 'the Austrian Symbolist painter', verb: 'painted', at: 'Belvedere', city: 'Vienna',
    wiki: { piece: 'The Kiss (Klimt)', creator: 'Gustav Klimt', place: 'Belvedere, Vienna' },
    facts: [
      ['origin', 'During which phase of his career did Gustav Klimt paint The Kiss?', 'Golden Period', ['Blue Period', 'Rose Period', 'Black Period'], 'Gustav Klimt painted The Kiss in 1907–1908, during his Golden Period.'],
      ['piece', 'Which group of artists did Gustav Klimt co-found in 1897?', 'Vienna Secession', ['Der Blaue Reiter', 'Die Brücke', 'Wiener Werkstätte'], 'Gustav Klimt co-founded the Vienna Secession in 1897, a decade before he painted The Kiss.'],
      ['piece', 'Which precious material covers much of Klimt’s The Kiss?', 'gold leaf', ['silver leaf', 'mother-of-pearl', 'lapis lazuli'], 'Gustav Klimt applied gold leaf across much of The Kiss.'],
      ['piece', 'How much did the Austrian state pay for Klimt’s The Kiss in 1908?', '25,000 crowns', ['5,000 crowns', '100,000 crowns', '2,500 crowns'], 'The Austrian state bought Klimt’s The Kiss for 25,000 crowns at the 1908 Kunstschau exhibition in Vienna.'],
    ] },
  { id: 'american-gothic', name: 'American Gothic', by: 'Grant Wood', who: 'the American Regionalist painter', verb: 'painted', at: 'Art Institute of Chicago', city: 'Chicago',
    wiki: { piece: 'American Gothic', creator: 'Grant Wood', place: 'Art Institute of Chicago', origin: 'American Gothic House' },
    facts: [
      ['origin', 'Which Iowa town’s house inspired American Gothic?', 'Eldon', ['Cedar Rapids', 'Ames', 'Dubuque'], 'Grant Wood painted American Gothic in 1930 after seeing a small house in Eldon, Iowa.'],
      ['piece', 'Who posed as the woman in American Gothic?', 'Nan Wood Graham', ['Jo Hopper', 'Georgia O’Keeffe', 'Hattie Weaver'], 'Grant Wood’s sister Nan Wood Graham posed as the woman in American Gothic.'],
      ['piece', 'Who posed as the man holding the pitchfork in American Gothic?', 'Byron McKeeby', ['Arthur Wood', 'John Steuart Curry', 'Thomas Hart Benton'], 'Grant Wood’s dentist, Byron McKeeby, posed as the man holding the pitchfork in American Gothic.'],
      ['origin', 'Which architectural style of the farmhouse window gives American Gothic its name?', 'Carpenter Gothic', ['Queen Anne', 'Greek Revival', 'Prairie School'], 'American Gothic is named for the Carpenter Gothic window in the farmhouse behind the couple.'],
    ] },
  { id: 'nighthawks', name: 'Nighthawks', by: 'Edward Hopper', who: 'the American realist painter', verb: 'painted', at: 'Art Institute of Chicago', city: 'Chicago',
    wiki: { piece: 'Nighthawks', creator: 'Edward Hopper', place: 'Art Institute of Chicago' },
    facts: [
      ['origin', 'In which year did Edward Hopper finish Nighthawks?', '1942', ['1929', '1936', '1951'], 'Edward Hopper finished Nighthawks in 1942, weeks after the attack on Pearl Harbor.'],
      ['origin', 'Which New York neighborhood suggested the diner in Nighthawks?', 'Greenwich Village', ['Harlem', 'SoHo', 'Brooklyn Heights'], 'Edward Hopper said the diner in Nighthawks was suggested by a restaurant on Greenwich Avenue in Greenwich Village.'],
      ['piece', 'Which brand of cigar is advertised above the diner in Nighthawks?', 'Phillies', ['Dutch Masters', 'Swisher', 'Garcia y Vega'], 'A sign for Phillies cigars hangs above the diner in Nighthawks.'],
      ['piece', 'Who modeled for the red-haired woman in Nighthawks?', 'Jo Hopper', ['Nan Wood Graham', 'Georgia O’Keeffe', 'Gertrude Whitney'], 'Edward Hopper’s wife, the painter Jo Hopper, modeled for the red-haired woman in Nighthawks.'],
    ] },
  { id: 'grande-jatte', name: 'A Sunday on La Grande Jatte', by: 'Georges Seurat', who: 'the French Neo-Impressionist', verb: 'painted', at: 'Art Institute of Chicago', city: 'Chicago',
    wiki: { piece: 'A Sunday Afternoon on the Island of La Grande Jatte', creator: 'Georges Seurat', place: 'Art Institute of Chicago', origin: 'Île de la Jatte' },
    facts: [
      ['origin', 'On which river is the island shown in A Sunday on La Grande Jatte?', 'the Seine', ['the Marne', 'the Loire', 'the Oise'], 'Georges Seurat painted A Sunday on La Grande Jatte from 1884 to 1886, showing Parisians relaxing on an island in the Seine.'],
      ['piece', 'Which technique of tiny dots of color did Seurat use for A Sunday on La Grande Jatte?', 'pointillism', ['impasto', 'sfumato', 'chiaroscuro'], 'A Sunday on La Grande Jatte is the best-known example of pointillism, built from tiny dots of color.'],
      ['piece', 'Which animal does a woman walk on a leash in A Sunday on La Grande Jatte?', 'a monkey', ['a cat', 'a parrot', 'a goat'], 'In A Sunday on La Grande Jatte, a woman in the foreground walks a monkey on a leash.'],
      ['piece', 'Which composer wrote a 1984 musical inspired by A Sunday on La Grande Jatte?', 'Stephen Sondheim', ['Andrew Lloyd Webber', 'Leonard Bernstein', 'Cole Porter'], 'Stephen Sondheim’s 1984 musical Sunday in the Park with George grew from A Sunday on La Grande Jatte.'],
    ] },
  { id: 'arnolfini', name: 'The Arnolfini Portrait', by: 'Jan van Eyck', who: 'the Early Netherlandish painter', verb: 'painted', at: 'National Gallery', city: 'London',
    wiki: { piece: 'Arnolfini Portrait', creator: 'Jan van Eyck', place: 'National Gallery', origin: 'Bruges' },
    facts: [
      ['origin', 'In which year did Jan van Eyck sign and date The Arnolfini Portrait?', '1434', ['1410', '1452', '1478'], 'Jan van Eyck signed and dated The Arnolfini Portrait in 1434 in Bruges.'],
      ['piece', 'Which medium did Jan van Eyck master to give The Arnolfini Portrait its fine detail?', 'oil paint', ['tempera', 'fresco', 'encaustic'], 'The Arnolfini Portrait shows Jan van Eyck’s mastery of oil paint in thin, glowing layers.'],
      ['piece', 'What reflects the whole room in The Arnolfini Portrait?', 'a convex mirror', ['a window', 'a silver plate', 'a water jug'], 'The back wall of The Arnolfini Portrait holds a convex mirror that reflects the room and two more figures.'],
      ['piece', 'What does the Latin signature above the mirror in The Arnolfini Portrait say?', 'Jan van Eyck was here', ['Jan van Eyck made me', 'As I can', 'Bruges, my home'], 'Above the mirror in The Arnolfini Portrait, the Latin words “Johannes de eyck fuit hic” mean Jan van Eyck was here.'],
    ] },
  { id: 'earthly-delights', name: 'The Garden of Earthly Delights', by: 'Hieronymus Bosch', who: 'the Early Netherlandish painter', verb: 'painted', at: 'Prado Museum', city: 'Madrid',
    wiki: { piece: 'The Garden of Earthly Delights', creator: 'Hieronymus Bosch', place: 'Museo del Prado', origin: '\'s-Hertogenbosch' },
    facts: [
      ['origin', 'In which Netherlandish town did Hieronymus Bosch live and work?', '’s-Hertogenbosch', ['Bruges', 'Ghent', 'Antwerp'], 'Hieronymus Bosch painted The Garden of Earthly Delights around 1500 in his home town of ’s-Hertogenbosch.'],
      ['piece', 'What kind of three-panel painting is The Garden of Earthly Delights?', 'triptych', ['diptych', 'predella', 'fresco cycle'], 'The Garden of Earthly Delights is a triptych whose outer wings close over the central panel.'],
      ['piece', 'What do the closed wings of The Garden of Earthly Delights show?', 'the world’s creation', ['the Last Judgment', 'the Flood', 'the Annunciation'], 'When closed, the wings of The Garden of Earthly Delights show the world’s creation in gray tones.'],
      ['piece', 'Which Spanish king acquired The Garden of Earthly Delights?', 'Philip II', ['Charles V', 'Philip IV', 'Ferdinand VI'], 'King Philip II of Spain acquired The Garden of Earthly Delights and sent it to El Escorial in 1593.'],
    ] },
  { id: 'impression-sunrise', name: 'Impression, Sunrise', by: 'Claude Monet', who: 'the French Impressionist', verb: 'painted', at: 'Musée Marmottan Monet', city: 'Paris',
    wiki: { piece: 'Impression, Sunrise', creator: 'Claude Monet', place: 'Musée Marmottan Monet', origin: 'Le Havre' },
    facts: [
      ['origin', 'Which French port does Impression, Sunrise show?', 'Le Havre', ['Marseille', 'Cherbourg', 'Honfleur'], 'Claude Monet painted Impression, Sunrise in 1872, showing the port of Le Havre at dawn.'],
      ['piece', 'Which art movement took its name from Impression, Sunrise?', 'Impressionism', ['Fauvism', 'Pointillism', 'Symbolism'], 'A critic’s mocking review of Impression, Sunrise gave Impressionism its name.'],
      ['piece', 'In which photographer’s former studio was Impression, Sunrise shown in 1874?', 'Nadar', ['Daguerre', 'Atget', 'Disdéri'], 'Impression, Sunrise was first shown in 1874 at the former studio of the photographer Nadar in Paris.'],
      ['piece', 'In which year was Impression, Sunrise stolen from the Musée Marmottan?', '1985', ['1972', '1999', '2004'], 'Armed robbers stole Impression, Sunrise from the Musée Marmottan in 1985, and it was recovered in Corsica in 1990.'],
    ] },
  { id: 'liberty-leading', name: 'Liberty Leading the People', by: 'Eugène Delacroix', who: 'the French Romantic painter', verb: 'painted', at: 'Louvre', city: 'Paris',
    wiki: { piece: 'Liberty Leading the People', creator: 'Eugène Delacroix', place: 'Louvre', origin: 'July Revolution' },
    facts: [
      ['origin', 'Which 1830 uprising does Liberty Leading the People commemorate?', 'July Revolution', ['February Revolution', 'Paris Commune', 'Storming of the Bastille'], 'Eugène Delacroix painted Liberty Leading the People to commemorate the July Revolution of 1830 in Paris.'],
      ['piece', 'Which symbol of France is the figure of Liberty in Liberty Leading the People often identified with?', 'Marianne', ['Joan of Arc', 'Clovis', 'Gaul'], 'The figure of Liberty in Liberty Leading the People is often identified with Marianne, the symbol of France.'],
      ['piece', 'What does Liberty hold aloft in Liberty Leading the People?', 'the tricolor flag', ['a torch', 'a sword', 'a laurel wreath'], 'In Liberty Leading the People, Liberty holds the tricolor flag aloft over the barricade.'],
      ['piece', 'Which Les Misérables character is the pistol-waving boy in Liberty Leading the People said to have inspired?', 'Gavroche', ['Cosette', 'Marius', 'Enjolras'], 'The pistol-waving boy in Liberty Leading the People is said to have inspired Victor Hugo’s Gavroche in Les Misérables.'],
    ] },
  { id: 'raft-of-medusa', name: 'The Raft of the Medusa', by: 'Théodore Géricault', who: 'the French Romantic painter', verb: 'painted', at: 'Louvre', city: 'Paris',
    wiki: { piece: 'The Raft of the Medusa', creator: 'Théodore Géricault', place: 'Louvre', origin: 'French frigate Méduse (1810)' },
    facts: [
      ['origin', 'Off which coast did the frigate in The Raft of the Medusa run aground in 1816?', 'Mauritania', ['Morocco', 'Cape Verde', 'Sierra Leone'], 'The French frigate shown in The Raft of the Medusa ran aground off Mauritania in 1816.'],
      ['piece', 'How many people from the Medusa’s raft were still alive when it was found?', '15', ['3', '40', '72'], 'Only 15 people were still alive when the Medusa’s raft was found after 13 days adrift.'],
      ['piece', 'What did Théodore Géricault study in a hospital morgue for The Raft of the Medusa?', 'corpses', ['shipwrecks', 'sailors', 'storms'], 'Théodore Géricault studied corpses and severed limbs in a Paris hospital morgue to paint The Raft of the Medusa.'],
      ['piece', 'At which 1819 Paris exhibition did The Raft of the Medusa debut?', 'the Salon', ['the Exposition Universelle', 'the Royal Academy', 'the Salon des Refusés'], 'The Raft of the Medusa debuted at the Salon of 1819 in Paris.'],
    ] },
  { id: 'wanderer-fog', name: 'Wanderer above the Sea of Fog', by: 'Caspar David Friedrich', who: 'the German Romantic painter', verb: 'painted', at: 'Hamburger Kunsthalle', city: 'Hamburg',
    wiki: { piece: 'Wanderer above the Sea of Fog', creator: 'Caspar David Friedrich', place: 'Hamburger Kunsthalle', origin: 'Elbe Sandstone Mountains' },
    facts: [
      ['origin', 'Around which year did Caspar David Friedrich paint Wanderer above the Sea of Fog?', '1818', ['1795', '1840', '1862'], 'Caspar David Friedrich painted Wanderer above the Sea of Fog around 1818.'],
      ['piece', 'Which art movement is Wanderer above the Sea of Fog a symbol of?', 'Romanticism', ['Realism', 'Baroque', 'Neoclassicism'], 'Wanderer above the Sea of Fog has become a symbol of Romanticism and the individual facing nature.'],
      ['origin', 'Which German mountains inspired the rocks in Wanderer above the Sea of Fog?', 'Elbe Sandstone Mountains', ['Harz Mountains', 'Black Forest', 'Bavarian Alps'], 'The rocks in Wanderer above the Sea of Fog are based on the Elbe Sandstone Mountains near Dresden.'],
      ['piece', 'What German term describes the man seen from behind in Wanderer above the Sea of Fog?', 'Rückenfigur', ['Doppelgänger', 'Sehnsucht', 'Wanderlust'], 'The man in Wanderer above the Sea of Fog is a Rückenfigur, a figure seen from behind.'],
    ] },
  { id: 'hay-wain', name: 'The Hay Wain', by: 'John Constable', who: 'the English landscape painter', verb: 'painted', at: 'National Gallery', city: 'London',
    wiki: { piece: 'The Hay Wain', creator: 'John Constable', place: 'National Gallery', origin: 'Flatford Mill' },
    facts: [
      ['origin', 'Which English river appears in The Hay Wain?', 'River Stour', ['River Thames', 'River Avon', 'River Severn'], 'John Constable painted The Hay Wain in 1821, showing a cart crossing the River Stour in Suffolk.'],
      ['piece', 'Which country’s king awarded The Hay Wain a gold medal in 1824?', 'France', ['Belgium', 'Spain', 'the Netherlands'], 'The Hay Wain won a gold medal from the King of France at the Paris Salon in 1824.'],
      ['piece', 'Whose cottage stands at the left of The Hay Wain?', 'Willy Lott', ['Golding Constable', 'Thomas Gainsborough', 'John Dunthorne'], 'The cottage of the farmer Willy Lott stands at the left of The Hay Wain.'],
      ['origin', 'Near which Suffolk mill, owned by Constable’s father, was The Hay Wain painted?', 'Flatford Mill', ['Woodbridge Mill', 'Pakenham Mill', 'Letheringham Mill'], 'The Hay Wain was painted near Flatford Mill, which John Constable’s father owned.'],
    ] },
  { id: 'fighting-temeraire', name: 'The Fighting Temeraire', by: 'J. M. W. Turner', who: 'the English Romantic painter', verb: 'painted', at: 'National Gallery', city: 'London',
    wiki: { piece: 'The Fighting Temeraire', creator: 'J. M. W. Turner', place: 'National Gallery', origin: 'HMS Temeraire (1798)' },
    facts: [
      ['origin', 'In which year did J. M. W. Turner exhibit The Fighting Temeraire?', '1839', ['1815', '1828', '1851'], 'J. M. W. Turner exhibited The Fighting Temeraire at the Royal Academy in 1839.'],
      ['origin', 'In which 1805 battle had the ship in The Fighting Temeraire fought?', 'Trafalgar', ['the Nile', 'Copenhagen', 'Camperdown'], 'The warship in The Fighting Temeraire had fought at Trafalgar in 1805.'],
      ['piece', 'What kind of boat tows the old warship in The Fighting Temeraire?', 'a steam tug', ['a rowing boat', 'a sailing sloop', 'a barge'], 'In The Fighting Temeraire, a steam tug tows the old warship away to be broken up.'],
      ['piece', 'Which Bank of England note issued in 2020 shows The Fighting Temeraire?', '£20 note', ['£5 note', '£10 note', '£50 note'], 'The Fighting Temeraire appears with Turner’s self-portrait on the Bank of England £20 note issued in 2020.'],
    ] },
  { id: 'christ-redeemer', name: 'Christ the Redeemer', by: 'Paul Landowski', who: 'the French sculptor', verb: 'designed', role: 'sculptor',
    wiki: { piece: 'Christ the Redeemer (statue)', creator: 'Paul Landowski', place: 'Corcovado' },
    facts: [
      ['place', 'On which mountain does Christ the Redeemer stand?', 'Corcovado', ['Sugarloaf Mountain', 'Pedra da Gávea', 'Pico da Tijuca'], 'Christ the Redeemer stands on Corcovado mountain above Rio de Janeiro.'],
      ['origin', 'In which year was Christ the Redeemer completed?', '1931', ['1908', '1922', '1950'], 'Christ the Redeemer was completed in 1931 after nine years of construction.'],
      ['piece', 'In which year was Christ the Redeemer named one of the New Seven Wonders of the World?', '2007', ['1999', '2012', '2016'], 'Christ the Redeemer was named one of the New Seven Wonders of the World in 2007.'],
      ['piece', 'Which stone tiles cover Christ the Redeemer?', 'soapstone', ['marble', 'granite', 'limestone'], 'Christ the Redeemer is made of reinforced concrete covered in a mosaic of soapstone tiles.'],
      ['piece', 'Which Romanian sculptor made the face of Christ the Redeemer?', 'Gheorghe Leonida', ['Constantin Brâncuși', 'Ion Jalea', 'Oscar Han'], 'The Romanian sculptor Gheorghe Leonida made the face of Christ the Redeemer.'],
    ] },
  { id: 'nefertiti-bust', name: 'Bust of Nefertiti', ref: 'the Bust of Nefertiti', by: 'Thutmose', who: 'the Egyptian royal sculptor', verb: 'made', role: 'sculptor', at: 'Neues Museum', city: 'Berlin',
    wiki: { piece: 'Nefertiti Bust', creator: 'Thutmose (sculptor)', place: 'Neues Museum', origin: 'Amarna' },
    facts: [
      ['origin', 'In which Egyptian city was the Bust of Nefertiti found in 1912?', 'Amarna', ['Thebes', 'Memphis', 'Giza'], 'German archaeologists found the Bust of Nefertiti in 1912 in the sculptor Thutmose’s workshop at Amarna.'],
      ['piece', 'Which pharaoh was the husband of the queen shown in the Bust of Nefertiti?', 'Akhenaten', ['Tutankhamun', 'Ramesses II', 'Amenhotep III'], 'The Bust of Nefertiti portrays the queen of the pharaoh Akhenaten.'],
      ['piece', 'What is the left eye of the Bust of Nefertiti missing?', 'its inlay', ['its paint', 'its lid', 'its brow'], 'The left eye of the Bust of Nefertiti is missing its inlay, while the right eye has one of quartz.'],
      ['origin', 'Which German archaeologist led the dig that found the Bust of Nefertiti?', 'Ludwig Borchardt', ['Heinrich Schliemann', 'Howard Carter', 'Flinders Petrie'], 'Ludwig Borchardt led the German excavation that found the Bust of Nefertiti.'],
    ] },
  { id: 'school-of-athens', name: 'The School of Athens', by: 'Raphael', who: 'the Italian High Renaissance painter', verb: 'painted',
    wiki: { piece: 'The School of Athens', creator: 'Raphael', place: 'Raphael Rooms' },
    facts: [
      ['place', 'In which suite of Vatican rooms is The School of Athens painted?', 'Raphael Rooms', ['Borgia Apartments', 'Pauline Chapel', 'Niccoline Chapel'], 'The School of Athens is a fresco in the Raphael Rooms of the Apostolic Palace in Vatican City.'],
      ['origin', 'Which pope commissioned The School of Athens?', 'Pope Julius II', ['Pope Leo X', 'Pope Clement VII', 'Pope Alexander VI'], 'Pope Julius II commissioned the fresco The School of Athens, which was finished around 1511.'],
      ['piece', 'Which two philosophers stand at the center of The School of Athens?', 'Plato and Aristotle', ['Socrates and Plato', 'Pythagoras and Euclid', 'Diogenes and Zeno'], 'Plato and Aristotle walk together at the center of The School of Athens.'],
      ['piece', 'Which artist is thought to be the model for Plato in The School of Athens?', 'Leonardo da Vinci', ['Michelangelo', 'Donato Bramante', 'Donatello'], 'The figure of Plato in The School of Athens is thought to be modeled on Leonardo da Vinci.'],
      ['piece', 'Which artist appears brooding on the steps as Heraclitus in The School of Athens?', 'Michelangelo', ['Leonardo da Vinci', 'Sodoma', 'Perugino'], 'Raphael added Michelangelo as the brooding Heraclitus on the steps of The School of Athens.'],
    ] },
  { id: 'pieta', name: 'Pietà', ref: 'the Pietà', by: 'Michelangelo', who: 'the Italian Renaissance sculptor', verb: 'carved', role: 'sculptor',
    wiki: { piece: 'Pietà (Michelangelo)', creator: 'Michelangelo', place: 'St. Peter\'s Basilica' },
    facts: [
      ['place', 'In which basilica is Michelangelo’s Pietà displayed?', 'St. Peter’s Basilica', ['St. Mark’s Basilica', 'Santa Maria Maggiore', 'St. John Lateran'], 'Michelangelo’s Pietà is displayed in St. Peter’s Basilica in Vatican City.'],
      ['origin', 'In which year did Michelangelo finish the Pietà?', '1499', ['1475', '1512', '1534'], 'Michelangelo finished the Pietà in 1499, when he was in his early twenties.'],
      ['piece', 'Whom does Mary hold in the Pietà?', 'the body of Jesus', ['the infant John', 'a lamb', 'Saint Joseph'], 'The Pietà shows Mary holding the body of Jesus after the Crucifixion.'],
      ['piece', 'Where did Michelangelo carve his signature on the Pietà?', 'Mary’s sash', ['the base', 'Jesus’s arm', 'the rock'], 'The Pietà is the only work Michelangelo signed, carving his name on Mary’s sash.'],
      ['piece', 'In which year did a man attack the Pietà with a hammer?', '1972', ['1958', '1985', '1999'], 'A man attacked the Pietà with a hammer in 1972, and the statue now stands behind bulletproof glass.'],
    ] },
  { id: 'whistlers-mother', name: 'Whistler’s Mother', by: 'James McNeill Whistler', who: 'the American-born painter', verb: 'painted', at: 'Musée d’Orsay', city: 'Paris',
    wiki: { piece: 'Whistler\'s Mother', creator: 'James McNeill Whistler', place: 'Musée d\'Orsay' },
    facts: [
      ['origin', 'In which year did James McNeill Whistler paint Whistler’s Mother?', '1871', ['1855', '1884', '1899'], 'James McNeill Whistler painted Whistler’s Mother in London in 1871.'],
      ['piece', 'With which musical word does the official title of Whistler’s Mother begin?', 'Arrangement', ['Nocturne', 'Symphony', 'Harmony'], 'The official title of Whistler’s Mother is Arrangement in Grey and Black No. 1.'],
      ['piece', 'Who is the sitter of Whistler’s Mother?', 'Anna McNeill Whistler', ['Jo Hiffernan', 'Maud Franklin', 'Beatrix Godwin'], 'Whistler’s Mother portrays Anna McNeill Whistler, the painter’s mother, seated in profile.'],
      ['piece', 'In which year did the French state buy Whistler’s Mother?', '1891', ['1880', '1905', '1920'], 'The French state bought Whistler’s Mother in 1891, making it the first painting by an American artist in the national collection.'],
    ] },
  { id: 'boating-party', name: 'Luncheon of the Boating Party', by: 'Pierre-Auguste Renoir', who: 'the French Impressionist', verb: 'painted', at: 'Phillips Collection', city: 'Washington, D.C.',
    wiki: { piece: 'Luncheon of the Boating Party', creator: 'Pierre-Auguste Renoir', place: 'The Phillips Collection', origin: 'Maison Fournaise' },
    facts: [
      ['origin', 'At which riverside restaurant is Luncheon of the Boating Party set?', 'Maison Fournaise', ['La Grenouillère', 'Café Guerbois', 'Le Procope'], 'Pierre-Auguste Renoir painted Luncheon of the Boating Party in 1881 on the balcony of the Maison Fournaise in Chatou.'],
      ['piece', 'Who bought Luncheon of the Boating Party in 1923?', 'Duncan Phillips', ['Albert C. Barnes', 'Henry Clay Frick', 'Solomon Guggenheim'], 'Duncan Phillips bought Luncheon of the Boating Party in 1923 for his museum in Washington.'],
      ['piece', 'Which future wife of Renoir holds a small dog in Luncheon of the Boating Party?', 'Aline Charigot', ['Suzanne Valadon', 'Berthe Morisot', 'Mary Cassatt'], 'Aline Charigot, who later married Renoir, holds a small dog in Luncheon of the Boating Party.'],
      ['piece', 'Which painter sits astride a chair in Luncheon of the Boating Party?', 'Gustave Caillebotte', ['Édouard Manet', 'Claude Monet', 'Edgar Degas'], 'The painter Gustave Caillebotte sits astride a chair in the lower right of Luncheon of the Boating Party.'],
    ] },
  { id: 'the-gleaners', name: 'The Gleaners', by: 'Jean-François Millet', who: 'the French Realist painter', verb: 'painted', at: 'Musée d’Orsay', city: 'Paris',
    wiki: { piece: 'The Gleaners', creator: 'Jean-François Millet', place: 'Musée d\'Orsay', origin: 'Barbizon' },
    facts: [
      ['origin', 'In which year did Jean-François Millet exhibit The Gleaners at the Paris Salon?', '1857', ['1840', '1868', '1879'], 'Jean-François Millet exhibited The Gleaners at the Paris Salon in 1857.'],
      ['piece', 'What are the three women doing in The Gleaners?', 'gathering leftover grain', ['planting potatoes', 'washing linen', 'herding sheep'], 'The three women in The Gleaners are gathering leftover grain after the harvest.'],
      ['origin', 'In which village near Fontainebleau did Millet live while painting The Gleaners?', 'Barbizon', ['Giverny', 'Pont-Aven', 'Argenteuil'], 'Jean-François Millet painted The Gleaners while living at Barbizon, near the Forest of Fontainebleau.'],
      ['piece', 'What did some critics fear The Gleaners showed sympathy for?', 'socialism', ['monarchy', 'the Church', 'the army'], 'Some critics attacked The Gleaners for its supposed sympathy with socialism and the rural poor.'],
    ] },
  { id: 'olympia', name: 'Olympia', ref: 'Manet’s Olympia', by: 'Édouard Manet', who: 'the French painter', verb: 'painted', at: 'Musée d’Orsay', city: 'Paris',
    wiki: { piece: 'Olympia (Manet)', creator: 'Édouard Manet', place: 'Musée d\'Orsay' },
    facts: [
      ['origin', 'At which 1865 exhibition did Manet’s Olympia cause a scandal?', 'Paris Salon', ['Salon des Refusés', 'Royal Academy', 'Exposition Universelle'], 'Édouard Manet painted Olympia in 1863, and the painting caused a scandal at the Paris Salon of 1865.'],
      ['piece', 'Which Titian painting inspired the pose in Manet’s Olympia?', 'Venus of Urbino', ['Sacred and Profane Love', 'Danaë', 'Bacchus and Ariadne'], 'The pose in Manet’s Olympia is based on Titian’s Venus of Urbino.'],
      ['piece', 'Which animal stands at the foot of the bed in Manet’s Olympia?', 'a black cat', ['a lapdog', 'a parrot', 'a monkey'], 'At the foot of the bed in Manet’s Olympia, a black cat arches its back.'],
      ['piece', 'Who modeled for Manet’s Olympia?', 'Victorine Meurent', ['Berthe Morisot', 'Suzanne Leenhoff', 'Méry Laurent'], 'Victorine Meurent, herself a painter, modeled for Manet’s Olympia.'],
    ] },
  { id: 'soup-cans', name: 'Campbell’s Soup Cans', by: 'Andy Warhol', who: 'the American Pop artist', verb: 'made', at: 'Museum of Modern Art', city: 'New York City',
    wiki: { piece: 'Campbell\'s Soup Cans', creator: 'Andy Warhol', place: 'Museum of Modern Art', origin: 'Ferus Gallery' },
    facts: [
      ['piece', 'How many canvases make up Andy Warhol’s Campbell’s Soup Cans?', '32', ['12', '50', '100'], 'Andy Warhol’s Campbell’s Soup Cans is made of 32 canvases, one for each soup variety then sold.'],
      ['piece', 'Which art movement did Campbell’s Soup Cans help bring to wide attention in 1962?', 'Pop art', ['Op art', 'Minimalism', 'Abstract Expressionism'], 'Campbell’s Soup Cans helped bring Pop art to wide attention in 1962.'],
      ['origin', 'In which city was Campbell’s Soup Cans first exhibited in 1962?', 'Los Angeles', ['New York City', 'Chicago', 'San Francisco'], 'Campbell’s Soup Cans was first exhibited in 1962 at the Ferus Gallery in Los Angeles.'],
      ['piece', 'How were the 1962 Campbell’s Soup Cans canvases mostly made?', 'painted by hand', ['screen-printed', 'photographed', 'collaged'], 'The 1962 Campbell’s Soup Cans canvases were mostly painted by hand, before Andy Warhol turned to silkscreen printing.'],
    ] },
  { id: 'demoiselles', name: 'Les Demoiselles d’Avignon', by: 'Pablo Picasso', who: 'the Spanish artist', verb: 'painted', at: 'Museum of Modern Art', city: 'New York City',
    wiki: { piece: 'Les Demoiselles d\'Avignon', creator: 'Pablo Picasso', place: 'Museum of Modern Art' },
    facts: [
      ['origin', 'In which year did Pablo Picasso paint Les Demoiselles d’Avignon?', '1907', ['1899', '1912', '1921'], 'Pablo Picasso painted Les Demoiselles d’Avignon in Paris in 1907.'],
      ['piece', 'Which movement does Les Demoiselles d’Avignon foreshadow?', 'Cubism', ['Fauvism', 'Surrealism', 'Dada'], 'Les Demoiselles d’Avignon broke up space and form in a way that led to Cubism.'],
      ['piece', 'Which art influenced the mask-like faces in Les Demoiselles d’Avignon?', 'African masks', ['Japanese prints', 'Byzantine icons', 'Aztec codices'], 'Some faces in Les Demoiselles d’Avignon show the influence of African masks and ancient Iberian sculpture.'],
      ['origin', 'Which Barcelona street gives Les Demoiselles d’Avignon its title?', 'Carrer d’Avinyó', ['La Rambla', 'Carrer de Montcada', 'Passeig de Gràcia'], 'The title Les Demoiselles d’Avignon refers to Carrer d’Avinyó, a street in Barcelona.'],
    ] },
  { id: 'treachery-of-images', name: 'The Treachery of Images', by: 'René Magritte', who: 'the Belgian Surrealist', verb: 'painted',
    wiki: { piece: 'The Treachery of Images', creator: 'René Magritte', place: 'Los Angeles County Museum of Art' },
    facts: [
      ['place', 'Which Los Angeles museum holds The Treachery of Images?', 'LACMA', ['the Getty', 'the Broad', 'MOCA'], 'The Treachery of Images is held by LACMA, the Los Angeles County Museum of Art.'],
      ['origin', 'In which year did René Magritte paint The Treachery of Images?', '1929', ['1917', '1936', '1948'], 'René Magritte painted The Treachery of Images in 1929.'],
      ['piece', 'What object does The Treachery of Images show?', 'a pipe', ['an apple', 'a bowler hat', 'a key'], 'The Treachery of Images shows a pipe painted like an advertisement.'],
      ['piece', 'Which French sentence appears in The Treachery of Images?', 'Ceci n’est pas une pipe', ['Ceci est une pipe', 'Voici une pipe', 'La pipe n’existe pas'], 'Magritte wrote “Ceci n’est pas une pipe” (This is not a pipe) beneath the object in The Treachery of Images.'],
      ['piece', 'Which philosopher wrote an essay called This Is Not a Pipe about The Treachery of Images?', 'Michel Foucault', ['Jean-Paul Sartre', 'Roland Barthes', 'Jacques Derrida'], 'Michel Foucault wrote an essay called This Is Not a Pipe about The Treachery of Images.'],
    ] },
  { id: 'two-fridas', name: 'The Two Fridas', by: 'Frida Kahlo', who: 'the Mexican painter', verb: 'painted', at: 'Museo de Arte Moderno', city: 'Mexico City',
    wiki: { piece: 'The Two Fridas', creator: 'Frida Kahlo', place: 'Museo de Arte Moderno' },
    facts: [
      ['origin', 'In which year did Frida Kahlo paint The Two Fridas?', '1939', ['1925', '1946', '1953'], 'Frida Kahlo painted The Two Fridas in 1939, the year of her divorce from Diego Rivera.'],
      ['piece', 'What links the exposed hearts of the two figures in The Two Fridas?', 'an artery', ['a ribbon', 'a vine', 'a chain'], 'In The Two Fridas, an artery links the exposed hearts of the two figures.'],
      ['piece', 'Which traditional dress does one Frida wear in The Two Fridas?', 'Tehuana dress', ['charro suit', 'huipil of Yucatán', 'rebozo shawl'], 'One figure in The Two Fridas wears a Tehuana dress from the Isthmus of Tehuantepec, the other a European dress.'],
      ['piece', 'What does the Frida in European dress hold in The Two Fridas?', 'surgical forceps', ['a paintbrush', 'a rose', 'a fan'], 'In The Two Fridas, the Frida in European dress holds surgical forceps to stop the bleeding.'],
    ] },
  { id: 'book-of-kells', name: 'Book of Kells', ref: 'the Book of Kells',
    wiki: { piece: 'Book of Kells', place: 'Trinity College Dublin', origin: 'Iona Abbey' },
    facts: [
      ['creator', 'Who created the Book of Kells around 800?', 'Columban monks', ['Benedictine nuns', 'Viking scribes', 'Roman clerks'], 'The Book of Kells was created by Columban monks around 800.'],
      ['place', 'Which Dublin university displays the Book of Kells?', 'Trinity College', ['University College', 'Dublin City University', 'Maynooth University'], 'The Book of Kells is displayed at Trinity College Dublin.'],
      ['origin', 'On which Scottish island may the Book of Kells have been begun?', 'Iona', ['Skye', 'Mull', 'Arran'], 'The Book of Kells may have been begun on the island of Iona before being taken to Kells in Ireland.'],
      ['piece', 'Which part of the Bible does the Book of Kells contain?', 'the four Gospels', ['the Psalms', 'the Book of Genesis', 'the Book of Revelation'], 'The Book of Kells contains the four Gospels in Latin.'],
      ['piece', 'On what material is the Book of Kells written?', 'vellum', ['papyrus', 'paper', 'silk'], 'The Book of Kells is written on vellum made from calfskin.'],
      ['piece', 'Which ornate page of the Book of Kells begins Matthew’s account of Christ’s birth?', 'Chi Rho page', ['carpet page', 'canon table', 'portrait page'], 'The Chi Rho page of the Book of Kells, which begins Matthew’s account of Christ’s birth, is among the most ornate in medieval art.'],
    ] },
  { id: 'gates-of-paradise', name: 'Gates of Paradise', ref: 'the Gates of Paradise', by: 'Lorenzo Ghiberti', who: 'the Florentine sculptor', verb: 'made', role: 'sculptor',
    wiki: { piece: 'Gates of Paradise (Ghiberti)', creator: 'Lorenzo Ghiberti', place: 'Florence Baptistery' },
    facts: [
      ['place', 'Which Florence building’s east doors are the Gates of Paradise?', 'the Baptistery', ['the Duomo', 'Santa Croce', 'the Palazzo Vecchio'], 'The Gates of Paradise are the east doors of the Baptistery of Florence.'],
      ['origin', 'For how many years did Lorenzo Ghiberti work on the Gates of Paradise?', '27', ['9', '15', '40'], 'Lorenzo Ghiberti worked on the Gates of Paradise for 27 years, from 1425 to 1452.'],
      ['piece', 'Which artist reportedly gave the Gates of Paradise their name?', 'Michelangelo', ['Donatello', 'Filippo Brunelleschi', 'Giorgio Vasari'], 'Michelangelo reportedly said Ghiberti’s doors were worthy to be the Gates of Paradise.'],
      ['piece', 'How many gilded bronze panels are on the Gates of Paradise?', 'ten', ['eight', 'twelve', 'twenty-eight'], 'The Gates of Paradise have ten gilded bronze panels of Old Testament scenes.'],
      ['place', 'Which Florence museum now holds the original panels of the Gates of Paradise?', 'Museo dell’Opera', ['Uffizi Gallery', 'Bargello', 'Pitti Palace'], 'The original panels of the Gates of Paradise are now in the Museo dell’Opera del Duomo, with copies on the doors.'],
    ] },
  { id: 'ecstasy-teresa', name: 'Ecstasy of Saint Teresa', ref: 'The Ecstasy of Saint Teresa', by: 'Gian Lorenzo Bernini', who: 'the Italian Baroque sculptor', verb: 'carved', role: 'sculptor',
    wiki: { piece: 'Ecstasy of Saint Teresa', creator: 'Gian Lorenzo Bernini', place: 'Santa Maria della Vittoria' },
    facts: [
      ['place', 'In which chapel of a Rome church is The Ecstasy of Saint Teresa?', 'Cornaro Chapel', ['Chigi Chapel', 'Cerasi Chapel', 'Pauline Chapel'], 'The Ecstasy of Saint Teresa is the centerpiece of the Cornaro Chapel in Santa Maria della Vittoria, Rome.'],
      ['origin', 'In which year did Bernini complete The Ecstasy of Saint Teresa?', '1652', ['1620', '1675', '1698'], 'Gian Lorenzo Bernini completed The Ecstasy of Saint Teresa in 1652.'],
      ['piece', 'Which Spanish mystic does The Ecstasy of Saint Teresa show?', 'Teresa of Ávila', ['Catherine of Siena', 'Clare of Assisi', 'Rose of Lima'], 'The Ecstasy of Saint Teresa shows the Spanish mystic Teresa of Ávila in a moment of religious rapture.'],
      ['piece', 'Who holds a golden arrow over the saint in The Ecstasy of Saint Teresa?', 'an angel', ['a dove', 'Saint Joseph', 'a soldier'], 'In The Ecstasy of Saint Teresa, an angel holds a golden arrow over the swooning saint.'],
      ['piece', 'Members of which Venetian family watch The Ecstasy of Saint Teresa from carved boxes?', 'Cornaro family', ['Medici family', 'Borghese family', 'Barberini family'], 'Carved members of the Cornaro family watch The Ecstasy of Saint Teresa from boxes like a theater audience.'],
    ] },
  { id: 'fallingwater', name: 'Fallingwater', by: 'Frank Lloyd Wright', who: 'the American architect', verb: 'designed', role: 'architect',
    wiki: { piece: 'Fallingwater', creator: 'Frank Lloyd Wright', place: 'Mill Run, Pennsylvania', origin: 'Bear Run' },
    facts: [
      ['place', 'In which US state is Fallingwater?', 'Pennsylvania', ['Wisconsin', 'Illinois', 'Arizona'], 'Fallingwater stands over a waterfall in southwestern Pennsylvania.'],
      ['origin', 'Which Pittsburgh family commissioned Fallingwater in 1935?', 'the Kaufmanns', ['the Carnegies', 'the Mellons', 'the Heinzes'], 'Fallingwater was commissioned in 1935 by the Kaufmanns, a Pittsburgh department store family.'],
      ['origin', 'Over which stream is Fallingwater built?', 'Bear Run', ['Laurel Run', 'Cedar Creek', 'Deer Creek'], 'Fallingwater is built directly over a waterfall on Bear Run.'],
      ['piece', 'Which structural feature lets Fallingwater’s terraces reach out over the falls?', 'cantilevers', ['flying buttresses', 'arches', 'domes'], 'Fallingwater’s terraces reach out over the falls on reinforced concrete cantilevers.'],
      ['piece', 'In which year did Fallingwater open to the public as a museum?', '1964', ['1949', '1976', '1988'], 'Fallingwater opened to the public as a museum in 1964 after Edgar Kaufmann Jr. gave the house to a conservancy.'],
    ] },
  { id: 'cloud-gate', name: 'Cloud Gate', by: 'Anish Kapoor', who: 'the British-Indian sculptor', verb: 'designed', role: 'sculptor',
    wiki: { piece: 'Cloud Gate', creator: 'Anish Kapoor', place: 'Millennium Park' },
    facts: [
      ['place', 'In which Chicago park is Cloud Gate?', 'Millennium Park', ['Lincoln Park', 'Jackson Park', 'Washington Park'], 'Cloud Gate stands in Millennium Park in Chicago.'],
      ['origin', 'In which year was Cloud Gate formally dedicated?', '2006', ['1998', '2002', '2012'], 'Cloud Gate was formally dedicated in 2006.'],
      ['piece', 'What nickname do Chicagoans give Cloud Gate?', 'The Bean', ['The Drop', 'The Egg', 'The Mirror'], 'Chicagoans nicknamed Cloud Gate The Bean for its shape.'],
      ['piece', 'What material covers Cloud Gate?', 'stainless steel', ['aluminum', 'chrome glass', 'silver leaf'], 'Cloud Gate is made of 168 polished stainless steel plates welded together.'],
      ['piece', 'Which liquid metal inspired the shape of Cloud Gate?', 'mercury', ['gallium', 'molten silver', 'molten lead'], 'Anish Kapoor said liquid mercury inspired the shape of Cloud Gate.'],
    ] },
  { id: 'hunters-snow', name: 'The Hunters in the Snow', by: 'Pieter Bruegel the Elder', who: 'the Flemish Renaissance painter', verb: 'painted', at: 'Kunsthistorisches Museum', city: 'Vienna',
    wiki: { piece: 'The Hunters in the Snow', creator: 'Pieter Bruegel the Elder', place: 'Kunsthistorisches Museum' },
    facts: [
      ['origin', 'In which year did Pieter Bruegel the Elder paint The Hunters in the Snow?', '1565', ['1540', '1590', '1610'], 'Pieter Bruegel the Elder painted The Hunters in the Snow in Brussels in 1565.'],
      ['origin', 'For which Antwerp merchant did Bruegel paint the seasons series that includes The Hunters in the Snow?', 'Nicolaes Jonghelinck', ['Abraham Ortelius', 'Christophe Plantin', 'Jan Brueghel'], 'The Hunters in the Snow belongs to a series of the seasons painted for the Antwerp merchant Nicolaes Jonghelinck.'],
      ['piece', 'How many hunters trudge home in The Hunters in the Snow?', 'three', ['two', 'five', 'seven'], 'In The Hunters in the Snow, three hunters trudge home with their dogs.'],
      ['piece', 'Which 1972 Andrei Tarkovsky film lingers on The Hunters in the Snow?', 'Solaris', ['Stalker', 'Nostalghia', 'Ivan’s Childhood'], 'Andrei Tarkovsky’s 1972 film Solaris lingers on The Hunters in the Snow.'],
    ] },
  { id: 'third-of-may', name: 'The Third of May 1808', by: 'Francisco Goya', who: 'the Spanish court painter', verb: 'painted', at: 'Prado Museum', city: 'Madrid',
    wiki: { piece: 'The Third of May 1808', creator: 'Francisco Goya', place: 'Museo del Prado', origin: 'Dos de Mayo Uprising' },
    facts: [
      ['origin', 'Whose army’s firing squad appears in The Third of May 1808?', 'Napoleon’s army', ['Wellington’s army', 'the Spanish army', 'the Russian army'], 'The Third of May 1808 shows a firing squad of Napoleon’s army executing Madrid civilians.'],
      ['origin', 'In which year did Francisco Goya paint The Third of May 1808?', '1814', ['1799', '1820', '1828'], 'Francisco Goya painted The Third of May 1808 in 1814, after the French were driven from Spain.'],
      ['piece', 'What color shirt does the central victim wear in The Third of May 1808?', 'white', ['red', 'blue', 'black'], 'The central victim in The Third of May 1808 wears a white shirt and raises his arms.'],
      ['piece', 'Which companion painting by Goya shows the uprising the day before The Third of May 1808?', 'The Second of May 1808', ['The Disasters of War', 'The Colossus', 'Saturn'], 'Goya paired The Third of May 1808 with The Second of May 1808, which shows the uprising the day before.'],
    ] },
  { id: 'the-ambassadors', name: 'The Ambassadors', ref: 'Holbein’s The Ambassadors', by: 'Hans Holbein the Younger', who: 'the German-Swiss painter', verb: 'painted', at: 'National Gallery', city: 'London',
    wiki: { piece: 'The Ambassadors (Holbein)', creator: 'Hans Holbein the Younger', place: 'National Gallery' },
    facts: [
      ['origin', 'In which year did Hans Holbein the Younger paint The Ambassadors?', '1533', ['1509', '1547', '1562'], 'Hans Holbein the Younger painted The Ambassadors in London in 1533.'],
      ['piece', 'Which French diplomat stands at the left of Holbein’s The Ambassadors?', 'Jean de Dinteville', ['Georges de Selve', 'Thomas Cromwell', 'Thomas More'], 'Holbein’s The Ambassadors portrays the French diplomat Jean de Dinteville beside the bishop Georges de Selve.'],
      ['piece', 'What distorted object stretches across the floor of Holbein’s The Ambassadors?', 'a skull', ['a lute', 'a globe', 'a sword'], 'Across the floor of Holbein’s The Ambassadors stretches a skull, distorted so that it snaps into shape only when seen from the side.'],
      ['piece', 'What technique makes the skull in Holbein’s The Ambassadors appear only from one angle?', 'anamorphosis', ['trompe-l’oeil', 'sfumato', 'foreshortening'], 'The skull in Holbein’s The Ambassadors uses anamorphosis, a distortion that resolves from one viewpoint.'],
    ] },
  { id: 'qingming-scroll', name: 'Along the River During the Qingming Festival', by: 'Zhang Zeduan', who: 'the Song dynasty painter', verb: 'painted', at: 'Palace Museum', city: 'Beijing',
    wiki: { piece: 'Along the River During the Qingming Festival', creator: 'Zhang Zeduan', place: 'Palace Museum', origin: 'Kaifeng' },
    facts: [
      ['origin', 'Which Song dynasty capital does Along the River During the Qingming Festival show?', 'Bianjing', ['Lin’an', 'Chang’an', 'Luoyang'], 'Along the River During the Qingming Festival shows daily life in Bianjing, the Northern Song capital now called Kaifeng.'],
      ['origin', 'In which century did Zhang Zeduan paint Along the River During the Qingming Festival?', '12th century', ['9th century', '15th century', '17th century'], 'Zhang Zeduan painted Along the River During the Qingming Festival in the 12th century.'],
      ['piece', 'In what format is Along the River During the Qingming Festival painted?', 'handscroll', ['folding screen', 'hanging scroll', 'album leaf'], 'Along the River During the Qingming Festival is a handscroll more than five meters long.'],
      ['piece', 'Which arched bridge forms the busy center of Along the River During the Qingming Festival?', 'Rainbow Bridge', ['Marco Polo Bridge', 'Jade Belt Bridge', 'Zhaozhou Bridge'], 'A crowded arched Rainbow Bridge forms the busy center of Along the River During the Qingming Festival.'],
    ] },
  { id: 'the-swing', name: 'The Swing', by: 'Jean-Honoré Fragonard', who: 'the French Rococo painter', verb: 'painted', at: 'Wallace Collection', city: 'London',
    wiki: { piece: 'The Swing (Fragonard)', creator: 'Jean-Honoré Fragonard', place: 'Wallace Collection' },
    facts: [
      ['origin', 'In which year did Jean-Honoré Fragonard paint The Swing?', '1767', ['1745', '1789', '1802'], 'Jean-Honoré Fragonard painted The Swing in Paris in 1767.'],
      ['piece', 'To which playful 18th-century style does The Swing belong?', 'Rococo', ['Baroque', 'Neoclassicism', 'Mannerism'], 'The Swing is a celebrated example of Rococo, the playful, ornate style of 18th-century France.'],
      ['piece', 'What flies off the young woman’s foot in The Swing?', 'her shoe', ['her hat', 'a ribbon', 'a fan'], 'In The Swing, the young woman kicks her shoe into the air as she swings.'],
      ['piece', 'Which statue raises a finger to its lips in The Swing?', 'Cupid', ['Venus', 'Mercury', 'Apollo'], 'A statue of Cupid raises a finger to its lips in The Swing, as if asking for secrecy.'],
    ] },
  { id: 'death-of-marat', name: 'The Death of Marat', by: 'Jacques-Louis David', who: 'the French Neoclassical painter', verb: 'painted',
    wiki: { piece: 'The Death of Marat', creator: 'Jacques-Louis David', place: 'Royal Museums of Fine Arts of Belgium', origin: 'Jean-Paul Marat' },
    facts: [
      ['place', 'In which city’s Royal Museums of Fine Arts does The Death of Marat hang?', 'Brussels', ['Paris', 'Lyon', 'Versailles'], 'The Death of Marat hangs in the Royal Museums of Fine Arts of Belgium in Brussels.'],
      ['origin', 'In which year was the revolutionary shown in The Death of Marat killed?', '1793', ['1789', '1799', '1804'], 'Jacques-Louis David painted The Death of Marat soon after the revolutionary Jean-Paul Marat was murdered in 1793.'],
      ['origin', 'Who stabbed the journalist shown in The Death of Marat?', 'Charlotte Corday', ['Marie Antoinette', 'Madame Roland', 'Olympe de Gouges'], 'The Death of Marat shows the journalist dead in his bath after Charlotte Corday stabbed him.'],
      ['piece', 'Why did Jean-Paul Marat work in a bath, as The Death of Marat shows?', 'a skin disease', ['a broken leg', 'the summer heat', 'a fever'], 'Jean-Paul Marat often worked in a medicinal bath to soothe a skin disease, as The Death of Marat shows.'],
      ['piece', 'What dedication is painted on the wooden block in The Death of Marat?', 'À Marat, David', ['Vive la France', 'Liberté', 'Paris, l’an deux'], 'The wooden block beside the bath in The Death of Marat carries the dedication “À Marat, David.”'],
    ] },
  { id: 'sunflowers', name: 'Sunflowers', ref: 'Sunflowers (1888)', by: 'Vincent van Gogh', who: 'the Dutch Post-Impressionist', verb: 'painted', at: 'National Gallery', city: 'London',
    wiki: { piece: 'Sunflowers (Van Gogh series)', creator: 'Vincent van Gogh', place: 'National Gallery', origin: 'Yellow House' },
    facts: [
      ['origin', 'In which southern French town did Van Gogh paint Sunflowers (1888)?', 'Arles', ['Nice', 'Avignon', 'Nîmes'], 'Vincent van Gogh painted Sunflowers (1888) in Arles.'],
      ['origin', 'Whose arrival in Arles did Van Gogh paint Sunflowers (1888) to welcome?', 'Paul Gauguin', ['Émile Bernard', 'Paul Cézanne', 'Henri de Toulouse-Lautrec'], 'Van Gogh painted Sunflowers (1888) to decorate the Yellow House for the arrival of Paul Gauguin.'],
      ['piece', 'How many sunflowers fill the vase in the National Gallery’s Sunflowers (1888)?', 'fifteen', ['six', 'twelve', 'twenty'], 'The National Gallery’s Sunflowers (1888) shows fifteen sunflowers in a vase.'],
      ['piece', 'Which Japanese insurer bought a version of Van Gogh’s Sunflowers in 1987?', 'Yasuda', ['Mitsui', 'Sumitomo', 'Nippon Life'], 'The Japanese insurer Yasuda bought a version of Van Gogh’s Sunflowers in 1987 for a then-record price.'],
    ] },
  { id: 'washington-delaware', name: 'Washington Crossing the Delaware', by: 'Emanuel Leutze', who: 'the German-American painter', verb: 'painted', at: 'Metropolitan Museum', city: 'New York City',
    wiki: { piece: 'Washington Crossing the Delaware (1851 painting)', creator: 'Emanuel Leutze', place: 'Metropolitan Museum of Art', origin: 'Düsseldorf' },
    facts: [
      ['origin', 'In which German city did Emanuel Leutze paint Washington Crossing the Delaware in 1851?', 'Düsseldorf', ['Berlin', 'Munich', 'Hamburg'], 'Emanuel Leutze painted Washington Crossing the Delaware in Düsseldorf in 1851.'],
      ['origin', 'On which night of 1776 did the crossing shown in Washington Crossing the Delaware take place?', 'Christmas night', ['New Year’s Eve', 'Independence Day', 'Thanksgiving night'], 'Washington Crossing the Delaware shows George Washington’s crossing on Christmas night in 1776.'],
      ['piece', 'Which future US president holds the flag in Washington Crossing the Delaware?', 'James Monroe', ['John Adams', 'Thomas Jefferson', 'James Madison'], 'In Washington Crossing the Delaware, the future president James Monroe holds the flag.'],
      ['piece', 'Which flag in Washington Crossing the Delaware had not yet been adopted at the time of the crossing?', 'Stars and Stripes', ['Grand Union Flag', 'Gadsden flag', 'Bunker Hill flag'], 'Washington Crossing the Delaware shows the Stars and Stripes, a flag not adopted until 1777.'],
    ] },
  { id: 'lady-ermine', name: 'Lady with an Ermine', by: 'Leonardo da Vinci', who: 'the Italian Renaissance artist', verb: 'painted', at: 'Czartoryski Museum', city: 'Kraków',
    wiki: { piece: 'Lady with an Ermine', creator: 'Leonardo da Vinci', place: 'Czartoryski Museum' },
    facts: [
      ['origin', 'Around which year did Leonardo da Vinci paint Lady with an Ermine?', '1490', ['1470', '1510', '1525'], 'Leonardo da Vinci painted Lady with an Ermine around 1490 in Milan.'],
      ['piece', 'Who is the sitter of Lady with an Ermine?', 'Cecilia Gallerani', ['Lisa Gherardini', 'Beatrice d’Este', 'Ginevra de’ Benci'], 'Lady with an Ermine portrays Cecilia Gallerani, a young woman at the Milan court of Ludovico Sforza.'],
      ['piece', 'Which Greek word for ermine may pun on the sitter’s surname in Lady with an Ermine?', 'galê', ['lynx', 'mustela', 'herminia'], 'The ermine in Lady with an Ermine may pun on the sitter’s name, since the Greek for ermine is galê.'],
      ['piece', 'Which Nazi official kept Lady with an Ermine in his office during World War II?', 'Hans Frank', ['Hermann Göring', 'Joseph Goebbels', 'Heinrich Himmler'], 'During World War II, the Nazi governor Hans Frank kept Lady with an Ermine in his Kraków office.'],
    ] },
  { id: 'sleeping-gypsy', name: 'The Sleeping Gypsy', by: 'Henri Rousseau', who: 'the French naïve painter', verb: 'painted', at: 'Museum of Modern Art', city: 'New York City',
    wiki: { piece: 'The Sleeping Gypsy', creator: 'Henri Rousseau', place: 'Museum of Modern Art' },
    facts: [
      ['origin', 'In which year did Henri Rousseau paint The Sleeping Gypsy?', '1897', ['1880', '1905', '1912'], 'Henri Rousseau painted The Sleeping Gypsy in 1897.'],
      ['piece', 'Which animal sniffs the sleeper in The Sleeping Gypsy?', 'a lion', ['a tiger', 'a jackal', 'a camel'], 'In The Sleeping Gypsy, a lion sniffs at a woman asleep in the desert moonlight.'],
      ['piece', 'Which instrument lies beside the sleeper in The Sleeping Gypsy?', 'a mandolin', ['a lute', 'a guitar', 'a violin'], 'In The Sleeping Gypsy, a mandolin lies beside the sleeping woman.'],
      ['piece', 'What job earned the painter of The Sleeping Gypsy the nickname Le Douanier?', 'toll collector', ['postman', 'schoolteacher', 'lighthouse keeper'], 'Henri Rousseau, painter of The Sleeping Gypsy, was nicknamed Le Douanier for his job as a toll collector.'],
    ] },
  { id: 'wedding-cana', name: 'The Wedding at Cana', by: 'Paolo Veronese', who: 'the Venetian Renaissance painter', verb: 'painted', at: 'Louvre', city: 'Paris',
    wiki: { piece: 'The Wedding at Cana', creator: 'Paolo Veronese', place: 'Louvre', origin: 'San Giorgio Maggiore, Venice' },
    facts: [
      ['origin', 'For which Venetian monastery’s refectory did Veronese paint The Wedding at Cana?', 'San Giorgio Maggiore', ['San Zaccaria', 'Santa Maria Gloriosa', 'San Marco'], 'Paolo Veronese painted The Wedding at Cana in 1563 for the refectory of San Giorgio Maggiore in Venice.'],
      ['origin', 'Whose troops took The Wedding at Cana from Venice to Paris in 1797?', 'Napoleon’s troops', ['Austrian troops', 'British agents', 'Venetian merchants'], 'Napoleon’s troops took The Wedding at Cana from Venice to Paris in 1797.'],
      ['piece', 'What record does The Wedding at Cana hold in the Louvre?', 'largest painting', ['oldest painting', 'most visited painting', 'first painting bought'], 'The Wedding at Cana is the largest painting in the Louvre.'],
      ['piece', 'Which painting hangs opposite The Wedding at Cana in the Louvre?', 'the Mona Lisa', ['Liberty Leading the People', 'The Raft of the Medusa', 'Las Meninas'], 'The Wedding at Cana hangs opposite the Mona Lisa in the Louvre’s Salle des États.'],
    ] },
  { id: 'water-lilies', name: 'Water Lilies at the Orangerie', ref: 'the Orangerie Water Lilies', by: 'Claude Monet', who: 'the French Impressionist', verb: 'painted', at: 'Musée de l’Orangerie', city: 'Paris',
    wiki: { piece: 'Water Lilies (Monet series)', creator: 'Claude Monet', place: 'Musée de l\'Orangerie', origin: 'Giverny' },
    facts: [
      ['origin', 'In which village was the water garden Monet painted for the Orangerie Water Lilies?', 'Giverny', ['Barbizon', 'Argenteuil', 'Étretat'], 'Claude Monet painted the Orangerie Water Lilies from the water garden at his home in Giverny.'],
      ['piece', 'Which event did Monet mark by offering the Orangerie Water Lilies to France?', 'Armistice of 1918', ['Treaty of Versailles', 'Liberation of Paris', 'Bastille Day 1919'], 'Claude Monet offered the Orangerie Water Lilies to France to mark the Armistice of 1918.'],
      ['piece', 'What shape are the rooms that display the Orangerie Water Lilies?', 'oval', ['square', 'hexagonal', 'octagonal'], 'The Orangerie Water Lilies wrap around the walls of two oval rooms.'],
      ['piece', 'In which year did the Orangerie Water Lilies go on public display?', '1927', ['1914', '1935', '1950'], 'The Orangerie Water Lilies went on public display in 1927, months after Claude Monet’s death.'],
    ] },
];

const capital = (text) => text[0].toUpperCase() + text.slice(1);
const ORDER = { creator: 0, place: 1, origin: 2, piece: 3 };
const CREATORS = [...new Set(ARTWORKS.filter((a) => a.by).map((a) => a.by))];
const PLACES = [...new Set(ARTWORKS.filter((a) => a.at).map((a) => a.at))];
const pick = (pool, answer, seed) => shuffle(pool.filter((x) => x !== answer), rngFor(seed)).slice(0, 3);

/** Each fact with its picture role: creator, place, origin or piece. */
export function artFacts(art) {
  const ref = art.ref ?? art.name;
  const seed = `art|${art.id}`;
  const facts = art.facts.map(([tag, q, a, d, f]) => ({ tag, fact: F(q, a, d, f) }));
  if (art.by && !art.facts.some(([tag]) => tag === 'creator')) {
    facts.push({ tag: 'creator', fact: F(`Which ${art.role ?? 'artist'} ${art.verb} ${ref}?`, art.by, pick(CREATORS, art.by, `${seed}|by`),
      `${capital(ref)} was ${art.verb} by ${art.who} ${art.by}.`) });
  }
  if (art.at && !art.facts.some(([tag]) => tag === 'place')) {
    facts.push({ tag: 'place', fact: F(`Which museum displays ${ref} today?`, art.at, pick(PLACES, art.at, `${seed}|at`),
      `${capital(ref)} is displayed today at the ${art.at} in ${art.city}.`) });
  }
  // Creator first, then where it is, then the written facts in order (origin, relevance, detail, deep cut).
  return facts.map((x, i) => [x, i]).sort(([a, i], [b, j]) => (ORDER[a.tag] < 2 || ORDER[b.tag] < 2 ? ORDER[a.tag] - ORDER[b.tag] : 0) || i - j).map(([x]) => x);
}

export const ART_LIBRARY = ARTWORKS.map((art) => T(art.id, art.name, artFacts(art).map((x) => x.fact)));
export const ART_STATIC_IDS = ['mona-lisa', 'starry-night', 'the-scream', 'guernica', 'david', 'sunflowers', 'american-gothic'];

/** Seven Art topics for every scheduled date (see rotation.js). */
export function artSchedule(dates, reserved = {}) {
  return rotationSchedule({ name: 'art', library: ART_LIBRARY, dates, reserved });
}

export default rotatingCategory({
  id: 'art',
  name: 'Art',
  icon: 'icon-palette',
  blurb: 'Famous paintings, sculptures and buildings, the artists who made them and where they are today.',
  // Joins Daily Random from the first date nobody has played yet, like the categories before it.
  randomFrom: '2026-12-05',
  library: ART_LIBRARY,
  staticIds: ART_STATIC_IDS,
});
