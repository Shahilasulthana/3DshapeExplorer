/**
 * Quiz question bank for all 16 shapes, separated from object components and quiz UI.
 * First wrong attempt shows `retryHint` WITHOUT revealing `correctAnswer`.
 */

export const QUESTIONS = {
  // === Park Entrance ===
  octagon_01: {
    id: 'q_octagon_01',
    objectId: 'octagon_01',
    question: 'Which 2D shape is the face of the red Stop Sign?',
    options: ['Hexagon', 'Pentagon', 'Octagon', 'Square'],
    correctAnswer: 'Octagon',
    retryHint:
      'Count every straight edge around the red sign! "Octo" means eight — just like an octopus!',
    successMessage: 'Great job! A stop sign has 8 sides and 8 corners, so it is an octagon.',
  },
  bench_01: {
    id: 'q_bench_01',
    objectId: 'bench_01',
    question: 'What shape does the flat bench seat resemble?',
    options: ['Triangle', 'Rectangle', 'Circle', 'Sphere'],
    correctAnswer: 'Rectangle',
    retryHint:
      'Count the sides and corners on the bench seat! It has 4 straight sides — two long and two short.',
    successMessage: 'Great job! The bench seat has 2 long sides and 2 short sides like a rectangle.',
  },
  square_01: {
    id: 'q_square_01',
    objectId: 'square_01',
    question: 'Which shape has 4 equal straight sides on the blue tile board?',
    options: ['Rectangle', 'Square', 'Triangle', 'Oval'],
    correctAnswer: 'Square',
    retryHint:
      'Look closely at all four sides of the blue shape — every single side is the exact same length!',
    successMessage: 'Great job! Four equal straight sides and 4 corners make a square.',
  },
  cuboid_01: {
    id: 'q_cuboid_01',
    objectId: 'cuboid_01',
    question: 'Which 3D shape matches the long wooden storage crate?',
    options: ['Cube', 'Cylinder', 'Cuboid', 'Pyramid'],
    correctAnswer: 'Cuboid',
    retryHint:
      'This 3D box has 6 rectangular faces, and some sides are clearly longer than others!',
    successMessage: 'Great job! A long 3D box with rectangular faces is a cuboid.',
  },

  // === Nature Garden ===
  tree_01: {
    id: 'q_tree_01',
    objectId: 'tree_01',
    question: 'Which 3D shape does the tree trunk look like?',
    options: ['Sphere', 'Cylinder', 'Cone', 'Cube'],
    correctAnswer: 'Cylinder',
    retryHint:
      'Look closely! This shape is 3D, has 2 round flat ends, and a smooth curved side like a tall tube.',
    successMessage: 'Great job! The tree trunk has 2 circular faces and 1 curved surface like a cylinder.',
  },
  flower_01: {
    id: 'q_flower_01',
    objectId: 'flower_01',
    question: "What 2D shape do you see in the flower's centre?",
    options: ['Rectangle', 'Triangle', 'Circle', 'Cylinder'],
    correctAnswer: 'Circle',
    retryHint:
      'Look at the flat, completely round yellow middle of the flower. It has no corners!',
    successMessage: "Great job! The flower's centre is a flat round 2D circle.",
  },
  oval_01: {
    id: 'q_oval_01',
    objectId: 'oval_01',
    question: 'Which stretched round 2D shape is the garden plaque?',
    options: ['Circle', 'Oval', 'Sphere', 'Hexagon'],
    correctAnswer: 'Oval',
    retryHint:
      'It is flat and smooth with no corners, like a circle that was stretched taller — just like an egg!',
    successMessage: 'Great job! An egg-like stretched round 2D shape is an oval.',
  },
  hexagon_01: {
    id: 'q_hexagon_01',
    objectId: 'hexagon_01',
    question: 'Which 2D shape has 6 sides like the bee hotel front?',
    options: ['Pentagon', 'Octagon', 'Hexagon', 'Square'],
    correctAnswer: 'Hexagon',
    retryHint:
      'Count each straight side on the bee hotel front! Honeybees build cells with this 6-sided shape.',
    successMessage: 'Great job! A hexagon has 6 straight sides and 6 corners.',
  },

  // === Playground ===
  ball_01: {
    id: 'q_ball_01',
    objectId: 'ball_01',
    question: 'Which 3D shape is the playground ball?',
    options: ['Cylinder', 'Cube', 'Sphere', 'Rectangle'],
    correctAnswer: 'Sphere',
    retryHint:
      'Think about a 3D shape that is completely round and looks the same from every direction!',
    successMessage: 'Great job! The ball is a round 3D sphere with no edges or corners.',
  },
  cone_01: {
    id: 'q_cone_01',
    objectId: 'cone_01',
    question: 'Which 3D shape has a circular base and a pointed top?',
    options: ['Sphere', 'Cone', 'Rectangle', 'Cylinder'],
    correctAnswer: 'Cone',
    retryHint:
      'Picture an ice cream treat or a party hat — round on the bottom and pointy at the top!',
    successMessage: 'Great job! A traffic cone has 1 flat circular base and 1 pointed apex.',
  },
  cube_01: {
    id: 'q_cube_01',
    objectId: 'cube_01',
    question: 'Which 3D shape has 6 equal square faces like the play block?',
    options: ['Cuboid', 'Cube', 'Pyramid', 'Cone'],
    correctAnswer: 'Cube',
    retryHint:
      'Compare every face on the play block — all 6 flat faces are matching squares, just like dice!',
    successMessage: 'Great job! A cube has 6 equal square faces, 12 edges, and 8 vertices.',
  },
  hemisphere_01: {
    id: 'q_hemisphere_01',
    objectId: 'hemisphere_01',
    question: 'Which 3D shape is half of a sphere, like the dome seat?',
    options: ['Sphere', 'Cone', 'Hemisphere', 'Cylinder'],
    correctAnswer: 'Hemisphere',
    retryHint:
      'Remember: "Hemi" means half! Think of a curved bowl or half of a round ball.',
    successMessage: 'Great job! A hemisphere is half of a sphere with 1 curved dome and 1 flat circle.',
  },

  // === Garden Shelter ===
  triangle_01: {
    id: 'q_triangle_01',
    objectId: 'triangle_01',
    question: 'Which 2D shape has 3 sides like the pennant sign?',
    options: ['Square', 'Triangle', 'Pentagon', 'Circle'],
    correctAnswer: 'Triangle',
    retryHint:
      'Count the straight sides and pointy corners! "Tri" means three, like a tricycle.',
    successMessage: 'Great job! A triangle has 3 straight sides and 3 corners.',
  },
  pentagon_01: {
    id: 'q_pentagon_01',
    objectId: 'pentagon_01',
    question: 'Which 2D shape has 5 sides like the birdhouse front?',
    options: ['Hexagon', 'Triangle', 'Pentagon', 'Rectangle'],
    correctAnswer: 'Pentagon',
    retryHint:
      'Count the sides starting at the bottom, up both walls, and up to the roof peak — there are 5!',
    successMessage: 'Great job! A pentagon always has 5 straight sides and 5 corners.',
  },
  tri_prism_01: {
    id: 'q_tri_prism_01',
    objectId: 'tri_prism_01',
    question: 'Which 3D shape looks like the camping tent roof?',
    options: ['Pyramid', 'Triangular Prism', 'Cylinder', 'Cube'],
    correctAnswer: 'Triangular Prism',
    retryHint:
      'It has 2 matching triangle ends joined by 3 long flat rectangular sides — just like a tent!',
    successMessage: 'Great job! A triangular prism has 2 triangle faces and 3 rectangular faces.',
  },
  pyramid_01: {
    id: 'q_pyramid_01',
    objectId: 'pyramid_01',
    question: 'Which 3D shape has a square base and 4 triangular sides?',
    options: ['Cone', 'Cube', 'Pyramid', 'Triangular Prism'],
    correctAnswer: 'Pyramid',
    retryHint:
      'Think of the famous buildings in Egypt — a flat square bottom and triangles meeting at a point!',
    successMessage: 'Great job! A square pyramid has 1 square base, 4 triangle sides, and 5 vertices.',
  },
}

export function getQuestionForObject(objectId) {
  return QUESTIONS[objectId] ?? null
}
