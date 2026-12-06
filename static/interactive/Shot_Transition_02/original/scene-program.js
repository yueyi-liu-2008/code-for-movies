// Code for Movies — Closed-Loop Markov State Program (Shot_Transition_02)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 289;

export const IDENTITY_COLORS = {
  "man_leather": "#e03460",
  "man_workwear": "#338bed",
  "pallet_rack_right": "#30b771",
  "pallet_rack_left": "#e9a02b",
  "pallet_stack_left": "#ab55db",
  "pallet_stack_right_front": "#23aab0",
  "pallet_stack_right_mid": "#df5940"
};

export const WORLD_SCENES = [
  {
    "id": "warehouse_entrance",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "man_leather",
    "kind": "person",
    "scene_id": "warehouse_entrance",
    "position": [
      -0.32,
      0.02,
      -1.38
    ],
    "parts": 49
  },
  {
    "id": "man_workwear",
    "kind": "person",
    "scene_id": "warehouse_entrance",
    "position": [
      -0.12,
      0.02,
      1.45
    ],
    "parts": 49
  },
  {
    "id": "ground_apron",
    "kind": "architecture",
    "scene_id": "warehouse_entrance",
    "position": [
      -1.2,
      0.0,
      0.0
    ],
    "parts": 9
  },
  {
    "id": "warehouse_facade",
    "kind": "architecture",
    "scene_id": "warehouse_entrance",
    "position": [
      1.4,
      0.0,
      0.0
    ],
    "parts": 34
  },
  {
    "id": "roll_up_door",
    "kind": "architecture",
    "scene_id": "warehouse_entrance",
    "position": [
      1.26,
      0.08,
      0.0
    ],
    "parts": 27
  },
  {
    "id": "warehouse_interior",
    "kind": "architecture",
    "scene_id": "warehouse_entrance",
    "position": [
      7.9,
      0.0,
      0.0
    ],
    "parts": 29
  },
  {
    "id": "pallet_rack_right",
    "kind": "prop",
    "scene_id": "warehouse_entrance",
    "position": [
      5.35,
      0.08,
      1.95
    ],
    "parts": 16
  },
  {
    "id": "pallet_rack_left",
    "kind": "prop",
    "scene_id": "warehouse_entrance",
    "position": [
      6.7,
      0.08,
      -1.95
    ],
    "parts": 14
  },
  {
    "id": "pallet_stack_left",
    "kind": "prop",
    "scene_id": "warehouse_entrance",
    "position": [
      3.2,
      0.08,
      -1.15
    ],
    "parts": 14
  },
  {
    "id": "pallet_stack_right_front",
    "kind": "prop",
    "scene_id": "warehouse_entrance",
    "position": [
      2.65,
      0.08,
      1.45
    ],
    "parts": 8
  },
  {
    "id": "pallet_stack_right_mid",
    "kind": "prop",
    "scene_id": "warehouse_entrance",
    "position": [
      4.8,
      0.08,
      1.25
    ],
    "parts": 10
  },
  {
    "id": "warehouse_entrance_shell",
    "kind": "architecture",
    "scene_id": "warehouse_entrance",
    "position": [
      5.5,
      0.0,
      0.0
    ],
    "parts": 40
  }
];

export function shot_1_camera(frame) {
  // Scene: warehouse_entrance | Frames: [0..96]
  // Observed shot
  const startCamera = {"frame": 0, "position": [-0.6849751842111785, 1.8890000000000002, -1.2685923031832342], "target": [1.26, 1.2500000000000002, 0.0], "fov": 85};
  const endCamera = {"frame": 0, "position": [-0.6849751842111785, 1.8890000000000002, -1.2685923031832342], "target": [1.26, 1.2500000000000002, 0.0], "fov": 85};
  const tracked = [];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: warehouse_entrance | Frames: [97..192]
  // Eye-level medium close-up two-shot on a locked-off camera moved closer along the same left side of the 180-degree line, 
  const startCamera = {"frame": 97, "position": [-2.3, 1.48, 0.035], "target": [-0.2203476695036981, 1.3507258019292827, -0.01099448206825223], "fov": 52.88431815780871};
  const endCamera = {"frame": 97, "position": [-2.3, 1.48, 0.035], "target": [-0.2203476695036981, 1.3507258019292827, -0.01099448206825223], "fov": 52.88431815780871};
  const tracked = ["man_leather", "man_workwear"];
  return { startCamera, endCamera, tracked };
}

export function shot_3_camera(frame) {
  // Scene: warehouse_entrance | Frames: [193..288]
  // Eye-level medium two-shot on a locked-off camera returning to the exact first-shot position and angle on the left side o
  const startCamera = {"frame": 193, "position": [-2.347137412726555, 1.1312823961654905, -0.20634261756614386], "target": [1.1662272309426323, 1.1958990907677935, -0.05531054361981794], "fov": 48.132};
  const endCamera = {"frame": 193, "position": [-2.347137412726555, 1.1312823961654905, -0.20634261756614386], "target": [1.1662272309426323, 1.1958990907677935, -0.05531054361981794], "fov": 48.132};
  const tracked = ["man_leather", "man_workwear"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
