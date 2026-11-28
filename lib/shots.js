// The shot list. Each section of the page is one shot: where the camera stands, what it looks at,
// its lens (vertical field of view) and how far it is rolled. Scrolling moves the camera from one
// shot to the next.

const v = (x, y, z) => [x, y, z];

// where each project's screen stands in the studio
export const stations = [
  { id: "assess-pro", pos: v(-3.4, 2.3, -14), rot: v(0, 0.38, 0) },
  { id: "amc-ladder", pos: v(3.6, 2.7, -26), rot: v(0, -0.42, 0) },
  { id: "happily-health", pos: v(0, 0.06, -38), rot: v(-Math.PI / 2, 0, 0) },
  { id: "credr", pos: v(-3.8, 2.1, -50), rot: v(0, 0.62, 0) },
  { id: "myclnq", pos: v(3.2, 1.6, -62), rot: v(-0.22, -0.32, 0) },
  { id: "accelecom", pos: v(0, 2.5, -74), rot: v(0, 0, 0) },
];

// a point in front of a station's screen, `d` units out along its facing direction
function front(i, d, lift = 0, side = 0) {
  const { pos, rot } = stations[i];
  const nx = Math.sin(rot[1]) * Math.cos(rot[0]);
  const nz = Math.cos(rot[1]) * Math.cos(rot[0]);
  const ny = -Math.sin(rot[0]);
  return v(pos[0] + nx * d + side, pos[1] + ny * d + lift, pos[2] + nz * d);
}

// slide a shot sideways along the screen's own width, so the screen sits clear of the words card
// (card on the left: camera steps left and the screen lands on the right, and the other way round)
function aside(shot, i, amount) {
  const ry = stations[i].rot[1];
  const dx = Math.cos(ry) * amount;
  const dz = -Math.sin(ry) * amount;
  const move = (q) => v(q[0] + dx, q[1], q[2] + dz);
  return { ...shot, pos: move(shot.pos), look: move(shot.look) };
}

const raw = [
  { id: "top", name: "Wide", pos: v(0, 1.4, 16), look: v(0, 0.9, 0), fov: 42, roll: 0 },
  { id: "about", name: "Low angle", pos: v(-3.2, 0.25, 6.5), look: v(0.8, 3.4, 0), fov: 60, roll: 0 },
  { id: "work-assess-pro", name: "Close-up", pos: front(0, 6.2, 0.2), look: stations[0].pos, fov: 40, roll: 0 },
  { id: "work-amc-ladder", name: "Dutch angle", pos: front(1, 6.4, -0.6), look: stations[1].pos, fov: 42, roll: 0.16 },
  { id: "work-happily-health", name: "Overhead", pos: v(0, 9.5, -36.2), look: stations[2].pos, fov: 46, roll: 0 },
  { id: "work-credr", name: "Tracking", pos: front(3, 6.2, 0.6, 1.6), look: stations[3].pos, fov: 42, roll: -0.04 },
  { id: "work-myclnq", name: "High angle", pos: front(4, 6.2, 3.2), look: stations[4].pos, fov: 44, roll: 0 },
  { id: "work-accelecom", name: "Three-quarter", pos: v(-4.6, 3.4, -68.6), look: stations[5].pos, fov: 44, roll: 0.03 },
  { id: "figures", name: "Crane up", pos: v(3.2, 7, -80), look: v(3.2, 2.6, -92), fov: 54, roll: 0 },
  { id: "stack", name: "Top shot", pos: v(0, 13, -103.5), look: v(0, 0, -105), fov: 50, roll: 0.35 },
  { id: "contact", name: "Pull back", pos: v(16, 22, 12), look: v(0, 0, -46), fov: 50, roll: 0 },
];

export const shots = raw.map((s, n) => (n >= 2 && n <= 7 ? aside(s, n - 2, (n - 2) % 2 ? 1.5 : -1.5) : s));
// phones keep the words at the bottom of the screen, so no sideways shift there
export const phoneShots = raw;

export const SHOT_VH = 125; // each shot is this tall in the page, in vh
