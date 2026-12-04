import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'baimudan'),
  T('butterfly-pea', 'Butterfly Pea Flower Tea', [
    F("What color is butterfly pea flower tea?", "blue", ["red", "yellow", "green"], "Butterfly pea flower tea brews a vivid blue."),
    F("What happens when you add lemon to butterfly pea tea?", "it turns purple", ["it turns green", "it fizzes", "it clears"], "Add lemon to butterfly pea tea and it turns purple as the acid changes the flower’s pigments."),
    F("Which pigments cause the color change?", "anthocyanins", ["chlorophylls", "carotenes", "tannins"], "The anthocyanins in the petals change color with acidity."),
    F("In which region is butterfly pea tea traditional?", "Southeast Asia", ["Scandinavia", "South America", "the Middle East"], "Butterfly pea tea is traditional in Southeast Asia."),
    F("What is the tea called in Thailand?", "nam dok anchan", ["cha yen", "nam manao", "bai toey"], "In Thailand, butterfly pea flower tea is called nam dok anchan."),
    F("Which Malaysian rice dish is colored blue with butterfly pea?", "nasi kerabu", ["nasi lemak", "nasi goreng", "nasi kandar"], "The blue rice of nasi kerabu gets its color from butterfly pea."),
  ]),
  T('uji', 'Uji', [
    F("In which country is Uji?", "Japan", ["China", "Korea", "Taiwan"], "Uji is a tea town in Japan."),
    F("Near which city is Uji?", "Kyoto", ["Tokyo", "Osaka", "Nara"], "Uji lies just south of Kyoto."),
    F("Which powdered tea is Uji most famous for?", "matcha", ["sencha", "hojicha", "bancha"], "Uji is most famous for its matcha."),
    F("Which temple in Uji appears on the 10-yen coin?", "Byōdō-in", ["Kinkaku-ji", "Tōdai-ji", "Kiyomizu-dera"], "The Phoenix Hall of Byōdō-in appears on the 10-yen coin."),
    F("Which classic novel's final chapters are set in Uji?", "The Tale of Genji", ["The Pillow Book", "Heike Monogatari", "Kokoro"], "The last chapters of The Tale of Genji are set in Uji."),
    F("Which shogun favored Uji tea in the 1300s?", "Ashikaga Yoshimitsu", ["Tokugawa Ieyasu", "Minamoto Yoritomo", "Oda Nobunaga"], "Ashikaga Yoshimitsu favored Uji tea and its gardens."),
  ]),
  T('pepys-tea', 'Samuel Pepys and Tea', [
    F("What is Samuel Pepys famous for writing?", "a diary", ["a dictionary", "a novel", "plays"], "Samuel Pepys is famous for writing a diary."),
    F("In which year did Pepys record drinking tea for the first time?", "1660", ["1600", "1700", "1750"], "Pepys recorded his first cup of tea in 1660."),
    F("What did Pepys call tea?", "a China drink", ["an Indian drink", "a leaf soup", "a hot brew"], "Pepys wrote of a cup of tee, a China drink."),
    F("Which disaster of 1666 did Pepys record in his diary?", "the Great Fire", ["the Plague", "the Flood", "the earthquake"], "Pepys recorded the Great Fire of 1666."),
    F("What did Pepys bury in his garden during the Great Fire?", "parmesan cheese", ["gold coins", "his diary", "wine bottles"], "During the Great Fire of London, Samuel Pepys buried his parmesan cheese and wine in the garden to protect them."),
    F("Why did Pepys's wife drink tea, according to his diary?", "as medicine", ["for fun", "at a party", "to stay awake"], "Samuel Pepys’ wife drank tea as medicine for a cold."),
  ]),
  T('tibetan-butter-tea', 'Tibetan Butter Tea', [
    F("What is Tibetan butter tea called in Tibetan?", "po cha", ["chai", "chha", "suutei tsai"], "Tibetan butter tea is called po cha."),
    F("Which animal's butter is traditionally used?", "yak", ["goat", "camel", "cow only"], "Traditional butter tea uses yak butter."),
    F("Is butter tea sweet or salty?", "salty", ["sweet", "sour", "bitter only"], "Butter tea is salty, not sweet."),
    F("What is the tall wooden churn for butter tea called?", "chandong", ["samovar", "tetsubin", "gaiwan"], "Butter tea is mixed in a tall wooden churn called a chandong."),
    F("Why is butter tea good at high altitude?", "calories and warmth", ["it is cold", "no caffeine", "it is sweet"], "At high altitude, its calories and warmth help fight cold."),
    F("What roasted barley flour is mixed into butter tea?", "tsampa", ["roti", "momo", "thukpa"], "Tibetans often mix tsampa, roasted barley flour, into their tea."),
  ]),
  T('tea-auctions', 'Tea Auctions', [
    F("In which year was the first London tea auction held?", "1679", ["1579", "1779", "1879"], "The first tea auction was held in London in 1679."),
    F("Which company ran London's early tea auctions?", "East India Company", ["Hudson's Bay Company", "Royal Mail", "Lloyd's"], "The East India Company ran London's early tea auctions."),
    F("When did the last London tea auction take place?", "1998", ["1945", "1970", "2010"], "The last London tea auction took place in 1998."),
    F("Which Sri Lankan city hosts one of the world's largest tea auctions?", "Colombo", ["Kandy", "Galle", "Jaffna"], "Colombo hosts one of the world's largest tea auctions."),
    F("Which Kenyan city hosts a major tea auction?", "Mombasa", ["Nairobi", "Kisumu", "Nakuru"], "Mombasa hosts a major tea auction."),
    F("Which auction method used a lit candle to time bids?", "candle auction", ["Dutch auction", "silent auction", "sealed bid"], "Early tea sales used a candle auction, ending when the flame died."),
  ]),
  T('ilam-tea', 'Ilam Tea of Nepal', [
    F("In which country is Ilam?", "Nepal", ["India", "Bhutan", "Bangladesh"], "Ilam is in eastern Ilam Tea of Nepal."),
    F("Which famous Indian tea region lies just across the border from Ilam?", "Darjeeling", ["Assam", "Nilgiri", "Munnar"], "Darjeeling lies just across the border from Ilam."),
    F("In which year did tea growing begin in Ilam?", "1863", ["1763", "1920", "1960"], "Tea growing began in Ilam in 1863."),
    F("Which mountain range shelters Ilam's tea gardens?", "Himalayas", ["Andes", "Alps", "Urals"], "Ilam's gardens sit in the foothills of the Himalayas."),
    F("Which kind of tea is Ilam known for?", "orthodox tea", ["CTC only", "matcha", "pu-erh"], "Ilam is known for hand-rolled orthodox tea."),
    F("Which Indian state lies along Ilam's eastern border?", "West Bengal", ["Bihar", "Assam", "Odisha"], "Ilam's eastern border is with West Bengal in India."),
  ]),
];
