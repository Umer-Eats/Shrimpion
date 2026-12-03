import fs from 'node:fs';

const days = JSON.parse(fs.readFileSync('.shrimp-cards-audit.json'));
const input = [...new Map(Object.values(days).flat().map(t => [t.key,t])).values()];
const lower = s => s.toLowerCase();
const lc = s => s.replace(/^[A-Z]/, c=>c.toLowerCase());
const uc = s => s.replace(/^[a-z]/, c=>c.toUpperCase());
const escape = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const words = s => s.match(/[\p{L}\p{N}]+/gu) ?? [];
const clean = s => s.replace(/[’]/g, "'").replace(/[“”]/g,'"');
const possess = s => s.endsWith("'") || s.endsWith("'s") ? s : /s$/i.test(s) ? s+"'" : s+"'s";
const wordRE = s => new RegExp('(?<![\\p{L}\\p{N}])'+escape(s)+'(?![\\p{L}\\p{N}])','iu');
const has = (s, key) => key && wordRE(clean(key)).test(clean(s));
const article = s => /^(?:the|a|an|some|my|his|her|their|our)\s/i.test(s) || /^[A-Z]/.test(s) ? s : ([...'aeiou'].includes(s[0])?'an ':'a ')+s;
const broad = /(?:\b(?:and|words|idioms|phrases|names|terms|origins|etymology|formulas|paradoxes|proofs|punctuation|expressions|numbers|records|places|types)\b|:)/i;
const genericStart = /^(?:the (?:film|movie|novel|poem|play|book|song|album|race|competition|tournament|game|tea|river|lake|strait|island|mountain|city|castle|tower|bridge|canal|dam|ship|statue|painting|author|hero|heroine|villain|team|club|band|festival|ceremony|formula|method|symbol|term|name|phrase|word|cliffs|series|instrument|dance|event|building|language|country|capital|language|title|work|story)|the (?:first|second|third|largest|smallest|highest|longest|next|best|most common|main|opening)(?![-\w]))\b/i;
const referentPattern = /\b(it|its|he|she|his|her|him|they|their|them|there|this|these|those)\b/gi;
const genericQ = s => /\b(?:who|what|where|when|why|how|which|did|does|do|is|are|was|were|can|could|has|have)\b/i.test(s);
const valid = (v,f) => v && v !== f.f && v.split(f.a).length === 2 &&
  !/\b(?:the (?:the|a|an) |a a |an an |is is |was was |are are )/i.test(v);
const ambiguousPronoun = /\b(?:he|she|it|they|his|her|its|their|him|them|there)\b/i;
const past = {
  act:'acted',add:'added',appear:'appeared',arrive:'arrived',base:'based',become:'became',begin:'began',break:'broke',build:'built',buy:'bought',call:'called',carry:'carried',catch:'caught',choose:'chose',claim:'claimed',climb:'climbed',coach:'coached',coin:'coined',come:'came',compose:'composed',create:'created',cross:'crossed',design:'designed',die:'died',direct:'directed',discover:'discovered',draw:'drew',earn:'earned',enter:'entered',establish:'established',explain:'explained',feature:'featured',fight:'fought',film:'filmed',find:'found',finish:'finished',fly:'flew',fold:'folded',follow:'followed',form:'formed',found:'founded',give:'gave',go:'went',grow:'grew',have:'had',help:'helped',hold:'held',invent:'invented',join:'joined',keep:'kept',land:'landed',lead:'led',learn:'learned',leave:'left',live:'lived',lose:'lost',make:'made',marry:'married',meet:'met',move:'moved',name:'named',open:'opened',paint:'painted',patent:'patented',perform:'performed',play:'played',propose:'proposed',publish:'published',race:'raced',reach:'reached',receive:'received',record:'recorded',refer:'referred',release:'released',replace:'replaced',return:'returned',rise:'rose',run:'ran',sail:'sailed',say:'said',score:'scored',sell:'sold',serve:'served',set:'set',shoot:'shot',sing:'sang',sit:'sat',star:'starred',start:'started',study:'studied',take:'took',teach:'taught',travel:'traveled',use:'used',visit:'visited',wear:'wore',win:'won',work:'worked',write:'wrote',
};
const third = v => v==='have'?'has':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':/(?:s|x|sh|ch|o|z)$/.test(v)?v+'es':v+'s';
const stop = new Set('the a an of by at for and in to with on from is was are were been he she they it his her their its him them this that these those as'.split(' '));
const tokens = s => words(clean(lower(s))).filter(x=>!stop.has(x));
const root = x => x.replace(/(?:es|s)$/,'');
const hasInfo = (a,b) => tokens(a).filter(x => x.length>2 && !tokens(b).some(y=>root(x)===root(y)));
function framed(s) {
  return /^[a-z]/.test(s) && !/^(?:the|a|an|our|your|some|many|both|all|more|one|two|three|four|[\d]+)\b/i.test(s) && !/s$/i.test(s) ? article(s) : s;
}

