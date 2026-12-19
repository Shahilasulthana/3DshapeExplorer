/**
 * Central catalog of all 4 exploration zones and all 16 interactive learning objects
 * (8 2D shapes + 8 3D shapes).
 */

export const EXPLORATION_ZONES = [
  {
    id: 'entrance',
    name: 'Park Entrance',
    emoji: '🚪',
    color: '#0ea5e9',
    signPosition: [0, 0, 14.5],
    bounds: { minX: -9, maxX: 9, minZ: 4.5, maxZ: 20 },
  },
  {
    id: 'garden',
    name: 'Nature Garden',
    emoji: '🌿',
    color: '#22c55e',
    signPosition: [-8.2, 0, 0],
    bounds: { minX: -24, maxX: -7.5, minZ: -8.5, maxZ: 8.5 },
  },
  {
    id: 'playground',
    name: 'Playground',
    emoji: '🛝',
    color: '#f59e0b',
    signPosition: [0, 0, -7.2],
    bounds: { minX: -9, maxX: 9, minZ: -23, maxZ: -6.5 },
  },
  {
    id: 'shelter',
    name: 'Garden Shelter',
    emoji: '🏡',
    color: '#a855f7',
    signPosition: [8.2, 0, 0],
    bounds: { minX: 7.5, maxX: 24, minZ: -8.5, maxZ: 8.5 },
  },
]

export const ZONES_BY_ID = Object.fromEntries(
  EXPLORATION_ZONES.map((z) => [z.id, z])
)

export function getZoneForPosition(x, z) {
  for (const zone of EXPLORATION_ZONES) {
    const b = zone.bounds
    if (x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ) {
      return zone
    }
  }
  return { id: 'plaza', name: 'Central Plaza', emoji: '☀️', color: '#eab308' }
}

