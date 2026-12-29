/* ==========================================================================
   THE LAST CLUE: Murder at Midnight
   Custom SVG Artwork Library — 15 Clues, Keys, Puzzle Props & UI Emblems
   ========================================================================== */

(function (global) {
  'use strict';

  const ICONS = {
    ruby_hairpin: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldPin" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f7df94"/>
            <stop offset="50%" stop-color="#c99b3b"/>
            <stop offset="100%" stop-color="#7c5618"/>
          </linearGradient>
          <radialGradient id="rubyGem" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#ff6b81"/>
            <stop offset="55%" stop-color="#b31237"/>
            <stop offset="100%" stop-color="#4d0618"/>
          </radialGradient>
        </defs>
        <path d="M18 66 L52 24 M23 70 L57 28" stroke="url(#goldPin)" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M47 19 C53 10 67 12 65 25 C63 32 54 34 48 29 Z" fill="url(#goldPin)" stroke="#5c3d0c" stroke-width="1.2"/>
        <polygon points="57,14 64,21 57,30 49,22" fill="url(#rubyGem)" stroke="#ffcbd3" stroke-width="1"/>
        <path d="M55 18 L59 20 L56 23 Z" fill="#ffd9df" opacity="0.75"/>
      </svg>`,

    muddy_boot: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="42" cy="40" rx="28" ry="22" fill="#1b1410" opacity="0.5"/>
        <path d="M22 46 C18 33 27 21 38 19 C49 17 55 26 52 37 C50 44 43 47 36 48 C29 49 24 51 22 46 Z" fill="#5e432c" stroke="#2d1e12" stroke-width="2"/>
        <path d="M29 27 L45 27 M26 33 L48 33 M27 39 L45 39" stroke="#3c2817" stroke-width="1.6" stroke-dasharray="4 2"/>
        <!-- Notched heel -->
        <path d="M25 54 L42 52 L44 65 L35 67 L33 61 L27 66 L24 62 Z" fill="#5e432c" stroke="#2d1e12" stroke-width="2"/>
        <circle cx="33" cy="61" r="2.2" fill="#d9a441"/>
        <path d="M55 56 C61 54 64 59 59 63 C54 66 50 58 55 56 Z" fill="#4a3420" opacity="0.8"/>
      </svg>`,

    gatehouse_receipt: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <g transform="rotate(-8 40 40)">
          <rect x="16" y="12" width="48" height="56" rx="2" fill="#e8dcc0" stroke="#7d6438" stroke-width="2"/>
          <path d="M24 22 H56 M24 30 H49 M24 38 H54" stroke="#5a4932" stroke-width="2.4" stroke-linecap="round"/>
          <rect x="24" y="45" width="32" height="14" rx="2" fill="none" stroke="#9e2a2b" stroke-width="2" transform="rotate(-6 40 52)"/>
          <text x="40" y="55" text-anchor="middle" font-size="9" font-weight="bold" fill="#9e2a2b" font-family="Georgia,serif">11:46</text>
        </g>
      </svg>`,

    torn_ledger: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 14 H58 L62 24 L57 36 L64 49 L56 66 H16 Z" fill="#dfd1b2" stroke="#6c532d" stroke-width="2"/>
        <path d="M24 25 H52 M24 33 H48 M24 41 H51 M24 49 H44" stroke="#3b2f21" stroke-width="1.8"/>
        <line x1="24" y1="56" x2="50" y2="56" stroke="#8f1d2c" stroke-width="3"/>
        <circle cx="52" cy="56" r="4" fill="#8f1d2c" opacity="0.45"/>
        <text x="24" y="21" font-size="7" font-weight="bold" fill="#5e431c" font-family="Georgia,serif">LEDGER</text>
      </svg>`,

    burnt_letter: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 20 H59 L63 32 L54 44 L61 55 L48 64 L32 58 L20 65 L14 50 Z" fill="#d9cbb0" stroke="#2c1f12" stroke-width="2"/>
        <path d="M48 64 L54 44 L63 32 L57 26 L46 42 L38 60 Z" fill="#231911" opacity="0.88"/>
        <path d="M46 43 C49 41 51 44 48 47" stroke="#f0932b" stroke-width="1.8" fill="none"/>
        <path d="M22 30 H44 M22 37 H40 M22 44 H37" stroke="#1e6b52" stroke-width="2.1" stroke-linecap="round"/>
        <circle cx="24" cy="54" r="5" fill="#1e6b52" opacity="0.7"/>
      </svg>`,

    cuff_button: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="24" fill="#232c3b" stroke="#cfd8e3" stroke-width="3"/>
        <circle cx="40" cy="40" r="19" fill="none" stroke="#9aa8bc" stroke-width="1.4" stroke-dasharray="3 2"/>
        <!-- Silver stag antlers -->
        <path d="M40 52 V38 M40 42 L32 34 M32 34 L27 27 M32 34 L34 25 M40 42 L48 34 M48 34 L53 27 M48 34 L46 25" stroke="#e2eaf5" stroke-width="2.4" stroke-linecap="round" fill="none"/>
        <circle cx="33" cy="27" r="2" fill="#e2eaf5"/>
        <circle cx="47" cy="27" r="2" fill="#e2eaf5"/>
      </svg>`,

    brandy_glass: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M26 20 H54 C59 34 55 50 40 52 C25 50 21 34 26 20 Z" fill="rgba(180,210,240,0.22)" stroke="#c7d8ea" stroke-width="2"/>
        <path d="M25 36 C32 33 48 39 55 35 C54 45 48 50 40 51 C32 50 26 45 25 36 Z" fill="#9e5a1d" opacity="0.88"/>
        <path d="M28 38 C35 35 45 41 52 38" stroke="#c36be8" stroke-width="2" opacity="0.7" fill="none"/>
        <rect x="37" y="52" width="6" height="14" fill="#c7d8ea" opacity="0.8"/>
        <ellipse cx="40" cy="67" rx="14" ry="4" fill="rgba(199,216,234,0.6)" stroke="#dce8f5" stroke-width="1.2"/>
        <path d="M30 24 C29 30 29 36 31 41" stroke="#fff" stroke-width="1.5" opacity="0.55" fill="none"/>
      </svg>`,

    key_log: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="52" height="52" rx="4" fill="#3a291a" stroke="#c99b3b" stroke-width="2.5"/>
        <rect x="20" y="19" width="40" height="42" fill="#e5d7b8"/>
        <path d="M25 28 H54 M25 35 H54 M25 42 H44 M25 49 H54" stroke="#4f3e2b" stroke-width="1.8"/>
        <rect x="44" y="38" width="13" height="8" rx="1" fill="#8f1d2c"/>
        <text x="50.5" y="44.5" text-anchor="middle" font-size="6.5" font-weight="bold" fill="#fff" font-family="Georgia,serif">#04</text>
      </svg>`,

    handkerchief: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 32 C22 18 44 12 62 24 C66 44 58 64 42 66 C26 62 12 52 16 32 Z" fill="#ece5d5" stroke="#a6977b" stroke-width="2"/>
        <path d="M22 36 C34 28 48 34 56 46" stroke="#cfc3ab" stroke-width="1.5" fill="none"/>
        <circle cx="48" cy="29" r="9" fill="#5e2a7e" opacity="0.55"/>
        <circle cx="54" cy="34" r="5" fill="#461d61" opacity="0.6"/>
        <text x="31" y="54" font-size="13" font-style="italic" font-weight="bold" fill="#8e6c24" font-family="Georgia,serif">A.M.</text>
      </svg>`,

    aconite_vial: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="33" y="12" width="14" height="10" rx="2" fill="#8d6239" stroke="#4a3018" stroke-width="1.5"/>
        <path d="M31 22 H49 L52 30 V60 C52 65 47 68 40 68 C33 68 28 65 28 60 V30 Z" fill="rgba(160,195,235,0.22)" stroke="#d3e3f5" stroke-width="2"/>
        <path d="M29 44 C35 41 45 47 51 43 V59 C51 64 46 66 40 66 C34 66 29 64 29 59 Z" fill="#7c2ae8" opacity="0.86"/>
        <rect x="30" y="34" width="20" height="14" fill="#e8dcc0" stroke="#7d6438" stroke-width="1"/>
        <text x="40" y="43.5" text-anchor="middle" font-size="6.4" font-weight="bold" fill="#2c1d0d" font-family="Georgia,serif">RX407</text>
        <path d="M33 27 V57" stroke="#fff" stroke-width="1.4" opacity="0.45"/>
      </svg>`,

    mud_sample: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="20" width="40" height="44" rx="5" fill="rgba(195,215,235,0.2)" stroke="#c7d8ea" stroke-width="2"/>
        <rect x="28" y="12" width="24" height="8" rx="2" fill="#c99b3b" stroke="#6f4f16" stroke-width="1.5"/>
        <path d="M23 43 C31 37 47 45 57 39 V58 C57 61 54 62 40 62 C26 62 23 61 23 58 Z" fill="#5b3d24"/>
        <circle cx="34" cy="52" r="2.2" fill="#8b623b"/>
        <circle cx="46" cy="49" r="3" fill="#3a2514"/>
        <path d="M32 31 L48 31 M40 25 L40 37" stroke="#70d69a" stroke-width="1.8" opacity="0.8"/>
      </svg>`,

    trellis_latch: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="15" y="34" width="22" height="14" rx="2" fill="#4f5d6e" stroke="#1e2733" stroke-width="2"/>
        <path d="M37 40 L51 35 L48 44 L66 36" stroke="#c99b3b" stroke-width="4" stroke-linecap="round" fill="none"/>
        <circle cx="26" cy="41" r="3" fill="#c99b3b"/>
        <path d="M52 24 L47 32 M59 27 L52 34 M61 48 L53 45" stroke="#ff7675" stroke-width="2" stroke-linecap="round"/>
      </svg>`,

    pocket_watch: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M33 14 C33 8 47 8 47 14" stroke="#e5c063" stroke-width="3" fill="none"/>
        <rect x="36" y="13" width="8" height="7" rx="1" fill="#c99b3b"/>
        <circle cx="40" cy="44" r="25" fill="#d9b252" stroke="#6f4f16" stroke-width="2.5"/>
        <circle cx="40" cy="44" r="20" fill="#f2ead3" stroke="#7d5c1e" stroke-width="1.5"/>
        <!-- Hands stopped at 11:47 -->
        <line x1="40" y1="44" x2="36" y2="30" stroke="#1a1a2e" stroke-width="2.8" stroke-linecap="round"/>
        <line x1="40" y1="44" x2="27" y2="49" stroke="#1a1a2e" stroke-width="2" stroke-linecap="round"/>
        <circle cx="40" cy="44" r="2.5" fill="#9e2a2b"/>
        <!-- Cracks -->
        <path d="M26 30 L40 44 L55 34 M40 44 L44 61" stroke="#3c4c63" stroke-width="1.3" opacity="0.7" fill="none"/>
      </svg>`,

    blackmail_letter: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="13" y="19" width="54" height="42" rx="2" fill="#e6d7b9" stroke="#75592b" stroke-width="2"/>
        <path d="M13 21 L40 43 L67 21" stroke="#9e804c" stroke-width="1.8" fill="none"/>
        <circle cx="40" cy="43" r="9" fill="#9b1b30" stroke="#590d1a" stroke-width="1.6"/>
        <text x="40" y="46.5" text-anchor="middle" font-size="8" font-weight="bold" fill="#f2c97d" font-family="Georgia,serif">B</text>
        <path d="M20 53 H60" stroke="#5e4930" stroke-width="1.5" stroke-dasharray="3 2"/>
      </svg>`,

    security_log: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="12" width="48" height="56" rx="3" fill="#182338" stroke="#d4af37" stroke-width="2.5"/>
        <path d="M24 23 H56 M24 32 H48 M24 41 H56 M24 50 H42" stroke="#79c2d0" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="51" cy="50" r="6" fill="none" stroke="#d4af37" stroke-width="2"/>
        <path d="M51 47 V50 L53 52" stroke="#d4af37" stroke-width="1.5" stroke-linecap="round" fill="none"/>
      </svg>`,

    key_dining: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="40" r="12" fill="none" stroke="#e5c063" stroke-width="5"/>
        <circle cx="24" cy="40" r="5" fill="none" stroke="#966e1d" stroke-width="2"/>
        <path d="M36 40 H66 M58 40 V51 M64 40 V48" stroke="#e5c063" stroke-width="5" stroke-linecap="round"/>
      </svg>`,

    key_conservatory: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="40" r="12" fill="none" stroke="#5ed4a5" stroke-width="4.8"/>
        <path d="M36 40 H66 M55 40 V50 M61 40 V52 M66 40 V47" stroke="#5ed4a5" stroke-width="4.5" stroke-linecap="round"/>
      </svg>`,

    key_study: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <polygon points="24,25 36,40 24,55 12,40" fill="none" stroke="#f5d376" stroke-width="4.5"/>
        <path d="M36 40 H68 M54 40 V51 M60 40 V49 M66 40 V53" stroke="#f5d376" stroke-width="5" stroke-linecap="round"/>
        <circle cx="24" cy="40" r="3" fill="#ff7675"/>
      </svg>`,

    midnight_sapphire: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <polygon points="40,12 63,31 53,66 27,66 17,31" fill="#1e40af" stroke="#e5c063" stroke-width="2.5"/>
        <polygon points="40,18 55,33 48,59 32,59 25,33" fill="#3b82f6" opacity="0.7"/>
        <polygon points="40,22 48,34 40,46 32,34" fill="#93c5fd" opacity="0.85"/>
      </svg>`,

    hourglass_note: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 14 H56 M24 66 H56" stroke="#e5c063" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M28 16 C28 33 52 33 52 40 C52 47 28 47 28 64 M52 16 C52 33 28 33 28 40 C28 47 52 47 52 64" stroke="#b9d6f2" stroke-width="2.4" fill="rgba(185,214,242,0.12)"/>
        <path d="M32 21 H48 L40 35 Z" fill="#d9a441" opacity="0.85"/>
        <path d="M30 63 L50 63 L40 50 Z" fill="#d9a441" opacity="0.9"/>
      </svg>`,

    dosage_note: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="14" width="44" height="52" rx="3" fill="#efe3c6" stroke="#7d5d28" stroke-width="2"/>
        <text x="40" y="34" text-anchor="middle" font-size="14" font-weight="bold" fill="#7c2ae8" font-family="Georgia,serif">12</text>
        <text x="40" y="47" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#3a2a19" font-family="Georgia,serif">DROPS</text>
        <line x1="25" y1="53" x2="55" y2="53" stroke="#9e2a2b" stroke-width="2"/>
      </svg>`,

    puzzle_glyph: `
      <svg viewBox="0 0 40 40" class="puzzle-svg" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="16" fill="rgba(212,175,55,0.15)" stroke="#d4af37" stroke-width="2"/>
        <path d="M20 10 L23 17 L30 20 L23 23 L20 30 L17 23 L10 20 L17 17 Z" fill="#f0d07a"/>
      </svg>`,

    lock_glyph: `
      <svg viewBox="0 0 40 40" class="puzzle-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 18 V13 C13 8.5 27 8.5 27 13 V18" fill="none" stroke="#d4af37" stroke-width="3" stroke-linecap="round"/>
        <rect x="9" y="18" width="22" height="16" rx="3" fill="#1b2438" stroke="#d4af37" stroke-width="2.5"/>
        <circle cx="20" cy="25" r="2.6" fill="#f0d07a"/>
        <line x1="20" y1="27" x2="20" y2="30" stroke="#f0d07a" stroke-width="2"/>
      </svg>`,

    diamond_gem: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <polygon points="24,18 56,18 68,34 40,66 12,34" fill="#1d4ed8" stroke="#e0f2fe" stroke-width="2"/>
        <polygon points="24,18 40,34 12,34" fill="#60a5fa" opacity="0.8"/>
        <polygon points="56,18 68,34 40,34" fill="#3b82f6" opacity="0.85"/>
        <polygon points="24,18 56,18 40,34" fill="#93c5fd" opacity="0.9"/>
        <polygon points="12,34 40,34 40,66" fill="#2563eb" opacity="0.8"/>
        <polygon points="68,34 40,34 40,66" fill="#1e3a8a" opacity="0.9"/>
        <circle cx="30" cy="25" r="3" fill="#ffffff" opacity="0.9"/>
      </svg>`,

    painting_frame: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="14" width="56" height="52" rx="3" fill="#7c5618" stroke="#f5d88c" stroke-width="2.5"/>
        <rect x="19" y="21" width="42" height="38" fill="#1e293b"/>
        <circle cx="32" cy="34" r="6" fill="#f5d88c" opacity="0.8"/>
        <path d="M19 52 L34 38 L46 49 L54 42 L61 52 V59 H19 Z" fill="#334155"/>
        <line x1="22" y1="22" x2="58" y2="56" stroke="#c2364a" stroke-width="2.5" stroke-dasharray="4 3"/>
      </svg>`,

    lab_flask: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="33" y="10" width="14" height="6" rx="2" fill="#d4af37"/>
        <path d="M34 16 V34 L17 61 C15 65 18 68 22 68 H58 C62 68 65 65 63 61 L46 34 V16" fill="rgba(186,230,253,0.18)" stroke="#cbd5e1" stroke-width="2.2"/>
        <path d="M25 49 H55 L61 60 C62 63 60 65 57 65 H23 C20 65 18 63 19 60 Z" fill="#10b981" opacity="0.82"/>
        <circle cx="35" cy="57" r="3" fill="#a7f3d0"/>
        <circle cx="46" cy="54" r="2.2" fill="#a7f3d0"/>
      </svg>`,

    pearl_necklace: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 22 C18 54 62 54 62 22" fill="none" stroke="#d4af37" stroke-width="2"/>
        <circle cx="19" cy="28" r="4.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
        <circle cx="24" cy="39" r="4.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
        <circle cx="32" cy="46" r="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
        <circle cx="40" cy="49" r="5.5" fill="#f5d88c" stroke="#b45309" stroke-width="1.2"/>
        <circle cx="48" cy="46" r="5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
        <circle cx="56" cy="39" r="4.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
        <circle cx="61" cy="28" r="4.5" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
        <polygon points="40,54 46,62 40,70 34,62" fill="#be123c" stroke="#fecdd3" stroke-width="1.2"/>
      </svg>`,

    hotel_keycard: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="21" width="56" height="38" rx="5" fill="#1e293b" stroke="#d4af37" stroke-width="2.2"/>
        <rect x="12" y="30" width="56" height="8" fill="#0f172a"/>
        <rect x="20" y="44" width="22" height="6" rx="2" fill="#d4af37" opacity="0.8"/>
        <text x="54" y="51" text-anchor="middle" font-size="11" font-weight="bold" fill="#f5d88c" font-family="Georgia,serif">402</text>
      </svg>`,

    camera_clue: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="24" width="56" height="38" rx="6" fill="#273244" stroke="#cbd5e1" stroke-width="2"/>
        <path d="M28 24 L33 16 H47 L52 24 Z" fill="#334155" stroke="#cbd5e1" stroke-width="1.8"/>
        <circle cx="40" cy="43" r="13" fill="#0f172a" stroke="#d4af37" stroke-width="2.5"/>
        <circle cx="40" cy="43" r="7" fill="#38bdf8" opacity="0.7"/>
        <circle cx="58" cy="31" r="2.8" fill="#f43f5e"/>
      </svg>`,

    will_scroll: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="14" width="44" height="52" rx="4" fill="#efe3c6" stroke="#854d0e" stroke-width="2"/>
        <rect x="14" y="12" width="52" height="9" rx="4" fill="#d4af37" stroke="#713f12" stroke-width="1.5"/>
        <rect x="14" y="59" width="52" height="9" rx="4" fill="#d4af37" stroke="#713f12" stroke-width="1.5"/>
        <path d="M26 30 H54 M26 38 H50 M26 46 H46" stroke="#57534e" stroke-width="2" stroke-linecap="round"/>
        <circle cx="50" cy="50" r="6" fill="#b91c1c"/>
      </svg>`,

    leather_glove: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M28 66 L26 42 L20 35 C18 32 22 28 25 31 L29 36 L28 19 C28 15 34 15 34 19 V32 L36 15 C36 11 42 11 42 15 V31 L45 18 C45 14 51 15 50 19 L48 33 L52 24 C53 20 58 22 57 26 L53 45 L49 66 Z" fill="#473022" stroke="#d4af37" stroke-width="1.8"/>
        <path d="M28 57 H51" stroke="#c99b3b" stroke-width="2" stroke-dasharray="3 2"/>
      </svg>`,

    glasses_clue: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="44" r="13" fill="rgba(147,197,253,0.22)" stroke="#e5c063" stroke-width="3"/>
        <circle cx="56" cy="44" r="13" fill="rgba(147,197,253,0.22)" stroke="#e5c063" stroke-width="3"/>
        <path d="M37 44 Q40 39 43 44" fill="none" stroke="#e5c063" stroke-width="3"/>
        <path d="M11 44 L16 26 M69 44 L64 26" stroke="#c99b3b" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M18 38 L28 49" stroke="#cbd5e1" stroke-width="1.6"/>
      </svg>`,

    radio_badge: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <polygon points="40,11 49,28 68,31 54,44 57,63 40,54 23,63 26,44 12,31 31,28" fill="#d4af37" stroke="#fef08a" stroke-width="2"/>
        <circle cx="40" cy="39" r="11" fill="#1e293b" stroke="#f5d88c" stroke-width="2"/>
        <text x="40" y="43" text-anchor="middle" font-size="9" font-weight="bold" fill="#f5d88c" font-family="Georgia,serif">ID</text>
      </svg>`,

    ticket_stub: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 24 H68 V34 A5 5 0 0 0 68 46 V56 H12 V46 A5 5 0 0 0 12 34 Z" fill="#f3e8d2" stroke="#92400e" stroke-width="2"/>
        <line x1="28" y1="24" x2="28" y2="56" stroke="#b45309" stroke-width="1.6" stroke-dasharray="3 2"/>
        <text x="48" y="43" text-anchor="middle" font-size="10" font-weight="bold" fill="#991b1b" font-family="Georgia,serif">PASS</text>
      </svg>`,

    phone_clue: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <rect x="24" y="12" width="32" height="56" rx="6" fill="#0f172a" stroke="#94a3b8" stroke-width="2.5"/>
        <rect x="28" y="19" width="24" height="38" rx="2" fill="#1e3a8a"/>
        <path d="M33 32 H47 M33 39 H44 M33 46 H46" stroke="#93c5fd" stroke-width="2" stroke-linecap="round"/>
        <circle cx="40" cy="62" r="2.2" fill="#d4af37"/>
      </svg>`,

    compass_clue: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="25" fill="#1e293b" stroke="#d4af37" stroke-width="3.5"/>
        <circle cx="40" cy="40" r="19" fill="#f8fafc"/>
        <polygon points="40,20 45,40 40,46 35,40" fill="#dc2626"/>
        <polygon points="40,60 45,40 40,34 35,40" fill="#1e293b"/>
        <circle cx="40" cy="40" r="3" fill="#d4af37"/>
      </svg>`,

    folder_file: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 24 H32 L38 30 H68 V60 H12 Z" fill="#b45309" stroke="#f5d88c" stroke-width="2"/>
        <rect x="17" y="34" width="46" height="22" fill="#fef3c7"/>
        <path d="M23 41 H54 M23 48 H46" stroke="#78350f" stroke-width="2"/>
      </svg>`,

    magnifier_clue: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <line x1="48" y1="48" x2="66" y2="66" stroke="#92400e" stroke-width="7" stroke-linecap="round"/>
        <circle cx="34" cy="34" r="19" fill="rgba(186,230,253,0.28)" stroke="#d4af37" stroke-width="4"/>
        <path d="M25 25 A12 12 0 0 1 38 20" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
      </svg>`,

    dagger_clue: `
      <svg viewBox="0 0 80 80" class="clue-svg" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 64 L54 20 L60 14 L56 26 L22 66 Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
        <line x1="21" y1="46" x2="36" y2="61" stroke="#d4af37" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="15" y1="65" x2="27" y2="53" stroke="#5c3d0c" stroke-width="6" stroke-linecap="round"/>
      </svg>`,
  };

  function getIcon(id) {
    return ICONS[id] || ICONS.puzzle_glyph;
  }

  global.GameIcons = { getIcon, ICONS };
})(window);
