import { F, T } from '../../../helpers.js';
import { lib } from '../lib.js';

export default [
  ...lib('tea', 'dongding'),
  T('yuja-cha', 'Yuja-cha', [
    F("Which country is yuja-cha from?", "Korea", ["Japan", "China", "Vietnam"], "Yuja-cha is from Korea."),
    F("Which citrus fruit is yuja-cha made from?", "yuzu", ["lemon", "lime", "orange"], "Yuja-cha is made from yuzu, called yuja."),
    F("What form does yuja-cha come in before mixing?", "a marmalade", ["loose leaves", "a powder", "tea bags"], "Yuja-cha comes as a marmalade in jars."),
    F("What is mixed with the fruit to make the jam?", "honey or sugar", ["salt", "vinegar", "milk"], "Fruit is preserved in honey or sugar."),
    F("Does yuja-cha contain tea leaves?", "no", ["yes", "sometimes black", "only green"], "Despite the name, yuja-cha has no tea leaves: it is citron marmalade in hot water."),
    F("When is yuja-cha most popular?", "winter", ["summer", "spring", "monsoon"], "Yuja-cha is a winter remedy for colds."),
  ]),
  T('moonlight-white', 'Moonlight White', [
    F("Which Chinese province makes Moonlight White tea?", "Yunnan", ["Fujian", "Zhejiang", "Anhui"], "Moonlight White comes from Yunnan."),
    F("What are the leaves' two colors?", "black and white", ["red and gold", "green and blue", "brown and pink"], "Moonlight White tea leaves often look black and white because the dark leaf surface contrasts with the pale down underneath."),
    F("Where is Moonlight White said to be dried?", "by moonlight", ["over fire", "in sun", "in ovens"], "Legend says it is dried by moonlight."),
    F("Which tea plant variety is used for it?", "Yunnan big leaf", ["Assam", "small leaf", "Darjeeling"], "Moonlight White uses Yunnan big leaf plants."),
    F("Which tea type is Moonlight White often classed as?", "white tea", ["oolong", "green", "pu-erh"], "Moonlight White is usually called a white tea."),
    F("What is its Chinese name?", "Yue Guang Bai", ["Bai Mu Dan", "Bai Hao", "Yin Zhen"], "Moonlight White is called Yue Guang Bai."),
  ]),
  T('yixing-masters', 'Yixing Masters', [
    F("Which clay are Yixing teapots made of?", "purple clay", ["white porcelain","red brick","black stone"], "Yixing teapots are traditionally made from purple clay."),
    F("Which Chinese province is Yixing in?", "Jiangsu", ["Fujian","Yunnan","Guangdong"], "The Chinese teapot-making city of Yixing is in Jiangsu province."),
    F("Why are Yixing pots left unglazed?", "to absorb tea flavor", ["to save money","to stay cold","to look plain"], "Yixing teapots are left unglazed to absorb tea flavor."),
    F("What is the Chinese name for the clay?", "zisha", ["kaolin","terra","jun"], "The clay used for Yixing teapots is called zisha."),
    F("What title do the best Yixing potters receive?", "Master", ["Saint","Duke","Grand Champion"], "Accomplished Yixing teapot makers can receive the title Master."),
    F("Which 16th-century potter is a legend of Yixing?", "Gong Chun", ["Li Bai","Lu Yu","Su Shi"], "Gong Chun is a sixteenth-century potter associated with the early history of Yixing teapots."),
  ]),
  T('builders-tea', "Builder's Tea", [
    F("Which country is builder's tea from?", "Britain", ["India", "China", "Japan"], "Builder's tea is from Britain."),
    F("What is builder's tea like?", "strong and milky", ["weak and black", "iced", "green"], "Builder's tea is strong and milky."),
    F("What is usually added to builder's tea?", "sugar", ["lemon", "mint", "honey"], "Builders often add sugar."),
    F("What color is a good builder's tea?", "dark orange-brown", ["pale gold", "green", "pink"], "Builder's tea is dark orange-brown."),
    F("What is builder's tea usually made with?", "tea bags", ["loose leaf", "matcha", "bricks"], "Builder's tea is made with tea bags."),
    F("Which kind of cup is builder's tea served in?", "a mug", ["a teacup", "a bowl", "a glass"], "Builder's tea is served in a mug."),
  ]),
  T('chawan', 'The Matcha Chawan', [
    F("What is a chawan?", "a tea bowl", ["a teapot", "a whisk", "a scoop"], "A chawan is a tea bowl."),
    F("Which tea is whisked in a chawan?", "matcha", ["sencha", "oolong", "chai"], "Powdered matcha is whisked in a tea bowl called a chawan."),
    F("Which bamboo tool whisks matcha?", "chasen", ["chashaku", "kama", "natsume"], "The bamboo whisk used to whisk matcha in a chawan is a chasen."),
    F("Which pottery style made from hand-shaped clay is prized for chawan?", "Raku", ["Delft", "Wedgwood", "Meissen"], "Raku bowls are prized as chawan for matcha."),
    F("Why do guests turn the chawan before drinking?", "to avoid the front", ["to cool it", "to mix it", "to check it"], "Guests turn it to avoid the front, honoring the host."),
    F("What is the art of mending bowls with gold?", "kintsugi", ["origami", "ikebana", "bonsai"], "Broken matcha bowls are mended with gold by kintsugi."),
  ]),
  T('senegal-attaya', 'Senegalese Attaya', [
    F("Which country is famous for attaya tea gatherings?", "Senegal", ["Kenya", "Egypt", "Nigeria"], "Attaya is a ritual in Senegal."),
    F("Which Wolof word for hospitality do attaya sessions embody?", "teranga", ["ubuntu", "harambee", "aloha"], "Senegalese Attaya embodies teranga."),
    F("What is the first round of attaya like?", "very bitter", ["very sweet", "milky", "cold"], "The first round of Senegalese Attaya like is very bitter."),
    F("Which round of attaya is sweetest?", "the third", ["the first", "the second", "none"], "Of the three rounds of Senegalese attaya, the sweetest is the third."),
    F("How long can a full attaya session last?", "hours", ["minutes", "days", "seconds"], "A full Senegalese attaya tea session can last for hours over several rounds of pouring."),
    F("What small vessels is attaya drunk from?", "small glasses", ["mugs", "bowls", "cans"], "Senegalese Attaya is sipped from small glasses."),
  ]),
];
