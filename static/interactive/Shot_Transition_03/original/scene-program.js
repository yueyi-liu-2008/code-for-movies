// Code for Movies — Closed-Loop Markov State Program (Shot_Transition_03)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 288;

export const IDENTITY_COLORS = {
  "packing-scissors": "#338bed",
  "lin-lan": "#2449FF",
  "xiao-man": "#FFA600",
  "swallow-kite": "#FF315C",
  "wooden-spool": "#00C753"
};

export const WORLD_SCENES = [
  {
    "id": "workshop",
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
      -0.69,
      0,
      -1.15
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
      -1.56,
      0.86,
      -0.65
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
      -1.13,
      0,
      -0.53
    ],
    "parts": 15
  },
  {
    "id": "xiao-man",
    "kind": "person",
    "scene_id": "workshop",
    "position": [
      -1.19,
      0,
      -1.8
    ],
    "parts": 14
  },
  {
    "id": "swallow-kite",
    "kind": "prop",
    "scene_id": "workshop",
    "position": [
      -1.66,
      0.86,
      -1.11
    ],
    "parts": 12
  },
  {
    "id": "wooden-spool",
    "kind": "prop",
    "scene_id": "workshop",
    "position": [
      -1.62,
      0.86,
      -1.7
    ],
    "parts": 4
  }
];

export function shot_1_camera(frame) {
  // Scene: workshop | Frames: [0..143]
  // Hold a steady bench-side two-shot from 0 to 6 seconds, with Lin Lan on screen left, Xiao Man on screen right and the fla
  const startCamera = {"frame": 0, "position": [0.95, 1.6, 1.22], "target": [-1.19, 1.18, -1.29], "fov": 31};
  const endCamera = {"frame": 0, "position": [0.95, 1.6, 1.22], "target": [-1.19, 1.18, -1.29], "fov": 31};
  const tracked = ["lin-lan", "xiao-man", "swallow-kite"];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: workshop | Frames: [144..287]
  // Hard cut at exactly 6 seconds to a locked oblique tabletop close-up. Show the ragged inner right-wing tear, both sets of
  const startCamera = {"frame": 144, "position": [-0.08, 1.67, -0.45], "target": [-1.44, 0.88, -1.16], "fov": 30};
  const endCamera = {"frame": 144, "position": [-0.08, 1.67, -0.45], "target": [-1.44, 0.88, -1.16], "fov": 30};
  const tracked = ["lin-lan", "xiao-man", "swallow-kite", "wooden-spool", "packing-scissors"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
