// Code for Movies — Closed-Loop Markov State Program (Occlusion_Identity_04)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 158;

export const IDENTITY_COLORS = {
  "zhou_ning": "#e03460",
  "lao_xu": "#338bed",
  "music_box": "#30b771",
  "bench_lamp": "#ab55db"
};

export const WORLD_SCENES = [
  {
    "id": "repair_shop",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "zhou_ning",
    "kind": "person",
    "scene_id": "repair_shop",
    "position": [
      -0.56,
      0.0,
      0.05
    ],
    "parts": 58
  },
  {
    "id": "lao_xu",
    "kind": "person",
    "scene_id": "repair_shop",
    "position": [
      0.36,
      0.0,
      -0.19
    ],
    "parts": 61
  },
  {
    "id": "music_box",
    "kind": "prop",
    "scene_id": "repair_shop",
    "position": [
      -0.020000000000000004,
      0.81,
      0.03999999999999998
    ],
    "parts": 2
  },
  {
    "id": "worktable",
    "kind": "architecture",
    "scene_id": "repair_shop",
    "position": [
      0.1,
      0.0,
      0.44
    ],
    "parts": 11
  },
  {
    "id": "bench_lamp",
    "kind": "prop",
    "scene_id": "repair_shop",
    "position": [
      0.365,
      0.81,
      1.04
    ],
    "parts": 10
  },
  {
    "id": "rear_cabinet",
    "kind": "architecture",
    "scene_id": "repair_shop",
    "position": [
      -1.02,
      0.0,
      -1.21
    ],
    "parts": 77
  },
  {
    "id": "rear_window",
    "kind": "architecture",
    "scene_id": "repair_shop",
    "position": [
      -0.63,
      0.85,
      -1.4000000000000001
    ],
    "parts": 13
  },
  {
    "id": "tool_board",
    "kind": "architecture",
    "scene_id": "repair_shop",
    "position": [
      0.62,
      1.09,
      -1.37
    ],
    "parts": 13
  },
  {
    "id": "street_doorway",
    "kind": "architecture",
    "scene_id": "repair_shop",
    "position": [
      1.44,
      0.0,
      -1.4000000000000001
    ],
    "parts": 15
  },
  {
    "id": "repair_shop_shell",
    "kind": "architecture",
    "scene_id": "repair_shop",
    "position": [
      0.05,
      0.0,
      1.05
    ],
    "parts": 11
  }
];

export function shot_1_camera(frame) {
  // Scene: repair_shop | Frames: [0..61]
  // Observed shot
  const startCamera = {"frame": 0, "position": [-0.0867091889797256, 1.3241037421872262, 1.431733422103038], "target": [-0.3315744280418423, 1.1492, 0.010640516831825125], "fov": 28};
  const endCamera = {"frame": 0, "position": [-0.0867091889797256, 1.3241037421872262, 1.431733422103038], "target": [-0.3315744280418423, 1.1492, 0.010640516831825125], "fov": 28};
  const tracked = [];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: repair_shop | Frames: [62..157]
  // Observed shot
  const startCamera = {"frame": 62, "position": [0.6231876910603223, 1.7955, 0.04518148157186247], "target": [-0.5919095532216533, 1.2065782072273485, -0.08934890528550825], "fov": 50.93842775154495};
  const endCamera = {"frame": 62, "position": [0.6231876910603223, 1.7955, 0.04518148157186247], "target": [-0.5919095532216533, 1.2065782072273485, -0.08934890528550825], "fov": 50.93842775154495};
  const tracked = [];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
