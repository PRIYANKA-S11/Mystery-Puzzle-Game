/* ==========================================================================
   THE LAST CLUE — UI Controller
   Infinite Case HUD, Notebook, Suspects, Archive, Achievements & End Screens
   ========================================================================== */

(function (global) {
  'use strict';

  let toastTimer = null;
  let activeNotebookTab = 'story';
  let activeArchiveTab = 'history';
  let activeSuspectId = null;
  let accusationDraft = { murderer: null, weapon: null, motive: null, proof: null };

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    global.NoirAudio.playPageTurn();
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-overlay.open').forEach((m) => {
      m.classList.remove('open');
      m.setAttribute('aria-hidden', 'true');
    });
  }

  function toast(message, kind = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast ${kind}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.classList.add('fade-out');
      setTimeout(() => el.remove(), 340);
    }, 3000);
    if (toastTimer) clearTimeout(toastTimer);
  }

  function triggerLightning() {
    const flash = document.getElementById('lightning-flash');
    if (!flash) return;
    flash.classList.add('flash');
    setTimeout(() => flash.classList.remove('flash'), 110);
    setTimeout(() => {
      flash.classList.add('flash');
      setTimeout(() => flash.classList.remove('flash'), 90);
    }, 180);
  }

  /* ---------------- HUD & Inventory ---------------- */
  function renderHud() {
    const state = global.GameState.get();
    const career = global.GameState.getCareer();
    const cd = global.GameData;
    if (!state || !cd) return;

    const room = cd.ROOMS.find((r) => r.id === state.currentRoomId) || cd.ROOMS[0];
    const totalClues = Object.keys(cd.CLUES).length;
    const totalPuzzles = Object.keys(cd.PUZZLES).length;

    document.getElementById('hud-level').innerHTML =
      `${cd.caseLabel} • ${cd.scenarioBadge}` +
      `<span class="diff-pill" style="color:${cd.difficulty.color};">${cd.difficulty.label}</span>`;
    document.getElementById('hud-room-name').textContent = `${cd.title} — ${room.name}`;
    document.getElementById('hud-score').textContent = career.totalScore.toLocaleString();
    document.getElementById('hud-clues').textContent = `${state.foundClues.length}/${totalClues}`;
    document.getElementById('hud-puzzles').textContent = `${state.solvedPuzzles.length}/${totalPuzzles}`;
    document.getElementById('hud-solved-cases').textContent = career.totalCompletedCases;
    document.getElementById('hud-timer').textContent = global.GameState.formatTime();

    const sealsEl = document.getElementById('hud-seals');
    sealsEl.innerHTML = [0, 1, 2]
      .map((i) => `<span class="seal-dot ${i < state.sealsRemaining ? '' : 'lost'}" title="Accusation Seal"></span>`)
      .join('');

    // Room tabs
    const strip = document.getElementById('rooms-strip');
    strip.innerHTML = cd.ROOMS.map((r) => {
      const unlocked = state.unlockedRooms.includes(r.id);
      const active = r.id === state.currentRoomId;
      const roomCluesDone = r.clueIds.every((id) => state.foundClues.includes(id));
      const roomPuzDone = r.puzzleIds.every((id) => state.solvedPuzzles.includes(id));
      const done = roomCluesDone && roomPuzDone;
      return `
        <button type="button" class="room-tab ${active ? 'active' : ''} ${unlocked ? '' : 'locked'} ${done ? 'room-done' : ''}" data-room-id="${r.id}">
          ${!unlocked ? '<span class="tab-lock">🔒</span>' : ''}
          <span class="tab-num">RM ${r.level}</span>
          <span>${r.shortName}</span>
        </button>`;
    }).join('');

    strip.querySelectorAll('.room-tab').forEach((btn) => {
      btn.addEventListener('click', () => global.GameMain.goToRoom(btn.dataset.roomId));
    });

    // Inventory bar
    const inv = document.getElementById('inventory-bar');
    if (!state.inventory.length) {
      inv.innerHTML = `<span class="inv-label">Clues</span><span class="inv-empty">Tap glowing items in each room to collect clues…</span>`;
    } else {
      inv.innerHTML =
        `<span class="inv-label">Clues (${state.inventory.length})</span>` +
        state.inventory
          .map((itemId) => {
            const item = cd.CLUES[itemId];
            if (!item) return '';
            return `
              <button type="button" class="inv-slot ${item.isKey ? 'is-key' : ''}" data-item-id="${item.id}" title="${item.name}">
                ${global.GameIcons.getIcon(item.icon)}
              </button>`;
          })
          .join('');
      inv.querySelectorAll('.inv-slot').forEach((btn) => {
        btn.addEventListener('click', () => openInspectModal(btn.dataset.itemId, false));
      });
    }

    const accuseBtn = document.getElementById('btn-open-accuse');
    if (state.finalUnlocked) {
      accuseBtn.classList.add('active-glow');
      accuseBtn.textContent = '⚖ Solve Case!';
    } else {
      accuseBtn.classList.remove('active-glow');
      accuseBtn.textContent = '⚖ Solve Case';
    }

    updateAudioButtons();
  }

  function updateAudioButtons() {
    const musicMuted = global.NoirAudio.musicMuted;
    const sfxMuted = global.NoirAudio.sfxMuted;
    document.querySelectorAll('.js-toggle-music').forEach((b) => {
      b.classList.toggle('muted', musicMuted);
      b.innerHTML = `${musicMuted ? '🔇' : '♫'} <span class="btn-txt">${musicMuted ? 'Music Off' : 'Music On'}</span>`;
    });
    document.querySelectorAll('.js-toggle-sfx').forEach((b) => {
      b.classList.toggle('muted', sfxMuted);
      b.innerHTML = `${sfxMuted ? '✕' : '🔊'} <span class="btn-txt">${sfxMuted ? 'SFX Off' : 'SFX On'}</span>`;
    });
  }

  /* ---------------- Clue Inspection Modal ---------------- */
  function openInspectModal(clueId, isNewDiscovery = false) {
    const item = global.GameData.CLUES[clueId];
    if (!item) return;
    document.getElementById('inspect-eyebrow').textContent = isNewDiscovery
      ? `New Clue Found • ${item.room}`
      : `Saved Clue • ${item.room}`;
    document.getElementById('inspect-title').textContent = item.name;
    document.getElementById('inspect-body').innerHTML = `
      <div class="inspect-layout">
        <div class="inspect-art">${global.GameIcons.getIcon(item.icon)}</div>
        <div>
          <p class="inspect-desc">${item.summary}</p>
          <div class="inspect-note">${item.detail}</div>
          ${
            isNewDiscovery
              ? `<p style="margin-top:12px;font-size:0.84rem;color:#8af2ca;font-weight:600;">✓ Added to your Notebook!</p>`
              : ''
          }
        </div>
      </div>`;
    openModal('inspect-modal');
  }

  /* ---------------- Detective Notebook Modal ---------------- */
  function openNotebook(tab = activeNotebookTab) {
    activeNotebookTab = tab;
    renderNotebook();
    openModal('notebook-modal');
  }

  function renderNotebook() {
    const state = global.GameState.get();
    const cd = global.GameData;
    document.getElementById('notebook-eyebrow').textContent = `${cd.caseLabel} • ${cd.title}`;
    document.querySelectorAll('#notebook-tabs .tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === activeNotebookTab);
    });
    const body = document.getElementById('notebook-body');

    if (activeNotebookTab === 'story') {
      body.innerHTML = `
        <div class="puzzle-prompt" style="margin-bottom:14px;">
          <strong style="color:var(--gold-bright);">${cd.caseLabel}: ${cd.title}</strong><br><br>
          ${cd.story}
        </div>
        <div class="info-grid">
          <div class="info-card">
            <h4>Place</h4>
            <p>${cd.place}</p>
          </div>
          <div class="info-card">
            <h4>Key Time</h4>
            <p>${cd.crimeTime}</p>
          </div>
          <div class="info-card">
            <h4>Difficulty</h4>
            <p style="color:${cd.difficulty.color};font-weight:700;">${cd.difficulty.label}</p>
          </div>
          <div class="info-card">
            <h4>Suspects</h4>
            <p>${cd.SUSPECTS.length} suspects in this case</p>
          </div>
        </div>`;
    } else if (activeNotebookTab === 'evidence') {
      const mainClueIds = cd.ROOMS.flatMap((r) => r.clueIds);
      const cards = mainClueIds.map((id) => {
        const c = cd.CLUES[id];
        const found = state.foundClues.includes(id);
        if (!c) return '';
        return `
          <div class="evidence-card ${found ? '' : 'locked'}">
            <div class="evidence-card-icon">${found ? global.GameIcons.getIcon(c.icon) : '❓'}</div>
            <div>
              <div class="ev-room">${c.room}</div>
              <h4>${found ? c.name : 'Hidden Clue'}</h4>
              <p>${found ? c.detail : 'Search this room to find this clue.'}</p>
            </div>
          </div>`;
      });
      body.innerHTML = `<div class="evidence-grid">${cards.join('')}</div>`;
    } else if (activeNotebookTab === 'suspects') {
      body.innerHTML = `<div class="evidence-grid">${cd.SUSPECTS.map(
        (s) => `
          <div class="evidence-card" style="cursor:pointer;" data-jump-suspect="${s.id}">
            <div class="evidence-card-icon" style="padding:0;overflow:hidden;">${global.GamePortraits.getPortrait(s.id, s)}</div>
            <div>
              <div class="ev-room">${s.role}</div>
              <h4>${s.name}</h4>
              <p><strong>Alibi:</strong> ${s.alibi}</p>
            </div>
          </div>`
      ).join('')}</div>`;
      body.querySelectorAll('[data-jump-suspect]').forEach((el) => {
        el.addEventListener('click', () => {
          closeModal('notebook-modal');
          openSuspectsModal(el.dataset.jumpSuspect);
        });
      });
    } else if (activeNotebookTab === 'timeline') {
      const entries = [...(cd.timelineBase || [])];
      state.foundClues.forEach((id) => {
        const c = cd.CLUES[id];
        if (c && c.timelineNote) entries.push({ time: c.room, text: c.timelineNote });
      });
      body.innerHTML = `<div class="timeline-list">${entries
        .map(
          (e) => `
          <div class="timeline-item">
            <div class="timeline-time">${e.time}</div>
            <div style="font-size:0.9rem;color:#e4dccb;">${e.text}</div>
          </div>`
        )
        .join('')}</div>`;
    } else if (activeNotebookTab === 'notes') {
      body.innerHTML = `
        <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:10px;">
          Write notes, codes, or clues here. Saved automatically!
        </p>
        <textarea id="notebook-notes-input" class="notes-textarea" placeholder="Write your detective notes here…">${
          state.playerNotes || ''
        }</textarea>
        <div style="margin-top:8px;font-size:0.78rem;color:var(--gold-main);" id="notes-save-status">Auto-save on</div>`;
      const ta = document.getElementById('notebook-notes-input');
      ta.addEventListener('input', () => {
        state.playerNotes = ta.value;
        global.GameState.save();
        document.getElementById('notes-save-status').textContent = '✓ Saved';
      });
    }
  }

  /* ---------------- Suspects & Interrogation Modal ---------------- */
  function openSuspectsModal(suspectId = null) {
    activeSuspectId = suspectId;
    renderSuspectsModal();
    openModal('suspects-modal');
  }

  function renderSuspectsModal() {
    const state = global.GameState.get();
    const cd = global.GameData;
    const body = document.getElementById('suspects-body');
    const titleEl = document.getElementById('suspects-title');
    const eyeEl = document.getElementById('suspects-eyebrow');

    if (!activeSuspectId) {
      eyeEl.textContent = `${cd.caseLabel} • ${cd.place}`;
      titleEl.textContent = `The ${cd.SUSPECTS.length} Suspects`;
      body.innerHTML = `
        <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:14px;">
          Tap a suspect to talk to them. Finding clues unlocks special questions!
        </p>
        <div class="suspects-grid">
          ${cd.SUSPECTS.map((s) => {
            const askedCount = s.topics.filter((t) => state.interrogatedTopics.includes(t.id)).length;
            return `
              <div class="suspect-card" data-suspect-id="${s.id}">
                <div class="suspect-avatar">${global.GamePortraits.getPortrait(s.id, s)}</div>
                <h4>${s.name}</h4>
                <div class="suspect-role">${s.role}</div>
                <p class="suspect-trait">${s.trait}</p>
                <span class="progress-chip" style="font-size:0.7rem;">${askedCount}/${s.topics.length} Asked</span>
              </div>`;
          }).join('')}
        </div>`;
      body.querySelectorAll('.suspect-card').forEach((card) => {
        card.addEventListener('click', () => {
          global.NoirAudio.playClick();
          activeSuspectId = card.dataset.suspectId;
          renderSuspectsModal();
        });
      });
      return;
    }

    const s = cd.SUSPECTS.find((x) => x.id === activeSuspectId);
    eyeEl.textContent = s.role;
    titleEl.textContent = s.name;

    body.innerHTML = `
      <button type="button" class="btn-outline" id="btn-back-suspects" style="padding:7px 14px;font-size:0.75rem;margin-bottom:14px;">
        ← All Suspects
      </button>
      <div class="interrogation-view">
        <div class="interrogation-side">
          <div class="suspect-avatar">${global.GamePortraits.getPortrait(s.id, s)}</div>
          <div style="font-size:0.78rem;color:var(--gold-main);font-weight:600;margin-bottom:4px;">${s.trait}</div>
          <p style="font-size:0.78rem;color:var(--text-muted);text-align:left;"><strong>Note:</strong> ${s.alibi}</p>
        </div>
        <div>
          <div class="dialogue-box" id="suspect-dialogue">${s.intro}</div>
          <div class="topic-list">
            ${s.topics
              .map((t) => {
                const locked = t.requiresClue && !state.foundClues.includes(t.requiresClue);
                const asked = state.interrogatedTopics.includes(t.id);
                const reqName = t.requiresClue && cd.CLUES[t.requiresClue] ? cd.CLUES[t.requiresClue].name : '';
                return `
                  <button type="button" class="topic-btn ${asked ? 'asked' : ''}" data-topic-id="${t.id}" ${
                  locked ? 'disabled' : ''
                }>
                    <span>${locked ? `🔒 Find clue first: ${reqName}` : t.label}</span>
                    <span style="font-size:0.72rem;color:${asked ? '#8af2ca' : 'var(--gold-main)'};">
                      ${asked ? '✓ Asked' : locked ? 'Locked' : '+50 pts'}
                    </span>
                  </button>`;
              })
              .join('')}
          </div>
        </div>
      </div>`;

    document.getElementById('btn-back-suspects').addEventListener('click', () => {
      activeSuspectId = null;
      renderSuspectsModal();
    });

    body.querySelectorAll('.topic-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const topic = s.topics.find((t) => t.id === btn.dataset.topicId);
        if (!topic) return;
        document.getElementById('suspect-dialogue').textContent = topic.reply;
        const awarded = global.GameState.markTopicAsked(topic.id);
        if (awarded) {
          global.NoirAudio.playClueFound();
          btn.classList.add('asked');
          btn.querySelector('span:last-child').textContent = '✓ Asked';
          btn.querySelector('span:last-child').style.color = '#8af2ca';
          toast('Answer saved in notes!', 'success');
          renderHud();
        } else {
          global.NoirAudio.playClick();
        }
      });
    });
  }

  /* ---------------- Final Accusation Board ---------------- */
  function openAccusationModal() {
    const state = global.GameState.get();
    const cd = global.GameData;
    const fc = cd.FINAL_CASE;
    const body = document.getElementById('accuse-body');

    document.getElementById('accuse-eyebrow').textContent = `${cd.caseLabel} • ${cd.title}`;

    const totalClues = Object.keys(cd.CLUES).length;
    const totalPuzzles = Object.keys(cd.PUZZLES).length;
    const warningBanner = !state.finalUnlocked
      ? `<div class="puzzle-feedback error" style="margin-bottom:16px;">
          ⚠ Tip: You have solved ${state.solvedPuzzles.length}/${totalPuzzles} puzzles and found ${state.foundClues.length}/${totalClues} clues. You can solve now, or finish more puzzles first!
        </div>`
      : `<div class="puzzle-feedback success" style="margin-bottom:16px;">
          ✓ Ready! Pick the culprit, method, motive, and best proof to solve ${cd.caseLabel}.
        </div>`;

    body.innerHTML = `
      ${warningBanner}
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;font-size:0.84rem;color:var(--text-muted);flex-wrap:wrap;gap:8px;">
        <span>Seals Left: <strong style="color:#ff99a8;">${state.sealsRemaining} / 3</strong></span>
        <span>3 wrong guesses = try again</span>
      </div>

      <div class="accusation-section">
        <h4>1. ${fc.questionCulprit}</h4>
        <div class="accuse-suspects">
          ${fc.murdererOptions
            .map((o) => {
              const sObj = cd.SUSPECTS.find((x) => x.id === o.id);
              return `
                <div class="accuse-card ${accusationDraft.murderer === o.id ? 'selected' : ''}" data-acc-group="murderer" data-acc-val="${o.id}">
                  <div class="suspect-avatar">${global.GamePortraits.getPortrait(o.id, sObj)}</div>
                  <span>${o.label}</span>
                </div>`;
            })
            .join('')}
        </div>
      </div>

      <div class="accusation-section">
        <h4>2. How did they do it?</h4>
        <div class="choice-grid">
          ${fc.weaponOptions
            .map(
              (o) => `
              <button type="button" class="choice-btn ${accusationDraft.weapon === o.id ? 'selected' : ''}" data-acc-group="weapon" data-acc-val="${o.id}">
                ${o.label}
              </button>`
            )
            .join('')}
        </div>
      </div>

      <div class="accusation-section">
        <h4>3. Why did they do it?</h4>
        <div class="choice-grid">
          ${fc.motiveOptions
            .map(
              (o) => `
              <button type="button" class="choice-btn ${accusationDraft.motive === o.id ? 'selected' : ''}" data-acc-group="motive" data-acc-val="${o.id}">
                ${o.label}
              </button>`
            )
            .join('')}
        </div>
      </div>

      <div class="accusation-section">
        <h4>4. Which proof catches the culprit?</h4>
        <div class="choice-grid">
          ${fc.proofOptions
            .map(
              (o) => `
              <button type="button" class="choice-btn ${accusationDraft.proof === o.id ? 'selected' : ''}" data-acc-group="proof" data-acc-val="${o.id}">
                ${o.label}
              </button>`
            )
            .join('')}
        </div>
      </div>

      <div id="accuse-feedback"></div>`;

    body.querySelectorAll('[data-acc-group]').forEach((el) => {
      el.addEventListener('click', () => {
        const g = el.dataset.accGroup;
        const v = el.dataset.accVal;
        accusationDraft[g] = v;
        body.querySelectorAll(`[data-acc-group="${g}"]`).forEach((x) => {
          x.classList.toggle('selected', x.dataset.accVal === v);
        });
        global.NoirAudio.playClick();
      });
    });

    openModal('accuse-modal');
  }

  function submitAccusation() {
    const { murderer, weapon, motive, proof } = accusationDraft;
    const fb = document.getElementById('accuse-feedback');
    if (!murderer || !weapon || !motive || !proof) {
      global.NoirAudio.playError();
      fb.innerHTML = `<div class="puzzle-feedback error">Pick one choice in all 4 boxes first.</div>`;
      return;
    }

    const sol = global.GameData.FINAL_CASE.solution;
    const correctCount =
      (murderer === sol.murderer ? 1 : 0) +
      (weapon === sol.weapon ? 1 : 0) +
      (motive === sol.motive ? 1 : 0) +
      (proof === sol.proof ? 1 : 0);

    const state = global.GameState.get();

    if (correctCount === 4) {
      const bonus = 500 + state.sealsRemaining * 100;
      const { unlockedAchievements } = global.GameState.completeCurrentCase(bonus);
      closeModal('accuse-modal');
      triggerLightning();
      global.NoirAudio.playVictory();
      showEndScreen('victory', unlockedAchievements);
      return;
    }

    state.sealsRemaining = Math.max(0, state.sealsRemaining - 1);
    state.wrongAccusations += 1;
    global.GameState.addScore(-75);
    renderHud();
    global.NoirAudio.playError();
    triggerLightning();

    if (state.sealsRemaining <= 0) {
      global.GameState.markGameOver();
      closeModal('accuse-modal');
      global.NoirAudio.playGameOver();
      showEndScreen('gameover', []);
      return;
    }

    const modalBox = document.querySelector('#accuse-modal .modal-box');
    modalBox.classList.remove('shake');
    void modalBox.offsetWidth;
    modalBox.classList.add('shake');

    fb.innerHTML = `<div class="puzzle-feedback error">
      ✕ Not quite right (${correctCount}/4 correct). Check your clues and try again! (${state.sealsRemaining} seals left)
    </div>`;
    toast(`Wrong guess! ${state.sealsRemaining} seals left.`, 'error');
  }

  /* ---------------- Case Completed / Game Over Screen ---------------- */
  function showEndScreen(type, newlyUnlocked = []) {
    const state = global.GameState.get();
    const career = global.GameState.getCareer();
    const cd = global.GameData;
    const isVictory = type === 'victory';
    const screen = document.getElementById('end-screen');
    const card = document.getElementById('end-card');

    screen.classList.toggle('gameover-theme', !isVictory);
    card.classList.toggle('gameover', !isVictory);

    const nextCaseNum = Math.max(career.highestUnlockedCase, cd.caseNumber + 1);
    const nextCaseLabel = global.GameTemplates.formatCaseNumber(nextCaseNum);

    document.getElementById('end-badge').className = `end-badge ${isVictory ? '' : 'fail'}`;
    document.getElementById('end-badge').textContent = isVictory
      ? `${cd.caseLabel} • Mystery Solved Successfully`
      : `${cd.caseLabel} • Wrong Guesses`;
    document.getElementById('end-title').textContent = isVictory
      ? `${cd.title}`
      : 'The Culprit Got Away';

    const culpritObj = cd.SUSPECTS.find((s) => s.id === cd.culpritId);
    const culpritBox = document.getElementById('end-culprit-area');
    if (isVictory && culpritObj) {
      culpritBox.innerHTML = `
        <div class="end-culprit-box">
          <div class="suspect-avatar">${global.GamePortraits.getPortrait(culpritObj.id, culpritObj)}</div>
          <div>
            <div class="end-culprit-label">Culprit Caught</div>
            <div class="end-culprit-name">${culpritObj.name}</div>
            <div style="font-size:0.84rem;color:var(--text-muted);">${culpritObj.role} • Difficulty: ${cd.difficulty.label}</div>
          </div>
        </div>`;
    } else {
      culpritBox.innerHTML = '';
    }

    document.getElementById('end-story').textContent = isVictory
      ? cd.explanation
      : 'You used all 3 seals. Do not worry—check the clues in your notebook and try the final answer again!';

    const badgesEl = document.getElementById('end-new-badges');
    const listToShow = newlyUnlocked && newlyUnlocked.length ? newlyUnlocked : state.lastNewAchievements || [];
    if (isVictory && listToShow.length) {
      badgesEl.innerHTML = listToShow
        .map((id) => {
          const ach = global.GameTemplates.ACHIEVEMENTS.find((a) => a.id === id);
          return ach ? `<span class="badge-pill">${ach.icon} Badge: ${ach.title}</span>` : '';
        })
        .join('');
    } else {
      badgesEl.innerHTML = '';
    }

    document.getElementById('end-stats').innerHTML = `
      <div class="end-stat"><div class="val">+${state.score.toLocaleString()}</div><div class="lbl">Points Earned</div></div>
      <div class="end-stat"><div class="val">${career.totalScore.toLocaleString()}</div><div class="lbl">Total Score</div></div>
      <div class="end-stat"><div class="val">${career.totalCompletedCases}</div><div class="lbl">Cases Completed</div></div>
      <div class="end-stat"><div class="val">${global.GameState.formatTime()}</div><div class="lbl">Case Time</div></div>
      <div class="end-stat"><div class="val">${career.streak}</div><div class="lbl">Win Streak</div></div>
      <div class="end-stat"><div class="val" style="font-size:1rem;">${global.GameState.getRank()}</div><div class="lbl">Rank</div></div>`;

    const nextBtn = document.getElementById('btn-end-next');
    nextBtn.textContent = `Next Mystery: ${nextCaseLabel} →`;
    nextBtn.classList.toggle('hidden', !isVictory);
    document.getElementById('btn-end-retry').classList.toggle('hidden', isVictory);
    document.getElementById('btn-end-replay').textContent = isVictory ? `Replay ${cd.caseLabel}` : `Restart ${cd.caseLabel}`;

    global.GameMain.switchScreen('end-screen');
  }

  /* ---------------- Case History & Achievements Modal ---------------- */
  function openArchiveModal(tab = 'history') {
    activeArchiveTab = tab;
    renderArchiveModal();
    openModal('archive-modal');
  }

  function renderArchiveModal() {
    const career = global.GameState.getCareer();
    document.querySelectorAll('#archive-tabs .tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.archiveTab === activeArchiveTab);
    });
    const body = document.getElementById('archive-body');

    const nextDiff = global.GameTemplates.getDifficultyForCase(career.highestUnlockedCase);
    const statsHtml = `
      <div class="archive-stats">
        <div class="end-stat"><div class="val">${career.totalCompletedCases}</div><div class="lbl">Cases Solved</div></div>
        <div class="end-stat"><div class="val">${career.totalScore.toLocaleString()}</div><div class="lbl">Total Score</div></div>
        <div class="end-stat"><div class="val">${career.streak}</div><div class="lbl">Win Streak</div></div>
        <div class="end-stat"><div class="val" style="font-size:1rem;color:${nextDiff.color};">${nextDiff.label}</div><div class="lbl">Next Case Level</div></div>
      </div>`;

    if (activeArchiveTab === 'history') {
      if (!career.caseHistory.length) {
        body.innerHTML = `${statsHtml}<p style="text-align:center;color:var(--text-muted);padding:26px 0;">You have not solved a case yet. Solve Case 001 to start your detective record!</p>`;
        return;
      }
      body.innerHTML =
        statsHtml +
        `<div class="history-list">` +
        career.caseHistory
          .map(
            (h) => `
          <div class="history-card">
            <div>
              <strong style="color:var(--gold-bright);font-family:var(--font-display);">${h.caseLabel}: ${h.title}</strong>
              <div class="history-meta">Culprit: ${h.culpritName} • ${h.scenarioBadge} • ${h.difficultyLabel} • +${h.scoreEarned.toLocaleString()} pts • ${global.GameState.formatTime(h.timeSeconds)}</div>
            </div>
            <button type="button" class="btn-outline" style="padding:7px 14px;font-size:0.74rem;" data-replay-num="${h.caseNumber}" data-replay-seed="${h.seed}">Replay</button>
          </div>`
          )
          .join('') +
        `</div>`;
      body.querySelectorAll('[data-replay-num]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const num = Number(btn.dataset.replayNum);
          const seed = Number(btn.dataset.replaySeed);
          const entry = career.caseHistory.find((h) => h.caseNumber === num && h.seed === seed);
          closeModal('archive-modal');
          global.GameMain.startCase(num, seed, false, entry ? entry.recentSnapshot : {});
        });
      });
    } else {
      body.innerHTML =
        statsHtml +
        `<div class="achievement-grid">` +
        global.GameTemplates.ACHIEVEMENTS.map((a) => {
          const unlocked = career.achievements.includes(a.id);
          return `
            <div class="ach-card ${unlocked ? '' : 'locked'}">
              <div class="ach-icon">${unlocked ? a.icon : '🔒'}</div>
              <div>
                <h4>${a.title}</h4>
                <p>${a.desc}</p>
              </div>
            </div>`;
        }).join('') +
        `</div>`;
    }
  }

  function resetAccusationDraft() {
    accusationDraft = { murderer: null, weapon: null, motive: null, proof: null };
  }

  global.GameUI = {
    openModal,
    closeModal,
    closeAllModals,
    toast,
    triggerLightning,
    renderHud,
    updateAudioButtons,
    openInspectModal,
    openNotebook,
    renderNotebook,
    openSuspectsModal,
    openAccusationModal,
    submitAccusation,
    showEndScreen,
    openArchiveModal,
    renderArchiveModal,
    resetAccusationDraft,
    setNotebookTab: (t) => {
      activeNotebookTab = t;
      renderNotebook();
    },
    setArchiveTab: (t) => {
      activeArchiveTab = t;
      renderArchiveModal();
    },
  };
})(window);
