// WordForge content + question engine. Load AFTER the main script and BEFORE pro-mode.js
const WF = (function () {
  const mix = a => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const lc = s => String(s).toLowerCase();
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  // ---------- Word relationships: word|synonyms|antonyms|optional extra (C,P,H,Y,M : text) ----------
  const REL_RAW = `
hesitant|unsure,reluctant|confident,decisive|C:Both 'hesitant' and 'fearful' mean slow to act, but 'hesitant' is neutral while 'fearful' feels negative.
sincere|genuine,honest|fake,insincere|
diligent|hardworking,industrious|lazy,idle|Y:'Hardworking' is the broader hypernym; 'diligent' is a hyponym that stresses careful, steady effort.
adequate|sufficient,acceptable|inadequate,lacking|C:'Adequate' means just enough, but it sounds less enthusiastic than 'excellent'.
cautious|careful,wary|reckless,careless|
frugal|thrifty,economical|wasteful,extravagant|C:'Frugal' and 'stingy' both mean spending little, but 'frugal' feels positive and 'stingy' feels negative.
obstinate|stubborn,headstrong|flexible,agreeable|C:'Obstinate' feels negative; 'determined' describes a similar trait but feels positive.
vivid|bright,striking|dull,faint|P:'Vivid' has related meanings: bright in color (a vivid sunset) and clear and lifelike (a vivid memory).
reliable|dependable,trustworthy|unreliable,undependable|
humble|modest,unpretentious|arrogant,proud|P:'Humble' can mean modest in attitude, or low in rank or size (a humble cottage).
ambitious|determined,aspiring|unambitious,content|
fragile|delicate,breakable|sturdy,durable|M:A glass (holonym) has a rim and a stem (meronyms). A glass is a fragile object.
persuade|convince,influence|dissuade,discourage|
gradual|slow,steady|sudden,abrupt|
hostile|unfriendly,aggressive|friendly,welcoming|
initiate|begin,start|finish,end|H:'Initiate' is a homograph: the verb (to begin) and the noun (a newly admitted member) are spelled alike but pronounced differently.
adapt|adjust,modify|resist,refuse|H:Do not mix up 'adapt' (adjust) with 'adopt' (take as your own); they sound nearly alike.
consistent|steady,uniform|inconsistent,erratic|
fundamental|basic,essential|minor,secondary|
intense|extreme,strong|mild,weak|Y:'Strong' is the broader hypernym; 'intense' is a hyponym meaning very strong.
neglect|ignore,overlook|tend,nurture|P:'Neglect' is both a verb (to fail to care for) and a noun (lack of care).
flexible|adaptable,bendable|rigid,stiff|P:'Flexible' can mean physically bendable (a flexible wire) or open to change (a flexible plan).
vague|unclear,fuzzy|clear,specific|
prudent|wise,sensible|foolish,rash|C:'Prudent' feels positive; 'timid' describes similar caution but feels negative.
jubilant|joyful,elated|miserable,gloomy|Y:'Happy' is the hypernym; 'jubilant' and 'content' are hyponyms (specific kinds of happy).
sufficient|enough,adequate|insufficient,lacking|
anticipate|expect,foresee|disregard,overlook|
contradict|deny,dispute|agree,confirm|
coherent|logical,clear|confused,jumbled|
reckless|careless,rash|careful,cautious|C:'Reckless' feels harshly negative; 'daring' describes similar behavior but feels positive.
resourceful|inventive,clever|helpless,unimaginative|
tolerant|accepting,open-minded|intolerant,biased|
eager|keen,enthusiastic|unwilling,apathetic|C:'Eager' feels positive; 'impatient' also means wanting something soon but feels negative.
fierce|ferocious,intense|gentle,mild|P:'Fierce' describes wild animals (a fierce lion) and also very strong things (fierce competition, a fierce storm).
clever|smart,bright|foolish,dull|C:'Clever' feels positive; 'cunning' also means quick-minded but feels sly or negative.
abundant|plentiful,ample|scarce,sparse|M:A forest (holonym) has trees and leaves (meronyms). A forest with many trees is abundant in trees.
reluctant|unwilling,hesitant|eager,willing|
precise|exact,accurate|vague,approximate|
meticulous|thorough,painstaking|careless,sloppy|C:'Meticulous' feels positive; 'picky' or 'fussy' describe a similar habit but feel negative.
conspicuous|obvious,noticeable|hidden,inconspicuous|
ambiguous|unclear,equivocal|clear,definite|
pragmatic|practical,realistic|idealistic,impractical|
benevolent|kind,charitable|malevolent,cruel|
skeptical|doubtful,questioning|trusting,convinced|C:'Skeptical' is neutral; 'cynical' also doubts others but feels negative.
innovative|original,creative|traditional,conventional|
tenacious|persistent,determined|yielding,weak-willed|C:'Tenacious' feels positive; 'stubborn' describes a similar trait but feels negative.
venerable|respected,revered|disreputable,despised|
audacious|bold,daring|timid,fearful|C:'Audacious' admires boldness; 'brazen' feels negative.
resilient|tough,adaptable|fragile,vulnerable|M:A mattress (holonym) contains springs (meronym). Springs are resilient: they bounce back.
eloquent|articulate,expressive|inarticulate,tongue-tied|
diligence|industry,effort|laziness,idleness|
profound|deep,intense|shallow,superficial|P:'Profound' can mean physically deep or deeply meaningful (a profound idea).
versatile|adaptable,flexible|limited,specialized|M:A Swiss army knife (holonym) has a blade, scissors, and a corkscrew (meronyms). The knife is versatile.
candid|frank,honest|evasive,deceptive|
exemplary|model,ideal|poor,flawed|
scrupulous|careful,principled|careless,unprincipled|
lucid|clear,understandable|unclear,confusing|P:'Lucid' can mean clearly expressed, or mentally clear and rational.
formidable|daunting,impressive|weak,unimpressive|M:A fortress (holonym) has walls and towers (meronyms). A well-built fortress looks formidable.
astute|shrewd,perceptive|naive,foolish|
intrinsic|inherent,essential|extrinsic,external|
vigilant|alert,watchful|careless,inattentive|
perseverance|persistence,determination|quitting,surrender|
impeccable|flawless,perfect|flawed,faulty|
judicious|wise,sensible|unwise,careless|
ephemeral|fleeting,brief|permanent,lasting|
ubiquitous|omnipresent,widespread|rare,scarce|
obsequious|servile,fawning|domineering,assertive|C:'Obsequious' is strongly negative (fake flattery); 'polite' and 'courteous' feel positive.
perspicacious|shrewd,discerning|obtuse,dull|
ostentatious|showy,flashy|modest,plain|C:'Ostentatious' is negative; 'elegant' also looks impressive but feels positive.
laconic|brief,concise|wordy,verbose|C:'Laconic' feels neutral to positive; 'curt' feels rude.
capricious|fickle,unpredictable|steady,constant|
recalcitrant|defiant,unruly|obedient,compliant|
equivocal|ambiguous,evasive|clear,unequivocal|
magnanimous|generous,big-hearted|petty,spiteful|
sycophantic|fawning,servile|honest,independent|
pernicious|harmful,destructive|beneficial,harmless|
acrimonious|bitter,hostile|friendly,cordial|
ameliorate|improve,enhance|worsen,aggravate|Y:'Change' is a hypernym; 'ameliorate' is a hyponym: change for the better.
inexorable|relentless,unstoppable|yielding,avoidable|
mercurial|volatile,changeable|stable,steady|
pellucid|clear,transparent|opaque,murky|
tenuous|weak,flimsy|strong,solid|
obfuscate|confuse,obscure|clarify,explain|
indefatigable|tireless,persistent|weary,exhausted|
esoteric|obscure,specialized|popular,common|
ineffable|inexpressible,indescribable|expressible,describable|
sanguine|optimistic,hopeful|pessimistic,gloomy|P:'Sanguine' means optimistic, and in older usage it also means blood-red.
pusillanimous|cowardly,timid|brave,courageous|
quixotic|idealistic,impractical|practical,realistic|
spurious|false,fake|genuine,authentic|
ebullient|exuberant,lively|gloomy,subdued|Y:'Happy' is the hypernym; 'ebullient' is a hyponym: happy and bursting with energy.
taciturn|quiet,reserved|talkative,chatty|
intransigent|stubborn,uncompromising|flexible,open-minded|
juxtapose|contrast,set side by side|separate,distance|
vicissitude|change,shift|stability,constancy|
unequivocal|clear,definite|ambiguous,vague|
`;
  const REL = {};
  REL_RAW.trim().split('\n').forEach(line => {
    const p = line.split('|');
    const x = (p[3] || '').trim();
    REL[lc(p[0])] = { syn: p[1].split(','), ant: p[2].split(','), x: x ? { t: x[0], text: x.slice(2) } : null };
  });

  // ---------- Word structure (beginner + intermediate): word|prefix|root|suffix|root meaning ----------
  const STRUCT_RAW = `
hesitant|-|hesit|ant|to stick, hold back
sincere|-|sincere|-|genuine, pure
diligent|-|dilig|ent|to love, choose carefully
adequate|ad|equ|ate|equal, even
cautious|-|caution|ous|care, watchfulness
frugal|-|frug|al|useful, thrifty
obstinate|ob|stin|ate|to stand (against)
vivid|-|viv|id|to live
reliable|-|rely|able|to depend on
humble|-|humble|-|low, near the ground
ambitious|-|ambition|ous|a drive to win or achieve
fragile|-|frag|ile|to break
persuade|per|suade|-|to urge
gradual|-|grad|ual|step
hostile|-|host|ile|enemy
initiate|in|it|iate|to go
adapt|ad|apt|-|to fit
consistent|con|sist|ent|to stand (together)
fundamental|-|fundament|al|foundation
intense|in|tense|-|stretched
neglect|neg|lect|-|to gather, pick up
flexible|-|flex|ible|to bend
vague|-|vague|-|wandering, unclear
prudent|-|prud|ent|foresight
jubilant|-|jubil|ant|to shout for joy
sufficient|suf|fic|ient|to make
anticipate|anti|cip|ate|to take
contradict|contra|dict|-|to say
coherent|co|her|ent|to stick
reckless|-|reck|less|care
resourceful|-|resource|ful|a source of help
tolerant|-|toler|ant|to bear, endure
eager|-|eager|-|keen, sharp
fierce|-|fierce|-|wild, savage
clever|-|clever|-|quick, skilful
abundant|ab|und|ant|wave, to overflow
reluctant|re|luct|ant|to struggle
precise|pre|cise|-|to cut
meticulous|-|metic|ulous|fear (of making errors)
conspicuous|con|spic|uous|to look
ambiguous|ambi|ig|uous|to drive
pragmatic|-|pragmat|ic|deed, action
benevolent|bene|vol|ent|to wish
skeptical|-|skept|ical|to examine
innovative|in|nov|ative|new
tenacious|-|ten|acious|to hold
venerable|-|vener|able|to revere
audacious|-|audac|ious|bold
resilient|re|sil|ient|to leap
eloquent|e|loqu|ent|to speak
diligence|-|dilig|ence|to love, choose carefully
profound|pro|found|-|bottom, deep
versatile|-|vers|atile|to turn
candid|-|cand|id|white, shining, honest
exemplary|-|exempl|ary|example
scrupulous|-|scrup|ulous|a sharp stone (a worry)
lucid|-|luc|id|light
formidable|-|formid|able|fear
astute|-|astute|-|cunning, shrewd
intrinsic|intrin|sic|-|inward, within
vigilant|-|vigil|ant|awake, watchful
perseverance|per|sever|ance|strict, serious
impeccable|im|pecc|able|to sin, to err
judicious|-|judic|ious|judgment
`;
  const STRUCT = {};
  STRUCT_RAW.trim().split('\n').forEach(line => {
    const p = line.split('|');
    const n = s => (s === '-' ? '' : s);
    STRUCT[lc(p[0])] = { pre: n(p[1]), root: p[2], suf: n(p[3]), mean: p[4] || '' };
  });
  const PRE_MEAN = { ad: 'to, toward', ob: 'against', per: 'through, thoroughly', in: 'in, into', con: 'with, together', co: 'together', re: 'again, back', pre: 'before', pro: 'forward', e: 'out', ab: 'away from', ambi: 'both', bene: 'well, good', anti: 'before', contra: 'against', im: 'not', suf: 'under', neg: 'not', intrin: 'inward' };
  const SUF_MEAN = { ant: 'one who / having the quality of', ent: 'having the quality of', ate: 'to make / having', ious: 'full of', ous: 'full of', al: 'relating to', id: 'having the quality of', able: 'able to be', ible: 'able to be', ile: 'relating to', ual: 'relating to', ful: 'full of', less: 'without', ence: 'state or quality of', ance: 'state or quality of', ative: 'tending to', ic: 'relating to', ical: 'relating to', ulous: 'tending to', acious: 'inclined to', ary: 'relating to', iate: 'to make', ient: 'having the quality of', uous: 'full of', atile: 'able to' };

  const rel = w => REL[lc(w)] || null;
  const struct = w => STRUCT[lc(w)] || null;

  // ---------- Word-relationship guide ----------
  const RELINFO = [
    { key: 'syn', title: 'Synonyms', def: 'Words with the same or almost the same meaning.', ex: 'big / large, happy / joyful' },
    { key: 'ant', title: 'Antonyms', def: 'Words with opposite meanings.', ex: 'hot / cold, ancient / modern' },
    { key: 'hom', title: 'Homonyms, Homophones & Homographs', def: 'Homonyms: same spelling AND sound, different meanings. Homophones: same sound, different spelling. Homographs: same spelling, different meaning (sometimes a different sound).', ex: 'bat (animal) / bat (baseball); their / there / they\'re; lead (to guide) / lead (the metal)' },
    { key: 'hyp', title: 'Hypernyms & Hyponyms', def: 'A hypernym is a general category word; a hyponym is a specific kind inside it.', ex: 'fruit (hypernym) \u2192 mango, apple (hyponyms)' },
    { key: 'mer', title: 'Meronyms & Holonyms', def: 'A meronym names a PART; a holonym names the WHOLE.', ex: 'wheel (meronym) \u2013 car (holonym); finger \u2013 hand' },
    { key: 'pol', title: 'Polysemy', def: 'One word with several related meanings.', ex: 'mouth of a person / mouth of a river; head of a body / head of a company' },
    { key: 'con', title: 'Denotation & Connotation', def: 'Denotation is the dictionary meaning; connotation is the feeling or association a word carries.', ex: '"slim" and "skinny" both denote thin, but slim feels positive and skinny feels negative' },
    { key: 'ana', title: 'Analogies', def: 'Show that two pairs of words share the same relationship.', ex: 'hot : cold :: up : down (antonyms); puppy : dog :: kitten : cat' }
  ];
  const INFO = {}; RELINFO.forEach(r => { INFO[r.key] = r; });
  const XMAP = { C: 'con', P: 'pol', H: 'hom', Y: 'hyp', M: 'mer' };

  const STRUCT_INFO = {
    root: 'The core part that carries the main meaning.',
    prefix: 'A part added BEFORE the root; it changes the meaning.',
    infix: 'A part inserted INSIDE a word. Rare in English, common in Filipino: sulat \u2192 s<um>ulat (wrote).',
    suffix: 'A part added AFTER the root; it often changes the part of speech.'
  };

  // ---------- Types of grammar ----------
  const FUNCS = {
    inform: { label: 'inform', task: w => `Use "${w}" in a STATEMENT that gives information.`, pattern: 'Subject + verb + information. (The library opens at eight.)' },
    ask: { label: 'ask', task: w => `Use "${w}" in a QUESTION (a sentence that asks something and ends with ?).`, pattern: 'Question word or helping verb + subject + verb ...? (Why did she leave early?)' },
    request: { label: 'request', task: w => `Use "${w}" in a polite REQUEST (use please, could you, or would you).`, pattern: 'Could you + verb ... , please? (Could you explain it again, please?)' },
    command: { label: 'command', task: w => `Use "${w}" in a COMMAND, an order or instruction that begins with a verb (example: "Check your work carefully.").`, pattern: 'Verb + object/detail. (Submit the form before noon.)' },
    persuade: { label: 'persuade', task: w => `Use "${w}" in a sentence that tries to PERSUADE someone (use words like should, must, or let's).`, pattern: 'You should/Let\'s + verb, because ... (You should join, because it helps everyone.)' }
  };
  const GRAMMAR = {
    prescriptive: {
      key: 'prescriptive', name: 'Prescriptive Grammar', extra: 'none',
      meaning: 'Sets rules for how language SHOULD be used, as in school grammar books and style guides (standard, "correct" English).',
      example: '"She doesn\'t like it." is preferred over "She don\'t like it."',
      task: w => `Write ONE formal sentence using "${w}" that follows standard rules: correct capitalization, punctuation, spelling, and subject\u2013verb agreement. No slang.`,
      pattern: 'Subject + verb + detail, with correct capitals and punctuation. (The manager remained calm during the meeting.)'
    },
    descriptive: {
      key: 'descriptive', name: 'Descriptive Grammar', extra: 'none',
      meaning: 'Describes how people ACTUALLY use language in real life, without judging it right or wrong.',
      example: 'Linguists record that many people say "Who did you see?" even though strict rules prefer "Whom".',
      task: w => `Write ONE sentence using "${w}" the way people really talk every day. Use a contraction (don't, it's, I'm) or a casual expression.`,
      pattern: 'Add a contraction or everyday phrase. (Honestly, it\'s not that hard, you know.)'
    },
    traditional: {
      key: 'traditional', name: 'Traditional Grammar', extra: 'trad',
      meaning: 'The classic school grammar inherited from Latin and Greek. It names the parts of speech (noun, verb, adjective...) and the parts of a sentence (subject, predicate, object).',
      example: '"The dog (subject) barked (verb) loudly."',
      task: w => `Write ONE sentence using "${w}". Then name its SUBJECT (who or what the sentence is about) and its VERB (the action or state).`,
      pattern: 'Subject + verb. [The student] (subject) [studies] (verb) every night.'
    },
    generative: {
      key: 'generative', name: 'Generative Grammar', extra: 'none',
      meaning: 'Chomsky\'s approach: a limited set of rules in the mind can generate every grammatical sentence of a language, including endless new ones. Rules can repeat (recursion), so sentences can keep growing.',
      example: '"The girl [who won the prize] smiled." (a clause embedded inside a sentence)',
      task: w => `Build ONE longer sentence using "${w}" with an EMBEDDED clause (add who, which, that, because, although, or when) to show how rules can grow a sentence.`,
      pattern: 'Main clause + embedded clause. (The girl who won the prize smiled.)'
    },
    transformational: {
      key: 'transformational', name: 'Transformational Grammar', extra: 'trans',
      meaning: 'An early generative theory: rules TRANSFORM a basic (deep) structure into another surface form, such as active \u2192 passive or statement \u2192 question.',
      example: '"Maria wrote the poem." \u2192 "The poem was written by Maria."',
      task: w => `Write an ACTIVE sentence using "${w}". Then transform it into a PASSIVE sentence that uses "by".`,
      pattern: 'Active: Maria wrote the poem.  Passive: The poem was written by Maria.'
    },
    functional: {
      key: 'functional', name: 'Functional Grammar', extra: 'none',
      meaning: 'Looks at language as a tool for communicating: what a sentence is used FOR (inform, ask, request, command, persuade) in a real situation.',
      example: '"Could you open the window?" works as a request, not a question about ability.',
      task: (w, fn) => FUNCS[fn || 'inform'].task(w),
      pattern: 'Choose the structure that matches the purpose of the sentence.'
    },
    comparative: {
      key: 'comparative', name: 'Comparative Grammar', extra: 'comp',
      meaning: 'Compares the grammar of two or more languages to find how they are alike, how they differ, and how they are related.',
      example: 'English is usually Subject\u2013Verb\u2013Object ("Ana reads a book"); Filipino often starts with the verb ("Nagbabasa si Ana ng libro").',
      task: w => `Write ONE English sentence using "${w}". Then translate it into Filipino (or your mother tongue) and note ONE grammar difference you notice (for example, word order).`,
      pattern: 'English: Ana reads a book.  Filipino: Nagbabasa si Ana ng libro.  (Difference: the verb comes first in Filipino.)'
    }
  };

  // ---------- Question engine ----------
  function choose(correct, wrongs, n) {
    const seen = new Set([lc(correct)]); const out = [];
    for (const w of wrongs) { const k = lc(w); if (!seen.has(k)) { seen.add(k); out.push(w); if (out.length === n) break; } }
    return mix([correct, ...out]);
  }

  function buildQuestion(p, pool, avoid) {
    const w = p.vocab, r = rel(w), st = struct(w);
    const others = pool.filter(x => x.vocab !== w);
    const kinds = ['def', 'word'];
    if (r) { kinds.push('syn', 'ant'); if (others.some(o => rel(o.vocab))) kinds.push('analogy'); }
    if (st && lc(st.root) !== lc(w) && others.filter(o => struct(o.vocab)).length >= 3) kinds.push('root');
    let ok = kinds.filter(k => !(avoid || []).includes(k)); if (!ok.length) ok = kinds;
    const kind = pick(ok);
    const q = { kind, vocab: w };

    if (kind === 'def') {
      q.prompt = 'What does this word mean?'; q.stem = w; q.ask = `What does '${w}' mean?`;
      q.answer = p.hint;
      q.options = choose(p.hint, mix(others.filter(x => x.hint !== p.hint)).map(x => x.hint), 3);
      q.explain = `"${w}" means: ${p.hint}`;
    } else if (kind === 'word') {
      q.prompt = 'Which word matches this meaning?'; q.stem = p.hint; q.ask = `Which word matches this meaning: "${p.hint}"`;
      q.answer = w;
      q.options = choose(w, mix(others).map(x => x.vocab), 3);
      q.explain = `"${w}" means: ${p.hint}`;
    } else if (kind === 'syn') {
      const c = pick(r.syn), bad = new Set([...r.syn, w].map(lc));
      const wr = [r.ant[0], ...mix(others.filter(o => rel(o.vocab))).map(o => pick(rel(o.vocab).syn))].filter(x => !bad.has(lc(x)));
      q.prompt = 'Choose the SYNONYM (same meaning).'; q.stem = w; q.ask = `Which word is a synonym of '${w}'?`;
      q.answer = c; q.options = choose(c, wr, 3);
      q.explain = `"${c}" is a synonym of "${w}": both mean about the same thing.`;
    } else if (kind === 'ant') {
      const c = pick(r.ant), bad = new Set([...r.ant, w].map(lc));
      const wr = [r.syn[0], ...mix(others.filter(o => rel(o.vocab))).map(o => pick(rel(o.vocab).syn))].filter(x => !bad.has(lc(x)));
      q.prompt = 'Choose the ANTONYM (opposite meaning).'; q.stem = w; q.ask = `Which word is an antonym of '${w}'?`;
      q.answer = c; q.options = choose(c, wr, 3);
      q.explain = `"${c}" is the opposite of "${w}".`;
    } else if (kind === 'analogy') {
      const o = pick(mix(others.filter(x => rel(x.vocab)))), ro = rel(o.vocab);
      const type = pick(['syn', 'ant']), other = type === 'syn' ? 'ant' : 'syn';
      const s = pick(r[type]), c = pick(ro[type]);
      const bad = new Set(ro[type].map(lc));
      const wr = [pick(ro[other]), ...mix(others.filter(x => rel(x.vocab))).map(x => pick(rel(x.vocab)[type]))].filter(x => !bad.has(lc(x)) && lc(x) !== lc(o.vocab));
      q.prompt = 'Complete the analogy.'; q.stem = `${w} : ${s} :: ${o.vocab} : ?`; q.ask = `Complete the analogy: ${q.stem}`;
      q.answer = c; q.options = choose(c, wr, 3);
      q.explain = `Both pairs are ${type === 'syn' ? 'synonyms' : 'antonyms'}: ${w} / ${s} and ${o.vocab} / ${c}.`;
    } else {
      const wr = mix(others.filter(o => struct(o.vocab))).map(o => struct(o.vocab).root);
      q.prompt = 'What is the ROOT of this word?'; q.stem = w; q.ask = `What is the root of '${w}'?`;
      q.answer = st.root; q.options = choose(st.root, wr, 3);
      q.explain = `The root of "${w}" is "${st.root}" (${st.mean}).`;
    }
    return q;
  }

  function buildQuiz(list, pool, n) {
    const used = {}, out = [], order = mix(list);
    for (let i = 0; out.length < n && order.length; i++) {
      const p = order[i % order.length];
      const q = buildQuestion(p, pool, used[p.vocab] || []);
      (used[p.vocab] = used[p.vocab] || []).push(q.kind);
      out.push({ question: q.ask, options: q.options, answer: q.options.indexOf(q.answer), explain: q.explain, vocab: w2(p) });
    }
    return mix(out);
  }
  const w2 = p => p.vocab;

  // Clues for the current question (never reveal the answer of that question type)
  function clues(p, q, pool, useStruct) {
    const w = p.vocab, r = rel(w), st = useStruct ? struct(w) : null;
    const hide = q.kind === 'word', nm = hide ? 'this word' : `"${w}"`;
    const mask = t => (hide ? t.replace(new RegExp('\\b' + w + '\\w*', 'gi'), '_____') : t);
    const out = [];
    if (r && q.kind !== 'syn') out.push({ label: 'Synonyms', def: INFO.syn.def, text: `${cap(nm)} is close in meaning to: ${r.syn.join(', ')}.` });
    if (r && q.kind !== 'ant') out.push({ label: 'Antonyms', def: INFO.ant.def, text: `${cap(nm)} is the opposite of: ${r.ant.join(', ')}.` });
    if (r && !['syn', 'ant', 'analogy'].includes(q.kind)) {
      const o = pick(mix(pool.filter(x => x.vocab !== w && rel(x.vocab))) .concat([null]));
      if (o) {
        const type = pick(['syn', 'ant']), ro = rel(o.vocab);
        out.push({ label: 'Analogies', def: INFO.ana.def, text: `As "${pick(ro[type])}" is to "${o.vocab}" (${type === 'syn' ? 'synonyms' : 'antonyms'}), so "${r[type][0]}" is to ${nm}.` });
      }
    }
    if (r && r.x) { const info = INFO[XMAP[r.x.t]]; out.push({ label: info.title, def: info.def, text: mask(r.x.text) }); }
    if (st && !['word', 'root'].includes(q.kind)) {
      const parts = [st.pre ? `prefix "${st.pre}-"` : 'no prefix', `root "${st.root}" (${st.mean})`, st.suf ? `suffix "-${st.suf}"` : 'no suffix'];
      out.push({ label: 'Word structure', def: 'Words are built from a root, plus optional prefixes, infixes, and suffixes.', text: `This word has ${parts.join(', ')}.` });
    }
    return mix(out);
  }

  return { REL, rel, struct, INFO, RELINFO, STRUCT_INFO, PRE_MEAN, SUF_MEAN, GRAMMAR, FUNCS, buildQuestion, buildQuiz, clues, mix, pick };
})();
if (typeof module !== 'undefined') module.exports = WF;
