/**
 * Park layout constants, expanded bounds for 4 connected zones, decorative props,
 * and static circular colliders placed clear of all walking paths & interactive objects.
 */

export const PARK_BOUNDS = {
  minX: -25.5,
  maxX: 25.5,
  minZ: -25.5,
  maxZ: 25.5,
}

export const PLAYER_CONFIG = {
  eyeHeight: 1.65,
  radius: 0.55,
  speed: 6.8,
  sprintMultiplier: 1.4,
  spawnPosition: [0, 1.65, 16.5],
  spawnYaw: 0, // facing -Z down the Park Entrance path toward Central Plaza
}

export const DECORATIVE_TREES = [
  // Outer corners & framing so all 4 exploration zones stay sunny and unobstructed
  { id: 'dtree_1', position: [-10.5, 0, 15.5], scale: 1.15, color: '#3ea84b', radius: 0.6 },
  { id: 'dtree_2', position: [10.8, 0, 15.5], scale: 1.1, color: '#4cb952', radius: 0.58 },
  { id: 'dtree_3', position: [-20.5, 0, 10.5], scale: 1.25, color: '#2e9e4f', radius: 0.65 },
  { id: 'dtree_4', position: [20.5, 0, 10.2], scale: 1.18, color: '#58c057', radius: 0.62 },
  { id: 'dtree_5', position: [-21.5, 0, -9.8], scale: 1.28, color: '#34a853', radius: 0.66 },
  { id: 'dtree_6', position: [21.2, 0, -10.5], scale: 1.25, color: '#43b34d', radius: 0.65 },
  { id: 'dtree_7', position: [-11.5, 0, -19.5], scale: 1.2, color: '#52bd54', radius: 0.62 },
  { id: 'dtree_8', position: [11.5, 0, -19.8], scale: 1.22, color: '#2f9d50', radius: 0.62 },
  { id: 'dtree_9', position: [-19.8, 0, 19.2], scale: 1.32, color: '#3ba34a', radius: 0.68 },
  { id: 'dtree_10', position: [19.8, 0, 19.2], scale: 1.3, color: '#4cb852', radius: 0.68 },
  { id: 'dtree_11', position: [-21.0, 0, -19.5], scale: 1.32, color: '#349c48', radius: 0.68 },
  { id: 'dtree_12', position: [21.0, 0, -19.2], scale: 1.25, color: '#56be54', radius: 0.65 },
  { id: 'dtree_13', position: [0.0, 0, -22.2], scale: 1.4, color: '#3ea84b', radius: 0.72 },
  { id: 'dtree_14', position: [-14.2, 0, 8.8], scale: 1.05, color: '#49bc56', radius: 0.55 },
  { id: 'dtree_15', position: [-14.5, 0, -8.5], scale: 1.12, color: '#34a853', radius: 0.58 },
]

export const DECORATIVE_BENCHES = [
  { id: 'dbench_1', position: [-6.8, 0, 15.8], rotation: [0, Math.PI / 2 - 0.12, 0], radius: 1.2 },
  { id: 'dbench_2', position: [13.5, 0, -5.8], rotation: [0, 0, 0], radius: 1.2 },
]

export const DECORATIVE_ROCKS = [
  { id: 'rock_1', position: [-8.4, 0, 6.4], scale: [0.9, 0.55, 0.75], rotation: 0.4, radius: 0.7 },
  { id: 'rock_2', position: [-9.2, 0, 5.6], scale: [0.55, 0.38, 0.5], rotation: 1.2, radius: 0.45 },
  { id: 'rock_3', position: [8.4, 0, 6.2], scale: [1.0, 0.6, 0.8], rotation: 2.0, radius: 0.75 },
  { id: 'rock_4', position: [9.2, 0, 5.5], scale: [0.5, 0.34, 0.48], rotation: 0.8, radius: 0.42 },
  { id: 'rock_5', position: [-11.8, 0, -11.5], scale: [1.1, 0.65, 0.9], rotation: 1.5, radius: 0.82 },
  { id: 'rock_6', position: [12.0, 0, -11.8], scale: [0.85, 0.48, 0.7], rotation: 0.2, radius: 0.65 },
  { id: 'rock_7', position: [-19.4, 0, 4.6], scale: [0.95, 0.52, 0.72], rotation: 1.1, radius: 0.7 },
]

export const FLOWER_CLUSTERS = [
  { position: [-6.4, 0, 11.4], colors: ['#ff6b9d', '#ffb703', '#a78bfa'] },
  { position: [6.8, 0, 11.8], colors: ['#fb7185', '#facc15', '#60a5fa'] },
  { position: [-9.0, 0, -5.2], colors: ['#f472b6', '#fde047', '#fb923c'] },
  { position: [-13.4, 0, 5.2], colors: ['#38bdf8', '#facc15', '#e879f9'] },
  { position: [-13.8, 0, -4.8], colors: ['#facc15', '#f87171', '#ffffff'] },
  { position: [-18.4, 0, -0.4], colors: ['#c084fc', '#facc15', '#fb7185'] },
  { position: [9.6, 0, 5.4], colors: ['#facc15', '#f472b6', '#60a5fa'] },
  { position: [9.4, 0, -5.6], colors: ['#fb923c', '#fde047', '#f472b6'] },
  { position: [18.8, 0, 0.2], colors: ['#f472b6', '#a78bfa', '#facc15'] },
]

export const PLAYGROUND_CENTER = [0, 0, -15.2]

export const PLAYGROUND_COLLIDERS = [
  // Slide tower & chute (shifted north slightly to give Cube & Hemisphere lots of breathing room)
  { type: 'circle', x: -2.8, z: -15.2, radius: 1.45 },
  { type: 'circle', x: -1.0, z: -15.2, radius: 1.1 },
  // Seesaw center pivot
  { type: 'circle', x: 3.4, z: -15.0, radius: 0.85 },
  // Swing frame posts
  { type: 'circle', x: -1.8, z: -18.8, radius: 0.45 },
  { type: 'circle', x: 2.2, z: -18.8, radius: 0.45 },
  // Garden Shelter wooden corner posts (East Zone, wide open inside so kids walk freely!)
  { type: 'circle', x: 13.6, z: -5.0, radius: 0.25 },
  { type: 'circle', x: 18.8, z: -5.0, radius: 0.25 },
  { type: 'circle', x: 13.6, z: 5.0, radius: 0.25 },
  { type: 'circle', x: 18.8, z: 5.0, radius: 0.25 },
  // Central Plaza animated water fountain
  { type: 'circle', x: 0, z: 0, radius: 1.78 },
]

export const STATIC_COLLIDERS = [
  ...DECORATIVE_TREES.map((t) => ({
    type: 'circle',
    x: t.position[0],
    z: t.position[2],
    radius: t.radius,
  })),
  ...DECORATIVE_BENCHES.map((b) => ({
    type: 'circle',
    x: b.position[0],
    z: b.position[2],
    radius: b.radius,
  })),
  ...DECORATIVE_ROCKS.map((r) => ({
    type: 'circle',
    x: r.position[0],
    z: r.position[2],
    radius: r.radius,
  })),
  ...PLAYGROUND_COLLIDERS,
]
