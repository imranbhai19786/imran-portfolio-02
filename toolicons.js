// The tools that fly out of the mouse wheel. draw(g) paints on a 256 x 256 tile, already clipped to its rounded shape.
const letters = (text, color, size = 122) => (g) => { g.fillStyle = color; g.font = `800 ${size}px Archivo, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, 128, 137); };
const fade = (a, b) => (g) => { const f = g.createLinearGradient(0, 0, 256, 256); f.addColorStop(0, a); f.addColorStop(1, b); return f; };
const line = (g, color, w = 13) => { g.strokeStyle = color; g.fillStyle = color; g.lineWidth = w; g.lineCap = g.lineJoin = "round"; };
const spark = (g, x, y, r, color) => { g.fillStyle = color; g.beginPath(); g.moveTo(x, y - r); g.quadraticCurveTo(x, y, x + r, y); g.quadraticCurveTo(x, y, x, y + r); g.quadraticCurveTo(x, y, x - r, y); g.quadraticCurveTo(x, y, x, y - r); g.fill(); };
const figma = (g, k = 1, dx = 0) => { // five coloured pieces
  const r = 29 * k, x = 128 + dx, y = 128 - r * 3, p = (c, l, t, round) => { g.fillStyle = c; g.beginPath(); g.roundRect(l, t, 2 * r, 2 * r, round.map((v) => v * r)); g.fill(); };
  p("#F24E1E", x - 2 * r, y, [1, 0, 0, 1]); p("#FF7262", x, y, [0, 1, 1, 0]); p("#A259FF", x - 2 * r, y + 2 * r, [1, 0, 0, 1]); p("#1ABCFE", x, y + 2 * r, [1, 1, 1, 1]); p("#0ACF83", x - 2 * r, y + 4 * r, [1, 0, 1, 1]);
};
const canva = (g) => { g.fillStyle = "#fff"; g.font = "italic 700 168px 'Playfair Display', Georgia, serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("C", 122, 134); };

export const HERO_TOOLS = [
  { name: "Photoshop", bg: "#001E36", edge: "#31A8FF", draw: letters("Ps", "#31A8FF") },
  { name: "Figma", bg: "#1E1B26", edge: "#A259FF", draw: (g) => figma(g) },
  { name: "Google Stitch", bg: "#F8F7FF", edge: "#8B5CF6", draw: (g) => { line(g, "#5B3DF5", 17); g.setLineDash([26, 27]); g.beginPath(); g.moveTo(182, 78); g.bezierCurveTo(120, 32, 50, 84, 100, 120); g.bezierCurveTo(140, 146, 200, 140, 178, 186); g.bezierCurveTo(156, 218, 104, 208, 72, 180); g.stroke(); g.setLineDash([]); } },
  { name: "Illustrator", bg: "#330000", edge: "#FF9A00", draw: letters("Ai", "#FF9A00") },
  { name: "Adobe XD", bg: "#470137", edge: "#FF61F6", draw: letters("Xd", "#FF61F6") },
  { name: "Adobe Firefly", bg: fade("#7A0C0C", "#E0341F"), edge: "#FF8A73", draw: letters("Ff", "#fff") },
  { name: "InDesign", bg: "#49021F", edge: "#FF3366", draw: letters("Id", "#FF3366") },
  { name: "Framer", bg: "#0B0B12", edge: "#0099FF", draw: (g) => { g.fillStyle = "#fff"; g.beginPath(); g.moveTo(76, 52); g.lineTo(180, 52); g.lineTo(180, 104); g.lineTo(128, 104); g.closePath(); g.moveTo(76, 104); g.lineTo(128, 104); g.lineTo(180, 156); g.lineTo(76, 156); g.closePath(); g.moveTo(76, 156); g.lineTo(128, 156); g.lineTo(128, 208); g.closePath(); g.fill(); } },
  { name: "Figma AI", bg: "#1E1B26", edge: "#D8B4FE", draw: (g) => { figma(g, 0.82, -20); spark(g, 190, 80, 36, "#fff"); spark(g, 204, 142, 18, "#D8B4FE"); } },
  { name: "CorelDRAW", bg: "#06300F", edge: "#6BE33A", draw: (g) => { g.fillStyle = "#6BE33A"; g.beginPath(); g.ellipse(128, 106, 62, 64, 0, Math.PI, 0); g.quadraticCurveTo(178, 150, 141, 186); g.lineTo(115, 186); g.quadraticCurveTo(78, 150, 66, 106); g.fill(); line(g, "#06300F", 8); [-26, 0, 26].forEach((x) => { g.beginPath(); g.moveTo(128, 42); g.quadraticCurveTo(128 + x * 1.5, 100, 128 + x * 0.42, 186); g.stroke(); }); g.fillStyle = "#F8F7FF"; g.beginPath(); g.roundRect(110, 194, 36, 24, 7); g.fill(); } },
  { name: "Wireframing", bg: "#21143A", edge: "#D8B4FE", draw: (g) => { line(g, "#D8B4FE"); g.strokeRect(54, 60, 148, 136); g.beginPath(); g.moveTo(54, 98); g.lineTo(202, 98); g.moveTo(74, 118); g.lineTo(122, 176); g.moveTo(122, 118); g.lineTo(74, 176); g.moveTo(148, 126); g.lineTo(182, 126); g.moveTo(148, 158); g.lineTo(182, 158); g.stroke(); } },
  { name: "Canva Magic Studio", bg: fade("#7D2AE8", "#F0649B"), edge: "#F7C6FF", draw: (g) => { canva(g); spark(g, 192, 72, 34, "#fff"); spark(g, 60, 196, 20, "#fff"); } },
  { name: "Canva", bg: fade("#00C4CC", "#7D2AE8"), edge: "#8FF0F4", draw: canva },
  { name: "Prototyping", bg: "#21143A", edge: "#A77BFA", draw: (g) => { line(g, "#C9A2FD"); g.strokeRect(44, 56, 58, 82); g.strokeRect(154, 118, 58, 82); g.beginPath(); g.moveTo(102, 84); g.bezierCurveTo(176, 78, 183, 80, 183, 106); g.moveTo(166, 92); g.lineTo(183, 110); g.lineTo(200, 92); g.stroke(); } },
  { name: "Midjourney", bg: "#F8F7FF", edge: "#21143A", draw: (g) => { line(g, "#21143A", 11); g.beginPath(); g.moveTo(112, 46); g.quadraticCurveTo(168, 96, 160, 160); g.lineTo(108, 164); g.quadraticCurveTo(130, 104, 112, 46); g.fill(); g.beginPath(); g.moveTo(90, 74); g.quadraticCurveTo(100, 126, 84, 164); g.lineTo(54, 164); g.quadraticCurveTo(82, 124, 90, 74); g.fill(); g.beginPath(); g.moveTo(44, 184); g.quadraticCurveTo(128, 200, 212, 178); g.quadraticCurveTo(194, 214, 158, 212); g.lineTo(76, 212); g.quadraticCurveTo(54, 206, 44, 184); g.fill(); } },
  { name: "Photopea", bg: "#053B35", edge: "#1FD3BE", draw: (g) => { line(g, "#1FD3BE", 24); g.beginPath(); g.moveTo(80, 204); g.lineTo(80, 118); g.arc(130, 118, 50, Math.PI, Math.PI * 2.75); g.stroke(); g.beginPath(); g.arc(130, 118, 12, 0, 7); g.fill(); } },
  { name: "Responsive Design", bg: "#21143A", edge: "#8B5CF6", draw: (g) => { line(g, "#D8B4FE"); g.strokeRect(42, 62, 148, 100); g.beginPath(); g.moveTo(84, 196); g.lineTo(136, 196); g.moveTo(110, 166); g.lineTo(110, 192); g.stroke(); g.fillStyle = "#21143A"; g.beginPath(); g.roundRect(152, 104, 62, 104, 12); g.fill(); g.strokeStyle = "#fff"; g.stroke(); } },
  { name: "Leonardo AI", bg: fade("#2A0E5C", "#8B2FE8"), edge: "#E0A3FF", draw: letters("Le", "#fff") },
  { name: "Ideogram", bg: "#F8F7FF", edge: "#6D3BEB", draw: (g) => { line(g, "#21143A", 15); g.beginPath(); g.arc(128, 128, 74, 0, 7); g.stroke(); g.beginPath(); g.arc(128, 128, 40, 0.5, 5.2); g.stroke(); g.fillStyle = "#6D3BEB"; g.beginPath(); g.arc(128, 128, 14, 0, 7); g.fill(); } },
];
