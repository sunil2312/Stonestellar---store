// Draws a stone-textured SVG placeholder sized like a final product photo.
// Real photos replace these files later without layout changes.
export function stonePlaceholderSvg(opts: {
  label: string;
  base: string; // hex color of the stone
  vein?: string; // hex color of veining
  seed: number;
  width?: number;
  height?: number;
}) {
  const { label, base, vein = "#ffffff", seed, width = 1600, height = 1200 } = opts;
  const safe = label.replace(/[<>&"]/g, "");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="5" seed="${seed}" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.6 1.1" result="veins"/>
      <feFlood flood-color="${vein}" result="vc"/>
      <feComposite in="vc" in2="veins" operator="in" result="v"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${seed + 7}" result="fine"/>
      <feColorMatrix in="fine" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.18 0" result="speck"/>
      <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="v"/><feMergeNode in="speck"/></feMerge>
    </filter>
  </defs>
  <rect width="100%" height="100%" fill="${base}" filter="url(#grain)"/>
  <rect x="${width / 2 - 260}" y="${height - 110}" width="520" height="56" rx="28" fill="rgba(0,0,0,0.45)"/>
  <text x="50%" y="${height - 73}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="24" letter-spacing="3" fill="#fff">PLACEHOLDER · ${safe.toUpperCase()}</text>
</svg>`;
}
