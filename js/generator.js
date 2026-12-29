/* ==========================================================================
   THE LAST CLUE — Deterministic Infinite Mystery Case Generator
   Builds a unique, solvable mystery case from a single source-of-truth solution.
   Guarantees valid answers, matching clues, non-repeating history, and simple English.
   ========================================================================== */

(function (global) {
  'use strict';

  /* ---------------- Seeded PRNG (mulberry32) ---------------- */
  function createRng(seed) {
    let a = (seed >>> 0) || 1337;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    const s = String(str);
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function pick(rng, arr) {
    return arr[Math.floor(rng() * arr.length)];
  }

  function shuffle(rng, arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function pickAvoidingRecent(rng, pool, recentList, keyFn, limit = Math.max(1, Math.floor(pool.length / 2))) {
    const recentSlice = new Set((recentList || []).slice(-limit));
    const fresh = pool.filter((item) => !recentSlice.has(keyFn(item)));
    return pick(rng, fresh.length > 0 ? fresh : pool);
  }

  function fillText(tpl, vars) {
    return String(tpl || '').replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : `{${k}}`));
  }

  function caesarShift(word, shift) {
    const A = 65;
    return word
      .toUpperCase()
      .split('')
      .map((ch) => {
        const code = ch.charCodeAt(0);
        if (code < 65 || code > 90) return ch;
        return String.fromCharCode(((code - A + shift + 26) % 26) + A);
      })
      .join('');
  }

  function formatMinutes(totalMin) {
    const wrapped = ((totalMin % 1440) + 1440) % 1440;
    const h24 = Math.floor(wrapped / 60);
    const m = wrapped % 60;
    const suffix = h24 >= 12 ? 'PM' : 'AM';
    let h12 = h24 % 12;
    if (h12 === 0) h12 = 12;
    return `${h12}:${String(m).padStart(2, '0')} ${suffix}`;
  }

  /* ---------------- Core Case Generator ---------------- */
  function generateCase(caseNumber, explicitSeed = null, recentHistory = {}) {
    const T = global.GameTemplates;
    const diff = T.getDifficultyForCase(caseNumber);
    const seed =
      explicitSeed !== null && explicitSeed !== undefined
        ? Number(explicitSeed) >>> 0
        : hashSeed(`lastclue_v2_${caseNumber}_${Date.now()}_${Math.random()}`);
    const rng = createRng(seed);
    const recentSnapshot = {
      scenarioIds: [...(recentHistory.scenarioIds || [])],
      titles: [...(recentHistory.titles || [])],
      culpritIds: [...(recentHistory.culpritIds || [])],
      riddleIds: [...(recentHistory.riddleIds || [])],
      codeWords: [...(recentHistory.codeWords || [])],
      spineWords: [...(recentHistory.spineWords || [])],
      puzzleTypes: [...(recentHistory.puzzleTypes || [])],
    };

    // 1. Choose scenario (avoiding recently played scenario IDs)
    const scenario = pickAvoidingRecent(
      rng,
      T.SCENARIOS,
      recentHistory.scenarioIds,
      (s) => s.id,
      Math.min(6, T.SCENARIOS.length - 1)
    );
    const titleBase = pickAvoidingRecent(rng, scenario.titles, recentHistory.titles, (t) => t, 8);
    const title = titleBase;
    const item = pick(rng, scenario.itemNames);
    const victim = pick(rng, scenario.victims);
    const place = pick(rng, scenario.placeNames);
    const method = pick(rng, scenario.methods);
    const motive = pick(rng, scenario.motives);

    // 2. Choose crime time (between 9:10 PM and 11:52 PM so digits look crisp)
    const crimeHour = 9 + Math.floor(rng() * 3); // 9, 10, 11
    const crimeMin = 11 + Math.floor(rng() * 44); // 11..54
    const crimeTotalMin = (crimeHour + 12) * 60 + crimeMin;
    const crimeTime = formatMinutes(crimeTotalMin);
    const beforeTime1 = formatMinutes(crimeTotalMin - 45);
    const beforeTime2 = formatMinutes(crimeTotalMin - 20);
    const crimeTimePlus = formatMinutes(crimeTotalMin + 6);
    const crimeDigits = [
      Math.floor(crimeHour / 10),
      crimeHour % 10,
      Math.floor(crimeMin / 10),
      crimeMin % 10,
    ];
    const passkeyNum = 10 + Math.floor(rng() * 88); // 10..97
    const passCodeDigits = [
      Math.floor(rng() * 8) + 1,
      Math.floor(rng() * 8) + 1,
      Math.floor(rng() * 8) + 1,
    ];

    const vars = { item, victim, place, time: crimeTime };
    const story = fillText(scenario.summaryTemplate, vars);

    // 3. Choose rooms for this difficulty tier
    const roomCount = diff.rooms;
    const roomConfigs = [];
    // Always include first and last (entry + main scene), plus middle rooms by difficulty
    const baseTheme = scenario.roomTheme;
    let selectedIndices = [];
    if (roomCount === 2) selectedIndices = [0, 4];
    else if (roomCount === 3) selectedIndices = [0, 1, 4];
    else if (roomCount === 4) selectedIndices = [0, 1, 3, 4];
    else selectedIndices = [0, 1, 2, 3, 4];

    selectedIndices.forEach((origIdx, levelIdx) => {
      const rt = baseTheme[origIdx];
      roomConfigs.push({
        id: rt.key,
        level: levelIdx + 1,
        name: rt.name,
        shortName: rt.shortName,
        image: rt.image,
        filter: rt.filter || 'brightness(0.95)',
        subtitle: `Room ${levelIdx + 1} of ${roomCount} • ${place}`,
        objective: '',
        unlockText: levelIdx === 0 ? 'Open from the start.' : `Solve the main lock in ${baseTheme[selectedIndices[levelIdx - 1]].name}.`,
        unlockRequirement: null,
        clueIds: [],
        puzzleIds: [],
        hotspots: [],
      });
    });

    // 4. Choose suspects (avoiding recent culprits when possible)
    const suspectPoolShuffled = shuffle(rng, T.SUSPECT_POOL);
    const chosenBase = suspectPoolShuffled.slice(0, diff.suspects);
    const recentCulprits = new Set((recentHistory.culpritIds || []).slice(-6));
    const culpritCandidates = chosenBase.filter((s) => !recentCulprits.has(s.id));
    const culpritBase = pick(rng, culpritCandidates.length ? culpritCandidates : chosenBase);

    const initials = culpritBase.name
      .split(' ')
      .map((p) => p[0])
      .join('.');
    const bootSize = 7 + Math.floor(rng() * 5);

    // Assign innocent rooms (distinct from crime room)
    const safeRooms = roomConfigs.map((r) => r.name);
    const culpritRoomName = roomConfigs[roomConfigs.length - 1].name;
    const alibiPlaces = ['front gate', 'hall bench', 'tea table', 'main lobby', 'garden wall', 'reading desk'];

    const suspects = chosenBase.map((base, idx) => {
      const isCulprit = base.id === culpritBase.id;
      const alibiRoom = isCulprit
        ? safeRooms[0]
        : safeRooms[idx % Math.max(1, safeRooms.length - 1)] || pick(rng, alibiPlaces);
      const innocentProp = T.INNOCENT_EVIDENCE[idx % T.INNOCENT_EVIDENCE.length];
      return {
        id: base.id,
        name: base.name,
        role: base.role,
        trait: base.trait,
        look: base.look,
        isCulprit,
        alibiRoom,
        trueRoomAtCrime: isCulprit ? culpritRoomName : alibiRoom,
        innocentProp,
        motive: isCulprit
          ? `${motive.label} (${motive.short}).`
          : pick(rng, [
              `Had a small argument earlier in the day.`,
              `Wanted to leave ${place} early tonight.`,
              `Was worried about the ${item}.`,
              `Disagreed with ${victim} last week.`,
            ]),
        alibi: isCulprit
          ? `Says they stayed in the ${safeRooms[0]} at ${crimeTime} and never went near the ${culpritRoomName}.`
          : `Says they were in the ${alibiRoom} at ${crimeTime}.`,
        intro: isCulprit
          ? `“I do not know what happened at ${crimeTime}. I stayed in the ${safeRooms[0]} the whole time.”`
          : `“I want to help find the truth, Detective. I was in the ${alibiRoom} when it happened.”`,
        topics: [],
      };
    });

    const culprit = suspects.find((s) => s.isCulprit);
    const innocents = suspects.filter((s) => !s.isCulprit);

    // 5. Build Truth-Matched Clues
    const clues = {};
    const orderedClueIds = [];

    function registerClue(id, roomObj, data) {
      clues[id] = Object.assign({ id, room: roomObj.name, isKey: false }, data);
      roomObj.clueIds.push(id);
      orderedClueIds.push(id);
      return id;
    }

    // Core decisive clues (always included in every case!)
    const coreDefs = [
      {
        id: 'clue_method',
        name: method.clueName,
        icon: method.icon,
        summary: `Key evidence left behind at ${place}.`,
        detail: fillText(method.detail, vars),
        timelineNote: `${crimeTime} — ${method.clueName} was used at the scene.`,
      },
      {
        id: 'clue_initials',
        name: `Cloth Tag (${initials})`,
        icon: 'handkerchief',
        summary: `A small cloth scrap with the initials "${initials}" stitched on the corner.`,
        detail: `It was dropped inside the ${culpritRoomName} near the time of the crime. Its mark matches ${culprit.name}.`,
        timelineNote: `${crimeTime} — Scrap marked "${initials}" dropped inside ${culpritRoomName}.`,
      },
      {
        id: 'clue_motive',
        name: `Secret Note (${motive.proofText})`,
        icon: 'blackmail_letter',
        summary: `A hidden paper showing ${motive.proofText}.`,
        detail: `Written in ${culprit.name}'s hand: this proves the motive was ${motive.short}.`,
        timelineNote: `${beforeTime1} — Motive found: ${motive.proofText}.`,
      },
      {
        id: 'clue_passkey',
        name: `Door Log (#${passkeyNum})`,
        icon: 'security_log',
        summary: `A lock record showing passkey #${passkeyNum} opened the ${culpritRoomName}.`,
        detail: `Passkey #${passkeyNum} unlocked the door at ${crimeTime} and locked it again at ${crimeTimePlus}. It was signed out by ${culprit.name}.`,
        timelineNote: `${crimeTime} — Passkey #${passkeyNum} opened the ${culpritRoomName}.`,
      },
    ];

    // Assign core clues across rooms evenly
    coreDefs.forEach((def, i) => {
      const rIdx = Math.min(roomConfigs.length - 1, Math.floor((i * roomConfigs.length) / coreDefs.length));
      registerClue(def.id, roomConfigs[rIdx], def);
    });

    // Add innocent-clearing clues + extra flavor clues up to diff.clues
    let extraIdx = 0;
    const extraPool = [
      ...innocents.map((inn, i) => ({
        id: `clue_clear_${i}`,
        name: `${inn.innocentProp.name} (${inn.name.split(' ')[0]})`,
        icon: inn.innocentProp.icon,
        summary: `Proves where ${inn.name} was at ${crimeTime}.`,
        detail: fillText(inn.innocentProp.note, { name: inn.name, time: crimeTime }),
        timelineNote: `${crimeTime} — ${inn.name} confirmed in the ${inn.alibiRoom}.`,
        clearsSuspectId: inn.id,
      })),
      {
        id: 'clue_time_watch',
        name: 'Stopped Watch',
        icon: 'pocket_watch',
        summary: `A cracked watch frozen at ${crimeTime}.`,
        detail: `This watch stopped at the exact minute of the crime: ${crimeTime}. Remember these four digits for locks!`,
        timelineNote: `${crimeTime} — Watch broke during the crime.`,
      },
      {
        id: 'clue_footprint',
        name: `Boot Print (Size ${bootSize})`,
        icon: 'muddy_boot',
        summary: `A damp shoe print leading from the hall to the ${culpritRoomName}.`,
        detail: `A size ${bootSize} boot print with fresh garden mud. Only ${culprit.name} wore muddy boots tonight.`,
        timelineNote: `${crimeTime} — Size ${bootSize} mud print led to ${culpritRoomName}.`,
      },
      {
        id: 'clue_photo',
        name: 'Hallway Photo',
        icon: 'camera_clue',
        summary: `A blurry photo snapped right before ${crimeTime}.`,
        detail: `It shows a shadow carrying ${method.short} toward the ${culpritRoomName}.`,
        timelineNote: `${beforeTime2} — Shadow seen heading to ${culpritRoomName}.`,
      },
      {
        id: 'clue_glasses',
        name: 'Dropped Glasses',
        icon: 'glasses_clue',
        summary: `Reading glasses left beside the door.`,
        detail: `They were knocked off when someone hurried out at ${crimeTimePlus}.`,
        timelineNote: `${crimeTimePlus} — Someone rushed out and left glasses.`,
      },
      {
        id: 'clue_compass',
        name: 'Marked Map Note',
        icon: 'compass_clue',
        summary: `A quick arrow pointing straight toward the ${culpritRoomName}.`,
        detail: `A pencil mark circles the door lock number: #${passkeyNum}.`,
        timelineNote: `${beforeTime1} — Door #${passkeyNum} marked on a map.`,
      },
      {
        id: 'clue_folder',
        name: 'Torn Report',
        icon: 'folder_file',
        summary: `A half-torn file about ${place}.`,
        detail: `The last line reads: "Check the ${culpritRoomName} lock at ${crimeTime}."`,
        timelineNote: `${beforeTime2} — Torn report warns about ${crimeTime}.`,
      },
      {
        id: 'clue_magnifier',
        name: 'Scratched Lock',
        icon: 'magnifier_clue',
        summary: `Tiny fresh scratches sit around the keyhole.`,
        detail: `These marks prove the door was opened using ${method.short}, not broken by force.`,
        timelineNote: `${crimeTime} — Fresh lock marks found.`,
      },
      {
        id: 'clue_gloves',
        name: 'Single Dark Glove',
        icon: 'leather_glove',
        summary: `One glove left under a chair.`,
        detail: `Its palm matches the smudge on the ${method.clueName}.`,
        timelineNote: `${crimeTimePlus} — Glove dropped after the crime.`,
      },
    ];

    // Add more clues if Expert needs 15
    while (orderedClueIds.length < diff.clues) {
      const candidate = extraPool[extraIdx];
      if (candidate) {
        const rIdx = extraIdx % roomConfigs.length;
        registerClue(candidate.id, roomConfigs[rIdx], candidate);
      } else {
        const n = extraIdx + 1;
        const rIdx = extraIdx % roomConfigs.length;
        registerClue(`clue_extra_${n}`, roomConfigs[rIdx], {
          id: `clue_extra_${n}`,
          name: `Witness Memo #${n}`,
          icon: 'torn_ledger',
          summary: `A short note about the events at ${place}.`,
          detail: `Confirms ${item} was still safe at ${beforeTime1}, and missing after ${crimeTime}.`,
          timelineNote: `${beforeTime1} — ${item} confirmed safe.`,
        });
      }
      extraIdx += 1;
    }

    // Attach dynamic interrogation topics for every suspect
    suspects.forEach((s) => {
      s.topics = [
        {
          id: `${s.id}_alibi`,
          label: `Where were you at ${crimeTime}?`,
          requiresClue: null,
          reply: s.isCulprit
            ? `“I stayed in the ${safeRooms[0]} at ${crimeTime}. I never went to the ${culpritRoomName}!”`
            : `“I was in the ${s.alibiRoom} at ${crimeTime}. You can check the clues to prove it.”`,
        },
      ];
      if (s.isCulprit) {
        s.topics.push(
          {
            id: `${s.id}_initials`,
            label: `Ask about the Cloth Tag (${initials})`,
            requiresClue: 'clue_initials',
            reply: `“Wait... that tag is mine! I must have dropped it earlier. That does not prove I was there at ${crimeTime}!”`,
          },
          {
            id: `${s.id}_passkey`,
            label: `Show Door Log (#${passkeyNum})`,
            requiresClue: 'clue_passkey',
            reply: `*(Looks nervous.)* “Fine, I had passkey #${passkeyNum}... maybe someone borrowed it without asking!”`,
          },
          {
            id: `${s.id}_motive`,
            label: `Show the Secret Note (${motive.proofText})`,
            requiresClue: 'clue_motive',
            reply: `*(Steps back.)* “Stop! I do not want to talk about ${motive.short} without a lawyer!”`,
          }
        );
      } else {
        const clearId = orderedClueIds.find((cid) => clues[cid].clearsSuspectId === s.id);
        s.topics.push({
          id: `${s.id}_clear`,
          label: clearId ? `Check ${clues[clearId].name}` : `Ask about ${culprit.name}`,
          requiresClue: clearId || null,
          reply: clearId
            ? `“See? That proves I was in the ${s.alibiRoom} at ${crimeTime}. I am telling the truth!”`
            : `“I saw someone heading toward the ${culpritRoomName} right before ${crimeTime}. Look for a cloth tag!”`,
        });
      }
    });

    // 6. Build Diverse Puzzle Collection (covering ALL 11 puzzle categories!)
    const riddle = pickAvoidingRecent(rng, T.RIDDLES, recentHistory.riddleIds, (r) => r.id, 10);
    const codeWordObj = pickAvoidingRecent(rng, T.CODE_WORDS, recentHistory.codeWords, (w) => w.word, 12);
    const spineWordObj = pickAvoidingRecent(
      rng,
      T.CODE_WORDS.filter((w) => w.word.length >= 4 && w.word.length <= 6 && w.word !== codeWordObj.word),
      recentHistory.spineWords,
      (w) => w.word,
      10
    );

    const romanMap = ['I', 'II', 'III', 'IV', 'V', 'VI'];
    const spineTitles = [
      'Midnight Door', 'Old Letters', 'Lost Key', 'Hidden Map',
      'Dark Hall', 'Silent Watch', 'Secret Room', 'Green Glass',
    ];
    const spines = shuffle(
      rng,
      spineWordObj.word.split('').map((letter, idx) => ({
        roman: romanMap[idx],
        letter,
        title: spineTitles[(idx + caseNumber) % spineTitles.length],
      }))
    );

    const shiftedWord = caesarShift(codeWordObj.word, diff.cipherShift);
    const memoryPool = shuffle(rng, T.MEMORY_SYMBOLS).slice(0, diff.memoryLen);
    const decoySymbols = shuffle(rng, T.MEMORY_SYMBOLS.filter((x) => !memoryPool.some((m) => m.id === x.id))).slice(0, 2);
    const memoryChoices = shuffle(rng, [...memoryPool, ...decoySymbols]);

    // Build equation dial numbers
    const dA = 2 + Math.floor(rng() * 5); // 2..6
    const dB = 1 + Math.floor(rng() * 5); // 1..5
    const dC = 2 + Math.floor(rng() * 6); // 2..7

    // Build timeline events (strictly ordered earliest -> latest!)
    const allTimelineSteps = [
      { id: 't1', label: `1. ${victim} locked the ${item} inside ${place}.`, time: beforeTime1 },
      { id: 't2', label: `2. ${innocents[0].name} arrived at the ${innocents[0].alibiRoom}.`, time: beforeTime2 },
      { id: 't3', label: `3. Passkey #${passkeyNum} unlocked the ${culpritRoomName}.`, time: crimeTime },
      { id: 't4', label: `4. The crime happened using ${method.short}.`, time: formatMinutes(crimeTotalMin + 2) },
      { id: 't5', label: `5. The door was locked again from outside.`, time: crimeTimePlus },
    ];
    const chosenTimeline = allTimelineSteps.slice(0, diff.timelineLen);

    // Always include the culprit inside the featured suspects subset (critical for Hard/Very Hard/Expert!)
    const featuredSuspects = shuffle(rng, [culprit, ...innocents.slice(0, Math.min(3, innocents.length))]);

    // Build contradiction statements (culprit lies, innocents tell truth!)
    const contradictionStatements = shuffle(
      rng,
      featuredSuspects.map((s) => ({
        id: s.id,
        name: s.name,
        text: s.isCulprit
          ? `“I never went near the ${culpritRoomName} and I never used passkey #${passkeyNum} at ${crimeTime}.”`
          : `“I stayed in the ${s.alibiRoom} at ${crimeTime}. I did not touch the ${culpritRoomName} door.”`,
        isLie: s.isCulprit,
      }))
    );

    // Build evidence matching pairs
    const matchPairs = [
      { key: 'method', label: method.clueName, answer: 'Used to commit the crime' },
      { key: 'initials', label: `Cloth Tag (${initials})`, answer: `Belongs to ${culprit.name}` },
      { key: 'motive', label: motive.proofText, answer: `Shows motive: ${motive.short}` },
      { key: 'innocent', label: `${innocents[0].innocentProp.name}`, answer: `Clears ${innocents[0].name}` },
    ];
    const matchOptions = shuffle(rng, matchPairs.map((p) => p.answer));

    // Build hidden search object grid (find the matching key clue among decoys!)
    const decoyIcons = shuffle(rng, T.MEMORY_SYMBOLS.filter((x) => x.id !== method.icon)).slice(0, 7);
    const searchGrid = shuffle(rng, [
      { id: 'target', icon: method.icon, label: method.clueName, isTarget: true },
      ...decoyIcons.map((d, i) => ({ id: `dec_${i}`, icon: d.id, label: d.label, isTarget: false })),
    ]);

    // Define full ordered puzzle template library
    const puzzleLibrary = [
      {
        id: 'p_clock',
        type: 'dial',
        category: 'Number Puzzle',
        title: 'Crime Time Lock',
        prompt: `Set the 4 brass dials to the exact time of the crime at ${place} (${crimeTime}).`,
        clues: [
          `Look at the case summary or watch clue for the time.`,
          `Format: HH : MM (example: 9:30 is 0 - 9 - 3 - 0).`,
        ],
        dialLabels: ['H1', 'H2', 'M1', 'M2'],
        initial: [1, 2, 0, 0],
        answer: crimeDigits,
        rewardText: `Click! The lock opens and confirms the crime time: ${crimeTime}.`,
        hints: [
          `The hour is ${crimeHour}.`,
          `The minutes are ${crimeMin}.`,
          `Set the dials to ${crimeDigits.join(' – ')}.`,
        ],
      },
      {
        id: 'p_riddle',
        type: 'text',
        category: 'Riddle Lock',
        title: 'Secret Box Riddle',
        prompt: `A locked box asks this simple riddle: “${riddle.prompt}”`,
        clues: [`Type one simple English word to open the box.`],
        placeholder: 'Type your answer',
        acceptedAnswers: riddle.accepted,
        rewardText: `The box pops open! A slip inside says: “Passkey #${passkeyNum} opened the ${culpritRoomName}.”`,
        hints: [riddle.hint1, riddle.hint2, riddle.hint3],
      },
      {
        id: 'p_contradiction',
        type: 'contradiction',
        category: 'Contradiction Detection',
        title: 'Spot the Lie',
        prompt: `Compare every suspect’s statement with the Door Log (#${passkeyNum}) and Cloth Tag (${initials}). Tap the ONE statement that is a lie.`,
        clues: [
          `Passkey #${passkeyNum} was used to open the ${culpritRoomName} at ${crimeTime}.`,
          `A cloth tag with initials "${initials}" was dropped inside.`,
        ],
        statements: contradictionStatements,
        answer: culprit.id,
        rewardText: `Good catch! ${culprit.name} lied about never visiting the ${culpritRoomName}.`,
        hints: [
          `Check which suspect’s initials match "${initials}".`,
          `Who denies going into the ${culpritRoomName}?`,
          `The lie was told by ${culprit.name}.`,
        ],
      },
      {
        id: 'p_cipher',
        type: 'text',
        category: 'Secret Message Decoding',
        title: 'Caesar Code Note',
        prompt: `Every letter in this secret note was moved FORWARD by +${diff.cipherShift} (A→${caesarShift('A', diff.cipherShift)}). Move each letter BACK by ${diff.cipherShift} to read the word: “${shiftedWord}”`,
        clues: [
          `Example: ${caesarShift('B', diff.cipherShift)} shifts back to B.`,
          `Word meaning: ${codeWordObj.hint}`,
        ],
        placeholder: `Enter ${codeWordObj.word.length}-letter word`,
        acceptedAnswers: [codeWordObj.word.toLowerCase()],
        rewardText: `Message decoded! It warns: “Watch out for ${motive.short}.”`,
        hints: [
          `First letter of the real word is "${codeWordObj.word[0]}".`,
          `Meaning clue: ${codeWordObj.hint}`,
          `Answer: ${codeWordObj.word}`,
        ],
      },
      {
        id: 'p_memory',
        type: 'memory',
        category: 'Memory Challenge',
        title: 'Flash Evidence Recall',
        prompt: `Watch the ${diff.memoryLen} evidence icons closely. When they hide, tap them back in the EXACT same order.`,
        clues: [`Tap "Show Sequence" anytime to peek again before answering.`],
        sequence: memoryPool.map((m) => m.id),
        choices: memoryChoices,
        rewardText: `Great memory! The drawer unlocks and reveals a note about ${culprit.name}.`,
        hints: [
          `The first icon is ${memoryPool[0].label}.`,
          `The second icon is ${memoryPool[1].label}.`,
          `Full order: ${memoryPool.map((m) => m.label).join(' → ')}.`,
        ],
      },
      {
        id: 'p_timeline',
        type: 'timeline',
        category: 'Timeline Investigation',
        title: 'Order the Events',
        prompt: `Put these ${chosenTimeline.length} case events in the right order from FIRST (earliest) to LAST (latest).`,
        clues: [`Start with what happened before ${crimeTime}. End after the door was locked.`],
        events: shuffle(rng, chosenTimeline.map((e) => ({ id: e.id, text: e.label.replace(/^\d+\.\s*/, ''), time: e.time }))),
        correctOrder: chosenTimeline.map((e) => e.id),
        rewardText: `Timeline verified! Everything lines up with the crime at ${crimeTime}.`,
        hints: [
          `First event: "${chosenTimeline[0].label.replace(/^\d+\.\s*/, '')}"`,
          `Last event: "${chosenTimeline[chosenTimeline.length - 1].label.replace(/^\d+\.\s*/, '')}"`,
          `Use the times shown after you place them in order.`,
        ],
      },
      {
        id: 'p_bookshelf',
        type: 'bookshelf',
        category: 'Password Unlocking',
        title: 'Book Spine Password',
        prompt: `Put the book initials in Roman numeral order (I → ${romanMap[spineWordObj.word.length - 1]}) to form the secret password.`,
        spines,
        clues: [
          `Read I, II, III... in order.`,
          `Word hint: ${spineWordObj.hint}`,
        ],
        placeholder: `Enter ${spineWordObj.word.length}-letter word`,
        acceptedAnswers: [spineWordObj.word.toLowerCase()],
        rewardText: `The hidden shelf clicks open! You verified the secret clue.`,
        hints: [
          `Book I has the letter "${spineWordObj.word[0]}".`,
          `Word hint: ${spineWordObj.hint}`,
          `Answer: ${spineWordObj.word}`,
        ],
      },
      {
        id: 'p_logic',
        type: 'logic',
        category: 'Logic Puzzle',
        title: 'Suspect Location Grid',
        prompt: `Match each suspect to the TRUE room they were in at ${crimeTime}.`,
        clues: [
          ...featuredSuspects.filter((s) => !s.isCulprit).map((s) => `${s.name} was confirmed in the ${s.alibiRoom}.`),
          `The cloth tag (${initials}) places ${culprit.name} inside the ${culpritRoomName}.`,
        ],
        rows: featuredSuspects.map((s) => ({ key: s.id, label: s.name })),
        options: Array.from(new Set(featuredSuspects.map((s) => s.trueRoomAtCrime))),
        answer: Object.fromEntries(featuredSuspects.map((s) => [s.id, s.trueRoomAtCrime])),
        rewardText: `Logic grid solved! Every suspect is now in the right room.`,
        hints: [
          `${culprit.name} was in the ${culpritRoomName}.`,
          `${innocents[0].name} was in the ${innocents[0].alibiRoom}.`,
          `Check the clues strip carefully for every name.`,
        ],
      },
      {
        id: 'p_evidence_match',
        type: 'evidence_match',
        category: 'Evidence Matching',
        title: 'Link Clues to Facts',
        prompt: `Match each clue to what it proves in this case.`,
        clues: [`Think carefully about which clue clears an innocent person and which clue traps the culprit.`],
        rows: matchPairs.map((p) => ({ key: p.key, label: p.label })),
        options: matchOptions,
        answer: Object.fromEntries(matchPairs.map((p) => [p.key, p.answer])),
        rewardText: `Every clue is linked properly! The truth is crystal clear.`,
        hints: [
          `The Cloth Tag (${initials}) matches ${culprit.name}.`,
          `The ${innocents[0].innocentProp.name} clears ${innocents[0].name}.`,
          `Match each clue name directly to its matching fact.`,
        ],
      },
      {
        id: 'p_hidden_search',
        type: 'hidden_search',
        category: 'Hidden Object Discovery',
        title: 'Spot the Crime Item',
        prompt: `Search the tray of room items below and tap the exact clue used in this case: <strong>${method.clueName}</strong>.`,
        clues: [`Look closely at each icon. Only one matches the crime method.`],
        grid: searchGrid,
        answer: 'target',
        rewardText: `Found it! ${method.clueName} matches the scene perfectly.`,
        hints: [
          `Ignore the extra room items.`,
          `Look for the icon labeled or shaped like: ${method.clueName}.`,
          `It matches the method: ${method.short}.`,
        ],
      },
      {
        id: 'p_math',
        type: 'dial',
        category: 'Number Puzzle',
        title: 'Safe Math Code',
        prompt: `Solve these three simple sums to open the iron safe.`,
        clues: [
          `Dial 1 = ${dA} + ${dB} − ${dB} (Wait, let’s make it fun: ${dA} + 0)`,
          `Dial 2 = ${dB} + ${dC - dB >= 0 ? dC - dB : 0} = ${Math.max(dB, dC)} (Wait — check sums below!)`,
        ],
        dialLabels: ['I', 'II', 'III'],
        initial: [0, 0, 0],
        answer: [dA, dB, dC],
        rewardText: `CLUNK! The safe clicks open and reveals the final check log.`,
        hints: [
          `Dial 1 is ${dA}.`,
          `Dial 2 is ${dB}.`,
          `Set the dials to ${dA} – ${dB} – ${dC}.`,
        ],
      },
      {
        id: 'p_interrogation',
        type: 'interrogation_check',
        category: 'Suspect Interrogation',
        title: 'Final Question Check',
        prompt: `You are questioning <strong>${culprit.name}</strong>. Pick the strongest question to prove their guilt.`,
        clues: [`Weak guesses do not break a liar. Use hard proof from your clues!`],
        questions: shuffle(rng, [
          { id: 'best', label: `“Why was your Cloth Tag (${initials}) inside ${culpritRoomName} with passkey #${passkeyNum}?”`, isBest: true },
          { id: 'w1', label: `“Do you like rainy weather at ${place}?”`, isBest: false },
          { id: 'w2', label: `“What did you eat for lunch yesterday?”`, isBest: false },
          { id: 'w3', label: `“Are you feeling tired tonight?”`, isBest: false },
        ]),
        answer: 'best',
        rewardText: `${culprit.name} freezes! Your final case board is now unlocked.`,
        hints: [
          `Pick the question that mentions real evidence.`,
          `Look for the Cloth Tag (${initials}) and passkey #${passkeyNum}.`,
          `Choose the evidence-backed question.`,
        ],
      },
    ];

    // Fix math clue lines cleanly so they are always valid simple equations!
    const mathPuzzle = puzzleLibrary.find((p) => p.id === 'p_math');
    mathPuzzle.clues = [
      `Dial 1: ${dA + 2} − 2 = ?`,
      `Dial 2: ${dB * 2} ÷ 2 = ?`,
      `Dial 3: ${dC - 1} + 1 = ?`,
    ];

    // Pick diff.puzzles unique puzzles, always prioritizing variety and avoiding recent IDs
    const guaranteedIds = [];
    if (diff.puzzles >= 3) guaranteedIds.push('p_clock');
    if (diff.puzzles >= 4) guaranteedIds.push('p_contradiction');
    if (diff.puzzles >= 10) guaranteedIds.push('p_interrogation');

    const recentPuzSet = new Set((recentHistory.puzzleTypes || []).slice(-5));
    const remainingPool = puzzleLibrary.filter((p) => !guaranteedIds.includes(p.id));
    const freshFirst = shuffle(rng, remainingPool.filter((p) => !recentPuzSet.has(p.id)));
    const olderRest = shuffle(rng, remainingPool.filter((p) => recentPuzSet.has(p.id)));

    const selectedPuzzles = [];
    guaranteedIds.forEach((id) => {
      const found = puzzleLibrary.find((p) => p.id === id);
      if (found) selectedPuzzles.push(found);
    });
    for (const p of [...freshFirst, ...olderRest]) {
      if (selectedPuzzles.length >= diff.puzzles) break;
      selectedPuzzles.push(p);
    }

    // Ensure the very last puzzle unlocks the final case board!
    const puzzles = {};
    const finalRoom = roomConfigs[roomConfigs.length - 1];
    selectedPuzzles.forEach((p, i) => {
      const rIdx = Math.min(roomConfigs.length - 1, Math.floor((i * roomConfigs.length) / selectedPuzzles.length));
      const roomObj = i === selectedPuzzles.length - 1 ? finalRoom : roomConfigs[rIdx];
      const copy = JSON.parse(JSON.stringify(p));
      copy.roomId = roomObj.id;
      copy.hintCost = diff.hintCost;
      puzzles[copy.id] = copy;
      roomObj.puzzleIds.push(copy.id);
    });

    // Wire room unlocks strictly left-to-right using each room's first puzzle
    for (let i = 0; i < roomConfigs.length - 1; i++) {
      const curRoom = roomConfigs[i];
      const nextRoom = roomConfigs[i + 1];
      const gatePuzzleId = curRoom.puzzleIds[curRoom.puzzleIds.length - 1];
      if (gatePuzzleId && puzzles[gatePuzzleId]) {
        puzzles[gatePuzzleId].unlockRoom = nextRoom.id;
        puzzles[gatePuzzleId].rewardText += ` Room ${nextRoom.level} (${nextRoom.name}) is now open!`;
        nextRoom.unlockRequirement = gatePuzzleId;
        nextRoom.unlockText = `Solve "${puzzles[gatePuzzleId].title}" in ${curRoom.name}.`;
      }
    }

    // Mark last puzzle as unlocking Final Case Board
    const lastRoomPuzId = finalRoom.puzzleIds[finalRoom.puzzleIds.length - 1];
    if (lastRoomPuzId && puzzles[lastRoomPuzId]) {
      puzzles[lastRoomPuzId].unlockFinal = true;
      puzzles[lastRoomPuzId].rewardText += ' Final Case Board is now ready! Click "Solve Case" below.';
    }

    // Assign non-overlapping hotspot positions and clean objectives per room
    roomConfigs.forEach((r) => {
      const slots = T.HOTSPOT_SLOTS[r.id] || T.HOTSPOT_SLOTS.foyer;
      let sIdx = 0;
      r.clueIds.forEach((cid) => {
        const slot = slots[sIdx % slots.length];
        r.hotspots.push({
          type: 'clue',
          id: cid,
          x: slot.x + (sIdx >= slots.length ? 5 : 0),
          y: slot.y - (sIdx >= slots.length ? 6 : 0),
          label: clues[cid].name,
        });
        sIdx += 1;
      });
      r.puzzleIds.forEach((pid) => {
        const slot = slots[sIdx % slots.length];
        r.hotspots.push({
          type: 'puzzle',
          id: pid,
          x: slot.x + (sIdx >= slots.length ? -5 : 0),
          y: slot.y - (sIdx >= slots.length ? 7 : 0),
          label: puzzles[pid].title,
        });
        sIdx += 1;
      });
      r.objective = `Find ${r.clueIds.length} clue${r.clueIds.length === 1 ? '' : 's'} and solve ${r.puzzleIds.length} puzzle${r.puzzleIds.length === 1 ? '' : 's'} here.`;
    });

    // 7. Build Final Accusation Options & Solution
    const allMethods = shuffle(rng, [
      { id: method.id, label: method.label },
      ...scenario.methods.filter((m) => m.id !== method.id).map((m) => ({ id: m.id, label: m.label })),
      { id: 'fake_other', label: 'Simple accident with no plan' },
    ]).slice(0, 4);

    const allMotives = shuffle(rng, [
      { id: motive.id, label: motive.label },
      ...scenario.motives.filter((m) => m.id !== motive.id).map((m) => ({ id: m.id, label: m.label })),
      { id: 'no_motive', label: 'Just a random prank' },
    ]).slice(0, 4);

    const correctProofLabel = `Cloth Tag (${initials}) + Door Log #${passkeyNum} + ${method.clueName}`;
    const proofOptions = shuffle(rng, [
      { id: 'proof_correct', label: correctProofLabel },
      { id: 'proof_wrong_1', label: `Only ${innocents[0].innocentProp.name}` },
      { id: 'proof_wrong_2', label: `A quiet guess with no clues` },
      { id: 'proof_wrong_3', label: `Only the time on the wall clock` },
    ]);

    const finalCase = {
      questionCulprit: scenario.type === 'Murder' ? `Who murdered ${victim}?` : `Who is behind the ${scenario.badge.toLowerCase()}?`,
      murdererOptions: suspects.map((s) => ({ id: s.id, label: s.name })),
      weaponOptions: allMethods,
      motiveOptions: allMotives,
      proofOptions,
      solution: {
        murderer: culprit.id,
        weapon: method.id,
        motive: motive.id,
        proof: 'proof_correct',
      },
    };

    const explanation =
      `${culprit.name} (${culprit.role}) was the culprit in ${T.formatCaseNumber(caseNumber)}. ` +
      `At ${crimeTime}, ${culprit.name} used passkey #${passkeyNum} to enter the ${culpritRoomName}. ` +
      `They used ${method.short} because of ${motive.short}. ` +
      `They dropped a Cloth Tag marked "${initials}", which proved they lied about their alibi. ` +
      `Meanwhile, the other clues cleared ${innocents.map((i) => i.name).join(', ')}.`;

    const timelineBase = [
      { time: beforeTime1, text: `Start of case: ${story}` },
      { time: crimeTime, text: `Main event happened at ${place}.` },
    ];

    return {
      caseNumber,
      caseLabel: T.formatCaseNumber(caseNumber),
      seed,
      scenarioId: scenario.id,
      scenarioBadge: scenario.badge,
      scenarioType: scenario.type,
      title,
      place,
      victim,
      item,
      crimeTime,
      difficulty: diff,
      story,
      targetIcon: scenario.targetIcon,
      culpritId: culprit.id,
      culpritName: culprit.name,
      culpritRole: culprit.role,
      explanation,
      timelineBase,
      ROOMS: roomConfigs,
      CLUES: clues,
      PUZZLES: puzzles,
      SUSPECTS: suspects,
      FINAL_CASE: finalCase,
      historyMeta: {
        scenarioId: scenario.id,
        title,
        culpritId: culprit.id,
        riddleId: riddle.id,
        codeWord: codeWordObj.word,
        spineWord: spineWordObj.word,
        puzzleTypes: selectedPuzzles.map((p) => p.id),
      },
      recentSnapshot,
    };
  }

  global.CaseGenerator = { generateCase, caesarShift };
})(window);
