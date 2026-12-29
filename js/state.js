/* ==========================================================================
   THE LAST CLUE — Infinite Mystery Case System
   Career Progress, Active Case State, History Avoidance & Achievements
   Saved automatically to localStorage.
   ========================================================================== */

(function (global) {
  'use strict';

  const CAREER_KEY = 'theLastClue_career_v2';

  const RANKS = [
    { min: 0, title: 'New Detective' },
    { min: 1500, title: 'Junior Detective' },
    { min: 4000, title: 'Field Inspector' },
    { min: 8000, title: 'Senior Inspector' },
    { min: 15000, title: 'Chief Detective' },
    { min: 25000, title: 'Master Sleuth' },
  ];

  function createFreshCareer() {
    return {
      version: 2,
      totalCompletedCases: 0,
      currentCaseNumber: 1,
      highestUnlockedCase: 1,
      unlockedCases: [1],
      totalScore: 0,
      streak: 0,
      bestStreak: 0,
      caseHistory: [], // [{ caseNumber, seed, title, scenarioId, scenarioBadge, culpritName, scoreEarned, timeSeconds, difficultyLabel, solvedAt }]
      recentHistory: {
        scenarioIds: [],
        titles: [],
        culpritIds: [],
        riddleIds: [],
        codeWords: [],
        spineWords: [],
        puzzleTypes: [],
      },
      achievements: [], // array of unlocked achievement ids
      activeCaseSeed: null,
      activeSession: null,
      savedAt: Date.now(),
    };
  }

  function createFreshSession(caseData) {
    return {
      caseNumber: caseData.caseNumber,
      seed: caseData.seed,
      started: true,
      currentRoomId: caseData.ROOMS[0].id,
      unlockedRooms: [caseData.ROOMS[0].id],
      foundClues: [],
      inventory: [],
      solvedPuzzles: [],
      puzzleAttempts: {},
      hintsUsedByPuzzle: {},
      totalHintsUsed: 0,
      interrogatedTopics: [],
      playerNotes: '',
      score: 0, // score earned in THIS case
      sealsRemaining: 3,
      wrongAccusations: 0,
      finalUnlocked: false,
      elapsedSeconds: 0,
      inspectMode: false,
      gameStatus: 'playing', // 'playing' | 'victory' | 'gameover'
      recordedCompletion: false,
      lastNewAchievements: [],
    };
  }

  let career = createFreshCareer();
  let state = null; // active case session

  function loadCareer() {
    try {
      const raw = localStorage.getItem(CAREER_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        career = Object.assign(createFreshCareer(), parsed);
        career.recentHistory = Object.assign(createFreshCareer().recentHistory, parsed.recentHistory || {});
        if (!Array.isArray(career.unlockedCases) || !career.unlockedCases.length) {
          career.unlockedCases = [1];
        }
        return true;
      }
    } catch (_) {}
    career = createFreshCareer();
    return false;
  }

  function saveCareer() {
    try {
      career.savedAt = Date.now();
      if (state) {
        career.activeSession = state;
        career.activeCaseSeed = state.seed;
        if (global.GameData && global.GameData.recentSnapshot) {
          career.activeCaseSnapshot = global.GameData.recentSnapshot;
        }
      }
      localStorage.setItem(CAREER_KEY, JSON.stringify(career));
    } catch (_) {}
  }

  function initActiveCase(caseData, preserveSession = false) {
    global.GameData = caseData;
    career.currentCaseNumber = caseData.caseNumber;
    if (!career.unlockedCases.includes(caseData.caseNumber)) {
      career.unlockedCases.push(caseData.caseNumber);
    }
    if (caseData.caseNumber > career.highestUnlockedCase) {
      career.highestUnlockedCase = caseData.caseNumber;
    }

    if (
      preserveSession &&
      career.activeSession &&
      career.activeSession.caseNumber === caseData.caseNumber &&
      career.activeSession.seed === caseData.seed
    ) {
      state = Object.assign(createFreshSession(caseData), career.activeSession);
    } else {
      state = createFreshSession(caseData);
    }
    career.activeCaseSeed = caseData.seed;
    saveCareer();
    return state;
  }

  function pushRecent(arr, value, maxLen = 14) {
    if (!value) return arr;
    const list = Array.isArray(arr) ? arr : [];
    list.push(value);
    if (list.length > maxLen) list.splice(0, list.length - maxLen);
    return list;
  }

  function recordCaseHistoryMeta(meta) {
    if (!meta) return;
    const rh = career.recentHistory;
    rh.scenarioIds = pushRecent(rh.scenarioIds, meta.scenarioId, 8);
    rh.titles = pushRecent(rh.titles, meta.title, 10);
    rh.culpritIds = pushRecent(rh.culpritIds, meta.culpritId, 8);
    rh.riddleIds = pushRecent(rh.riddleIds, meta.riddleId, 12);
    rh.codeWords = pushRecent(rh.codeWords, meta.codeWord, 14);
    rh.spineWords = pushRecent(rh.spineWords, meta.spineWord, 12);
    if (Array.isArray(meta.puzzleTypes)) {
      meta.puzzleTypes.forEach((pid) => {
        rh.puzzleTypes = pushRecent(rh.puzzleTypes, pid, 16);
      });
    }
  }

  function unlockAchievement(id, outList) {
    if (!career.achievements.includes(id)) {
      career.achievements.push(id);
      if (outList) outList.push(id);
      return true;
    }
    return false;
  }

  function checkAchievements(caseData, isFirstSolveForCase) {
    const unlocked = [];
    const total = career.totalCompletedCases;
    if (total >= 1) unlockAchievement('first_case', unlocked);
    if (total >= 3) unlockAchievement('cases_3', unlocked);
    if (total >= 5) unlockAchievement('cases_5', unlocked);
    if (total >= 10) unlockAchievement('cases_10', unlocked);
    if (total >= 20) unlockAchievement('cases_20', unlocked);
    if (total >= 30) unlockAchievement('cases_30', unlocked);
    if (total >= 50) unlockAchievement('cases_50', unlocked);
    if (state && state.totalHintsUsed === 0) unlockAchievement('no_hints', unlocked);
    if (state && state.sealsRemaining === 3) unlockAchievement('clean_record', unlocked);
    if (career.streak >= 3) unlockAchievement('streak_3', unlocked);
    if (career.totalScore >= 5000) unlockAchievement('score_5k', unlocked);
    if (career.totalScore >= 15000) unlockAchievement('score_15k', unlocked);

    const uniqueScenarios = new Set(career.caseHistory.map((h) => h.scenarioId));
    if (uniqueScenarios.size >= 5) unlockAchievement('five_scenarios', unlocked);
    if (uniqueScenarios.size >= 10) unlockAchievement('ten_scenarios', unlocked);

    if (isFirstSolveForCase && unlocked.length) {
      state.lastNewAchievements = unlocked;
    }
    return unlocked;
  }

  function completeCurrentCase(caseBonus = 0) {
    if (!state || !global.GameData) return { unlockedAchievements: [] };
    const cd = global.GameData;
    state.gameStatus = 'victory';
    addScore(caseBonus);

    const alreadyRecorded = state.recordedCompletion;
    if (!alreadyRecorded) {
      state.recordedCompletion = true;
      career.totalCompletedCases += 1;
      career.streak += 1;
      if (career.streak > career.bestStreak) career.bestStreak = career.streak;

      // Unlock the next case number automatically (infinite!)
      const nextNum = Math.max(career.highestUnlockedCase + 1, cd.caseNumber + 1);
      career.highestUnlockedCase = nextNum;
      if (!career.unlockedCases.includes(nextNum)) {
        career.unlockedCases.push(nextNum);
      }

      recordCaseHistoryMeta(cd.historyMeta);

      // Save entry to case history (avoid exact duplicate on replay, update best score)
      career.caseHistory.unshift({
        caseNumber: cd.caseNumber,
        caseLabel: cd.caseLabel,
        seed: cd.seed,
        recentSnapshot: cd.recentSnapshot || {},
        title: cd.title,
        scenarioId: cd.scenarioId,
        scenarioBadge: cd.scenarioBadge,
        culpritName: cd.culpritName,
        scoreEarned: state.score,
        timeSeconds: state.elapsedSeconds,
        difficultyLabel: cd.difficulty.label,
        solvedAt: Date.now(),
      });
      if (career.caseHistory.length > 200) career.caseHistory.pop();
    }

    const unlocked = checkAchievements(cd, !alreadyRecorded);
    saveCareer();
    return { unlockedAchievements: unlocked };
  }

  function markGameOver() {
    if (!state) return;
    state.gameStatus = 'gameover';
    career.streak = 0;
    saveCareer();
  }

  function hasSavedSession() {
    return Boolean(career.activeSession && career.activeSession.started && career.activeCaseSeed !== null);
  }

  function getSaveSummary() {
    const s = career.activeSession;
    if (!s) return null;
    const diff = global.GameTemplates.getDifficultyForCase(s.caseNumber || 1);
    return {
      caseNumber: s.caseNumber || 1,
      caseLabel: global.GameTemplates.formatCaseNumber(s.caseNumber || 1),
      difficultyLabel: diff.label,
      puzzlesSolved: (s.solvedPuzzles || []).length,
      cluesFound: (s.foundClues || []).length,
      status: s.gameStatus || 'playing',
      totalScore: career.totalScore || 0,
      totalCompletedCases: career.totalCompletedCases || 0,
    };
  }

  function getRank(score = career.totalScore) {
    let rank = RANKS[0].title;
    for (const r of RANKS) {
      if (score >= r.min) rank = r.title;
    }
    return rank;
  }

  function addScore(delta) {
    if (!state) return 0;
    const mult = global.GameData?.difficulty?.bonusMultiplier || 1;
    const scaled = delta > 0 ? Math.round(delta * mult) : delta;
    const nextCaseScore = Math.max(0, state.score + scaled);
    const diffApplied = nextCaseScore - state.score;
    state.score = nextCaseScore;
    career.totalScore = Math.max(0, career.totalScore + diffApplied);
    saveCareer();
    return state.score;
  }

  function addClue(clueId) {
    if (!state || state.foundClues.includes(clueId)) return false;
    state.foundClues.push(clueId);
    if (!state.inventory.includes(clueId)) state.inventory.push(clueId);
    addScore(100);
    return true;
  }

  function addRewardItem(itemId) {
    if (!state || !itemId) return;
    if (!state.inventory.includes(itemId)) state.inventory.push(itemId);
    saveCareer();
  }

  function unlockRoom(roomId) {
    if (!state || !roomId) return false;
    if (!state.unlockedRooms.includes(roomId)) {
      state.unlockedRooms.push(roomId);
      saveCareer();
      return true;
    }
    return false;
  }

  function recordPuzzleAttempt(puzzleId) {
    if (!state) return 1;
    state.puzzleAttempts[puzzleId] = (state.puzzleAttempts[puzzleId] || 0) + 1;
    saveCareer();
    return state.puzzleAttempts[puzzleId];
  }

  function solvePuzzle(puzzleId) {
    if (!state || state.solvedPuzzles.includes(puzzleId)) return { alreadySolved: true, bonus: 0 };
    state.solvedPuzzles.push(puzzleId);
    const attempts = state.puzzleAttempts[puzzleId] || 1;
    const hints = state.hintsUsedByPuzzle[puzzleId] || 0;
    const firstTryBonus = attempts <= 1 && hints === 0 ? 75 : 0;
    const rawTotal = 250 + firstTryBonus;
    const prev = state.score;
    addScore(rawTotal);
    const earned = state.score - prev;

    const puzzle = global.GameData.PUZZLES[puzzleId];
    if (puzzle) {
      if (puzzle.rewardItem) addRewardItem(puzzle.rewardItem);
      if (puzzle.unlockRoom) unlockRoom(puzzle.unlockRoom);
      if (puzzle.unlockFinal) state.finalUnlocked = true;
    }
    saveCareer();
    return { alreadySolved: false, bonus: earned, firstTry: firstTryBonus > 0 };
  }

  function useHint(puzzleId) {
    if (!state || !global.GameData) return null;
    const puzzle = global.GameData.PUZZLES[puzzleId];
    if (!puzzle) return null;
    const used = state.hintsUsedByPuzzle[puzzleId] || 0;
    if (used >= puzzle.hints.length) {
      return { index: used - 1, text: puzzle.hints[puzzle.hints.length - 1], exhausted: true, cost: 0 };
    }
    state.hintsUsedByPuzzle[puzzleId] = used + 1;
    state.totalHintsUsed += 1;
    const cost = typeof puzzle.hintCost === 'number' ? puzzle.hintCost : 20;
    if (cost > 0) addScore(-cost);
    saveCareer();
    return { index: used, text: puzzle.hints[used], exhausted: used + 1 >= puzzle.hints.length, cost };
  }

  function markTopicAsked(topicId) {
    if (!state || state.interrogatedTopics.includes(topicId)) return false;
    state.interrogatedTopics.push(topicId);
    addScore(50);
    return true;
  }

  function formatTime(secs = state ? state.elapsedSeconds : 0) {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function getNextPlayableCaseNumber() {
    if (career.activeSession && career.activeSession.gameStatus === 'victory') {
      return Math.max(career.highestUnlockedCase, (career.activeSession.caseNumber || 1) + 1);
    }
    return career.currentCaseNumber || 1;
  }

  // Load career immediately on script parse
  loadCareer();

  global.GameState = {
    get: () => state,
    getCareer: () => career,
    loadCareer,
    save: saveCareer,
    initActiveCase,
    completeCurrentCase,
    markGameOver,
    hasSave: hasSavedSession,
    getSaveSummary,
    getNextPlayableCaseNumber,
    getRank,
    addScore,
    addClue,
    addRewardItem,
    unlockRoom,
    recordPuzzleAttempt,
    solvePuzzle,
    useHint,
    markTopicAsked,
    formatTime,
    resetAllCareer: () => {
      career = createFreshCareer();
      state = null;
      saveCareer();
    },
  };
})(window);