export const LEARNING_OBJECTS = [
  /* =========================================================
     PARK ENTRANCE (2D: Square, Rectangle, Octagon | 3D: Cuboid)
  ========================================================= */
  {
    id: 'octagon_01',
    name: 'Stop Sign',
    concept: 'octagon',
    shapeName: 'Octagon',
    dimension: '2D',
    dimensionLabel: '2D Shape',
    zone: 'entrance',
    zoneName: 'Park Entrance',
    color: '#ef4444',
    accentColor: '#ef4444',
    badgeEmoji: '🛑',
    description: 'The stop sign face is a flat octagon',
    explanation:
      'An octagon is a flat 2D shape with 8 straight sides and 8 corners. Just like a red stop sign near the park entrance!',
    properties: {
      sides: '8',
      vertices: '8',
      faces: null,
      edges: null,
    },
    examples: ['Stop sign', 'Some wall clocks', 'Umbrella top view'],
    funFact: '"Octo" means eight — just like an octopus has 8 arms!',
    dimensionTip:
      'An octagon is a flat 2D polygon drawn on the sign face, not a solid 3D block.',
    position: [-3.9, 0, 11.4],
    rotation: [0, 0.55, 0],
    interactDistance: 6.5,
    promptLabel: 'Explore the Octagon',
    collider: { type: 'circle', x: -3.9, z: 11.4, radius: 0.55 },
    beaconHeight: 2.95,
  },
  {
    id: 'bench_01',
    name: 'Park Bench Seat',
    concept: 'rectangle',
    shapeName: 'Rectangle',
    dimension: '2D',
    dimensionLabel: '2D Shape',
    zone: 'entrance',
    zoneName: 'Park Entrance',
    color: '#e69138',
    accentColor: '#f59e0b',
    badgeEmoji: '🪑',
    description: 'The flat seat of the bench is a rectangle',
    explanation:
      'A rectangle is a flat 2D shape with 4 straight sides and 4 square corners. Two opposite sides are long and the other two are short!',
    properties: {
      sides: '4 (2 long, 2 short)',
      vertices: '4',
      faces: null,
      edges: null,
    },
    examples: ['Door', 'Book cover', 'Window pane'],
    funFact: 'Every corner of a rectangle is a perfect right angle, like the letter L!',
    dimensionTip:
      'A rectangle is a flat 2D shape on top of the seat. A solid box with rectangular faces is called a cuboid (3D).',
    position: [4.2, 0, 11.2],
    rotation: [0, -Math.PI / 2 - 0.35, 0],
    interactDistance: 6.5,
    promptLabel: 'Explore the Rectangle',
    collider: { type: 'circle', x: 4.2, z: 11.2, radius: 1.35 },
    beaconHeight: 2.35,
  },
  {
    id: 'square_01',
    name: 'Garden Tile Board',
    concept: 'square',
    shapeName: 'Square',
    dimension: '2D',
    dimensionLabel: '2D Shape',
    zone: 'entrance',
    zoneName: 'Park Entrance',
    color: '#3b82f6',
    accentColor: '#3b82f6',
    badgeEmoji: '🟦',
    description: 'The blue park tile face is a square',
    explanation:
      'A square is a flat 2D shape with 4 equal straight sides and 4 square corners. Every side is the exact same length!',
    properties: {
      sides: '4 equal',
      vertices: '4',
      faces: null,
      edges: null,
    },
    examples: ['Chessboard square', 'Window tile', 'Crackers'],
    funFact: 'A square is a special kind of rectangle where all 4 sides match!',
    dimensionTip:
      'A square is flat (2D). When you stack squares into a solid 3D box with 6 equal sides, you get a cube!',
    position: [-3.9, 0, 6.2],
    rotation: [0, 0.55, 0],
    interactDistance: 6.5,
    promptLabel: 'Explore the Square',
    collider: { type: 'circle', x: -3.9, z: 6.2, radius: 0.65 },
    beaconHeight: 2.65,
  },
  {
    id: 'cuboid_01',
    name: 'Storage Crate',
    concept: 'cuboid',
    shapeName: 'Cuboid',
    dimension: '3D',
    dimensionLabel: '3D Shape',
    zone: 'entrance',
    zoneName: 'Park Entrance',
    color: '#06b6d4',
    accentColor: '#06b6d4',
    badgeEmoji: '📦',
    description: 'This long wooden park crate is a cuboid',
    explanation:
      'A cuboid is a 3D box shape with 6 rectangular faces, 12 edges, and 8 corners. Unlike a cube, some sides are longer than others!',
    properties: {
      faces: '6 rectangular',
      edges: '12',
      vertices: '8',
      sides: null,
    },
    examples: ['Brick', 'Cereal box', 'Shoe box'],
    funFact: 'Look around your room — refrigerators, books, and TVs are cuboids!',
    dimensionTip:
      'A cuboid is 3D because it has length, width, and height. Its flat sides are 2D rectangles!',
    position: [4.0, 0, 6.2],
    rotation: [0, -0.45, 0],
    interactDistance: 6.5,
    promptLabel: 'Explore the Cuboid',
    collider: { type: 'circle', x: 4.0, z: 6.2, radius: 1.05 },
    beaconHeight: 2.35,
  },

  /* =========================================================
     NATURE GARDEN (2D: Circle, Oval, Hexagon | 3D: Cylinder)
  ========================================================= */
  {
    id: 'tree_01',
    name: 'Tree Trunk',
    concept: 'cylinder',
    shapeName: 'Cylinder',
    dimension: '3D',
    dimensionLabel: '3D Shape',
    zone: 'garden',
    zoneName: 'Nature Garden',
    color: '#8B5A2B',
    accentColor: '#3aa655',
    badgeEmoji: '🪵',
    description: 'A tree trunk resembles a cylinder',
    explanation:
      'A cylinder is a 3D shape with 2 flat circular faces and 1 curved surface that wraps around like a tube.',
    properties: {
      faces: '3 (2 flat, 1 curved)',
      edges: '2 curved',
      vertices: '0',
      sides: null,
    },
    examples: ['Soup can', 'Drum', 'Rolling pin'],
    funFact: 'Because a cylinder is round on the side, it can roll smoothly across the ground!',
    dimensionTip:
      'A cylinder is 3D — you can walk all the way around it. The flat ends on top and bottom are 2D circles.',
    position: [-11.4, 0, 3.8],
    rotation: [0, 0.35, 0],
    interactDistance: 6.5,
    promptLabel: 'Explore the Cylinder',
    collider: { type: 'circle', x: -11.4, z: 3.8, radius: 0.72 },
    beaconHeight: 4.5,
  },
  {
    id: 'flower_01',
    name: 'Flower Centre',
    concept: 'circle',
    shapeName: 'Circle',
    dimension: '2D',
    dimensionLabel: '2D Shape',
    zone: 'garden',
    zoneName: 'Nature Garden',
    color: '#facc15',
    accentColor: '#eab308',
    badgeEmoji: '🌼',
    description: 'The middle of the flower is a circle',
    explanation:
      'A circle is a completely round 2D shape with 1 curved edge and no straight sides or corners.',
    properties: {
      sides: '0 straight (1 curved)',
      vertices: '0',
      faces: null,
      edges: null,
    },
    examples: ['Clock face', 'Coin', 'Pizza'],
    funFact: 'Every point along a circle is the exact same distance from its middle!',
    dimensionTip:
      'A circle is a flat 2D shape with no thickness. A sphere (like the playground ball) is a round 3D shape you can hold!',
    position: [-10.8, 0, -2.8],
    rotation: [0, 1.35, 0],
    interactDistance: 6.5,
    promptLabel: 'Explore the Circle',
    collider: { type: 'circle', x: -10.8, z: -2.8, radius: 0.75 },
    beaconHeight: 2.25,
  },
  {
    id: 'oval_01',
    name: 'Garden Oval Plaque',
    concept: 'oval',
    shapeName: 'Oval',
    dimension: '2D',
    dimensionLabel: '2D Shape',
    zone: 'garden',
    zoneName: 'Nature Garden',
    color: '#ec4899',
    accentColor: '#ec4899',
    badgeEmoji: '🥚',
    description: 'This garden mirror plaque is an oval',
    explanation:
      'An oval is a smooth, stretched round 2D shape — like a circle that was gently pulled longer! It has no corners.',
    properties: {
      sides: '0 straight (1 curved)',
      vertices: '0',
      faces: null,
      edges: null,
    },
    examples: ['Egg outline', 'Oval mirror', 'Running track'],
    funFact: 'The path planets travel around the Sun is shaped like an oval!',
    dimensionTip:
      'An oval is flat (2D) like a circle, just stretched wider one way.',
    position: [-16.2, 0, 2.8],
    rotation: [0, 1.3, 0],
    interactDistance: 6.5,
    promptLabel: 'Explore the Oval',
    collider: { type: 'circle', x: -16.2, z: 2.8, radius: 0.7 },
    beaconHeight: 2.6,
  },
  {
    id: 'hexagon_01',
    name: 'Bee Hotel Frame',
    concept: 'hexagon',
    shapeName: 'Hexagon',
    dimension: '2D',
    dimensionLabel: '2D Shape',
    zone: 'garden',
    zoneName: 'Nature Garden',
    color: '#fbbf24',
    accentColor: '#d97706',
    badgeEmoji: '🐝',
    description: 'The front of this bee hotel is a hexagon',
    explanation:
      'A hexagon is a flat 2D shape with 6 straight sides and 6 corners. Honeybees love building hexagon honeycombs!',
    properties: {
      sides: '6',
      vertices: '6',
      faces: null,
      edges: null,
    },
    examples: ['Honeycomb cell', 'Snowflake', 'Bolt head'],
    funFact: 'Hexagons fit together with zero gaps — that saves bees lots of wax!',
    dimensionTip:
      'A hexagon is a flat 2D shape with 6 equal sides on the front of the bee hotel.',
    position: [-16.2, 0, -2.8],
    rotation: [0, 1.35, 0],
    interactDistance: 6.5,
    promptLabel: 'Explore the Hexagon',
    collider: { type: 'circle', x: -16.2, z: -2.8, radius: 0.68 },
    beaconHeight: 2.75,
  },

  /* =========================================================
     PLAYGROUND (3D: Sphere, Cone, Cube, Hemisphere)
  ========================================================= */
  {
    id: 'ball_01',
    name: 'Playground Ball',
    concept: 'sphere',
    shapeName: 'Sphere',
    dimension: '3D',
    dimensionLabel: '3D Shape',
    zone: 'playground',
    zoneName: 'Playground',
    color: '#ff595e',
    accentColor: '#ef4444',
    badgeEmoji: '⚽',
    description: 'A playground ball is a sphere',
    explanation:
      'A sphere is a completely round 3D shape. It has 1 smooth curved surface, 0 edges, and 0 corners — it looks the same from every direction!',
    properties: {
      faces: '1 curved surface',
      edges: '0',
      vertices: '0',
      sides: null,
    },
    examples: ['Football', 'Orange', 'Soap bubble'],
    funFact: 'Earth and the Moon are giant spheres floating in space!',
    dimensionTip:
      'A sphere is 3D so it can roll in any direction. A flat circle drawn on paper is 2D.',
    position: [-2.8, 0, -9.8],
    rotation: [0, 0, 0],
    interactDistance: 6.5,
    promptLabel: 'Explore the Sphere',
    collider: { type: 'circle', x: -2.8, z: -9.8, radius: 0.78 },
    beaconHeight: 1.9,
  },
  {
    id: 'cone_01',
    name: 'Traffic Cone',
    concept: 'cone',
    shapeName: 'Cone',
    dimension: '3D',
    dimensionLabel: '3D Shape',
    zone: 'playground',
    zoneName: 'Playground',
    color: '#ff7b00',
    accentColor: '#f97316',
    badgeEmoji: '🚧',
    description: 'A traffic cone body is shaped like a cone',
    explanation:
      'A cone is a 3D shape with 1 flat circular base, 1 curved side, and 1 pointed tip at the top called an apex.',
    properties: {
      faces: '2 (1 circle, 1 curved)',
      edges: '1 curved',
      vertices: '1 (apex)',
      sides: null,
    },
    examples: ['Ice cream cone', 'Party hat', 'Megaphone'],
    funFact: 'If you roll a cone on its side, it spins around in a circle!',
    dimensionTip:
      'A cone is 3D with a flat 2D circle underneath and a pointy tip on top.',
    position: [3.2, 0, -9.6],
    rotation: [0, -0.4, 0],
    interactDistance: 6.5,
    promptLabel: 'Explore the Cone',
    collider: { type: 'circle', x: 3.2, z: -9.6, radius: 0.62 },
    beaconHeight: 2.08,
  },
  {
    id: 'cube_01',
    name: 'Play Block',
    concept: 'cube',
    shapeName: 'Cube',
    dimension: '3D',
    dimensionLabel: '3D Shape',
    zone: 'playground',
    zoneName: 'Playground',
    color: '#8b5cf6',
    accentColor: '#8b5cf6',
    badgeEmoji: '🎲',
    description: 'This colorful play block is a cube',
    explanation:
      'A cube is a 3D shape made of 6 equal flat square faces! It has 12 straight edges and 8 corners.',
    properties: {
      faces: '6 equal squares',
      edges: '12',
      vertices: '8',
      sides: null,
    },
    examples: ['Dice', 'Ice cube', 'Rubik’s Cube'],
    funFact: 'Every single edge on a cube is the exact same length!',
    dimensionTip:
      'A cube is 3D and chunky, whereas each flat side painted on it is a 2D square.',
    position: [-5.6, 0, -13.0],
    rotation: [0, 0.48, 0],
    interactDistance: 6.5,
    promptLabel: 'Explore the Cube',
    collider: { type: 'circle', x: -5.6, z: -13.0, radius: 0.82 },
    beaconHeight: 2.25,
  },
  {
    id: 'hemisphere_01',
    name: 'Dome Seat',
    concept: 'hemisphere',
    shapeName: 'Hemisphere',
    dimension: '3D',
    dimensionLabel: '3D Shape',
    zone: 'playground',
    zoneName: 'Playground',
    color: '#14b8a6',
    accentColor: '#14b8a6',
    badgeEmoji: '🥣',
    description: 'This playground dome seat is a hemisphere',
    explanation:
      'A hemisphere is exactly half of a sphere! It is a 3D shape with 1 curved dome surface and 1 flat circular bottom.',
    properties: {
      faces: '2 (1 circle, 1 curved)',
      edges: '1 curved',
      vertices: '0',
      sides: null,
    },
    examples: ['Soup bowl', 'Igloo dome', 'Half orange'],
    funFact: '"Hemi" means half — so hemisphere literally means "half sphere"!',
    dimensionTip:
      'Put two matching hemispheres flat-side together and you make a whole 3D sphere!',
    position: [5.6, 0, -13.2],
    rotation: [0, 0, 0],
    interactDistance: 6.5,
    promptLabel: 'Explore the Hemisphere',
    collider: { type: 'circle', x: 5.6, z: -13.2, radius: 0.9 },
    beaconHeight: 2.0,
  },

  /* =========================================================
     GARDEN SHELTER (2D: Triangle, Pentagon | 3D: Triangular Prism, Pyramid)
  ========================================================= */
  {
    id: 'triangle_01',
    name: 'Pennant Flag Sign',
    concept: 'triangle',
    shapeName: 'Triangle',
    dimension: '2D',
    dimensionLabel: '2D Shape',
    zone: 'shelter',
    zoneName: 'Garden Shelter',
    color: '#10b981',
    accentColor: '#10b981',
    badgeEmoji: '🔺',
    description: 'The flat sign plate is a triangle',
    explanation:
      'A triangle is a flat 2D shape with 3 straight sides and 3 corners. It is the strongest shape for building bridges and roofs!',
    properties: {
      sides: '3',
      vertices: '3',
      faces: null,
      edges: null,
    },
    examples: ['Pizza slice', 'Yield sign', 'Sailboat sail'],
    funFact: '"Tri" means three — like a tricycle with 3 wheels!',
    dimensionTip:
      'A triangle is flat (2D). When you stretch a triangle into a 3D tent shape, it becomes a triangular prism!',
    position: [11.2, 0, 3.6],
    rotation: [0, -1.3, 0],
    interactDistance: 6.5,
    promptLabel: 'Explore the Triangle',
    collider: { type: 'circle', x: 11.2, z: 3.6, radius: 0.6 },
    beaconHeight: 2.75,
  },
  {
    id: 'pentagon_01',
    name: 'Birdhouse Front',
    concept: 'pentagon',
    shapeName: 'Pentagon',
    dimension: '2D',
    dimensionLabel: '2D Shape',
    zone: 'shelter',
    zoneName: 'Garden Shelter',
    color: '#6366f1',
    accentColor: '#6366f1',
    badgeEmoji: '🏠',
    description: 'The painted birdhouse front is a pentagon',
    explanation:
      'A pentagon is a flat 2D shape with 5 straight sides and 5 corners — just like a tiny house shape!',
    properties: {
      sides: '5',
      vertices: '5',
      faces: null,
      edges: null,
    },
    examples: ['Home plate (baseball)', 'House outline', 'Some road signs'],
    funFact: '"Penta" means five — a pentagon always has 5 sides and 5 corners!',
    dimensionTip:
      'A pentagon is a flat 2D shape painted on the birdhouse front panel.',
    position: [11.0, 0, -2.8],
    rotation: [0, -1.35, 0],
    interactDistance: 6.5,
    promptLabel: 'Explore the Pentagon',
    collider: { type: 'circle', x: 11.0, z: -2.8, radius: 0.66 },
    beaconHeight: 2.8,
  },
  {
    id: 'tri_prism_01',
    name: 'Reading Tent Roof',
    concept: 'triangular_prism',
    shapeName: 'Triangular Prism',
    dimension: '3D',
    dimensionLabel: '3D Shape',
    zone: 'shelter',
    zoneName: 'Garden Shelter',
    color: '#f97316',
    accentColor: '#f97316',
    badgeEmoji: '⛺',
    description: 'This tent canopy is a triangular prism',
    explanation:
      'A triangular prism is a 3D shape with 2 matching triangle ends and 3 flat rectangular sides connecting them — just like a camping tent!',
    properties: {
      faces: '5 (2 triangles, 3 rectangles)',
      edges: '9',
      vertices: '6',
      sides: null,
    },
    examples: ['Camping tent', 'House roof', 'Toblerone box'],
    funFact: 'Glass triangular prisms can split sunlight into a colorful rainbow!',
    dimensionTip:
      'Unlike a flat 2D triangle, a triangular prism is a solid 3D shape you can walk around.',
    position: [16.2, 0, 2.8],
    rotation: [0, -0.55, 0],
    interactDistance: 6.8,
    promptLabel: 'Explore the Triangular Prism',
    collider: { type: 'circle', x: 16.2, z: 2.8, radius: 1.2 },
    beaconHeight: 2.5,
  },
  {
    id: 'pyramid_01',
    name: 'Golden Pyramid Sculpture',
    concept: 'pyramid',
    shapeName: 'Pyramid',
    dimension: '3D',
    dimensionLabel: '3D Shape',
    zone: 'shelter',
    zoneName: 'Garden Shelter',
    color: '#eab308',
    accentColor: '#ca8a04',
    badgeEmoji: '🔺',
    description: 'This shelter garden sculpture is a pyramid',
    explanation:
      'A square pyramid is a 3D shape with 1 flat square base and 4 triangular sides that meet at a single pointy top!',
    properties: {
      faces: '5 (1 square, 4 triangles)',
      edges: '8',
      vertices: '5',
      sides: null,
    },
    examples: ['Pyramids of Egypt', 'Gazebo roof', 'Decorative paperweight'],
    funFact: 'Ancient pyramids in Egypt have stood tall for over 4,500 years!',
    dimensionTip:
      'A pyramid has a flat square base, while a cone has a round circle base — both are 3D shapes with a pointy top!',
    position: [16.2, 0, -2.8],
    rotation: [0, 0.45, 0],
    interactDistance: 6.5,
    promptLabel: 'Explore the Pyramid',
    collider: { type: 'circle', x: 16.2, z: -2.8, radius: 0.9 },
    beaconHeight: 2.8,
  },
]

export const LEARNING_OBJECTS_BY_ID = Object.fromEntries(
  LEARNING_OBJECTS.map((item) => [item.id, item])
)

export const SHAPES_2D = LEARNING_OBJECTS.filter((item) => item.dimension === '2D')
export const SHAPES_3D = LEARNING_OBJECTS.filter((item) => item.dimension === '3D')

export const TOTAL_SHAPES = LEARNING_OBJECTS.length
export const TOTAL_2D_SHAPES = SHAPES_2D.length
export const TOTAL_3D_SHAPES = SHAPES_3D.length
export const POINTS_PER_ACTIVITY = 10