const names = {
  'classic.light-bulb': 'Thomas Edison', 'classic.model-t': 'the Ford Model T', 'classic.hot-air-balloons':'a hot air balloon',
  'movies.truman-show':'Truman Burbank', 'literature.hungry-caterpillar':'the hungry caterpillar',
  'literature.lost-generation':'writers of the Lost Generation', 'science.pavlovs-dogs':"Ivan Pavlov's dogs",
  'sports.flo-jo':'Florence Griffith Joyner', 'music.thriller':"Michael Jackson's Thriller",
  'movies.inception':'the characters in Inception', 'movies.breakfast-club':'the cast of The Breakfast Club',
  'movies.clockwork-orange':'the gang in A Clockwork Orange', 'movies.eeaao':'the characters in Everything Everywhere All at Once',
  'geography.murray':'the Murray River', 'geography.niger':'the Niger River', 'tea.tea-race-1866':'the tea clippers',
  'science.smallpox-eradication':'smallpox eradication teams', 'math.nightingale-stats':'Florence Nightingale',
  'sports.race-walking':'race walkers', 'music.bee-gees':'the Gibb brothers', 'tea.kuding':'kuding tea leaves',
  'movies.motion-capture':'motion-capture actors', 'geography.maldives':'the Maldives cabinet',
};
const removePrefix = s => s.replace(/^(?:the |an? )/i,'');
function context(t,q) {
  const title = t.name.replace(/^The /,'the ');
  const pieces=words(removePrefix(title));
  const isSpecific = pieces.length <= 6 && !broad.test(title);
  const named = names[t.key] ?? (isSpecific ? title : '');
  const variants = [...new Set([title,named,removePrefix(title), ...pieces.filter(p=>p.length>3 && /^[A-Z]/.test(p) && !/^(?:Tea|Lake|River|Sea|Mount|Bay|Cape|Golf|Hall|World|Cup|Book|New|Old|North|South|Air|French|English|American|Olympic|City|Bells|Bridge|Race|Championship)$/i.test(p))].filter(Boolean))].sort((a,b)=>b.length-a.length);
  const overlap = s => variants.some(v=>has(s,v));
  function expand(s) {
    if (!named || /^[a-z]/.test(named) && !names[t.key] && !named.startsWith('the ')) return s;
    if (has(s,removePrefix(named))) return s;
    const last = pieces.at(-1);
    if (last && /^[A-Z]/.test(last) && last.length>=4 && has(s,last) && /^[A-Z][\p{L} .’'-]+$/u.test(named) &&
        pieces.length>=2 && pieces.length<=4 && !/^(?:Lake|Mount|Cape|British|Royal|Great|Fort|Three|New|King|Queen|Saint|St\.)\b/.test(named)) {
      const prev = s;
      s = s.replace(wordRE(last),named);
      return s===prev?s:s;
    }
    return s;
  }
  return {named,title,pieces,overlap,expand,isSpecific};
}
function fromQuestion(raw, a, expand) {
  const q=raw.replace(/\?$/,'').trim();
  const answer=a;
  let m;
  const out = (s) => !s || /\b(?:which|what|who|where|when|how|whom)\b/i.test(s) ? null : uc(s)+'.';
  const badSubject = s => /^(?:it|he|she|they|there|this|these|those)$|\b(?:his|her|its|their|him|them|there)\b/i.test(s);
  const term = s => s.replace(/^(?:an?|the)\s+/i,'');
  const front = s => /^(?:a|an|the) /i.test(s) ? lc(s) : s;

  if ((m=q.match(/^(?:Which|What) (?:word|term) (?:for (.+?) )?(means?|comes? from|is (?:from|derived from)) (.+)$/i))) {
    const [,meaning,verb,origin]=m;
    if (!badSubject(origin) && !(meaning && has(origin,meaning))) return out('The '+(meaning?'word for '+meaning+' ':'word ')+answer+' '+(verb==='mean'?'means':verb==='come from'?'comes from':verb)+' '+origin);
  }
  if ((m=q.match(/^(?:What (?:is|was)|Who (?:is|was)) (.+?) called(?: (.+))?$/i))) {
    const [,sub,tail]=m;
    if (!badSubject(sub)) return out(expand(sub)+' is called '+answer+(tail?' '+tail:''));
  }
  if ((m=q.match(/^What does (.+?) (mean|stand for)(?: (.+))?$/i))) {
    const [,sub,v,qual]=m;
    if (!badSubject(sub)) return out(expand(sub)+' '+(v==='mean'?'means':'stands for')+' '+answer+(qual?' '+qual:''));
  }
  if ((m=q.match(/^Where (is|are|was|were) (.+)$/i))) {
    const [,aux,body]=m;
    if (!badSubject(body)) return out(expand(body)+' '+aux+' in '+answer);
  }
  if ((m=q.match(/^What (is|was|are|were) (.+(?:'s |’s | (?:of|in|for|from|at|during) ).+)$/i))) {
    const [,aux,sub]=m;
    if (!badSubject(sub) && !/\b(?:special|unusual|different|historic|unique|significant|true)\b/i.test(sub))
      return out(expand(sub)+' '+aux+' '+answer);
  }
  if ((m=q.match(/^(?:Who|Which (?:[\w.-]+ ){0,5}[\w.-]+) (invented|wrote|coined|directed|founded|composed|painted|created|designed|discovered|narrated|voiced|built|played|performed|released|published|scored|made|formed|patented|recorded|introduced|developed|studied|proved|drew|sang|features?|links?|connects?|carries|flows|runs|grows|stands|contains|lies|overlooks|lies|borders|separates|protects|uses|taught|shaped|inspired|flattened|translates|means) (.+)$/i))) {
    const [,verb,obj]=m;
    if (!badSubject(obj) && !/\b(?:it|they|he|she)\b/i.test(obj)) return out(framed(answer)+' '+verb+' '+expand(obj));
  }
  if ((m=q.match(/^(?:Which|What) (?:country|city|state|province|county|island|nation|continent|ocean|sea|river|gulf|bay|region|mountain range|territory|US state|Chinese province|English county|Canadian province|Italian city|French city) (is|was|are|were) (.+?) (in|from|on|near)$/i))) {
    const [,aux,sub,prep]=m;
    if (!badSubject(sub)) return out(expand(sub)+' '+aux+' '+prep+' '+answer);
  }
  if ((m=q.match(/^(In|On|At|During|From|By) (?:which|what) (?:year|century|decade|month|date|country|modern country|city|town|square|region|province|state|US state|season|ocean|sea|university|venue|stadium|arena|country outside China|Olympics|games|war|battle) (is|was|are|were) (.+)$/i))) {
    const [,prep,aux,rest]=m;
    const spl=rest.match(/^(.+?) (born|published|founded|opened|built|created|filmed|found|held|invented|made|established|discovered|set|released|buried|completed|finished|performed|played|recorded|written|erected|printed|signed|staged|fought)( .+)?$/);
    if (spl && !badSubject(spl[1]) && !spl[3]) return out(expand(spl[1])+' '+aux+' '+spl[2]+' '+lower(prep)+' '+answer);
  }
  if ((m=q.match(/^How many (.{2,60}) (?:does|do|did) (.+?) (have|contain|feature|include|use|win|score|write|see|carry|take)( .+)?$/i))) {
    const [,unit,sub,verb,tail]=m;
    if (!badSubject(sub) && !tail && /^(?:\d[\d,.]*|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred)(?:\b|$)/i.test(answer)) {
      const aux=q.match(/ (does|do|did) /i)[1];
      const form=aux==='did'?past[verb]:aux==='does'?third(verb):verb;
      if (form && !has(answer,unit)) return out(expand(sub)+' '+form+' '+answer+' '+unit);
    }
  }
  if ((m=q.match(/^(?:Which|What) (?:[\p{L}0-9.'’&-]+ ){0,9}[\p{L}0-9.'’&-]+ (did|do|does) (.{2,75}?) ([a-z]+)(?: (.+))?$/iu))) {
    const [,aux,sub,verb,tail]=m;
    if (!badSubject(sub) && !/\b(?:it|he|she|they|to|and|or|not|first|then|after|only|also|about|when|for|from)\b/i.test(sub) &&
        past[verb] && !(tail&&ambiguousPronoun.test(tail)) &&
        (!tail || /^(?:in|for|at|after|before|during|on|from|with|as|to|by|against|into|through|over|under|behind|around|about|between)\b/.test(tail))) {
      const pre=/ (?:to|for|from|in|at|by|with|on|as|about|through|into|after|before)$/.test(q) && tail && !tail.includes(' ');
      if (!pre) return out(expand(sub)+' '+(aux==='did'?past[verb]:aux==='does'?third(verb):verb)+' '+answer+(tail?' '+tail:''));
    }
  }
  return null;
}
let curated=JSON.parse(fs.readFileSync('.shrimp-curated.json'));
const revisions={};
const pending=[];
const seen=new Set(input.flatMap(t=>t.facts.map(f=>tokens(f.f).join(' '))));
for(const t of input) for(const f of t.facts){
  if(curated[f.id]){
    let [sentence,question]=curated[f.id];
    revisions[f.id]={f:sentence,...(question?{q:question}:{})};
    continue;
  }
  const {named,overlap,title,expand,pieces,isSpecific}=context(t,f.q);
  const orig=f.f;
  const subject=/(?:(?<=^)|(?<=[.!?] ))(He|She|His|Her|It|Its|They|Their)\b/g;
  const left=orig.replace(f.a,'');
  const unresolved = ambiguousPronoun.test(left) && (words(orig).length<=13 || !overlap(left) || /^(?:He|She|His|Her|It|Its|They|Their)\b/.test(orig));
  const generic=!!genericStart.test(orig) && !overlap(left);
  const brief=words(orig).length<=10;
  let next=orig, q=f.q;
  const dq=fromQuestion(q,f.a,expand);
  const extra = dq ? hasInfo(dq,orig).filter(x=>!['was','is','were','called','named'].includes(x)) : [];
  const oldDetail = dq ? hasInfo(orig,dq) : [];
  if (valid(dq,f) && (unresolved || generic || brief) && extra.length>=1 && oldDetail.length<=1) next=dq;
  if (next===orig && named) {
    const person = pieces.length>=2 && pieces.length<=5 && !/^(?:the|an?)\b/i.test(named) &&
      !/^(?:Alexandre Dumas and|Lake|Mount|Cape|Fort|Strait|Battle|Tower|Great|New|Old|Lost|World|Winter|Summer)\b/i.test(named);
    const personInQ = q.match(/\b(?:did|does|was|were|is|do) (he|she|his|her)\b/i) || overlap(q);
    const proposed = orig.replace(subject, (m) => {
      if (/^(he|she|his|her)$/i.test(m) && ((!person && !names[t.key]) || !personInQ)) return m;
      if (/^(it|its|they|their)$/i.test(m) && !overlap(q) && /\b(?:[a-z] [A-Z][a-z][\p{L}]+)\b/u.test(q.replace(f.a,''))) return m;
      if (/^(they|their)$/i.test(m) && /\b(?:are|were|do|have|did)\b/.test(q) && !/s$/i.test(named) && !names[t.key]) return m;
      if (overlap(orig.slice(m.length)) && !/^\w+\s+(?:was|is|were|are)\b/.test(orig)) return m;
      const s=/^(?:his|her|its|their)$/i.test(m)?possess(named):named;
      return uc(s);
    });
    if(valid(proposed,f)) next=proposed;
    const shortPlace = /^(?:the |a )?(?:[\p{L} -]+?)(?:\bis |\bare |\bwas |\bwere |\blies |\blive |\bnests |\bstands |\bflows |\bgrew |\bsettled )(?:(?!\b(?:in|on|at|near)\b).)*\bthere\b/iu;
    if (/\bthere\b/i.test(next) && shortPlace.test(next) && ['geography','classic'].includes(t.cat) && /\b(?:city|lake|valley|river|tower|island|buried|cliff|cave|mount|castle|sea|strait|desert|falls|region|basin|reef|gulf|peninsula|mountain|jungle|range|plain|beach|ocean|village|park|square|bay|annex|temple|forest)\b/i.test(named+' '+q) && !overlap(next) && !/\b(?:it|he|she|they|their|his|her|its|them|him)\b/i.test(next)) {
      const v=next.replace(/\bthere\b/i, /\b(?:nests?|live|grew|settled)\b/.test(next)?'in '+named:'at '+named);
      if(valid(v,f))next=v;
    }
    if (next===orig && (unresolved||generic||brief) && !has(orig,removePrefix(named)) && !(t.cat==='geography' && /^[A-Z][a-z]+$/.test(named))) {
      const v=expand(orig);
      if(valid(v,f) && !overlap(orig.replace(f.a,''))) next=v;
      else if (valid(v,f) && person && /^(?:[\p{Lu}][\p{L}'’-]+)\s/u.test(orig) && !has(orig,f.a+' ')) next=v;
    }
  }
  // Expand an explicit matching person or place in terse recall prompts.
  if (next!==orig && named && !broad.test(named)) {
    let proposed=expand(q);
    if (proposed===q && overlap(next) && !overlap(q) && /\b(?:did|does|was|is|were|do|has|had|can|could|would)\s+(?:he|she|it)\b/i.test(q)) {
      const replacement=q.replace(/(\b(?:did|does|was|is|were|do|has|had|can|could|would)\s+)(?:he|she|it)\b/i, '$1'+named);
      if (next.startsWith(uc(named)) && !has(replacement,f.a)) proposed=replacement;
    }
    if (proposed!==q && !has(proposed,f.a)) q=proposed;
  }
  const key=tokens(next).join(' ');
  if(next!==orig && valid(next,f) && !seen.has(key)){
    revisions[f.id]={f:next,...(q!==f.q?{q}:{})};
    seen.add(key);
  }
  if((unresolved||generic) && (!revisions[f.id] || (!overlap(next) && ambiguousPronoun.test(next.replace(f.a,'')))))
    pending.push([f.id,t.name,f.q,f.a,next]);
}
fs.writeFileSync('.shrimp-edits.json',JSON.stringify(revisions));
fs.writeFileSync('.shrimp-pending.tsv',pending.map(row=>row.join(' | ')).join('\n'));
console.log(input.length, Object.keys(revisions).length, pending.length);
