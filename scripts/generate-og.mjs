import sharp from "sharp";

const W = 1200;
const H = 630;

const svg = Buffer.from(`
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
      <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#472425" stroke-opacity="0.055" stroke-width="1"/>
    </pattern>
    <radialGradient id="warmGlow" cx="85%" cy="18%" r="55%">
      <stop offset="0%" stop-color="#472425" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#fdfaf3" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Warm Canvas Parchment Base -->
  <rect width="${W}" height="${H}" fill="#fdfaf3"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <rect width="${W}" height="${H}" fill="url(#warmGlow)"/>

  <!-- Architectural Outer Frame -->
  <rect x="36" y="36" width="1128" height="558" fill="none" stroke="#472425" stroke-opacity="0.22" stroke-width="1.5"/>

  <!-- Corner Crosshairs -->
  <line x1="28" y1="36" x2="44" y2="36" stroke="#472425" stroke-width="2"/>
  <line x1="36" y1="28" x2="36" y2="44" stroke="#472425" stroke-width="2"/>
  <line x1="1156" y1="36" x2="1172" y2="36" stroke="#472425" stroke-width="2"/>
  <line x1="1164" y1="28" x2="1164" y2="44" stroke="#472425" stroke-width="2"/>
  <line x1="28" y1="594" x2="44" y2="594" stroke="#472425" stroke-width="2"/>
  <line x1="36" y1="586" x2="36" y2="602" stroke="#472425" stroke-width="2"/>
  <line x1="1156" y1="594" x2="1172" y2="594" stroke="#472425" stroke-width="2"/>
  <line x1="1164" y1="586" x2="1164" y2="602" stroke="#472425" stroke-width="2"/>

  <!-- Top Metadata Bar -->
  <rect x="80" y="76" width="256" height="34" fill="#472425" fill-opacity="0.06" stroke="#472425" stroke-opacity="0.25" stroke-width="1"/>
  <rect x="96" y="89" width="8" height="8" fill="#10b981"/>
  <text x="116" y="98" font-family="Consolas, 'Courier New', monospace" font-size="13" font-weight="700" letter-spacing="2.2" fill="#472425">AVAILABLE FOR PROJECTS</text>

  <text x="1120" y="98" text-anchor="end" font-family="Consolas, 'Courier New', monospace" font-size="15" font-weight="700" letter-spacing="3" fill="#472425" fill-opacity="0.7">JESUSOCANTO.ME</text>

  <!-- Main Monumental Display Typography -->
  <text x="76" y="254" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="108" font-weight="700" letter-spacing="-4" fill="#472425">JESÚS OCANTO</text>
  <text x="80" y="318" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="42" font-weight="400" letter-spacing="-0.8" fill="#472425" fill-opacity="0.78">FULL-STACK SOFTWARE ENGINEER</text>

  <!-- Hairline Separator -->
  <line x1="80" y1="364" x2="1120" y2="364" stroke="#472425" stroke-opacity="0.2" stroke-width="1"/>

  <!-- Concise Value Statement -->
  <text x="80" y="412" font-family="'Segoe UI', Arial, Helvetica, sans-serif" font-size="22" font-weight="300" fill="#121212" fill-opacity="0.82">Building production web platforms, asynchronous APIs, and cross-platform mobile products.</text>

  <!-- Tech Stack Chips (Sharp Architectural Style) -->
  <g transform="translate(80, 458)" font-family="Consolas, 'Courier New', monospace" font-size="14" font-weight="700" letter-spacing="1.4">
    <rect x="0" y="0" width="176" height="40" fill="#472425"/>
    <text x="88" y="25" text-anchor="middle" fill="#fdfaf3">PYTHON / FASTAPI</text>

    <rect x="190" y="0" width="208" height="40" fill="#ffffff" stroke="#472425" stroke-opacity="0.3" stroke-width="1"/>
    <text x="294" y="25" text-anchor="middle" fill="#472425">TYPESCRIPT / NEXT.JS</text>

    <rect x="412" y="0" width="76" height="40" fill="#ffffff" stroke="#472425" stroke-opacity="0.3" stroke-width="1"/>
    <text x="450" y="25" text-anchor="middle" fill="#472425">GO</text>

    <rect x="502" y="0" width="136" height="40" fill="#ffffff" stroke="#472425" stroke-opacity="0.3" stroke-width="1"/>
    <text x="570" y="25" text-anchor="middle" fill="#472425">POSTGRESQL</text>

    <rect x="652" y="0" width="92" height="40" fill="#ffffff" stroke="#472425" stroke-opacity="0.3" stroke-width="1"/>
    <text x="698" y="25" text-anchor="middle" fill="#472425">REDIS</text>

    <rect x="758" y="0" width="106" height="40" fill="#ffffff" stroke="#472425" stroke-opacity="0.3" stroke-width="1"/>
    <text x="811" y="25" text-anchor="middle" fill="#472425">DOCKER</text>
  </g>

  <!-- Bottom Bar -->
  <text x="80" y="556" font-family="Consolas, 'Courier New', monospace" font-size="13" font-weight="600" letter-spacing="2.5" fill="#472425" fill-opacity="0.55">GITHUB.COM/YISUSOCANTO</text>
  <text x="1120" y="556" text-anchor="end" font-family="Consolas, 'Courier New', monospace" font-size="13" font-weight="600" letter-spacing="2.5" fill="#472425" fill-opacity="0.55">PORTFOLIO &amp; CASE STUDIES — 2026</text>
</svg>
`);

await sharp(svg)
  .jpeg({ quality: 95, mozjpeg: true })
  .toFile("public/og-image.jpg");

console.log("Generated public/og-image.jpg (1200x630)");
