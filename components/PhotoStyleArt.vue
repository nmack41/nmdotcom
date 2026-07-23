<template>
  <svg v-if="name === 'Shallow Depth of Field'" v-bind="frame">
    <defs>
      <filter id="pcArtBlur4"><feGaussianBlur stdDeviation="4" /></filter>
    </defs>
    <rect width="300" height="110" fill="#D8DFCB" />
    <g filter="url(#pcArtBlur4)">
      <circle cx="55" cy="34" r="22" fill="#8FA173" />
      <circle cx="140" cy="27" r="18" fill="#7C9469" />
      <circle cx="235" cy="37" r="24" fill="#9BAF7E" />
      <rect x="0" y="62" width="300" height="48" fill="#B9C49B" />
    </g>
    <circle cx="150" cy="52" r="15" fill="#1C1B1A" />
    <rect x="136" y="66" width="28" height="44" rx="9" fill="#1C1B1A" />
  </svg>

  <svg v-else-if="name === 'Everything Sharp'" v-bind="frame">
    <rect width="300" height="110" fill="#C7D6E2" />
    <circle cx="250" cy="24" r="12" fill="#F2D06B" />
    <polygon points="0,110 70,38 150,110" fill="#5C6B5A" />
    <polygon points="90,110 180,25 275,110" fill="#3E4C3E" />
    <polygon points="200,110 260,55 300,90 300,110" fill="#2C372C" />
    <rect x="0" y="98" width="300" height="12" fill="#8FA173" />
  </svg>

  <svg v-else-if="name === 'Freeze It'" v-bind="frame">
    <rect width="300" height="110" fill="#16324A" />
    <ellipse cx="150" cy="92" rx="60" ry="10" fill="#2B5878" />
    <path
      d="M110 90 Q118 55 126 88 M135 90 Q143 42 151 88 M160 90 Q168 50 176 88 M185 90 Q191 62 196 89"
      stroke="#BFDDF2"
      stroke-width="5"
      fill="none"
      stroke-linecap="round"
    />
    <circle cx="122" cy="42" r="4" fill="#BFDDF2" />
    <circle cx="149" cy="28" r="5" fill="#BFDDF2" />
    <circle cx="176" cy="38" r="4" fill="#BFDDF2" />
    <circle cx="199" cy="52" r="3" fill="#BFDDF2" />
  </svg>

  <svg v-else-if="name === 'Show the Motion'" v-bind="frame">
    <rect width="300" height="110" fill="#DDD8CE" />
    <rect x="52" y="18" width="6" height="82" fill="#1C1B1A" />
    <circle cx="55" cy="14" r="7" fill="#1C1B1A" />
    <rect x="120" y="30" width="120" height="10" rx="5" fill="#E8630A" opacity="0.35" />
    <rect x="110" y="46" width="130" height="10" rx="5" fill="#E8630A" opacity="0.55" />
    <rect x="125" y="62" width="115" height="10" rx="5" fill="#E8630A" opacity="0.75" />
    <rect x="118" y="78" width="122" height="10" rx="5" fill="#E8630A" opacity="0.5" />
  </svg>

  <svg v-else-if="name === 'Panning'" v-bind="frame">
    <rect width="300" height="110" fill="#CFC8B8" />
    <rect
      v-for="row in PAN_ROWS"
      :key="row.y"
      :x="row.x"
      :y="row.y"
      width="320"
      height="4"
      fill="#A9A294"
      :opacity="row.o"
    />
    <circle cx="120" cy="82" r="14" fill="none" stroke="#1C1B1A" stroke-width="4" />
    <circle cx="185" cy="82" r="14" fill="none" stroke="#1C1B1A" stroke-width="4" />
    <path
      d="M120 82 L150 50 L185 82 M150 50 L162 50"
      stroke="#1C1B1A"
      stroke-width="4"
      fill="none"
    />
    <circle cx="150" cy="38" r="9" fill="#E8630A" />
  </svg>

  <svg v-else-if="name === 'Silhouette'" v-bind="frame">
    <defs>
      <linearGradient id="pcArtSunset" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F7C873" />
        <stop offset="100%" stop-color="#D95E1E" />
      </linearGradient>
    </defs>
    <rect width="300" height="110" fill="url(#pcArtSunset)" />
    <circle cx="150" cy="72" r="20" fill="#FFF0D0" />
    <rect x="0" y="88" width="300" height="22" fill="#1C0F08" />
    <circle cx="150" cy="52" r="10" fill="#1C0F08" />
    <path d="M138 88 L142 60 L158 60 L162 88 Z" fill="#1C0F08" />
    <path
      d="M142 64 L126 50 M158 64 L174 50"
      stroke="#1C0F08"
      stroke-width="5"
      stroke-linecap="round"
    />
  </svg>

  <svg v-else-if="name === 'Golden Hour'" v-bind="frame">
    <defs>
      <linearGradient id="pcArtGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F4D9A8" />
        <stop offset="100%" stop-color="#F2A93B" />
      </linearGradient>
    </defs>
    <rect width="300" height="110" fill="url(#pcArtGold)" />
    <circle cx="42" cy="78" r="16" fill="#FFE9B8" />
    <rect x="0" y="84" width="300" height="26" fill="#C98A3F" />
    <circle cx="180" cy="56" r="8" fill="#6B4A2B" />
    <rect x="174" y="63" width="12" height="22" rx="4" fill="#6B4A2B" />
    <polygon points="186,84 250,92 258,98 186,96" fill="#8A5A24" opacity="0.6" />
  </svg>

  <svg v-else-if="name === 'Embrace the Grain'" v-bind="frame">
    <rect width="300" height="110" fill="#101820" />
    <circle cx="240" cy="26" r="12" fill="#E7E2D6" />
    <rect x="20" y="60" width="30" height="50" fill="#1E2A36" />
    <rect x="58" y="45" width="24" height="65" fill="#243240" />
    <rect x="90" y="68" width="34" height="42" fill="#1E2A36" />
    <rect x="132" y="52" width="26" height="58" fill="#243240" />
    <circle
      v-for="dot in GRAIN"
      :key="dot.cx + '-' + dot.cy"
      :cx="dot.cx"
      :cy="dot.cy"
      r="0.9"
      fill="#C9C3B8"
      opacity="0.45"
    />
  </svg>

  <svg v-else-if="name === 'Shoot Into the Light'" v-bind="frame">
    <rect width="300" height="110" fill="#F3E2C0" />
    <circle cx="150" cy="48" r="42" fill="#FFE9A8" opacity="0.6" />
    <circle cx="150" cy="48" r="24" fill="#FFD98A" />
    <circle cx="150" cy="58" r="11" fill="#3B372F" stroke="#FFF3C4" stroke-width="2.5" />
    <path
      d="M138 110 L141 72 L159 72 L162 110 Z"
      fill="#3B372F"
      stroke="#FFF3C4"
      stroke-width="2.5"
    />
  </svg>

  <svg v-else-if="name === 'Black & White'" v-bind="frame">
    <rect width="300" height="110" fill="#F2F2F2" />
    <polygon points="0,110 0,30 190,110" fill="#141414" />
    <rect x="205" y="34" width="42" height="76" fill="#8A8A8A" />
    <rect x="205" y="34" width="42" height="12" fill="#4A4A4A" />
    <circle cx="226" cy="70" r="9" fill="#141414" />
  </svg>

  <svg v-else-if="name === 'Bokeh Hunt'" v-bind="frame">
    <defs>
      <filter id="pcArtBlur3"><feGaussianBlur stdDeviation="3" /></filter>
    </defs>
    <rect width="300" height="110" fill="#141414" />
    <g filter="url(#pcArtBlur3)">
      <circle cx="60" cy="30" r="13" fill="#E8A13B" opacity="0.85" />
      <circle cx="110" cy="55" r="10" fill="#F2D06B" opacity="0.8" />
      <circle cx="170" cy="26" r="15" fill="#E86F3B" opacity="0.85" />
      <circle cx="225" cy="48" r="11" fill="#F2D06B" opacity="0.75" />
      <circle cx="265" cy="24" r="9" fill="#E8A13B" opacity="0.8" />
      <circle cx="200" cy="74" r="8" fill="#E86F3B" opacity="0.7" />
    </g>
    <path d="M0 104 Q90 84 160 96 T300 88" stroke="#050505" stroke-width="9" fill="none" />
    <circle cx="150" cy="93" r="5" fill="#9FE870" />
  </svg>

  <svg v-else-if="name === 'Rule of Thirds'" v-bind="frame">
    <rect width="300" height="110" fill="#DCE6EA" />
    <rect x="0" y="73" width="300" height="37" fill="#B9C49B" />
    <line x1="100" y1="0" x2="100" y2="110" stroke="#8A857C" stroke-width="1" stroke-dasharray="4 4" />
    <line x1="200" y1="0" x2="200" y2="110" stroke="#8A857C" stroke-width="1" stroke-dasharray="4 4" />
    <line x1="0" y1="37" x2="300" y2="37" stroke="#8A857C" stroke-width="1" stroke-dasharray="4 4" />
    <line x1="0" y1="73" x2="300" y2="73" stroke="#8A857C" stroke-width="1" stroke-dasharray="4 4" />
    <circle cx="100" cy="37" r="10" fill="#E8630A" />
  </svg>

  <svg v-else-if="name === 'Leading Lines'" v-bind="frame">
    <rect width="300" height="110" fill="#D9D3C7" />
    <polygon points="30,110 205,32 215,32 130,110" fill="#8A857C" />
    <line x1="80" y1="105" x2="120" y2="82" stroke="#F2EFE9" stroke-width="3" stroke-dasharray="8 8" />
    <line x1="140" y1="70" x2="180" y2="46" stroke="#F2EFE9" stroke-width="2" stroke-dasharray="6 6" />
    <circle cx="210" cy="27" r="7" fill="#E8630A" />
  </svg>

  <svg v-else-if="name === 'Fill the Frame'" v-bind="frame">
    <rect width="300" height="110" fill="#EFE9DC" />
    <circle cx="150" cy="55" r="92" fill="#E8630A" />
    <circle cx="150" cy="55" r="60" fill="none" stroke="#B34A05" stroke-width="7" />
    <circle cx="150" cy="55" r="30" fill="none" stroke="#B34A05" stroke-width="7" />
    <circle cx="150" cy="55" r="8" fill="#B34A05" />
  </svg>

  <svg v-else-if="name === 'Negative Space'" v-bind="frame">
    <rect width="300" height="110" fill="#E9EDF0" />
    <path
      d="M92 37 Q100 30 108 37 M108 37 Q116 30 124 37"
      stroke="#1C1B1A"
      stroke-width="3"
      fill="none"
      stroke-linecap="round"
    />
  </svg>

  <svg v-else-if="name === 'Symmetry'" v-bind="frame">
    <rect width="300" height="110" fill="#CBD8DC" />
    <rect x="0" y="66" width="300" height="44" fill="#9FB4BC" />
    <rect x="120" y="26" width="60" height="40" fill="#3B4A52" />
    <polygon points="120,26 150,8 180,26" fill="#2B363C" />
    <g opacity="0.45" transform="translate(0,132) scale(1,-1)">
      <rect x="120" y="26" width="60" height="40" fill="#3B4A52" />
      <polygon points="120,26 150,8 180,26" fill="#2B363C" />
    </g>
    <line x1="150" y1="0" x2="150" y2="110" stroke="#F2EFE9" stroke-width="1" stroke-dasharray="3 5" opacity="0.7" />
  </svg>

  <svg v-else-if="name === 'Frame in a Frame'" v-bind="frame">
    <rect width="300" height="110" fill="#2B2622" />
    <rect x="92" y="16" width="116" height="78" fill="#F2C879" />
    <circle cx="130" cy="42" r="11" fill="#F2A93B" />
    <polygon points="92,94 145,58 208,94" fill="#7C9469" />
    <rect x="92" y="16" width="116" height="78" fill="none" stroke="#4A4038" stroke-width="5" />
  </svg>

  <svg v-else-if="name === 'Get Low'" v-bind="frame">
    <rect width="300" height="110" fill="#C7D6E2" />
    <circle cx="60" cy="22" r="10" fill="#F2D06B" />
    <rect x="176" y="8" width="16" height="102" rx="5" fill="#1C1B1A" />
    <circle cx="184" cy="8" r="9" fill="#1C1B1A" />
    <polygon points="10,110 22,66 34,110" fill="#6B8F4E" />
    <polygon points="42,110 58,58 74,110" fill="#5C7F42" />
    <polygon points="96,110 110,72 124,110" fill="#6B8F4E" />
    <polygon points="236,110 252,62 268,110" fill="#5C7F42" />
  </svg>

  <svg v-else-if="name === 'Get High'" v-bind="frame">
    <rect width="300" height="110" fill="#B98A5A" />
    <line x1="100" y1="0" x2="100" y2="110" stroke="#A5773F" stroke-width="3" />
    <line x1="200" y1="0" x2="200" y2="110" stroke="#A5773F" stroke-width="3" />
    <circle cx="55" cy="55" r="26" fill="#F2EFE9" />
    <circle cx="55" cy="55" r="15" fill="#E8955B" />
    <circle cx="150" cy="46" r="22" fill="#F2EFE9" />
    <circle cx="150" cy="46" r="12" fill="#8FA173" />
    <circle cx="150" cy="88" r="10" fill="#5C4632" />
    <circle cx="245" cy="60" r="24" fill="#F2EFE9" />
    <circle cx="245" cy="60" r="13" fill="#C96F4A" />
  </svg>

  <svg v-else-if="name === 'Meet Manual Mode'" v-bind="frame">
    <rect width="300" height="110" fill="#1C1B1A" />
    <text x="24" y="72" font-family="Archivo, sans-serif" font-weight="800" font-size="52" fill="#E8630A">M</text>
    <line x1="80" y1="62" x2="272" y2="62" stroke="#4A463F" stroke-width="2" />
    <line
      v-for="x in METER_TICKS"
      :key="x"
      :x1="x"
      y1="54"
      :x2="x"
      y2="70"
      stroke="#9FE870"
      stroke-width="2"
    />
    <text
      v-for="(label, i) in METER_LABELS"
      :key="label"
      :x="80 + i * 48"
      y="88"
      font-family="Archivo, sans-serif"
      font-size="11"
      fill="#9FE870"
      text-anchor="middle"
    >
      {{ label }}
    </text>
    <polygon points="176,40 170,50 182,50" fill="#E8630A" />
  </svg>
</template>

<script setup>
// Poster-style art for each style card, one <svg> per style name.
defineProps({ name: { type: String, required: true } });

const frame = { viewBox: "0 0 300 110", width: "100%", class: "pc-art-svg" };

const PAN_ROWS = Array.from({ length: 8 }, (_, i) => ({
  x: -10 + (i % 3) * 8,
  y: 14 + i * 12,
  o: 0.4 + (i % 3) * 0.15,
}));
const GRAIN = Array.from({ length: 90 }, (_, i) => ({
  cx: (i * 37 + 11) % 300,
  cy: (i * 53 + 7) % 110,
}));
const METER_TICKS = [80, 128, 176, 224, 272];
const METER_LABELS = ["-2", "-1", "0", "+1", "+2"];
</script>

<style>
.pc-art-svg {
  display: block;
}
</style>
