// Code for Movies — Closed-Loop Markov State Program (Shot_Transition_03)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 288;

export const IDENTITY_COLORS = {
  "lin-lan": "#2449FF",
  "xiao-man": "#FFA600",
  "swallow-kite": "#FF315C",
  "wooden-spool": "#00C753",
  "ivory-repair-patch": "#30b771"
};

export const WORLD_SCENES = [
  {
    "id": "workshop",
    "kind": "scene"
  },
  {
    "id": "courtyard",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "workshop-shell",
    "kind": "architecture",
    "scene_id": "workshop",
    "position": [
      0,
      0,
      0
    ],
    "parts": 11
  },
  {
    "id": "workshop-window",
    "kind": "architecture",
    "scene_id": "workshop",
    "position": [
      -2.3,
      1.28,
      -0.875
    ],
    "parts": 7
  },
  {
    "id": "workshop-entry",
    "kind": "architecture",
    "scene_id": "workshop",
    "position": [
      1.4,
      0,
      -3
    ],
    "parts": 8
  },
  {
    "id": "porch-column",
    "kind": "architecture",
    "scene_id": "workshop",
    "position": [
      1.75,
      -0.06,
      -4.45
    ],
    "parts": 3
  },
  {
    "id": "workbench",
    "kind": "prop",
    "scene_id": "workshop",
    "position": [
      -1.83,
      0,
      -0.72
    ],
    "parts": 7
  },
  {
    "id": "wall-kite-hook",
    "kind": "prop",
    "scene_id": "workshop",
    "position": [
      -0.67,
      2.06,
      -2.88
    ],
    "parts": 3
  },
  {
    "id": "chair-window",
    "kind": "prop",
    "scene_id": "workshop",
    "position": [
      -1.28,
      0,
      0.73
    ],
    "parts": 8
  },
  {
    "id": "chair-carton",
    "kind": "prop",
    "scene_id": "workshop",
    "position": [
      -0.8,
      0,
      -2.29
    ],
    "parts": 8
  },
  {
    "id": "packing-carton",
    "kind": "prop",
    "scene_id": "workshop",
    "position": [
      -0.76,
      0,
      -1.41
    ],
    "parts": 6
  },
  {
    "id": "carton-kite",
    "kind": "prop",
    "scene_id": "workshop",
    "position": [
      -0.73,
      0.28,
      -1.17
    ],
    "parts": 6
  },
  {
    "id": "packing-scissors",
    "kind": "prop",
    "scene_id": "workshop",
    "position": [
      -0.71,
      0.032,
      -1.18
    ],
    "parts": 4
  },
  {
    "id": "bench-supplies",
    "kind": "prop",
    "scene_id": "workshop",
    "position": [
      -1.85,
      0.86,
      -0.82
    ],
    "parts": 8
  },
  {
    "id": "lin-lan",
    "kind": "person",
    "scene_id": "workshop",
    "position": [
      0.59,
      0,
      -1.53
    ],
    "parts": 15
  },
  {
    "id": "xiao-man",
    "kind": "person",
    "scene_id": "workshop",
    "position": [
      1.49,
      0,
      -1.62
    ],
    "parts": 14
  },
  {
    "id": "swallow-kite",
    "kind": "prop",
    "scene_id": "workshop",
    "position": [
      0.89,
      1.13,
      -1.66
    ],
    "parts": 12
  },
  {
    "id": "wooden-spool",
    "kind": "prop",
    "scene_id": "workshop",
    "position": [
      1.12,
      0.92,
      -1.76
    ],
    "parts": 4
  },
  {
    "id": "courtyard-paving-and-walls",
    "kind": "architecture",
    "scene_id": "courtyard",
    "position": [
      0,
      -0.06,
      -3.1
    ],
    "parts": 4
  },
  {
    "id": "courtyard-bench",
    "kind": "prop",
    "scene_id": "courtyard",
    "position": [
      -1.96,
      -0.06,
      -5.0
    ],
    "parts": 3
  },
  {
    "id": "ivory-repair-patch",
    "kind": "prop",
    "scene_id": "workshop",
    "position": [
      1.029,
      1.109,
      -1.529
    ],
    "parts": 2
  },
  {
    "id": "repair-paste-brush",
    "kind": "prop",
    "scene_id": "workshop",
    "position": [
      -1.54,
      0.86,
      -1.46
    ],
    "parts": 3
  },
  {
    "id": "courtyard-entry-apron",
    "kind": "architecture",
    "scene_id": "courtyard",
    "position": [
      1.38,
      -0.06,
      -3.99
    ],
    "parts": 1
  },
  {
    "id": "courtyard-porch-eave",
    "kind": "architecture",
    "scene_id": "courtyard",
    "position": [
      1.45,
      2.46,
      -3.85
    ],
    "parts": 8
  }
];

export function shot_1_camera(frame) {
  // Scene: courtyard | Frames: [0..167]
  // 0–7 seconds. From the courtyard side, frame both women and the kite against the low brick wall and open sky. Tilt down a
  const startCamera = {"frame": 0, "position": [-2.05, 1.62, -3.3], "target": [0.78, 1.83, -5.42], "fov": 74};
  const endCamera = {"frame": 136, "position": [-2.05, 1.62, -3.3], "target": [0.62, 1.02, -4.86], "fov": 56};
  const tracked = ["lin-lan", "xiao-man", "swallow-kite", "wooden-spool", "ivory-repair-patch"];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: workshop | Frames: [168..287]
  // Hard cut at 7 seconds. Hold inside on the shared gray sill, open door and white column beyond. Both step in. Xiao Man ta
  const startCamera = {"frame": 168, "position": [1.85, 1.52, 1.72], "target": [0.55, 1.27, -2.65], "fov": 38};
  const endCamera = {"frame": 168, "position": [1.85, 1.52, 1.72], "target": [0.55, 1.27, -2.65], "fov": 38};
  const tracked = ["lin-lan", "xiao-man", "swallow-kite", "wooden-spool", "ivory-repair-patch"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
