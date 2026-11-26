// WordForge sentence feedback engine (rule-based, runs offline). Load before pro-mode.js
const WF_FB = (function () {
  const lc = s => String(s).toLowerCase();
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  function vocabRegex(v) {
    const s = lc(v), alts = [reEsc(s) + '(?:s|es|d|ed|ing|ly|ness|ity)?'];
    if (/e$/.test(s)) alts.push(reEsc(s.slice(0, -1)) + '(?:ing|ed|ion|ation|ly)');
    if (/y$/.test(s)) alts.push(reEsc(s.slice(0, -1)) + '(?:ies|ied|ily|iness)');
    return new RegExp('\\b(?:' + alts.join('|') + ')\\b', 'i');
  }

  const S_FORM = { go: 'goes', do: 'does', make: 'makes', take: 'takes', want: 'wants', need: 'needs', like: 'likes', know: 'knows', think: 'thinks', say: 'says', get: 'gets', come: 'comes', see: 'sees', look: 'looks', work: 'works', play: 'plays', write: 'writes', help: 'helps', try: 'tries', feel: 'feels', love: 'loves', study: 'studies', walk: 'walks', talk: 'talks', live: 'lives', speak: 'speaks', run: 'runs', give: 'gives', keep: 'keeps', learn: 'learns', show: 'shows', use: 'uses', tell: 'tells', ask: 'asks' };
  const BASE_OF = {}; Object.keys(S_FORM).forEach(k => { BASE_OF[S_FORM[k]] = k; }); BASE_OF.has = 'have';
  const INFORMAL = { gonna: 'going to', wanna: 'want to', gotta: 'have to', kinda: 'kind of', sorta: 'sort of', lemme: 'let me', gimme: 'give me', "ain't": "isn't", cuz: 'because', dunno: "don't know", yeah: 'yes', nope: 'no', yep: 'yes' };
  const NEGFIX = { nothing: 'anything', nobody: 'anybody', 'no one': 'anyone', nowhere: 'anywhere', none: 'any', no: 'any' };
  const MISSPELL = { recieve: 'receive', definately: 'definitely', seperate: 'separate', occured: 'occurred', untill: 'until', wich: 'which', becuase: 'because', beacuse: 'because', thier: 'their', alot: 'a lot', freind: 'friend', beleive: 'believe', wierd: 'weird', tommorow: 'tomorrow', goverment: 'government', enviroment: 'environment', necesary: 'necessary', neccessary: 'necessary', accomodate: 'accommodate', truely: 'truly', diffrent: 'different', intresting: 'interesting', beutiful: 'beautiful', calender: 'calendar', writting: 'writing', studing: 'studying', sentance: 'sentence', grammer: 'grammar', speach: 'speech', excersize: 'exercise', embarass: 'embarrass', adress: 'address' };

  function vowelSound(w) {
    w = lc(w);
    if (/^(hour|honest|honor|honour|heir)/.test(w)) return true;
    if (/^(uni|use|usu|uti|eu|one|once)/.test(w)) return false;
    return /^[aeiou]/.test(w);
  }

  // rule: re (global), fix(match, g1, g2) -> replacement or null, msg(from, to), sev: 'err' | 'strict'
  const RULES = [
    { re: /\b(he|she|it)\s+(don't|dont|do not)\b/gi, fix: (m, a) => `${a} doesn't`, msg: (f, t) => `Subject\u2013verb agreement: with he/she/it use "doesn't": "${f}" \u2192 "${t}".` },
    { re: /\b(he|she|it)\s+have\b/gi, fix: (m, a) => `${a} has`, msg: (f, t) => `Subject\u2013verb agreement: he/she/it takes "has": "${f}" \u2192 "${t}".` },
    { re: /\b(he|she|it)\s+(are|were)\b/gi, fix: (m, a, b) => `${a} ${lc(b) === 'are' ? 'is' : 'was'}`, msg: (f, t) => `Subject\u2013verb agreement: "${f}" \u2192 "${t}".` },
    { re: /\b(they|we|you)\s+(is|was)\b/gi, fix: (m, a, b) => `${a} ${lc(b) === 'is' ? 'are' : 'were'}`, msg: (f, t) => `Subject\u2013verb agreement: "${f}" \u2192 "${t}".` },
    { re: /\bI\s+(is|are)\b/gi, fix: () => 'I am', msg: (f) => `Use "I am" (not "${f}").` },
    { re: new RegExp('\\b(he|she)\\s+(' + Object.keys(S_FORM).join('|') + ')\\b', 'gi'), fix: (m, a, b) => `${a} ${S_FORM[lc(b)]}`, msg: (f, t) => `Subject\u2013verb agreement: he/she needs the -s form: "${f}" \u2192 "${t}".` },
    { re: new RegExp('\\b(they|we|you|I)\\s+(' + Object.keys(BASE_OF).join('|') + ')\\b', 'gi'), fix: (m, a, b) => `${a} ${BASE_OF[lc(b)]}`, msg: (f, t) => `Subject\u2013verb agreement: "${f}" \u2192 "${t}" (no -s with I/we/you/they).` },
    { re: /\b(should|could|would|might|must)\s+of\b/gi, fix: (m, a) => `${a} have`, msg: (f, t) => `"${f}" is a common mistake; write "${t}".` },
    { re: /\b(a|an)\s+([A-Za-z]+)/gi, fix: (m, art, nx) => { const need = vowelSound(nx) ? 'an' : 'a'; return lc(art) === need ? null : `${art[0] === 'A' ? need.charAt(0).toUpperCase() + need.slice(1) : need} ${nx}`; }, msg: (f, t) => `Use "a" before consonant sounds and "an" before vowel sounds: "${f}" \u2192 "${t}".` },
    { re: /\bits\s+(a|an|the|very|so|been|not|always|really|too)\b/gi, fix: (m, a) => `it's ${a}`, msg: (f, t) => `"its" shows ownership; "it's" means "it is": "${f}" \u2192 "${t}".` },
    { re: /\byour\s+(a|an|very|so|not|going|welcome|right|wrong|being)\b/gi, fix: (m, a) => `you're ${a}`, msg: (f, t) => `"your" shows ownership; "you're" means "you are": "${f}" \u2192 "${t}".` },
    { re: /\b(more|less|better|worse|bigger|smaller|faster|slower|taller|older|younger|smarter|stronger|harder)\s+then\b/gi, fix: (m, a) => `${a} than`, msg: (f, t) => `Use "than" for comparisons: "${f}" \u2192 "${t}".` },
    { re: /\b(more|most)\s+(better|best|easier|easiest|bigger|biggest|smarter|smartest|faster|fastest|worse|worst|taller|older|younger|stronger|harder)\b/gi, fix: (m, a, b) => b, msg: (f, t) => `Do not add "more/most" to a word that is already comparative: "${f}" \u2192 "${t}".` },
    { re: /\s+([,.!?;:])/g, fix: (m, p) => p, msg: () => 'Remove the space before punctuation marks.' },
    { re: /,(?=[A-Za-z])/g, fix: () => ', ', msg: () => 'Add a space after a comma.' },
    { re: /\b(\w+)\s+\1\b/gi, fix: (m, a) => a, msg: (f, t) => `The word "${t}" is repeated twice in a row.` },
    { re: /\bi\b(?!\.)/g, fix: () => 'I', msg: () => 'Always capitalize the pronoun "I".' },
    { re: new RegExp('\\b(' + Object.keys(INFORMAL).map(reEsc).join('|') + ')\\b', 'gi'), fix: (m) => INFORMAL[lc(m)], msg: (f, t) => `"${f}" is informal; standard English uses "${t}".`, sev: 'strict' },
    { re: /\b((?:\w+n't|not|never|cannot)(?:\s+\w+){0,3}?\s+)(nothing|nobody|no one|nowhere|none|no)\b/gi, fix: (m, a, b) => a + NEGFIX[lc(b)], msg: (f, t) => `Double negative: "${f}" \u2192 "${t}".`, sev: 'strict' }
  ];

  const PASSIVE = /\b(?:am|is|are|was|were|be|been|being)\s+(?:\w+ed|known|made|given|taken|seen|done|written|built|chosen|broken|spoken|held|told|found|brought|taught|thought|bought|caught|sent|kept|left|lost|won|read|shown|driven|eaten|worn|sung)\b/i;
  const STOP = new Set(['this', 'that', 'with', 'from', 'were', 'was', 'been', 'have', 'they', 'their', 'there', 'would', 'could', 'about']);
  const content = s => lc(s).replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(w => w.length > 3 && !STOP.has(w));

  function mech(s2, label) {
    const errs = [];
    if (s2 && !/^[A-Z]/.test(s2)) errs.push({ msg: `${label} should start with a capital letter.`, fix: `Try: "${s2.charAt(0).toUpperCase() + s2.slice(1)}"` });
    if (s2 && !/[.!?]$/.test(s2)) errs.push({ msg: `${label} should end with a period, question mark, or exclamation mark.`, fix: 'Add a period (.) at the end.' });
    return errs;
  }

  function analyze(ctx) {
    const g = ctx.grammar, fn = ctx.fn, vocab = ctx.vocab, r = ctx.rel || null;
    const s = (ctx.text || '').trim().replace(/\s+/g, ' ');
    const out = { ok: false, errors: [], good: [], tips: [], corrected: null };
    const err = (msg, fix) => out.errors.push({ msg, fix: fix || '' });
    if (!s) { err('Type your sentence first.', `Write a full sentence that uses "${vocab}".`); return out; }

    const words = s.split(' ');
    let fixed = s, mechanical = 0;

    // length
    const minW = g === 'functional' && fn === 'command' ? 3 : 5;
    if (words.length < minW) err(`Your sentence is too short (${words.length} word${words.length === 1 ? '' : 's'}).`, `Add who or what, an action, and a detail (where, when, why, or how). Aim for at least ${minW} words.`);

    // vocabulary
    const used = vocabRegex(vocab).test(s);
    if (!used) err(`The target word "${vocab}" is missing.`, `Include "${vocab}" (you may add -s, -ed, or -ing if needed).`);

    // copying the meaning
    const plain = lc(ctx.hint || '').replace(/[.]/g, '');
    if (plain && lc(s).replace(/[.!?]/g, '').includes(plain)) err("You copied the meaning instead of writing your own sentence.", 'Show the meaning through a real situation (who did what, and why).');

    // rule-based mechanical checks (apply fixes progressively)
    RULES.forEach(rule => {
      const changes = [];
      const next = fixed.replace(rule.re, (...a) => {
        const args = a.slice(0, -2), res = rule.fix(...args);
        if (res === null || res === args[0]) return args[0];
        changes.push([args[0], res]); return res;
      });
      if (!changes.length) return;
      const [from, to] = changes[0], text = rule.msg(from, to);
      if (rule.sev === 'strict' && g !== 'prescriptive') { out.tips.push('Style note: ' + text + ' This is fine in casual speech.'); return; }
      fixed = next; mechanical++;
      err(text, `Try: "${to}"`);
    });

    // spelling
    Object.keys(MISSPELL).forEach(k => {
      const re = new RegExp('\\b' + k + '\\b', 'gi');
      if (re.test(fixed)) { fixed = fixed.replace(re, MISSPELL[k]); mechanical++; err(`Spelling: "${k}" should be "${MISSPELL[k]}".`, `Try: "${MISSPELL[k]}"`); }
    });
    const odd = words.find(w => { const c = w.replace(/[^a-z]/gi, ''); return c.length > 3 && !/[aeiouy]/i.test(c); });
    if (odd) err(`Check the spelling of "${odd}".`, 'Read each word slowly and compare it with a dictionary.');

    // capital + end punctuation
    const askEnd = g === 'functional' && fn === 'ask';
    if (!/^[A-Z]/.test(fixed)) { fixed = fixed.charAt(0).toUpperCase() + fixed.slice(1); err('Start the sentence with a capital letter.', `Try: "${fixed}"`); mechanical++; }
    if (!/[.!?]$/.test(fixed)) { fixed += askEnd ? '?' : '.'; err('End the sentence with a period, question mark, or exclamation mark.', askEnd ? 'A question ends with a question mark (?).' : 'Add a period (.) at the end.'); mechanical++; }

    // grammar-type requirements
    const need = (cond, msg, fix) => { if (!cond) err(msg, fix); return cond; };
    if (g === 'prescriptive' && !out.errors.length) out.good.push('You followed standard (prescriptive) rules: correct form, spelling, and punctuation.');
    if (g === 'descriptive') {
      const casual = /\w'(s|t|m|re|ve|ll|d)\b/i.test(s) || /\b(gonna|wanna|gotta|kinda|sorta|yeah|honestly|literally|totally|super|really|pretty|you know|like)\b/i.test(s);
      if (need(casual, 'This sentence sounds formal. Descriptive grammar records how people really talk.', 'Add a contraction (don\'t, it\'s, I\'m) or a casual phrase (honestly, you know).')) out.good.push('Your sentence sounds like natural, everyday speech, which is what descriptive grammar studies.');
    }
    if (g === 'traditional') {
      const sub = (ctx.subject || '').trim(), vb = (ctx.verb || '').trim();
      if (!sub || !vb) err('Fill in both the subject and the verb.', 'Subject = who or what the sentence is about. Verb = the action or state.');
      else {
        const si = lc(s).indexOf(lc(sub)), vi = lc(s).indexOf(lc(vb));
        let okSV = true;
        if (si < 0) { err(`Your subject "${sub}" is not in your sentence.`, 'Copy the exact word(s) from your sentence that name who or what it is about.'); okSV = false; }
        if (vi < 0) { err(`Your verb "${vb}" is not in your sentence.`, 'Copy the exact action or "being" word from your sentence.'); okSV = false; }
        if (okSV && lc(sub) === lc(vb)) { err('The subject and the verb cannot be the same word.', 'The subject is the doer; the verb is what the doer does or is.'); okSV = false; }
        if (okSV && si > vi) out.tips.push('Usually the subject comes before the verb. Check that you labeled them correctly.');
        if (okSV) out.good.push(`You identified the subject "${sub}" and the verb "${vb}".`);
      }
    }
    if (g === 'generative') {
      if (need(/\b(who|whom|whose|which|that|because|although|though|while|when|if)\b/i.test(s) && words.length >= 8, 'Your sentence needs an embedded clause and enough length to show how a sentence can grow.', 'Add who, which, that, because, although, or when plus a new idea. Example: The girl who won the prize smiled.')) out.good.push('You embedded a clause inside your sentence, showing how rules can build longer sentences.');
    }
    if (g === 'transformational') {
      const s2 = (ctx.text2 || '').trim().replace(/\s+/g, ' ');
      if (!s2) err('Write the passive version in the second box.', 'Move the object to the front: "The poem was written by Maria."');
      else {
        mech(s2, 'Your passive sentence').forEach(e => err(e.msg, e.fix));
        const pass = PASSIVE.test(s2) && /\bby\b/i.test(s2);
        const overlap = content(s).filter(w => content(s2).includes(w)).length;
        const a = need(pass, 'The second sentence is not clearly passive.', 'Use a form of "be" + past participle + "by". Example: "The poem was written by Maria."');
        const b = need(overlap >= 2, 'Your passive sentence should keep the same meaning as your active sentence.', 'Reuse the key words from your first sentence.');
        if (a && b) out.good.push('You transformed the active sentence into a passive one and kept its meaning.');
        if (PASSIVE.test(s) && /\bby\b/i.test(s)) out.tips.push('Your FIRST sentence already looks passive. Make it active (the subject does the action).');
      }
    }
    if (g === 'functional') {
      const f = fn || 'inform';
      if (f === 'ask') {
        if (need(/\?$/.test(fixed) && /^(who|what|when|where|why|how|which|whose|do|does|did|is|are|am|was|were|can|could|will|would|should|may|might|have|has|had)\b/i.test(s), 'This does not read as a question.', 'Start with a question word (why, how) or helping verb (did, can), and end with ?')) out.good.push('You wrote a real question, which fits the "ask" function.');
      } else if (f === 'request') {
        if (need(/\b(please|could you|would you|can you|may i|would you mind)\b/i.test(s), 'A polite request needs a polite marker.', 'Use "please", "could you", or "would you". Example: Could you explain it again, please?')) out.good.push('Your polite wording makes this a clear request.');
      } else if (f === 'command') {
        if (need(!/^(i|you|he|she|it|we|they|the|a|an|my|your|his|her|our|their|this|that|these|those)\b/i.test(s), 'A command usually begins with the verb.', 'Start with the action word. Example: "Check your work carefully."')) out.good.push('You began with a verb, as commands do.');
      } else if (f === 'persuade') {
        if (need(/\b(should|must|need to|ought to|let's|let us|why not|important|best|better|imagine|consider|join|try)\b/i.test(s), 'Persuasion needs convincing language.', 'Use should, must, let\'s, or give a reason with "because".')) out.good.push('You used persuasive language to move the reader.');
      } else if (need(!/\?$/.test(fixed), 'A statement that informs should not be a question.', 'End with a period and state a fact.')) out.good.push('You stated clear information.');
    }
    if (g === 'comparative') {
      const t2 = (ctx.text2 || '').trim(), diff = (ctx.diff || '').trim();
      const e1 = need(t2.split(/\s+/).filter(Boolean).length >= 2 && lc(t2) !== lc(s), 'Write your Filipino (or mother-tongue) translation in the second box.', 'Translate your whole sentence, not just one word.');
      const e2 = need(diff.split(/\s+/).filter(Boolean).length >= 3, 'Describe one grammar difference in at least a few words.', 'Think about word order, where the adjective goes, or how the verb changes.');
      if (e1 && e2) { out.good.push('You compared the grammar of two languages.'); out.tips.push('I cannot check translations, so ask a teacher or classmate to confirm yours.'); }
    }

    // general positives and improvement tips
    const clean = !out.errors.some(e => /capital|punctuation|period|spelling|agreement/i.test(e.msg));
    if (used) out.good.push(`You used the target word "${vocab}".`);
    if (clean && mechanical === 0) out.good.push('Capitalization, punctuation, and spelling are correct.');
    const conj = s.match(/\b(because|although|though|while|since|but|however|when|if)\b/i);
    if (conj) out.good.push(`You connected ideas with "${conj[1].toLowerCase()}".`);
    if (words.length >= 10) out.good.push('Good length: you gave enough detail.');
    else if (/\b(in|at|on|during|after|before|with|without|near|under|over|from)\b/i.test(s) && words.length >= 7) out.good.push('You added a detail about where, when, or how.');

    if (words.length < 8) out.tips.push('Add a reason or detail: why, when, where, or how did it happen?');
    if (!conj && !/,/.test(s)) out.tips.push('Join two ideas with "because", "although", or "while" to make a stronger sentence.');
    const weak = s.match(/\b(very|really|good|bad|nice|thing|things|stuff)\b/i);
    if (weak) out.tips.push(`Replace "${weak[1].toLowerCase()}" with a more exact word.`);
    if (/^(because|although|though|when|while|if|since|unless)\b/i.test(s) && !/,/.test(s) && words.length < 10) out.tips.push('This may be a fragment (a dependent clause alone). Add a main clause: "Because she was tired, she slept early."');
    if (words.length > 30 && (s.match(/,/g) || []).length < 2) out.tips.push('This is a long sentence. Consider splitting it into two sentences.');

    out.ok = out.errors.length === 0;
    if (out.ok) {
      if (r && r.syn && !out.tips.length) out.tips.push(`Challenge: write another sentence with a synonym such as "${r.syn[0]}" to widen your vocabulary.`);
      if (r && r.x && r.x.t === 'C') out.tips.push('Tone check: ' + r.x.text);
    } else if (ctx.pattern) out.tips.unshift('Pattern: ' + ctx.pattern);
    out.tips = out.tips.slice(0, 3); out.good = out.good.slice(0, 4);
    if (fixed !== s) out.corrected = fixed;
    return out;
  }

  return { analyze };
})();
if (typeof module !== 'undefined') module.exports = WF_FB;
