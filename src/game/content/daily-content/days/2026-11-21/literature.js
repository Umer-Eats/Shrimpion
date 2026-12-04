import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('literature', 'bravenew'),
  T('three-kingdoms', 'Romance of the Three Kingdoms', [
    F("Which country is Romance of the Three Kingdoms from?", "China", ["Japan", "Korea", "Mongolia"], "The novel Romance of the Three Kingdoms is from China."),
    F("Which dynasty's collapse does it tell of?", "Han", ["Tang", "Ming", "Qin"], "Romance of the Three Kingdoms tells of the Han collapse."),
    F("Which three heroes swear brotherhood in a peach garden?", "Liu Bei and friends", ["Cao Cao and friends", "Sun Quan and friends", "Lü Bu and friends"], "Liu Bei and friends Guan Yu and Zhang Fei swear brotherhood."),
    F("Which brilliant strategist uses a fan in the novel?", "Zhuge Liang", ["Cao Cao", "Sima Yi", "Zhou Yu"], "In Romance of the Three Kingdoms, the strategist Zhuge Liang carries a fan."),
    F("Which famous battle burns a fleet at Red Cliffs?", "Battle of Red Cliffs", ["Battle of Guandu", "Battle of Yiling", "Battle of Xiaoting"], "The Battle of Red Cliffs burns the fleet."),
    F("Who is credited with writing the novel?", "Luo Guanzhong", ["Cao Xueqin", "Wu Cheng'en", "Shi Nai'an"], "Luo Guanzhong is traditionally credited with writing the Chinese novel Romance of the Three Kingdoms."),
  ]),
  T('solzhenitsyn', 'Aleksandr Solzhenitsyn', [
    F("Which country was Solzhenitsyn from?", "Russia", ["Ukraine", "Poland", "Latvia"], "Aleksandr Solzhenitsyn was from Russia."),
    F("Which Soviet prison camps did Solzhenitsyn expose?", "the Gulag", ["the Kremlin", "the Lubyanka only", "the dachas"], "Aleksandr Solzhenitsyn exposed the Gulag."),
    F("Which short novel follows a prisoner through one day?", "Ivan Denisovich", ["Cancer Ward", "The First Circle", "Matryona's Home"], "One Day in the Life of Ivan Denisovich covers a single day."),
    F("Which prize did Solzhenitsyn win in 1970?", "Nobel Prize", ["Lenin Prize", "Pulitzer", "Booker"], "Aleksandr Solzhenitsyn won the Nobel Prize in 1970."),
    F("Where did Solzhenitsyn live in exile?", "Vermont", ["Paris", "London", "Berlin"], "Aleksandr Solzhenitsyn lived in Vermont."),
    F("Which multi-volume work documented the camps?", "The Gulag Archipelago", ["War and Peace", "Doctor Zhivago", "Life and Fate"], "Aleksandr Solzhenitsyn wrote The Gulag Archipelago."),
  ]),
  T('eugene-oneill', "Eugene O'Neill", [
    F("Which country was Eugene O'Neill from?", "USA", ["Ireland", "UK", "Canada"], "O'Neill was from the USA."),
    F("Which O'Neill play follows one family over one day?", "Long Day's Journey", ["The Iceman Cometh", "Desire Under the Elms", "Anna Christie"], "Long Day's Journey Into Night spans one day."),
    F("How many Pulitzer Prizes for Drama did O'Neill win?", "four", ["one", "two", "six"], "O'Neill won four Pulitzers."),
    F("Which prize did O'Neill win in 1936?", "Nobel Prize", ["Tony Award", "Oscar", "Booker"], "Eugene O'Neill won the Nobel Prize in 1936."),
    F("Where was O'Neill born?", "a hotel room", ["a ship", "a theater", "a train"], "Eugene O'Neill was born in a hotel room."),
    F("Which Charlie Chaplin wife was O'Neill's daughter?", "Oona", ["Paulette", "Lita", "Mildred"], "Eugene O'Neill’s daughter Oona married Chaplin."),
  ]),
  T('neruda', 'Pablo Neruda', [
    F("Which country was Pablo Neruda from?", "Chile", ["Argentina", "Peru", "Mexico"], "Pablo Neruda was from Chile."),
    F("Which Neruda collection has twenty love poems?", "Twenty Love Poems", ["Canto General", "Odes", "Residence on Earth"], "Pablo Neruda wrote Twenty Love Poems and a Song of Despair."),
    F("Which prize did Neruda win in 1971?", "Nobel Prize", ["Cervantes Prize", "Pulitzer", "Goethe Prize"], "In 1971, Pablo Neruda won the Nobel Prize."),
    F("Which everyday things did Neruda praise in his Odes?", "onions and socks", ["kings and queens", "wars", "clouds only"], "Pablo Neruda’s odes praise onions and socks."),
    F("Which film is about a postman befriending Neruda?", "Il Postino", ["Cinema Paradiso", "Amarcord", "Life Is Beautiful"], "The film Il Postino shows a postman’s friendship with Pablo Neruda."),
    F("Was Pablo Neruda his real name?", "no, a pen name", ["yes", "a nickname only", "a title"], "Pablo Neruda was no, a pen name."),
  ]),
  T('harlem-renaissance', 'The Harlem Renaissance', [
    F("Which New York neighborhood gave the movement its name?", "Harlem", ["Brooklyn", "Bronx", "Queens"], "The renaissance of Black literature and arts named for Harlem flowered in that New York neighborhood."),
    F("In which decade did the Harlem Renaissance peak?", "1920s", ["1890s", "1950s", "1970s"], "The Harlem Renaissance peaked in the 1920s."),
    F("Which poet wrote The Negro Speaks of Rivers?", "Langston Hughes", ["Countee Cullen", "Claude McKay", "Jean Toomer"], "Langston Hughes wrote The Negro Speaks of Rivers."),
    F("Which author wrote Their Eyes Were Watching God?", "Zora Neale Hurston", ["Toni Morrison", "Alice Walker", "Nella Larsen"], "Zora Neale Hurston wrote the novel Their Eyes Were Watching God."),
    F("Which music was the soundtrack of the movement?", "jazz", ["opera", "punk", "polka"], "The Harlem Renaissance’s soundtrack was jazz."),
    F("Which Harlem club featured Duke Ellington?", "Cotton Club", ["Blue Note", "Village Vanguard", "Birdland"], "During the Harlem Renaissance, Duke Ellington played the Cotton Club."),
  ]),
  T('edward-lear', "Edward Lear's Nonsense", [
    F("Which form of short comic poem did Edward Lear popularize?", "limerick", ["haiku", "sonnet", "ode"], "Lear popularized the limerick."),
    F("Which two animals go to sea in a pea-green boat?", "an owl and a cat", ["a duck and a kangaroo", "a pig and a turkey", "a dog and a fiddle"], "In Lear's poem, an owl and a cat go to sea."),
    F("With what spoon do the Owl and Pussy-cat eat?", "a runcible spoon", ["a silver spoon", "a wooden spoon", "a soup spoon"], "Edward Lear's Nonsense eat with a runcible spoon."),
    F("Which creature has a nose that lights up?", "the Dong", ["the Jumblies", "the Pobble", "the Quangle Wangle"], "A luminous nose belongs to the Dong."),
    F("What did the Jumblies go to sea in?", "a sieve", ["a boot", "a bowl", "a hat"], "Edward Lear's Nonsense went to sea in a sieve."),
    F("Who did Lear teach drawing to?", "Queen Victoria", ["Prince Albert", "Charles Darwin", "Charles Dickens"], "Edward Lear's Nonsense gave lessons to Queen Victoria."),
  ]),
];
