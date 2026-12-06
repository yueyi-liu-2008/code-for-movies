// Code for Movies — Closed-Loop Markov State Program (Shot_Transition_03)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 289;

export const IDENTITY_COLORS = {
  "woman": "#e03460",
  "folded_map": "#338bed",
  "black_bag": "#30b771"
};

export const WORLD_SCENES = [
  {
    "id": "bus_stop",
    "kind": "scene"
  },
  {
    "id": "bus_interior",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "woman",
    "kind": "person",
    "scene_id": "bus_stop",
    "position": [
      0.02,
      0.0,
      0.0
    ],
    "parts": 49
  },
  {
    "id": "folded_map",
    "kind": "prop",
    "scene_id": "bus_stop",
    "position": [
      0,
      0.78,
      0.08
    ],
    "parts": 18
  },
  {
    "id": "black_bag",
    "kind": "prop",
    "scene_id": "bus_stop",
    "position": [
      0.0,
      0.71,
      0.06
    ],
    "parts": 22
  },
  {
    "id": "median_island",
    "kind": "architecture",
    "scene_id": "bus_stop",
    "position": [
      0.0,
      -0.14,
      -10.0
    ],
    "parts": 10
  },
  {
    "id": "sign_steps",
    "kind": "architecture",
    "scene_id": "bus_stop",
    "position": [
      -0.61,
      0.0,
      -1.72
    ],
    "parts": 6
  },
  {
    "id": "bus_stop_sign",
    "kind": "architecture",
    "scene_id": "bus_stop",
    "position": [
      -0.35,
      0.28,
      -1.75
    ],
    "parts": 17
  },
  {
    "id": "bus_shelter",
    "kind": "architecture",
    "scene_id": "bus_stop",
    "position": [
      0.06,
      0.0,
      -3.2
    ],
    "parts": 38
  },
  {
    "id": "street_road",
    "kind": "architecture",
    "scene_id": "bus_stop",
    "position": [
      0.0,
      -0.24,
      -15.0
    ],
    "parts": 12
  },
  {
    "id": "street_buildings_left",
    "kind": "architecture",
    "scene_id": "bus_stop",
    "position": [
      -8.6,
      0.0,
      -20.0
    ],
    "parts": 13
  },
  {
    "id": "street_buildings_right",
    "kind": "architecture",
    "scene_id": "bus_stop",
    "position": [
      8.2,
      0.0,
      -20.5
    ],
    "parts": 13
  },
  {
    "id": "bus_stop_shell",
    "kind": "architecture",
    "scene_id": "bus_stop",
    "position": [
      0.0,
      0.0,
      -14.0
    ],
    "parts": 40
  },
  {
    "id": "bus_side_window",
    "kind": "architecture",
    "scene_id": "bus_interior",
    "position": [
      1.2000000000000002,
      0.35,
      -1.0
    ],
    "parts": 15
  },
  {
    "id": "bus_seat_front",
    "kind": "prop",
    "scene_id": "bus_interior",
    "position": [
      1.55,
      0.35,
      -2.4
    ],
    "parts": 3
  },
  {
    "id": "bus_seat_rear",
    "kind": "prop",
    "scene_id": "bus_interior",
    "position": [
      1.55,
      0.35,
      0.4
    ],
    "parts": 3
  },
  {
    "id": "bus_seat_opposite",
    "kind": "prop",
    "scene_id": "bus_interior",
    "position": [
      3.3,
      0.35,
      -1.0
    ],
    "parts": 3
  },
  {
    "id": "bus_handrail_overhead",
    "kind": "prop",
    "scene_id": "bus_interior",
    "position": [
      1.95,
      2.25,
      -1.0
    ],
    "parts": 3
  },
  {
    "id": "bus_driver_partition",
    "kind": "prop",
    "scene_id": "bus_interior",
    "position": [
      2.9,
      0.35,
      -4.2
    ],
    "parts": 2
  },
  {
    "id": "bus_cab_dash",
    "kind": "prop",
    "scene_id": "bus_interior",
    "position": [
      2.45,
      0.35,
      -5.1
    ],
    "parts": 2
  },
  {
    "id": "bus_interior_extension_shell",
    "kind": "architecture",
    "scene_id": "bus_interior",
    "position": [
      2.45,
      0.35,
      -1.0
    ],
    "parts": 36
  }
];

export function shot_1_camera(frame) {
  // Scene: bus_stop | Frames: [0..96]
  // Observed shot
  const startCamera = {"frame": 0, "position": [-0.021710246461009466, 1.5832809481061991, 3.5546456024879256], "target": [-0.00016619905569951327, 1.1524, -0.00012221938821636071], "fov": 25.5};
  const endCamera = {"frame": 0, "position": [-0.021710246461009466, 1.5832809481061991, 3.5546456024879256], "target": [-0.00016619905569951327, 1.1524, -0.00012221938821636071], "fov": 25.5};
  const tracked = [];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: bus_interior | Frames: [97..192]
  // Locked-off camera, medium interior shot from a curbside window seat looking out through the side bus window into bright 
  const startCamera = {"frame": 97, "position": [1.0551846196203847, 1.2108353678957269, -0.2917723511042947], "target": [-0.7419111223049906, 1.2264940311743204, -1.584257721496653], "fov": 63.276};
  const endCamera = {"frame": 97, "position": [1.0551846196203847, 1.2108353678957269, -0.2917723511042947], "target": [-0.7419111223049906, 1.2264940311743204, -1.584257721496653], "fov": 63.276};
  const tracked = ["woman", "black_bag"];
  return { startCamera, endCamera, tracked };
}

export function shot_3_camera(frame) {
  // Scene: bus_stop | Frames: [193..288]
  // Locked-off camera, medium chest-up eye-level shot at the concrete steps in front of the bus stop sign under bright noon 
  const startCamera = {"frame": 193, "position": [-0.039259273057963784, 1.425678860033656, 2.071733720151704], "target": [0.011879710280300694, 0.9244379908815613, -1.6534947984973543], "fov": 32.521};
  const endCamera = {"frame": 193, "position": [-0.039259273057963784, 1.425678860033656, 2.071733720151704], "target": [0.011879710280300694, 0.9244379908815613, -1.6534947984973543], "fov": 32.521};
  const tracked = ["folded_map", "woman", "black_bag"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
