/* ==========================================================================
   THE LAST CLUE — Main Controller
   Infinite Case Progression, Scene Engine, Rain/Dust FX & Event Wiring
   ========================================================================== */

(function (global) {
  'use strict';

  let clockInterval = null;

  function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach((s) => {
      s.classList.toggle('active', s.id === screenId);
    });
    if (screenId === 'menu-screen') {
      updateMenuContinueState();
    }
  }

  function updateMenuContinueState() {
    const startBtn = document.getElementById('btn-start');
    const contBtn = document.getElementById('btn-continue');
    const preview = document.getElementById('save-preview');
    const career = global.GameState.getCareer();
    const has = global.GameState.hasSave();
    const nextNum = global.GameState.getNextPlayableCaseNumber();
    const nextLabel = global.GameTemplates.formatCaseNumber(nextNum);
    const nextDiff = global.GameTemplates.getDifficultyForCase(nextNum);

    if (career.totalCompletedCases > 0) {
      startBtn.textContent = `Start ${nextLabel} (${nextDiff.label})`;
    } else {
      startBtn.textContent = 'Start Case 001';
    }

    contBtn.disabled = !has;
    if (has) {
      const sum = global.GameState.getSaveSummary();
      if (sum) {
        contBtn.textContent =
          sum.status === 'victory'
            ? `Open Next Case (${nextLabel})`
            : `Continue ${sum.caseLabel}`;
        preview.textContent = `Saved Progress: ${sum.totalCompletedCases} Solved • ${sum.totalScore.toLocaleString()} Total pts • Current: ${sum.caseLabel} (${sum.difficultyLabel})`;
        preview.classList.remove('hidden');
      }
    } else {
      contBtn.textContent = 'Continue Saved Case';
      if (career.totalCompletedCases > 0) {
        preview.textContent = `Career: ${career.totalCompletedCases} Cases Solved • ${career.totalScore.toLocaleString()} Total pts`;
        preview.classList.remove('hidden');
      } else {
        preview.classList.add('hidden');
      }
    }
  }

  function startCase(caseNumber, seed = null, preserveSession = false, snapshotOverride = null) {
    global.NoirAudio.unlock();
    global.NoirAudio.playThunder();
    const career = global.GameState.getCareer();
    const histToUse = snapshotOverride || career.recentHistory;
    const caseData = global.CaseGenerator.generateCase(caseNumber, seed, histToUse);
    global.GameState.initActiveCase(caseData, preserveSession);
    global.GameUI.resetAccusationDraft();
    switchScreen('game-screen');
    renderCurrentRoom(true);
    global.GameUI.renderHud();
    startTimer();
    global.GameUI.triggerLightning();
    global.GameUI.toast(
      `${caseData.caseLabel} (${caseData.difficulty.label}): ${caseData.title}`,
      'info'
    );
  }

  function startNextCase() {
    const career = global.GameState.getCareer();
    const current = global.GameData ? global.GameData.caseNumber : career.currentCaseNumber || 0;
    const nextNum = Math.max(career.highestUnlockedCase, current + 1);
    startCase(nextNum, null, false, null);
  }

  function replayCurrentCase() {
    if (!global.GameData) return startNextCase();
    startCase(global.GameData.caseNumber, global.GameData.seed, false, global.GameData.recentSnapshot || {});
  }

  function continueGame() {
    global.NoirAudio.unlock();
    global.NoirAudio.playClick();
    const career = global.GameState.getCareer();
    if (!global.GameState.hasSave()) {
      startCase(career.highestUnlockedCase || 1, null, false, null);
      return;
    }
    const sess = career.activeSession;
    if (sess.gameStatus === 'victory') {
      startCase(global.GameState.getNextPlayableCaseNumber(), null, false, null);
      return;
    }
    startCase(sess.caseNumber, sess.seed, true, career.activeCaseSnapshot || {});
    global.GameUI.toast(`Resumed ${global.GameData.caseLabel}.`, 'info');
  }

  function startTimer() {
    if (clockInterval) clearInterval(clockInterval);
    clockInterval = setInterval(() => {
      const gameActive = document.getElementById('game-screen').classList.contains('active');
      if (!gameActive) return;
      const state = global.GameState.get();
      if (!state || state.gameStatus !== 'playing') return;
      state.elapsedSeconds += 1;
      document.getElementById('hud-timer').textContent = global.GameState.formatTime();
      if (state.elapsedSeconds % 15 === 0) global.GameState.save();
    }, 1000);
  }

  function goToRoom(roomId) {
    const cd = global.GameData;
    if (!cd) return;
    const room = cd.ROOMS.find((r) => r.id === roomId);
    if (!room) return;
    const state = global.GameState.get();
    if (!state.unlockedRooms.includes(roomId)) {
      global.NoirAudio.playError();
      global.GameUI.toast(`Locked: ${room.unlockText}`, 'error');
      return;
    }
    if (state.currentRoomId === roomId) return;
    state.currentRoomId = roomId;
    global.GameState.save();
    global.NoirAudio.playPageTurn();
    renderCurrentRoom(true);
    global.GameUI.renderHud();
  }

  function stepRoom(delta) {
    const rooms = global.GameData.ROOMS;
    const state = global.GameState.get();
    const idx = rooms.findIndex((r) => r.id === state.currentRoomId);
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= rooms.length) return;
    goToRoom(rooms[nextIdx].id);
  }

  function renderCurrentRoom(animate = false) {
    const state = global.GameState.get();
    const cd = global.GameData;
    if (!state || !cd) return;

    const room = cd.ROOMS.find((r) => r.id === state.currentRoomId) || cd.ROOMS[0];
    const stage = document.getElementById('room-stage');
    const bg = document.getElementById('room-bg');
    const layer = document.getElementById('hotspots-layer');

    const applyContent = () => {
      bg.src = room.image;
      bg.alt = room.name;
      bg.style.filter = room.filter || 'brightness(0.95)';

      document.getElementById('room-objective').innerHTML = `<strong>${room.name}:</strong> ${room.objective}`;
      const foundInRoom = room.clueIds.filter((id) => state.foundClues.includes(id)).length;
      const solvedInRoom = room.puzzleIds.filter((id) => state.solvedPuzzles.includes(id)).length;

      const clueChip = document.getElementById('room-clue-chip');
      clueChip.textContent = `Clues ${foundInRoom}/${room.clueIds.length}`;
      clueChip.classList.toggle('complete', foundInRoom === room.clueIds.length);

      const puzChip = document.getElementById('room-puzzle-chip');
      puzChip.textContent = `Puzzles ${solvedInRoom}/${room.puzzleIds.length}`;
      puzChip.classList.toggle('complete', solvedInRoom === room.puzzleIds.length);

      const idx = cd.ROOMS.findIndex((r) => r.id === room.id);
      document.getElementById('btn-room-prev').disabled = idx <= 0;
      document.getElementById('btn-room-next').disabled = idx >= cd.ROOMS.length - 1;

      layer.innerHTML = room.hotspots
        .map((hs) => {
          if (hs.type === 'clue') {
            const clue = cd.CLUES[hs.id];
            if (!clue) return '';
            const found = state.foundClues.includes(hs.id);
            return `
              <button type="button"
                class="hotspot hotspot-clue ${found ? 'found' : ''}"
                style="left:${hs.x}%;top:${hs.y}%;"
                data-clue-id="${hs.id}"
                aria-label="Check ${hs.label}">
                ${global.GameIcons.getIcon(clue.icon)}
                <span class="hotspot-label">🔍 ${hs.label}</span>
              </button>`;
          }
          const solved = state.solvedPuzzles.includes(hs.id);
          return `
            <button type="button"
              class="hotspot hotspot-puzzle ${solved ? 'solved' : ''}"
              style="left:${hs.x}%;top:${hs.y}%;"
              data-puzzle-id="${hs.id}"
              aria-label="${hs.label}">
              ${solved ? '<span style="color:#8af2ca;font-size:1.35rem;font-weight:700;">✓</span>' : global.GameIcons.getIcon('lock_glyph')}
              <span class="hotspot-label">${solved ? '✓ ' : '🧩 '}${hs.label}</span>
            </button>`;
        })
        .join('');

      layer.querySelectorAll('[data-clue-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const cid = btn.dataset.clueId;
          const isNew = global.GameState.addClue(cid);
          if (isNew) {
            global.NoirAudio.playClueFound();
            btn.classList.add('found');
            global.GameUI.openInspectModal(cid, true);
            global.GameUI.renderHud();
            const newFound = room.clueIds.filter((id) => state.foundClues.includes(id)).length;
            clueChip.textContent = `Clues ${newFound}/${room.clueIds.length}`;
            clueChip.classList.toggle('complete', newFound === room.clueIds.length);
          }
        });
      });

      layer.querySelectorAll('[data-puzzle-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          global.NoirAudio.playClick();
          global.GamePuzzles.openPuzzle(btn.dataset.puzzleId);
        });
      });

      stage.classList.toggle('inspect-mode', !!state.inspectMode);
      document.getElementById('btn-inspect-mode').classList.toggle('active-glow', !!state.inspectMode);
    };

    if (animate) {
      stage.classList.add('transitioning');
      setTimeout(() => {
        applyContent();
        stage.classList.remove('transitioning');
      }, 160);
    } else {
      applyContent();
    }
  }

  /* ---------------- Atmospheric Rain & Dust Motes ---------------- */
  function initCanvasFx() {
    const canvas = document.getElementById('fx-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const rainDrops = Array.from({ length: 70 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      len: 12 + Math.random() * 18,
      speed: 7 + Math.random() * 7,
      alpha: 0.08 + Math.random() * 0.14,
    }));

    const dustMotes = Array.from({ length: 30 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.8 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.15 - Math.random() * 0.25,
      alpha: 0.18 + Math.random() * 0.36,
    }));

    function tick() {
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(175, 206, 255, 0.22)';
      ctx.lineWidth = 1;
      for (const d of rainDrops) {
        ctx.globalAlpha = d.alpha;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 4, d.y + d.len);
        ctx.stroke();
        d.x -= 1.5;
        d.y += d.speed;
        if (d.y > h) {
          d.y = -20;
          d.x = Math.random() * (w + 120);
        }
      }
      ctx.fillStyle = '#f5d88c';
      for (const m of dustMotes) {
        ctx.globalAlpha = m.alpha;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -10) m.y = h + 10;
        if (m.x < -10) m.x = w + 10;
        if (m.x > w + 10) m.x = -10;
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------------- Event Binding ---------------- */
  function bindEvents() {
    document.getElementById('btn-start').addEventListener('click', () => {
      const nextNum = global.GameState.getNextPlayableCaseNumber();
      startCase(nextNum, null, false);
    });
    document.getElementById('btn-continue').addEventListener('click', continueGame);
    document.getElementById('btn-archive').addEventListener('click', () => {
      global.NoirAudio.unlock();
      global.GameUI.openArchiveModal('history');
    });
    document.getElementById('btn-open-archive-hud').addEventListener('click', () => {
      global.NoirAudio.unlock();
      global.GameUI.openArchiveModal('history');
    });
    document.getElementById('btn-instructions').addEventListener('click', () => {
      global.NoirAudio.unlock();
      global.GameUI.openModal('instructions-modal');
    });
    document.getElementById('btn-about').addEventListener('click', () => {
      global.NoirAudio.unlock();
      global.GameUI.openModal('about-modal');
    });

    document.querySelectorAll('.js-toggle-music').forEach((btn) => {
      btn.addEventListener('click', () => {
        global.NoirAudio.toggleMusic();
        global.GameUI.updateAudioButtons();
      });
    });
    document.querySelectorAll('.js-toggle-sfx').forEach((btn) => {
      btn.addEventListener('click', () => {
        global.NoirAudio.toggleSfx();
        global.GameUI.updateAudioButtons();
      });
    });

    document.getElementById('btn-home').addEventListener('click', () => {
      global.NoirAudio.playClick();
      global.GameState.save();
      switchScreen('menu-screen');
    });
    document.getElementById('btn-inspect-mode').addEventListener('click', () => {
      const state = global.GameState.get();
      if (!state) return;
      state.inspectMode = !state.inspectMode;
      global.NoirAudio.playClick();
      document.getElementById('room-stage').classList.toggle('inspect-mode', state.inspectMode);
      document.getElementById('btn-inspect-mode').classList.toggle('active-glow', state.inspectMode);
      global.GameUI.toast(
        state.inspectMode ? 'Lens ON — clues and locks are glowing.' : 'Lens OFF.',
        'info'
      );
    });
    document.getElementById('btn-open-notebook').addEventListener('click', () => {
      global.NoirAudio.unlock();
      global.GameUI.openNotebook('story');
    });
    document.getElementById('btn-open-suspects').addEventListener('click', () => {
      global.NoirAudio.unlock();
      global.GameUI.openSuspectsModal(null);
    });
    document.getElementById('btn-open-accuse').addEventListener('click', () => {
      global.NoirAudio.unlock();
      global.GameUI.openAccusationModal();
    });

    document.getElementById('btn-room-prev').addEventListener('click', () => stepRoom(-1));
    document.getElementById('btn-room-next').addEventListener('click', () => stepRoom(1));

    document.querySelectorAll('#notebook-tabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        global.NoirAudio.playPageTurn();
        global.GameUI.setNotebookTab(btn.dataset.tab);
      });
    });

    document.querySelectorAll('#archive-tabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        global.NoirAudio.playPageTurn();
        global.GameUI.setArchiveTab(btn.dataset.archiveTab);
      });
    });

    document.getElementById('btn-reset-career').addEventListener('click', () => {
      if (!confirm('Reset all solved cases, score, and badges? This cannot be undone.')) return;
      global.GameState.resetAllCareer();
      global.GameUI.closeAllModals();
      switchScreen('menu-screen');
      global.GameUI.toast('All progress reset to Case 001.', 'info');
    });

    document.getElementById('btn-submit-accuse').addEventListener('click', () => {
      global.GameUI.submitAccusation();
    });

    // End screen actions
    document.getElementById('btn-end-next').addEventListener('click', startNextCase);
    document.getElementById('btn-end-replay').addEventListener('click', replayCurrentCase);
    document.getElementById('btn-end-archive').addEventListener('click', () => {
      global.GameUI.openArchiveModal('history');
    });
    document.getElementById('btn-end-menu').addEventListener('click', () => {
      global.NoirAudio.playClick();
      switchScreen('menu-screen');
    });
    document.getElementById('btn-end-retry').addEventListener('click', () => {
      const state = global.GameState.get();
      state.sealsRemaining = 3;
      state.gameStatus = 'playing';
      global.GameUI.resetAccusationDraft();
      global.GameState.save();
      switchScreen('game-screen');
      renderCurrentRoom(false);
      global.GameUI.renderHud();
      global.GameUI.openAccusationModal();
    });

    document.querySelectorAll('[data-close]').forEach((btn) => {
      btn.addEventListener('click', () => {
        global.NoirAudio.playClick();
        global.GameUI.closeModal(btn.dataset.close);
      });
    });
    document.querySelectorAll('.modal-overlay').forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          global.NoirAudio.playClick();
          global.GameUI.closeModal(overlay.id);
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') global.GameUI.closeAllModals();
      if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (!document.getElementById('game-screen').classList.contains('active')) return;
      if (e.key.toLowerCase() === 'n') global.GameUI.openNotebook('story');
      if (e.key.toLowerCase() === 's') global.GameUI.openSuspectsModal(null);
      if (e.key.toLowerCase() === 'h') document.getElementById('btn-inspect-mode').click();
      if (e.key === 'ArrowLeft') stepRoom(-1);
      if (e.key === 'ArrowRight') stepRoom(1);
    });
  }

  function init() {
    initCanvasFx();
    bindEvents();
    global.GameUI.updateAudioButtons();
    updateMenuContinueState();
  }

  window.addEventListener('DOMContentLoaded', init);

  global.GameMain = {
    switchScreen,
    startCase,
    startNextCase,
    replayCurrentCase,
    continueGame,
    goToRoom,
    renderCurrentRoom,
  };
})(window);
