/* ==========================================================================
   THE LAST CLUE: Murder at Midnight
   Stylized Noir Vector Portraits — High-Craft Self-Contained Character Art
   ========================================================================== */

(function (global) {
  'use strict';

  const PORTRAITS = {
    eleanor: `
      <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="bgEleanor" cx="50%" cy="38%" r="70%">
            <stop offset="0%" stop-color="#1f3a36"/>
            <stop offset="55%" stop-color="#0c1524"/>
            <stop offset="100%" stop-color="#04070d"/>
          </radialGradient>
          <linearGradient id="rimE" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f2c86b"/>
            <stop offset="100%" stop-color="#7c5618"/>
          </linearGradient>
        </defs>
        <rect width="180" height="180" fill="url(#bgEleanor)"/>
        <!-- Subtle gold aura -->
        <circle cx="90" cy="70" r="56" fill="#d4af37" opacity="0.06"/>
        <!-- Emerald gown shoulders -->
        <path d="M22 180 C28 140 52 128 90 128 C128 128 152 140 158 180 Z" fill="#144d3e" stroke="#0c2d25" stroke-width="2"/>
        <path d="M62 132 L90 162 L118 132" fill="#e9cfb8" opacity="0.9"/>
        <path d="M58 132 Q90 150 122 132" fill="none" stroke="url(#rimE)" stroke-width="2.5"/>
        <!-- Ruby necklace -->
        <path d="M70 135 Q90 152 110 135" fill="none" stroke="#e5c063" stroke-width="1.6"/>
        <polygon points="90,141 96,150 90,159 84,150" fill="#b31237" stroke="#f7df94" stroke-width="1"/>
        <!-- Neck & Face -->
        <rect x="78" y="102" width="24" height="32" rx="8" fill="#dfbda4"/>
        <path d="M60 72 C60 44 120 44 120 72 C120 100 106 118 90 118 C74 118 60 100 60 72 Z" fill="#ecccb3"/>
        <path d="M60 74 C64 98 76 116 90 118 C74 118 60 100 60 74 Z" fill="#caa187" opacity="0.5"/>
        <!-- Upswept dark hair -->
        <path d="M58 76 C50 48 66 26 92 26 C118 26 130 48 122 76 C118 52 104 42 90 42 C72 42 62 56 58 76 Z" fill="#17141d"/>
        <circle cx="94" cy="24" r="14" fill="#14111a"/>
        <!-- Ruby hairpin -->
        <line x1="80" y1="28" x2="112" y2="17" stroke="#f2c86b" stroke-width="2.4"/>
        <circle cx="111" cy="18" r="4" fill="#c2203f"/>
        <!-- Eyes, brows, lips -->
        <path d="M70 69 Q78 65 84 69" stroke="#221b26" stroke-width="2.2" fill="none"/>
        <path d="M96 69 Q102 65 110 69" stroke="#221b26" stroke-width="2.2" fill="none"/>
        <ellipse cx="77" cy="76" rx="5.5" ry="3.2" fill="#23322f"/>
        <ellipse cx="103" cy="76" rx="5.5" ry="3.2" fill="#23322f"/>
        <circle cx="78.5" cy="75.2" r="1.3" fill="#fff"/>
        <circle cx="104.5" cy="75.2" r="1.3" fill="#fff"/>
        <path d="M90 77 L88 92 L93 93" stroke="#be9478" stroke-width="1.6" fill="none"/>
        <path d="M80 102 Q90 105 100 101" stroke="#8f2939" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <!-- Ruby drop earrings -->
        <circle cx="59" cy="88" r="3" fill="#b31237" stroke="#f2c86b" stroke-width="1"/>
        <circle cx="121" cy="88" r="3" fill="#b31237" stroke="#f2c86b" stroke-width="1"/>
      </svg>`,

    mercer: `
      <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="bgMercer" cx="50%" cy="38%" r="70%">
            <stop offset="0%" stop-color="#2a2442"/>
            <stop offset="55%" stop-color="#0d1324"/>
            <stop offset="100%" stop-color="#04070d"/>
          </radialGradient>
        </defs>
        <rect width="180" height="180" fill="url(#bgMercer)"/>
        <circle cx="90" cy="72" r="56" fill="#9b6ee6" opacity="0.06"/>
        <!-- Frock coat -->
        <path d="M20 180 C28 134 54 124 90 124 C126 124 152 134 160 180 Z" fill="#182032" stroke="#0c111d" stroke-width="2"/>
        <!-- Crisp shirt & burgundy cravat -->
        <polygon points="73,124 107,124 90,164" fill="#ece5d5"/>
        <polygon points="82,126 98,126 94,154 90,161 86,154" fill="#3a2352"/>
        <!-- Watch chain -->
        <path d="M92 158 Q112 172 134 162" fill="none" stroke="#d4af37" stroke-width="2" stroke-dasharray="3 2"/>
        <!-- Lapels -->
        <path d="M62 125 L82 168 M118 125 L98 168" stroke="#303d5a" stroke-width="4"/>
        <!-- Neck & Face -->
        <rect x="76" y="100" width="28" height="30" rx="8" fill="#d9b498"/>
        <path d="M58 70 C58 40 122 40 122 70 C122 102 108 120 90 120 C72 120 58 102 58 70 Z" fill="#e5c3a8"/>
        <path d="M58 72 C62 100 76 118 90 120 C72 119 58 102 58 72 Z" fill="#bf9578" opacity="0.45"/>
        <!-- Salt and pepper hair -->
        <path d="M56 72 C53 40 70 24 92 24 C114 24 128 40 124 72 C121 50 110 40 90 40 C70 40 60 50 56 72 Z" fill="#333845"/>
        <path d="M60 56 C68 42 86 38 112 45" stroke="#9aa4b5" stroke-width="3" fill="none" opacity="0.55"/>
        <!-- Spectacles -->
        <circle cx="76" cy="76" r="10.5" fill="rgba(180,210,255,0.12)" stroke="#c7d0df" stroke-width="1.8"/>
        <circle cx="104" cy="76" r="10.5" fill="rgba(180,210,255,0.12)" stroke="#c7d0df" stroke-width="1.8"/>
        <line x1="86.5" y1="76" x2="93.5" y2="76" stroke="#c7d0df" stroke-width="1.8"/>
        <!-- Eyes behind glass -->
        <circle cx="76" cy="76" r="2.8" fill="#1e2230"/>
        <circle cx="104" cy="76" r="2.8" fill="#1e2230"/>
        <path d="M67 63 Q76 60 85 64" stroke="#3c4252" stroke-width="2.4" fill="none"/>
        <path d="M95 64 Q104 60 113 63" stroke="#3c4252" stroke-width="2.4" fill="none"/>
        <!-- Nose & calm guarded mouth -->
        <path d="M90 77 L88 94 L94 95" stroke="#b3886b" stroke-width="1.8" fill="none"/>
        <path d="M78 105 Q90 103 102 105" stroke="#855a4a" stroke-width="2.4" fill="none"/>
      </svg>`,

    clara: `
      <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="bgClara" cx="50%" cy="38%" r="70%">
            <stop offset="0%" stop-color="#2c3342"/>
            <stop offset="55%" stop-color="#101522"/>
            <stop offset="100%" stop-color="#04070d"/>
          </radialGradient>
        </defs>
        <rect width="180" height="180" fill="url(#bgClara)"/>
        <!-- Dark charcoal dress -->
        <path d="M24 180 C30 138 56 128 90 128 C124 128 150 138 156 180 Z" fill="#232933" stroke="#11151d" stroke-width="2"/>
        <!-- White lace collar -->
        <path d="M64 128 Q90 148 116 128 L108 122 L72 122 Z" fill="#ece6da"/>
        <!-- Antique brass brooch -->
        <circle cx="90" cy="142" r="7" fill="#c99b3b" stroke="#f5d88c" stroke-width="1.5"/>
        <circle cx="90" cy="142" r="3" fill="#5e4318"/>
        <!-- Neck & Face -->
        <rect x="77" y="102" width="26" height="28" rx="8" fill="#d9b498"/>
        <path d="M60 72 C60 44 120 44 120 72 C120 100 106 118 90 118 C74 118 60 100 60 72 Z" fill="#e5c5aa"/>
        <!-- Tight silver-streaked bun -->
        <circle cx="90" cy="24" r="16" fill="#464b57"/>
        <path d="M57 74 C54 44 70 28 90 28 C110 28 126 44 123 74 C118 52 106 42 90 42 C74 42 62 52 57 74 Z" fill="#4c515c"/>
        <path d="M64 49 Q90 36 116 49" stroke="#aeb6c4" stroke-width="3" fill="none" opacity="0.55"/>
        <!-- Gentle anxious eyes & faint lines -->
        <path d="M70 67 Q77 65 84 68" stroke="#47424a" stroke-width="2" fill="none"/>
        <path d="M96 68 Q103 65 110 67" stroke="#47424a" stroke-width="2" fill="none"/>
        <ellipse cx="77" cy="76" rx="5" ry="3.4" fill="#5c4f33"/>
        <ellipse cx="103" cy="76" rx="5" ry="3.4" fill="#5c4f33"/>
        <circle cx="78" cy="75" r="1.2" fill="#fff"/>
        <circle cx="104" cy="75" r="1.2" fill="#fff"/>
        <path d="M90 78 L88 92 L93 93" stroke="#b58d70" stroke-width="1.6" fill="none"/>
        <path d="M80 104 Q90 101 100 104" stroke="#8f6356" stroke-width="2.2" fill="none"/>
      </svg>`,

    victor: `
      <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="bgVictor" cx="50%" cy="38%" r="70%">
            <stop offset="0%" stop-color="#3f1d28"/>
            <stop offset="55%" stop-color="#121222"/>
            <stop offset="100%" stop-color="#04070d"/>
          </radialGradient>
        </defs>
        <rect width="180" height="180" fill="url(#bgVictor)"/>
        <circle cx="90" cy="72" r="56" fill="#c2364a" opacity="0.06"/>
        <!-- Black overcoat & burgundy waistcoat -->
        <path d="M18 180 C26 132 52 122 90 122 C128 122 154 132 162 180 Z" fill="#131620" stroke="#080a10" stroke-width="2"/>
        <polygon points="68,124 112,124 102,180 78,180" fill="#6b1f31"/>
        <polygon points="78,124 102,124 90,152" fill="#f0e8d8"/>
        <circle cx="90" cy="158" r="2.2" fill="#d4af37"/>
        <circle cx="90" cy="168" r="2.2" fill="#d4af37"/>
        <!-- Neck & Face -->
        <rect x="75" y="100" width="30" height="28" rx="8" fill="#d6ae92"/>
        <path d="M58 68 C58 38 122 38 122 68 C122 102 108 120 90 120 C72 120 58 102 58 68 Z" fill="#e2bc9f"/>
        <!-- Trimmed auburn beard & mustache -->
        <path d="M62 88 C65 112 78 122 90 122 C102 122 115 112 118 88 L112 96 C106 112 74 112 68 96 Z" fill="#4f281a" opacity="0.9"/>
        <path d="M74 96 Q90 91 106 96 Q96 102 90 98 Q84 102 74 96 Z" fill="#4f281a"/>
        <!-- Slicked dark auburn hair -->
        <path d="M56 70 C54 38 70 22 92 22 C116 22 128 40 124 70 C118 48 106 38 88 38 C70 38 60 48 56 70 Z" fill="#4f281a"/>
        <!-- Brows & calculating eyes -->
        <path d="M67 66 L84 69" stroke="#3c1e13" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M113 65 L96 69" stroke="#3c1e13" stroke-width="2.6" stroke-linecap="round"/>
        <ellipse cx="77" cy="76" rx="5.2" ry="3.2" fill="#2c3e50"/>
        <ellipse cx="103" cy="76" rx="5.2" ry="3.2" fill="#2c3e50"/>
        <circle cx="78.2" cy="75.2" r="1.2" fill="#fff"/>
        <circle cx="104.2" cy="75.2" r="1.2" fill="#fff"/>
        <path d="M90 77 L88 90 L93 91" stroke="#b08568" stroke-width="1.7" fill="none"/>
        <!-- Cynical half-smile -->
        <path d="M81 103 Q92 106 101 101" stroke="#7d4a3a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </svg>`,
  };

  function buildDynamicPortrait(look = {}, seedKey = 'x') {
    const bgA = look.bgColor || '#1e2c44';
    const skin = look.skin || '#e3bfa2';
    const shade = look.skinShade || '#bc9274';
    const hair = look.hairColor || '#221c19';
    const outfit = look.outfitColor || '#24344d';
    const accent = look.accentColor || '#d4af37';
    const style = look.hairStyle || 'short';
    const gradId = `dynBg_${String(seedKey).replace(/[^a-zA-Z0-9]/g, '')}`;

    let hairBack = '';
    let hairFront = '';
    if (style === 'bun') {
      hairBack = `<circle cx="90" cy="24" r="15" fill="${hair}"/>`;
      hairFront = `<path d="M56 75 C52 44 70 26 90 26 C110 26 128 44 124 75 C119 52 106 42 90 42 C74 42 61 52 56 75 Z" fill="${hair}"/>`;
    } else if (style === 'long') {
      hairBack = `<path d="M54 58 C46 95 48 128 60 138 H120 C132 128 134 95 126 58 Z" fill="${hair}"/>`;
      hairFront = `<path d="M56 74 C52 40 70 22 90 22 C110 22 128 40 124 74 C118 48 106 38 90 38 C74 38 62 48 56 74 Z" fill="${hair}"/>`;
    } else if (style === 'wave') {
      hairFront = `<path d="M56 74 C52 38 68 20 92 22 C116 20 130 40 124 74 C118 46 108 38 88 40 C68 38 60 50 56 74 Z" fill="${hair}"/><path d="M62 46 Q86 30 116 44" stroke="rgba(255,255,255,0.2)" stroke-width="3" fill="none"/>`;
    } else if (style === 'balding') {
      hairFront = `<path d="M55 76 C53 56 58 46 66 44 C62 56 60 66 59 76 Z M125 76 C127 56 122 46 114 44 C118 56 120 66 121 76 Z" fill="${hair}"/>`;
    } else {
      hairFront = `<path d="M56 70 C54 38 72 22 90 22 C112 22 128 38 124 70 C118 48 104 39 90 39 C72 39 62 48 56 70 Z" fill="${hair}"/>`;
    }

    const glasses = look.glasses
      ? `<circle cx="76" cy="76" r="10.5" fill="rgba(190,220,255,0.12)" stroke="${accent}" stroke-width="1.8"/>
         <circle cx="104" cy="76" r="10.5" fill="rgba(190,220,255,0.12)" stroke="${accent}" stroke-width="1.8"/>
         <line x1="86.5" y1="76" x2="93.5" y2="76" stroke="${accent}" stroke-width="1.8"/>`
      : '';

    const facialHair =
      look.beard === 'beard'
        ? `<path d="M62 88 C65 114 78 122 90 122 C102 122 115 114 118 88 L112 96 C106 112 74 112 68 96 Z" fill="${hair}" opacity="0.9"/>
           <path d="M74 96 Q90 91 106 96 Q96 102 90 98 Q84 102 74 96 Z" fill="${hair}"/>`
        : look.beard === 'mustache'
        ? `<path d="M74 96 Q90 90 106 96 Q97 101 90 98 Q83 101 74 96 Z" fill="${hair}"/>`
        : '';

    const accessory =
      look.accessory === 'scarf'
        ? `<path d="M62 126 Q90 148 118 126 L112 142 Q90 156 68 142 Z" fill="${accent}"/>`
        : look.accessory === 'tie'
        ? `<polygon points="78,124 102,124 90,152" fill="#f3ede0"/><polygon points="86,126 94,126 93,160 90,168 87,160" fill="${accent}"/>`
        : look.accessory === 'brooch'
        ? `<path d="M66 128 Q90 146 114 128" fill="none" stroke="#f3ede0" stroke-width="3"/><circle cx="90" cy="144" r="6" fill="${accent}" stroke="#fff" stroke-width="1"/>`
        : `<path d="M66 128 Q90 148 114 128" fill="none" stroke="${accent}" stroke-width="2.4"/>`;

    const lipColor = look.lipColor || '#8c4b47';
    const browY = look.stern ? 66 : 64;

    return `
      <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="${gradId}" cx="50%" cy="38%" r="70%">
            <stop offset="0%" stop-color="${bgA}"/>
            <stop offset="58%" stop-color="#0d1424"/>
            <stop offset="100%" stop-color="#04070d"/>
          </radialGradient>
        </defs>
        <rect width="180" height="180" fill="url(#${gradId})"/>
        <circle cx="90" cy="70" r="56" fill="${accent}" opacity="0.06"/>
        ${hairBack}
        <path d="M20 180 C28 134 54 124 90 124 C126 124 152 134 160 180 Z" fill="${outfit}" stroke="#090d16" stroke-width="2"/>
        ${accessory}
        <rect x="76" y="100" width="28" height="30" rx="8" fill="${shade}"/>
        <path d="M58 70 C58 40 122 40 122 70 C122 102 108 120 90 120 C72 120 58 102 58 70 Z" fill="${skin}"/>
        <path d="M58 74 C62 100 76 118 90 120 C72 119 58 102 58 74 Z" fill="${shade}" opacity="0.45"/>
        ${hairFront}
        ${facialHair}
        <path d="M68 ${browY} Q76 ${browY - 3} 84 ${browY + 1}" stroke="${hair}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <path d="M96 ${browY + 1} Q104 ${browY - 3} 112 ${browY}" stroke="${hair}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        <ellipse cx="76" cy="76" rx="5.2" ry="3.2" fill="#1e2433"/>
        <ellipse cx="104" cy="76" rx="5.2" ry="3.2" fill="#1e2433"/>
        <circle cx="77.5" cy="75" r="1.2" fill="#fff"/>
        <circle cx="105.5" cy="75" r="1.2" fill="#fff"/>
        ${glasses}
        <path d="M90 77 L88 92 L93 93" stroke="${shade}" stroke-width="1.6" fill="none"/>
        <path d="M80 104 Q90 ${look.stern ? 102 : 107} 100 104" stroke="${lipColor}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      </svg>`;
  }

  function getPortrait(id, suspectObj = null) {
    if (PORTRAITS[id]) return PORTRAITS[id];
    if (suspectObj && suspectObj.look) {
      return buildDynamicPortrait(suspectObj.look, id);
    }
    if (global.GameData && Array.isArray(global.GameData.SUSPECTS)) {
      const found = global.GameData.SUSPECTS.find((s) => s.id === id);
      if (found && found.look) return buildDynamicPortrait(found.look, id);
    }
    return buildDynamicPortrait({}, id);
  }

  global.GamePortraits = { getPortrait, buildDynamicPortrait };
})(window);
