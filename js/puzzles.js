/* ==========================================================================
   THE LAST CLUE — Interactive Puzzle Engine (All 11 Modes)
   Supports:
   - text (riddle, secret message decoding / Caesar cipher)
   - bookshelf (Roman-order book spine password)
   - dial (number / crime time / math safe locks)
   - logic (suspect location / logic matching grid)
   - evidence_match (clue-to-fact matching)
   - memory (flash sequence recall challenge)
   - timeline (reorder events earliest -> latest)
   - contradiction (spot the suspect statement that lies)
   - hidden_search (find the matching crime item in a tray)
   - interrogation_check (pick the clue-backed question)
   ========================================================================== */

(function (global) {
  'use strict';

  function openPuzzle(puzzleId) {
    const puzzle = global.GameData.PUZZLES[puzzleId];
    if (!puzzle) return;
    const state = global.GameState.get();
    const isSolved = state.solvedPuzzles.includes(puzzleId);
    const body = document.getElementById('puzzle-body');
    const footer = document.getElementById('puzzle-footer');

    document.getElementById('puzzle-eyebrow').textContent = `${puzzle.category}${isSolved ? ' • SOLVED' : ''}`;
    document.getElementById('puzzle-title').textContent = puzzle.title;

    // Local runtime state for interactive puzzles
    const currentDials = puzzle.type === 'dial' ? (isSolved ? [...puzzle.answer] : [...puzzle.initial]) : [];
    let selectedChoice = isSolved ? puzzle.answer : null;
    let memoryInput = isSolved && puzzle.sequence ? [...puzzle.sequence] : [];
    let memoryShowing = false;
    let timelineOrder =
      puzzle.type === 'timeline'
        ? isSolved
          ? [...puzzle.correctOrder]
          : puzzle.events.map((e) => e.id)
        : [];

    const hintCost = typeof puzzle.hintCost === 'number' ? puzzle.hintCost : 20;

    // Base prompt
    let html = `<div class="puzzle-prompt">${puzzle.prompt}</div>`;

    // Bookshelf spines
    if (puzzle.type === 'bookshelf' && puzzle.spines) {
      html += `<div class="spine-grid">`;
      puzzle.spines.forEach((sp) => {
        html += `
          <div class="book-spine" title="${sp.title}">
            <span style="color:#a9925c;font-size:0.7rem;">${sp.roman}</span>
            <span class="initial">${sp.letter}</span>
            <span style="font-size:0.62rem;color:#c9bfa8;line-height:1.15;display:block;">${sp.title}</span>
          </div>`;
      });
      html += `</div>`;
    }

    // Clue strip
    if (puzzle.clues && puzzle.clues.length) {
      html += `<div class="puzzle-clue-strip">`;
      puzzle.clues.forEach((c) => {
        html += `<div class="clue-line">${c}</div>`;
      });
      html += `</div>`;
    }

    // Mode-specific renderer
    if (puzzle.type === 'text' || puzzle.type === 'bookshelf') {
      const val = isSolved ? puzzle.acceptedAnswers[0].toUpperCase() : '';
      html += `
        <div class="puzzle-input-row">
          <input type="text" id="puzzle-text-input" class="puzzle-input"
            placeholder="${puzzle.placeholder || 'Enter answer'}"
            value="${val}" ${isSolved ? 'disabled' : ''} autocomplete="off" />
        </div>`;
    } else if (puzzle.type === 'dial') {
      html += `<div class="dial-row" id="puzzle-dial-row">`;
      puzzle.dialLabels.forEach((lbl, idx) => {
        html += `
          <div class="dial-unit">
            <label>${lbl}</label>
            <div class="dial-ctrl">
              <button type="button" class="dial-arrow" data-dial-idx="${idx}" data-delta="1" ${isSolved ? 'disabled' : ''} aria-label="Increase ${lbl}">▲</button>
              <span class="dial-num" id="dial-val-${idx}">${currentDials[idx]}</span>
              <button type="button" class="dial-arrow" data-dial-idx="${idx}" data-delta="-1" ${isSolved ? 'disabled' : ''} aria-label="Decrease ${lbl}">▼</button>
            </div>
          </div>`;
      });
      html += `</div>`;
    } else if (puzzle.type === 'logic' || puzzle.type === 'evidence_match') {
      html += `<div class="logic-rows" id="puzzle-logic-rows">`;
      puzzle.rows.forEach((row) => {
        const opts = (puzzle.perRowOptions && puzzle.perRowOptions[row.key]) || puzzle.options;
        const solvedVal = puzzle.answer[row.key];
        html += `
          <div class="logic-row">
            <label for="logic-${row.key}">${row.label}</label>
            <select id="logic-${row.key}" class="logic-select" ${isSolved ? 'disabled' : ''}>
              <option value="">— Select —</option>
              ${opts
                .map(
                  (o) =>
                    `<option value="${o}" ${isSolved && solvedVal === o ? 'selected' : ''}>${o}</option>`
                )
                .join('')}
            </select>
          </div>`;
      });
      html += `</div>`;
    } else if (puzzle.type === 'contradiction') {
      html += `<div class="statement-list" id="puzzle-statements">`;
      puzzle.statements.forEach((st) => {
        html += `
          <button type="button" class="statement-card ${selectedChoice === st.id ? 'selected' : ''}" data-pick="${st.id}" ${isSolved ? 'disabled' : ''}>
            <div class="st-name">${st.name}</div>
            <div class="st-text">${st.text}</div>
          </button>`;
      });
      html += `</div>`;
    } else if (puzzle.type === 'interrogation_check') {
      html += `<div class="statement-list" id="puzzle-questions">`;
      puzzle.questions.forEach((q) => {
        html += `
          <button type="button" class="statement-card ${selectedChoice === q.id ? 'selected' : ''}" data-pick="${q.id}" ${isSolved ? 'disabled' : ''}>
            <div class="st-text">${q.label}</div>
          </button>`;
      });
      html += `</div>`;
    } else if (puzzle.type === 'hidden_search') {
      html += `<div class="search-tray" id="puzzle-search-tray">`;
      puzzle.grid.forEach((item) => {
        html += `
          <button type="button" class="tray-item ${selectedChoice === item.id ? 'selected' : ''}" data-pick="${item.id}" ${isSolved ? 'disabled' : ''}>
            <div class="tray-icon">${global.GameIcons.getIcon(item.icon)}</div>
            <span>${item.label}</span>
          </button>`;
      });
      html += `</div>`;
    } else if (puzzle.type === 'timeline') {
      html += `<div class="timeline-sort-list" id="puzzle-timeline-list"></div>`;
    } else if (puzzle.type === 'memory') {
      html += `
        <div class="memory-panel">
          <div class="memory-preview" id="memory-preview"></div>
          <div class="memory-controls">
            <button type="button" class="btn-outline" id="btn-memory-show" ${isSolved ? 'disabled' : ''}>👁 Show Sequence</button>
            <button type="button" class="btn-outline" id="btn-memory-clear" ${isSolved ? 'disabled' : ''}>↺ Clear Picks</button>
          </div>
          <div class="memory-status" id="memory-status">Your picks: 0 / ${puzzle.sequence.length}</div>
          <div class="memory-grid" id="memory-grid">
            ${puzzle.choices
              .map(
                (c) => `
              <button type="button" class="memory-btn" data-mem-id="${c.id}" ${isSolved ? 'disabled' : ''}>
                <div class="tray-icon">${global.GameIcons.getIcon(c.id)}</div>
                <span>${c.label}</span>
              </button>`
              )
              .join('')}
          </div>
        </div>`;
    }

    const hintsCount = state.hintsUsedByPuzzle[puzzleId] || 0;
    html += `<div id="puzzle-feedback-area">${
      isSolved ? `<div class="puzzle-feedback success">✓ Solved! ${puzzle.rewardText}</div>` : ''
    }</div>`;
    html += `<div id="puzzle-hints-area">${renderHintsHtml(puzzle, hintsCount)}</div>`;

    body.innerHTML = html;

    // Bind dial arrows
    if (puzzle.type === 'dial' && !isSolved) {
      body.querySelectorAll('.dial-arrow').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.dialIdx);
          const delta = Number(btn.dataset.delta);
          currentDials[idx] = (currentDials[idx] + delta + 10) % 10;
          document.getElementById(`dial-val-${idx}`).textContent = currentDials[idx];
          global.NoirAudio.playClick();
        });
      });
    }

    // Bind single-pick cards (contradiction, hidden_search, interrogation_check)
    if (['contradiction', 'hidden_search', 'interrogation_check'].includes(puzzle.type) && !isSolved) {
      body.querySelectorAll('[data-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedChoice = btn.dataset.pick;
          body.querySelectorAll('[data-pick]').forEach((x) => x.classList.toggle('selected', x.dataset.pick === selectedChoice));
          global.NoirAudio.playClick();
        });
      });
    }

    // Render & bind timeline sorter
    function renderTimelineList() {
      const box = document.getElementById('puzzle-timeline-list');
      if (!box) return;
      const byId = Object.fromEntries(puzzle.events.map((e) => [e.id, e]));
      box.innerHTML = timelineOrder
        .map((eid, idx) => {
          const ev = byId[eid];
          return `
            <div class="timeline-sort-row">
              <div class="tl-badge">${idx + 1}</div>
              <div class="tl-text">${ev.text}${isSolved ? ` <span class="tl-time-tag">(${ev.time})</span>` : ''}</div>
              <div class="tl-btns">
                <button type="button" class="tl-move" data-tl-idx="${idx}" data-dir="-1" ${isSolved || idx === 0 ? 'disabled' : ''} aria-label="Move up">▲</button>
                <button type="button" class="tl-move" data-tl-idx="${idx}" data-dir="1" ${isSolved || idx === timelineOrder.length - 1 ? 'disabled' : ''} aria-label="Move down">▼</button>
              </div>
            </div>`;
        })
        .join('');
      if (!isSolved) {
        box.querySelectorAll('.tl-move').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.tlIdx);
            const dir = Number(btn.dataset.dir);
            const swap = idx + dir;
            if (swap < 0 || swap >= timelineOrder.length) return;
            [timelineOrder[idx], timelineOrder[swap]] = [timelineOrder[swap], timelineOrder[idx]];
            global.NoirAudio.playClick();
            renderTimelineList();
          });
        });
      }
    }
    if (puzzle.type === 'timeline') renderTimelineList();

    // Render & bind memory challenge
    function renderMemorySlots(showTarget = false) {
      const preview = document.getElementById('memory-preview');
      const status = document.getElementById('memory-status');
      if (!preview) return;
      const labelMap = Object.fromEntries(puzzle.choices.map((c) => [c.id, c.label]));
      const arr = showTarget ? puzzle.sequence : memoryInput;
      preview.innerHTML = puzzle.sequence
        .map((_, idx) => {
          const id = arr[idx];
          if (id) {
            return `<div class="memory-slot filled">${global.GameIcons.getIcon(id)}<span>${labelMap[id] || ''}</span></div>`;
          }
          return `<div class="memory-slot empty">${idx + 1}</div>`;
        })
        .join('');
      if (status) {
        status.textContent = showTarget
          ? 'Watch closely! Icons hide in a moment...'
          : `Your picks: ${memoryInput.length} / ${puzzle.sequence.length}`;
      }
    }

    function flashMemorySequence() {
      if (memoryShowing || isSolved) return;
      memoryShowing = true;
      renderMemorySlots(true);
      setTimeout(() => {
        memoryShowing = false;
        renderMemorySlots(false);
      }, 2400 + puzzle.sequence.length * 450);
    }

    if (puzzle.type === 'memory') {
      renderMemorySlots(isSolved);
      if (!isSolved) {
        setTimeout(flashMemorySequence, 250);
        document.getElementById('btn-memory-show')?.addEventListener('click', () => {
          global.NoirAudio.playClick();
          flashMemorySequence();
        });
        document.getElementById('btn-memory-clear')?.addEventListener('click', () => {
          memoryInput = [];
          renderMemorySlots(false);
          global.NoirAudio.playClick();
        });
        body.querySelectorAll('.memory-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (memoryShowing) return;
            if (memoryInput.length >= puzzle.sequence.length) return;
            memoryInput.push(btn.dataset.memId);
            renderMemorySlots(false);
            global.NoirAudio.playClick();
          });
        });
      }
    }

    // Footer buttons
    const totalHints = puzzle.hints.length;
    const costLabel = hintCost > 0 ? `−${hintCost} pts` : 'Free';
    footer.innerHTML = `
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <button type="button" class="btn-outline" id="btn-puzzle-hint" ${
          isSolved || hintsCount >= totalHints ? 'disabled' : ''
        }>
          💡 Hint (${hintsCount}/${totalHints}) ${hintsCount < totalHints ? costLabel : ''}
        </button>
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <button type="button" class="btn-outline" data-close-modal="puzzle-modal">Close</button>
        ${isSolved ? '' : `<button type="button" class="btn-gold" id="btn-puzzle-submit">Unlock / Verify</button>`}
      </div>`;

    footer.querySelector('[data-close-modal="puzzle-modal"]').addEventListener('click', () => {
      global.GameUI.closeModal('puzzle-modal');
    });

    const hintBtn = document.getElementById('btn-puzzle-hint');
    if (hintBtn && !isSolved) {
      hintBtn.addEventListener('click', () => {
        const res = global.GameState.useHint(puzzleId);
        if (!res) return;
        global.NoirAudio.playPageTurn();
        const usedNow = global.GameState.get().hintsUsedByPuzzle[puzzleId];
        document.getElementById('puzzle-hints-area').innerHTML = renderHintsHtml(puzzle, usedNow);
        hintBtn.textContent = `💡 Hint (${usedNow}/${totalHints}) ${usedNow < totalHints ? costLabel : ''}`;
        if (usedNow >= totalHints) hintBtn.disabled = true;
        global.GameUI.renderHud();
        global.GameUI.toast(res.cost > 0 ? `Hint shown (−${res.cost} pts)` : 'Free hint shown!', 'info');
      });
    }

    const submitHandler = () => {
      if (isSolved) return;
      const attempt = global.GameState.recordPuzzleAttempt(puzzleId);
      const valid = validatePuzzle(puzzle, { currentDials, selectedChoice, memoryInput, timelineOrder });
      const fb = document.getElementById('puzzle-feedback-area');
      const modalBox = document.querySelector('#puzzle-modal .modal-box');

      if (!valid.ok) {
        global.NoirAudio.playError();
        if (attempt > 1 && hintCost > 0) global.GameState.addScore(-10);
        global.GameUI.renderHud();
        fb.innerHTML = `<div class="puzzle-feedback error">✕ ${valid.message}${
          attempt > 1 && hintCost > 0 ? ' (−10 pts)' : ''
        }</div>`;
        modalBox.classList.remove('shake');
        void modalBox.offsetWidth;
        modalBox.classList.add('shake');
        return;
      }

      const result = global.GameState.solvePuzzle(puzzleId);
      global.NoirAudio.playUnlock();
      fb.innerHTML = `<div class="puzzle-feedback success">✓ ${puzzle.rewardText}<br><strong>+${
        result.bonus
      } pts${result.firstTry ? ' (First-Try Bonus!)' : ''}</strong></div>`;

      // Disable controls
      body.querySelectorAll('input, select, button').forEach((el) => (el.disabled = true));
      const subBtn = document.getElementById('btn-puzzle-submit');
      if (subBtn) subBtn.remove();
      if (hintBtn) hintBtn.disabled = true;
      document.getElementById('puzzle-eyebrow').textContent = `${puzzle.category} • SOLVED`;

      global.GameUI.toast(
        `Puzzle Solved! +${result.bonus} pts${puzzle.unlockRoom ? ' • New Room Open!' : ''}`,
        'success'
      );
      if (puzzle.unlockFinal) {
        global.NoirAudio.playThunder();
        global.GameUI.triggerLightning();
        global.GameUI.toast('Final Case Board is Ready!', 'success');
      }

      global.GameUI.renderHud();
      global.GameMain.renderCurrentRoom(false);
    };

    const subBtn = document.getElementById('btn-puzzle-submit');
    if (subBtn) subBtn.addEventListener('click', submitHandler);

    const textInput = document.getElementById('puzzle-text-input');
    if (textInput && !isSolved) {
      setTimeout(() => textInput.focus(), 140);
      textInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') submitHandler();
      });
    }

    global.GameUI.openModal('puzzle-modal');
  }

  function renderHintsHtml(puzzle, count) {
    if (!count || count <= 0) return '';
    let html = `<div class="hint-box"><strong>Helpful Hints:</strong>`;
    for (let i = 0; i < Math.min(count, puzzle.hints.length); i++) {
      html += `<div class="hint-item">• Hint ${i + 1}: ${puzzle.hints[i]}</div>`;
    }
    html += `</div>`;
    return html;
  }

  function validatePuzzle(puzzle, ctx) {
    const { currentDials = [], selectedChoice = null, memoryInput = [], timelineOrder = [] } = ctx;

    if (puzzle.type === 'text' || puzzle.type === 'bookshelf') {
      const el = document.getElementById('puzzle-text-input');
      const raw = (el ? el.value : '').trim().toLowerCase();
      if (!raw) return { ok: false, message: 'Type an answer first.' };
      const cleaned = raw.replace(/[^a-z0-9]/g, '');
      const matched = puzzle.acceptedAnswers.some((ans) => cleaned === ans.toLowerCase().replace(/[^a-z0-9]/g, ''));
      return matched
        ? { ok: true }
        : { ok: false, message: 'Not quite right. Check the clue or try a hint.' };
    }

    if (puzzle.type === 'dial') {
      const match = puzzle.answer.every((val, i) => currentDials[i] === val);
      return match
        ? { ok: true }
        : { ok: false, message: 'That number code did not open the lock. Try again.' };
    }

    if (puzzle.type === 'logic' || puzzle.type === 'evidence_match') {
      let missing = false;
      let wrong = 0;
      puzzle.rows.forEach((row) => {
        const el = document.getElementById(`logic-${row.key}`);
        const val = el ? el.value : '';
        if (!val) missing = true;
        else if (val !== puzzle.answer[row.key]) wrong += 1;
      });
      if (missing) return { ok: false, message: 'Pick an option for every row first.' };
      if (wrong > 0) {
        return {
          ok: false,
          message: `${wrong} match${wrong === 1 ? ' is' : 'es are'} wrong. Check the clues again.`,
        };
      }
      return { ok: true };
    }

    if (['contradiction', 'hidden_search', 'interrogation_check'].includes(puzzle.type)) {
      if (!selectedChoice) return { ok: false, message: 'Tap one option before checking.' };
      return selectedChoice === puzzle.answer
        ? { ok: true }
        : { ok: false, message: 'That choice does not match the clues. Try again.' };
    }

    if (puzzle.type === 'timeline') {
      if (timelineOrder.length !== puzzle.correctOrder.length) return { ok: false, message: 'Timeline incomplete.' };
      const ok = puzzle.correctOrder.every((id, i) => timelineOrder[i] === id);
      return ok
        ? { ok: true }
        : { ok: false, message: 'The order is not right yet. Use the ▲ ▼ buttons to arrange earliest to latest.' };
    }

    if (puzzle.type === 'memory') {
      if (memoryInput.length < puzzle.sequence.length) {
        return { ok: false, message: `Pick all ${puzzle.sequence.length} icons first.` };
      }
      const ok = puzzle.sequence.every((id, i) => memoryInput[i] === id);
      return ok
        ? { ok: true }
        : { ok: false, message: 'Wrong order! Tap "Show Sequence" to peek again.' };
    }

    return { ok: false, message: 'Unknown puzzle type.' };
  }

  global.GamePuzzles = { openPuzzle, validatePuzzle };
})(window);
