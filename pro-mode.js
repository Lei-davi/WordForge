// WordForge: tiers, placement, word clues, grammar challenges, feedback, privacy consent.
// Load AFTER the main script, wf-data.js and wf-feedback.js.
(function () {
  'use strict';
  const ORIG = JSON.parse(JSON.stringify(LEVELS)); // original 20 levels -> now the INTERMEDIATE set
  const P = (v, h) => ({ vocab: v, hint: h });
  const NUMS = [1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 16, 17, 18, 19];
  const dynQuiz = (title, from) => ({ title, isQuiz: true, dynamic: true, from });

  // ---------- Advanced set ----------
  const WORDS = [
    [P("ephemeral", "Lasting for a very short time."), P("ubiquitous", "Present or found everywhere.")],
    [P("obsequious", "Obedient or attentive to an excessive degree."), P("perspicacious", "Having a ready insight into things; shrewd.")],
    [P("ostentatious", "Designed to impress or attract notice; showy."), P("laconic", "Using very few words.")],
    [P("capricious", "Given to sudden, unaccountable changes of mood."), P("recalcitrant", "Stubbornly resistant to authority or control.")],
    [P("equivocal", "Open to more than one interpretation; deliberately vague."), P("magnanimous", "Very generous or forgiving, especially toward a rival.")],
    [P("sycophantic", "Praising people in power in an insincere way."), P("pernicious", "Having a harmful effect, especially in a gradual way.")],
    [P("acrimonious", "Angry and bitter, typically in speech or debate."), P("ameliorate", "To make something bad or unsatisfactory better.")],
    [P("inexorable", "Impossible to stop or prevent."), P("mercurial", "Subject to sudden, unpredictable changes of mood.")],
    [P("pellucid", "Translucently clear; easily understood."), P("tenuous", "Very weak or slight.")],
    [P("obfuscate", "To make unclear or difficult to understand."), P("indefatigable", "Persisting tirelessly.")],
    [P("esoteric", "Understood by only a small number of people with specialized knowledge."), P("ineffable", "Too great or extreme to be expressed in words.")],
    [P("sanguine", "Optimistic, especially in a difficult situation."), P("pusillanimous", "Showing a lack of courage.")],
    [P("quixotic", "Exceedingly idealistic; unrealistic and impractical."), P("spurious", "Not genuine; false or fake.")],
    [P("ebullient", "Cheerful and full of energy."), P("taciturn", "Reserved or uncommunicative in speech.")],
    [P("intransigent", "Unwilling to change one's views or agree."), P("juxtapose", "To place close together for contrasting effect.")],
    [P("vicissitude", "A change of circumstances or fortune, typically unwelcome."), P("unequivocal", "Leaving no doubt; completely clear.")]
  ];

  const PRO = {};
  NUMS.forEach((n, i) => { PRO[n] = { title: "Level " + n, puzzles: WORDS[i] }; });
  PRO[5] = dynQuiz("Level 5 Quiz", [1, 2, 3, 4]);
  PRO[15] = dynQuiz("Level 15: Quiz", [11, 12, 13, 14]);
  PRO[10] = {
    title: "Level 10: Paragraph Puzzle", isParagraph: true,
    textTemplate: "The senator's popularity proved [1], vanishing within a month. His aide, who was [2] toward every donor, gave [3] answers when reporters asked about the scandal.",
    blanks: [
      { target: "ephemeral", options: ["ephemeral", "laconic", "magnanimous"] },
      { target: "obsequious", options: ["obsequious", "capricious", "ubiquitous"] },
      { target: "equivocal", options: ["equivocal", "ostentatious", "acrimonious"] }
    ]
  };
  PRO[20] = {
    title: "Level 20: Paragraph Puzzle", isParagraph: true,
    textTemplate: "The critic's review was [1], leaving no doubt about her verdict, though the debate that followed turned [2]. Still, the author remained [3] and kept writing.",
    blanks: [
      { target: "unequivocal", options: ["unequivocal", "tenuous", "taciturn"] },
      { target: "acrimonious", options: ["acrimonious", "ebullient", "spurious"] },
      { target: "sanguine", options: ["sanguine", "intransigent", "esoteric"] }
    ]
  };

  // ---------- Beginner set (easier words) ----------
  const MIDW = [
    [P("hesitant", "Slow to act because of uncertainty."), P("sincere", "Honest and free from pretense.")],
    [P("diligent", "Showing careful, steady effort."), P("adequate", "Enough or satisfactory for a purpose.")],
    [P("cautious", "Careful to avoid danger or mistakes."), P("frugal", "Careful about spending money; thrifty.")],
    [P("obstinate", "Stubbornly refusing to change one's mind."), P("vivid", "Producing strong, clear images in the mind.")],
    [P("reliable", "Consistently good and able to be trusted."), P("humble", "Having a modest view of one's own importance.")],
    [P("ambitious", "Having a strong desire to succeed."), P("fragile", "Easily broken or damaged.")],
    [P("persuade", "To convince someone to do or believe something."), P("gradual", "Happening slowly, in small steps.")],
    [P("hostile", "Unfriendly and aggressive."), P("initiate", "To begin or start something.")],
    [P("adapt", "To adjust to new conditions."), P("consistent", "Always behaving or happening in the same way.")],
    [P("fundamental", "Forming the basic, most important part."), P("intense", "Of extreme force, degree, or strength.")],
    [P("neglect", "To fail to care for properly."), P("flexible", "Able to change easily to suit new situations.")],
    [P("vague", "Not clearly expressed or defined."), P("prudent", "Acting with care and thought for the future.")],
    [P("jubilant", "Feeling or showing great happiness."), P("sufficient", "Enough to meet a need.")],
    [P("anticipate", "To expect or look forward to something."), P("contradict", "To say the opposite of what someone said.")],
    [P("coherent", "Logical and clearly connected."), P("reckless", "Acting without thinking about the consequences.")],
    [P("resourceful", "Good at finding clever ways to solve problems."), P("tolerant", "Willing to accept different opinions or behavior.")]
  ];

  const MID = {};
  NUMS.forEach((n, i) => { MID[n] = { title: "Level " + n, puzzles: MIDW[i] }; });
  MID[5] = dynQuiz("Level 5 Quiz", [1, 2, 3, 4]);
  MID[15] = dynQuiz("Level 15: Quiz", [11, 12, 13, 14]);
  MID[10] = {
    title: "Level 10: Paragraph Puzzle", isParagraph: true,
    textTemplate: "Although the hike looked dangerous, the guide was [1] and checked the weather twice. Her [2] approach to money meant the team had enough supplies without overspending, and everyone agreed she was [3] and trustworthy.",
    blanks: [
      { target: "cautious", options: ["cautious", "hostile", "vague"] },
      { target: "frugal", options: ["frugal", "fragile", "jubilant"] },
      { target: "reliable", options: ["reliable", "obstinate", "hesitant"] }
    ]
  };
  MID[20] = {
    title: "Level 20: Paragraph Puzzle", isParagraph: true,
    textTemplate: "When the schedule changed, the team had to [1] quickly. Their [2] effort throughout the project paid off, and the final report was [3] and easy to follow.",
    blanks: [
      { target: "adapt", options: ["adapt", "neglect", "initiate"] },
      { target: "diligent", options: ["diligent", "hostile", "reckless"] },
      { target: "coherent", options: ["coherent", "vague", "fragile"] }
    ]
  };

  // ---------- Intermediate set = the original word list ----------
  ORIG[5] = dynQuiz("Level 5 Quiz", [1, 2, 3, 4]);
  ORIG[15] = dynQuiz("Level 15: Quiz", [11, 12, 13, 14]);

  const SETS = { beginner: MID, intermediate: ORIG, advanced: PRO };
  const NAMES = { beginner: "Beginner", intermediate: "Intermediate", advanced: "Advanced" };
  const COLORS = { beginner: "bg-emerald-100 text-emerald-700", intermediate: "bg-amber-100 text-amber-800", advanced: "bg-rose-100 text-rose-700" };

  // ---------- Placement quiz: [question, correct answer, wrong, wrong, wrong] ----------
  const Q = [
    ["What does 'eager' mean?", "Very excited to do something", "Very tired", "Very angry", "Very quiet"],
    ["Choose the correct sentence.", "She goes to school every day.", "She go to school every day.", "She going to school every day.", "She goed to school every day."],
    ["Which word means 'very big'?", "Enormous", "Tiny", "Quiet", "Slow"],
    ["What does 'reluctant' mean?", "Unwilling and hesitant", "Eager to help", "Extremely careful", "Very generous"],
    ["Choose the correct sentence.", "If I had studied harder, I would have passed the test.", "If I would have studied harder, I would have passed the test.", "If I have studied harder, I would passed the test.", "If I studied harder, I would have pass the test."],
    ["Which word best fits: 'The scientist was ___, checking every detail twice.'", "meticulous", "conspicuous", "reluctant", "abundant"],
    ["What does 'ubiquitous' mean?", "Found everywhere", "Lasting a short time", "Hard to understand", "Overly generous"],
    ["Which sentence uses 'whom' correctly?", "To whom should I address the letter?", "Whom is calling me?", "Whom went to the store?", "I know whom is responsible."],
    ["A 'laconic' reply is one that is...", "brief and to the point", "long and detailed", "angry and loud", "vague and confusing"],
    ["Which sentence is grammatically correct?", "Had she known the truth, she would have acted differently.", "Had she knew the truth, she would act differently.", "If she had knew the truth, she would have act differently.", "Had she known the truth, she would acted differently."]
  ];

  let PL = { qs: [], i: 0, score: 0, sel: null, tier: "beginner" };
  // 1-3 Beginner, 4-7 Intermediate, 8-10 Advanced (0 also starts at Beginner)
  const tierFor = s => (s >= 8 ? "advanced" : s >= 4 ? "intermediate" : "beginner");
  const normMode = m => (m === "pro" ? "advanced" : m || "beginner");
  const tierNow = () => normMode(database[currentUser] && database[currentUser].mode);
  const hasStruct = () => tierNow() !== "advanced";

  // ---------- Progress per tier ----------
  const KEYS = ["ratings", "unlocked", "weak_words", "quiz_l5", "quiz_l15", "para_l10", "para_l20", "system_feedback", "grammar_stats", "clues_used"];
  const FRESH = () => ({
    ratings: {}, unlocked: { 1: true }, weak_words: {},
    quiz_l5: "Not Taken", quiz_l15: "Not Taken", para_l10: "Not Taken", para_l20: "Not Taken",
    system_feedback: "Welcome! Complete Level 1 to receive your first evaluation.",
    grammar_stats: {}, clues_used: 0
  });

  let loaded = null;
  function loadLevels(mode) {
    if (loaded === mode) return;
    loaded = mode;
    Object.keys(LEVELS).forEach(k => delete LEVELS[k]);
    Object.assign(LEVELS, SETS[mode]);
    ALL_PUZZLES.length = 0;
    Object.values(LEVELS).forEach(l => l.puzzles && l.puzzles.forEach(p => ALL_PUZZLES.push(p)));
  }

  function applyTier(mode, score) {
    const rec = database[currentUser];
    if (!rec) return;
    const old = normMode(rec.mode);
    if (mode !== old) {
      rec.saved = rec.saved || {};
      const s = {}, fr = FRESH();
      KEYS.forEach(k => { s[k] = rec[k] === undefined ? fr[k] : rec[k]; });
      rec.saved[old] = s;
      const next = Object.assign(FRESH(), rec.saved[mode] || (mode === "advanced" ? rec.saved.pro : null) || {});
      KEYS.forEach(k => { rec[k] = next[k]; });
    }
    rec.mode = mode;
    rec.placed = true;
    rec.placement_score = score;
    saveUserRecord(currentUser);
    document.getElementById("placementModal").classList.add("hidden");
    showLevelSelect();
  }

  // ---------- Placement quiz screens ----------
  function plBody() { return document.getElementById("plBody"); }
  function plRender() {
    const q = PL.qs[PL.i];
    const canCancel = database[currentUser] && database[currentUser].placed;
    plBody().innerHTML = `
      <div class="flex justify-between items-center">
        <span class="text-xs font-bold bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full">Question ${PL.i + 1}/10</span>
        ${canCancel ? '<button onclick="wfPlClose()" class="text-xs text-slate-500 hover:underline">Cancel</button>' : ""}
      </div>
      <p class="text-lg font-semibold text-slate-800">${esc(q.q)}</p>
      <div class="space-y-2">${q.opts.map((o, k) => `<button id="plo${k}" onclick="wfPlPick(${k})" class="w-full text-left px-4 py-3 border-2 border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-indigo-50 transition">${esc(o)}</button>`).join("")}</div>
      <button id="plNext" onclick="wfPlNext()" disabled class="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl shadow-md transition disabled:opacity-40">${PL.i === 9 ? "Finish" : "Next"}</button>`;
  }
  window.wfPlPick = k => {
    PL.sel = k;
    PL.qs[PL.i].opts.forEach((_, j) => {
      document.getElementById("plo" + j).className = "w-full text-left px-4 py-3 border-2 rounded-xl text-sm font-medium transition " +
        (j === k ? "border-indigo-500 bg-indigo-50 text-indigo-800" : "border-slate-200 text-slate-700 hover:bg-indigo-50");
    });
    document.getElementById("plNext").disabled = false;
  };
  window.wfPlNext = () => {
    if (PL.sel === null) return;
    const q = PL.qs[PL.i];
    if (q.opts[PL.sel] === q.a) PL.score++;
    PL.i++;
    PL.sel = null;
    if (PL.i < PL.qs.length) return plRender();
    PL.tier = tierFor(PL.score);
    plBody().innerHTML = `
      <div class="text-center space-y-3">
        <h3 class="text-xl font-extrabold text-slate-800">Your score: ${PL.score}/10</h3>
        <span class="inline-block text-sm font-bold px-4 py-1.5 rounded-full ${COLORS[PL.tier]}">${NAMES[PL.tier]} Level</span>
        <p class="text-sm text-slate-600">We will take you to the ${NAMES[PL.tier]} dashboard.</p>
        <p class="text-[11px] text-slate-400">Scoring: 1\u20133 Beginner \u00b7 4\u20137 Intermediate \u00b7 8\u201310 Advanced</p>
      </div>
      <button onclick="wfPlFinish()" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-md transition">Go to my dashboard</button>`;
  };
  window.wfPlFinish = () => applyTier(PL.tier, PL.score);
  window.wfPlClose = () => document.getElementById("placementModal").classList.add("hidden");
  window.wfRetake = startPlacement;

  function startPlacement() {
    PL = {
      qs: shuffle(Q).map(([q, a, ...w]) => ({ q, a, opts: shuffle([a, ...w]) })),
      i: 0, score: 0, sel: null, tier: "beginner"
    };
    document.getElementById("placementModal").classList.remove("hidden");
    plRender();
  }

  // ---------- Guide modal (word relationships + grammar types) ----------
  window.wfRelGuide = () => {
    ensureUI();
    const rels = WF.RELINFO.map(r => `<div class="border rounded-xl p-3 bg-slate-50"><p class="font-bold text-sm text-indigo-700">${esc(r.title)}</p><p class="text-xs text-slate-700 mt-1">${esc(r.def)}</p><p class="text-xs text-slate-500 italic mt-1">e.g. ${esc(r.ex)}</p></div>`).join("");
    const gram = Object.values(WF.GRAMMAR).map(g => `<div class="border rounded-xl p-3 bg-slate-50"><p class="font-bold text-sm text-emerald-700">${esc(g.name)}</p><p class="text-xs text-slate-700 mt-1">${esc(g.meaning)}</p><p class="text-xs text-slate-500 italic mt-1">e.g. ${esc(g.example)}</p></div>`).join("");
    const si = WF.STRUCT_INFO;
    const st = ["root", "prefix", "infix", "suffix"].map(k => `<p class="text-xs text-slate-700"><b class="capitalize">${k}:</b> ${esc(si[k])}</p>`).join("");
    document.getElementById("relBody").innerHTML = `
      <div class="flex justify-between items-center"><h3 class="text-lg font-extrabold text-slate-800">Learning Guide</h3>
      <button onclick="document.getElementById('relModal').classList.add('hidden')" class="text-slate-400 hover:text-slate-600"><i class="fa-solid fa-xmark text-lg"></i></button></div>
      <h4 class="text-xs font-bold uppercase text-slate-500">Word relationships</h4><div class="space-y-2">${rels}</div>
      <h4 class="text-xs font-bold uppercase text-slate-500 pt-2">Word structure</h4><div class="space-y-1">${st}</div>
      <h4 class="text-xs font-bold uppercase text-slate-500 pt-2">Types of grammar</h4><div class="space-y-2">${gram}</div>`;
    document.getElementById("relModal").classList.remove("hidden");
  };

  function ensureUI() {
    if (!document.getElementById("placementModal")) {
      const d = document.createElement("div");
      d.id = "placementModal";
      d.className = "hidden fixed inset-0 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 z-50";
      d.innerHTML = '<div id="plBody" class="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4"></div>';
      document.body.appendChild(d);
    }
    if (!document.getElementById("relModal")) {
      const r = document.createElement("div");
      r.id = "relModal";
      r.className = "hidden fixed inset-0 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 z-50";
      r.innerHTML = '<div id="relBody" class="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 shadow-2xl space-y-3"></div>';
      document.body.appendChild(r);
    }
  }

  function updateBar(mode) {
    let b = document.getElementById("modeBar");
    if (!b) {
      b = document.createElement("div");
      b.id = "modeBar";
      b.className = "flex flex-wrap items-center justify-between gap-2 mb-4 p-3 bg-slate-50 border border-slate-200 rounded-xl";
      const m = document.getElementById("levelMap");
      m.insertBefore(b, m.firstChild);
    }
    b.innerHTML = `
      <span class="text-xs font-bold px-3 py-1 rounded-full ${COLORS[mode]}">${NAMES[mode]} Level</span>
      <div class="flex gap-2">
        <button onclick="wfRelGuide()" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-indigo-100 hover:bg-indigo-200 text-indigo-800 transition">Learning guide</button>
        <button onclick="wfRetake()" class="text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition">Retake placement quiz</button>
      </div>`;
  }

  const origShow = showLevelSelect;
  window.showLevelSelect = function () {
    const rec = database[currentUser];
    if (!rec) return;
    ensureUI();
    const mode = normMode(rec.mode);
    loadLevels(mode);
    origShow();
    updateBar(mode);
    if (!rec.placed) startPlacement();
  };

  // ======================================================================
  // GAMEPLAY: Phase 1 (random question + clues) and Phase 2 (grammar challenge)
  // ======================================================================
  const G = { q: null, clues: [], ci: 0, gt: null, fn: null, passed: false, sentMiss: false, corrected: null, deck: [] };
  const $ = id => document.getElementById(id);
  const nextGrammar = () => { if (!G.deck.length) G.deck = WF.mix(Object.keys(WF.GRAMMAR)); return G.deck.pop(); };

  window.loadPuzzle = function () {
    const L = LEVELS[currentLevel], puzzle = L.puzzles[currentPuzzleIdx];
    meaningSolved = false;
    $("gameTitle").innerText = L.title;
    $("gameProgress").innerText = `Puzzle ${currentPuzzleIdx + 1}/${L.puzzles.length}`;

    // Phase 1: random question type
    const q = WF.buildQuestion(puzzle, ALL_PUZZLES, []);
    G.q = q; G.ci = 0; G.passed = false; G.sentMiss = false; G.corrected = null;
    G.clues = WF.clues(puzzle, q, ALL_PUZZLES, hasStruct());
    $("vocabPrompt").innerText = q.prompt;
    const h = $("vocabWord");
    h.innerText = q.stem;
    h.className = (q.stem.length > 22 ? "text-xl md:text-2xl" : "text-4xl") + " font-extrabold text-indigo-700 tracking-wide";
    $("vocabFeedback").innerText = "";
    const box = $("meaningOptions");
    box.innerHTML = "";
    q.options.forEach(text => {
      const btn = document.createElement("button");
      btn.className = "text-left px-4 py-3 bg-white hover:bg-indigo-50 border-2 border-slate-200 hover:border-indigo-300 rounded-xl text-sm font-medium text-slate-700 transition";
      btn.textContent = text;
      btn.onclick = () => chooseMeaning(btn, text);
      box.appendChild(btn);
    });
    $("clueList").innerHTML = "";
    const cb = $("clueBtn");
    cb.disabled = !G.clues.length;
    cb.innerHTML = G.clues.length ? '<i class="fa-regular fa-lightbulb mr-1"></i> Need a clue?' : "No clues for this word";
    cb.classList.toggle("opacity-50", !G.clues.length);

    // Phase 2 locked; pick a random type of grammar
    G.gt = WF.GRAMMAR[nextGrammar()];
    G.fn = G.gt.key === "functional" ? WF.pick(Object.keys(WF.FUNCS)) : null;
    $("sentencePhase").classList.add("opacity-50", "pointer-events-none");
    $("sentencePrompt").innerText = "Complete Phase 1 to unlock.";
    $("sentenceHint").classList.add("hidden");
    $("structureCard").innerHTML = "";
    $("grammarCard").innerHTML = "";
    $("grammarExtra").innerHTML = "";
    const ta = $("sentenceInput");
    ta.value = ""; ta.readOnly = false;
    $("sentenceFeedback").innerHTML = "";
    const sb = $("sentenceSubmitBtn");
    sb.innerText = "Check My Sentence"; sb.disabled = false;
  };

  window.wfClue = function () {
    if (G.ci >= G.clues.length) return;
    const c = G.clues[G.ci++];
    const rec = database[currentUser];
    rec.clues_used = (rec.clues_used || 0) + 1;
    $("clueList").insertAdjacentHTML("beforeend", `
      <div class="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 space-y-1">
        <p class="font-bold uppercase tracking-wide text-[10px] text-amber-700">Clue ${G.ci} \u00b7 ${esc(c.label)}</p>
        <p class="text-slate-500 italic">${esc(c.def)}</p>
        <p class="font-semibold">${esc(c.text)}</p>
      </div>`);
    const cb = $("clueBtn");
    if (G.ci >= G.clues.length) { cb.disabled = true; cb.classList.add("opacity-50"); cb.innerHTML = "No more clues"; }
    else cb.innerHTML = `<i class="fa-regular fa-lightbulb mr-1"></i> Another clue (${G.ci}/${G.clues.length})`;
  };

  function structureHTML(st) {
    const preM = st.pre ? (WF.PRE_MEAN[st.pre] || "added before the root") : "";
    const sufM = st.suf ? (WF.SUF_MEAN[st.suf] || "added after the root") : "";
    const cell = (label, val, note) => `<div class="bg-white border rounded-lg p-2 text-center"><p class="text-[10px] font-bold uppercase text-slate-400">${label}</p><p class="font-mono font-bold text-indigo-700">${esc(val)}</p><p class="text-[10px] text-slate-500">${esc(note)}</p></div>`;
    return `<div class="rounded-xl border border-sky-200 bg-sky-50 p-3 space-y-2">
      <p class="text-[11px] font-bold uppercase tracking-wide text-sky-700"><i class="fa-solid fa-puzzle-piece mr-1"></i> Word structure</p>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
        ${cell("Prefix", st.pre ? st.pre + "-" : "\u2014", st.pre ? preM : "none")}
        ${cell("Root", st.root, st.mean)}
        ${cell("Infix", "\u2014", "none (rare in English)")}
        ${cell("Suffix", st.suf ? "-" + st.suf : "\u2014", st.suf ? sufM : "none")}
      </div>
      <p class="text-[11px] text-sky-900">${esc(WF.STRUCT_INFO.infix)}</p></div>`;
  }

  window.chooseMeaning = function (btn, text) {
    if (meaningSolved) return;
    const puzzle = LEVELS[currentLevel].puzzles[currentPuzzleIdx];
    const fb = $("vocabFeedback");
    if (text === G.q.answer) {
      meaningSolved = true;
      btn.className = "text-left px-4 py-3 bg-emerald-50 border-2 border-emerald-500 rounded-xl text-sm font-semibold text-emerald-800";
      document.querySelectorAll("#meaningOptions button").forEach(b => { b.disabled = true; });
      fb.innerText = "\u2713 Correct! " + G.q.explain;
      fb.className = "text-sm font-bold min-h-[20px] text-emerald-600";

      const gt = G.gt;
      $("sentencePhase").classList.remove("opacity-50", "pointer-events-none");
      $("sentencePrompt").innerText = `Use the word "${puzzle.vocab}" in your sentence.`;
      $("grammarCard").innerHTML = `<div class="rounded-xl border border-indigo-200 bg-indigo-50 p-3 space-y-1.5">
        <span class="inline-block text-[11px] font-bold bg-indigo-600 text-white px-2.5 py-0.5 rounded-full">Grammar type: ${esc(gt.name)}</span>
        <p class="text-xs text-indigo-900"><b>What it means:</b> ${esc(gt.meaning)}</p>
        <p class="text-xs text-slate-600"><b>Example:</b> ${esc(gt.example)}</p>
        <p class="text-sm font-semibold text-slate-800 pt-1">Your task: ${esc(gt.task(puzzle.vocab, G.fn))}</p></div>`;
      const st = hasStruct() ? WF.struct(puzzle.vocab) : null;
      $("structureCard").innerHTML = st ? structureHTML(st) : "";
      const hintEl = $("sentenceHint");
      hintEl.innerText = `Meaning: ${puzzle.hint}`;
      hintEl.classList.remove("hidden");
      const inp = "w-full px-3 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 text-sm";
      let extra = "";
      if (gt.extra === "trad") extra = `<input id="gxSubject" placeholder="Subject (who/what?)" class="${inp}"><input id="gxVerb" placeholder="Verb (action/state)" class="${inp}">`;
      else if (gt.extra === "trans") extra = `<textarea id="gxText2" rows="2" placeholder="Passive version (use 'by')..." class="${inp}"></textarea>`;
      else if (gt.extra === "comp") extra = `<textarea id="gxText2" rows="2" placeholder="Translation in Filipino or your mother tongue..." class="${inp}"></textarea><input id="gxDiff" placeholder="One grammar difference you notice (e.g. word order)" class="${inp}">`;
      $("grammarExtra").innerHTML = extra;
      $("sentenceInput").focus();
    } else {
      levelMistakes++;
      recordWeakWord(puzzle.vocab);
      btn.disabled = true;
      btn.className = "text-left px-4 py-3 bg-red-50 border-2 border-red-300 rounded-xl text-sm font-medium text-red-700 opacity-70";
      fb.innerText = "\u2717 Not quite. Try another answer, or tap \"Need a clue?\"";
      fb.className = "text-sm font-bold min-h-[20px] text-red-500";
    }
  };

  const gx = id => (document.getElementById(id) ? document.getElementById(id).value : "");

  function renderFeedback(res) {
    const list = (arr, cls, icon) => arr.length ? `<ul class="space-y-1">${arr.map(t => `<li class="${cls}">${icon} ${esc(t)}</li>`).join("")}</ul>` : "";
    let h = `<p class="font-bold ${res.ok ? "text-emerald-700" : "text-red-600"}">${res.ok ? "\u2713 Sentence accepted!" : "\u2717 Let's fix a few things"}</p>`;
    if (res.errors.length) h += `<div class="space-y-2">${res.errors.map(e => `<div class="bg-red-50 border border-red-200 rounded-lg p-2.5"><p class="text-red-700">${esc(e.msg)}</p>${e.fix ? `<p class="text-slate-700 font-medium mt-0.5">\u2192 ${esc(e.fix)}</p>` : ""}</div>`).join("")}</div>`;
    if (res.good.length) h += `<div class="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5"><p class="text-[11px] font-bold uppercase text-emerald-700 mb-1">What you did well</p>${list(res.good, "text-emerald-800", "\u2713")}</div>`;
    if (res.tips.length) h += `<div class="bg-amber-50 border border-amber-200 rounded-lg p-2.5"><p class="text-[11px] font-bold uppercase text-amber-700 mb-1">How to improve</p>${list(res.tips, "text-amber-900", "\ud83d\udca1")}</div>`;
    if (res.corrected) h += `<div class="bg-slate-50 border rounded-lg p-2.5"><p class="text-[11px] font-bold uppercase text-slate-500 mb-1">Suggested correction</p><p class="font-medium text-slate-800">${esc(res.corrected)}</p><button onclick="wfUseCorrection()" class="mt-2 text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition">Use this version</button></div>`;
    if (res.ok) h += `<button onclick="wfNextPuzzle()" class="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-xl shadow-md transition">Continue \u2192</button>`;
    $("sentenceFeedback").innerHTML = `<div class="space-y-2 text-sm font-normal">${h}</div>`;
  }

  window.wfUseCorrection = function () {
    if (!G.corrected) return;
    $("sentenceInput").value = G.corrected;
    $("sentenceInput").focus();
  };
  window.wfNextPuzzle = function () {
    currentPuzzleIdx++;
    if (currentPuzzleIdx < LEVELS[currentLevel].puzzles.length) loadPuzzle();
    else finishLevel();
  };

  window.verifySentence = function () {
    if (!meaningSolved) return;
    if (G.passed) return wfNextPuzzle();
    const puzzle = LEVELS[currentLevel].puzzles[currentPuzzleIdx], gt = G.gt;
    const res = WF_FB.analyze({
      grammar: gt.key, fn: G.fn, vocab: puzzle.vocab, hint: puzzle.hint, rel: WF.rel(puzzle.vocab), pattern: gt.key === "functional" ? WF.FUNCS[G.fn].pattern : gt.pattern,
      text: $("sentenceInput").value, text2: gx("gxText2"), subject: gx("gxSubject"), verb: gx("gxVerb"), diff: gx("gxDiff")
    });
    G.corrected = res.corrected;
    const rec = database[currentUser];
    rec.grammar_stats = rec.grammar_stats || {};
    const gs = rec.grammar_stats[gt.key] = rec.grammar_stats[gt.key] || { tries: 0, passed: 0 };
    gs.tries++;
    if (!res.ok) {
      if (!G.sentMiss) { levelMistakes++; G.sentMiss = true; }
      recordWeakWord(puzzle.vocab);
    } else {
      gs.passed++;
      G.passed = true;
      $("sentenceInput").readOnly = true;
      $("sentenceSubmitBtn").innerText = "Continue \u2192";
      saveUserRecord(currentUser);
    }
    renderFeedback(res);
  };

  // ======================================================================
  // QUIZZES (levels 5 and 15): fresh random questions on every attempt
  // ======================================================================
  const QZ = { qs: [], i: 0, score: 0, missed: [], done: false };

  window.startQuiz = function () {
    const L = LEVELS[currentLevel];
    QZ.qs = WF.buildQuiz(L.from.flatMap(n => LEVELS[n].puzzles), ALL_PUZZLES, 10);
    QZ.i = 0; QZ.score = 0; QZ.missed = []; QZ.done = false;
    currentQuizIdx = 0; quizScore = 0;
    $("quizArea").classList.remove("hidden");
    $("quizTitle").innerText = L.title;
    loadQuizQuestion();
  };

  window.loadQuizQuestion = function () {
    const q = QZ.qs[QZ.i];
    $("quizNum").innerText = `Question ${QZ.i + 1}/${QZ.qs.length}`;
    $("quizQuestion").innerText = `${QZ.i + 1}. ${q.question}`;
    const opts = $("quizOptions");
    opts.innerHTML = "";
    q.options.forEach((opt, idx) => {
      opts.innerHTML += `
        <label class="flex items-center space-x-3 p-3.5 border rounded-xl hover:bg-purple-50/50 cursor-pointer transition">
          <input type="radio" name="quizOpt" value="${idx}" class="text-purple-600 focus:ring-purple-500">
          <span class="text-sm text-slate-700 font-medium">${esc(opt)}</span>
        </label>`;
    });
    $("quizSubmitBtn").innerText = QZ.i === QZ.qs.length - 1 ? "Finish Quiz" : "Submit Answer";
  };

  window.submitQuizAnswer = function () {
    if (QZ.done) return showLevelSelect();
    const sel = document.querySelector('input[name="quizOpt"]:checked');
    if (!sel) return alert("Please select an option before proceeding!");
    const q = QZ.qs[QZ.i], chosen = parseInt(sel.value, 10);
    if (chosen === q.answer) QZ.score++;
    else { QZ.missed.push({ q, chosen }); recordWeakWord(q.vocab); }
    QZ.i++;
    if (QZ.i < QZ.qs.length) return loadQuizQuestion();

    const rec = database[currentUser], total = QZ.qs.length, resStr = `${QZ.score}/${total}`;
    if (currentLevel === 5) rec.quiz_l5 = resStr;
    if (currentLevel === 15) rec.quiz_l15 = resStr;
    if (!rec.ratings) rec.ratings = {};
    if (!rec.unlocked) rec.unlocked = {};
    const ratio = QZ.score / total;
    rec.ratings[currentLevel] = Math.max(rec.ratings[currentLevel] || 0, ratio >= 0.7 ? 3 : ratio >= 0.4 ? 2 : 1);
    if (currentLevel < 20) rec.unlocked[currentLevel + 1] = true;
    updateFeedback();
    saveUserRecord(currentUser);

    QZ.done = true;
    $("quizQuestion").innerText = `Quiz complete! Score: ${resStr}`;
    $("quizOptions").innerHTML = QZ.missed.length
      ? `<p class="text-xs font-bold uppercase text-slate-500">Review your mistakes</p>` + QZ.missed.map(m => `<div class="border rounded-xl p-3 bg-red-50/50 text-sm space-y-0.5"><p class="font-semibold text-slate-800">${esc(m.q.question)}</p><p class="text-red-600">Your answer: ${esc(m.q.options[m.chosen])}</p><p class="text-emerald-700">Correct: ${esc(m.q.options[m.q.answer])}</p><p class="text-xs text-slate-500">${esc(m.q.explain)}</p></div>`).join("")
      : '<p class="text-emerald-700 font-semibold">Perfect score! Great mastery.</p>';
    $("quizSubmitBtn").innerText = "Back to Dashboard";
  };

  // ---------- Evaluation banner: add grammar + clue insights ----------
  const origGen = generateFeedback;
  window.generateFeedback = function (rec) {
    let t = origGen(rec);
    const gs = rec.grammar_stats || {}, ks = Object.keys(gs).filter(k => gs[k].tries >= 2);
    if (ks.length) {
      const worst = ks.map(k => [k, gs[k].passed / gs[k].tries]).sort((a, b) => a[1] - b[1])[0];
      if (worst[1] < 0.6 && WF.GRAMMAR[worst[0]]) t += ` Grammar to review: ${WF.GRAMMAR[worst[0]].name}.`;
    }
    if ((rec.clues_used || 0) >= 15) t += " Try answering before opening a clue to build recall.";
    return t;
  };

  const origEnsure = ensureStudentData;
  window.ensureStudentData = function (u) {
    origEnsure(u);
    const rec = database[u];
    if (rec.role === "Student") { if (!rec.grammar_stats) rec.grammar_stats = {}; if (!rec.clues_used) rec.clues_used = 0; }
  };

  // ======================================================================
  // DATA PRIVACY (RA 10173) + Senior High School checklist on login/register
  // ======================================================================
  const PRIVACY_VERSION = "1.0";
  window.showPrivacy = () => $("privacyModal").classList.remove("hidden");
  window.hidePrivacy = () => $("privacyModal").classList.add("hidden");

  function readChecklist(prefix) {
    const ok = $(prefix + "Privacy").checked;
    $(prefix + "PrivacyErr").classList.toggle("hidden", ok);
    return { ok, shs: $(prefix + "Shs").checked };
  }
  function resetChecklists() {
    ["login", "reg"].forEach(p => { $(p + "Privacy").checked = false; $(p + "Shs").checked = false; $(p + "PrivacyErr").classList.add("hidden"); });
  }
  function stamp(u, shs) {
    const rec = database[u];
    if (!rec || rec.role === "Admin") return;
    rec.privacy_consent = { agreed: true, law: "RA 10173", version: PRIVACY_VERSION, at: new Date().toISOString() };
    rec.shs = !!shs;
    saveUserRecord(u);
  }

  const origLogin = handleLogin;
  window.handleLogin = function (e) {
    e.preventDefault();
    const u = $("loginUser").value.trim();
    const isAdmin = database[u] && database[u].role === "Admin";
    const c = readChecklist("login");
    if (!isAdmin && !c.ok) return;
    origLogin(e);
    if (currentUser === u && !isAdmin) { stamp(u, c.shs); resetChecklists(); }
  };

  const origRegister = handleRegister;
  window.handleRegister = function (e) {
    e.preventDefault();
    const u = $("regUser").value.trim();
    const c = readChecklist("reg");
    if (!c.ok) return;
    origRegister(e);
    if (!$("regSuccess").classList.contains("hidden")) { stamp(u, c.shs); resetChecklists(); }
  };

  const origLogout = logout;
  window.logout = function () { origLogout(); resetChecklists(); };
})();
