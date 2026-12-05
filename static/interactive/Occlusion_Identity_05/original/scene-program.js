// Code for Movies — Closed-Loop Markov State Program (Occlusion_Identity_05)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 120;

export const IDENTITY_COLORS = {
  "woman": "#e03460",
  "wooden_box": "#338bed"
};

export const WORLD_SCENES = [
  {
    "id": "old_workshop",
    "kind": "scene"
  },
  {
    "id": "coastal_courtyard",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "woman",
    "kind": "person",
    "scene_id": "coastal_courtyard",
    "position": [
      -0.35,
      0.0,
      -2.4
    ],
    "parts": 27
  },
  {
    "id": "wooden_box",
    "kind": "prop",
    "scene_id": "coastal_courtyard",
    "position": [
      -0.63,
      0.92,
      -2.4
    ],
    "parts": 13
  },
  {
    "id": "workshop_door",
    "kind": "architecture",
    "scene_id": "old_workshop",
    "position": [
      0.0,
      0.0,
      -0.20000000000000018
    ],
    "parts": 15
  },
  {
    "id": "workshop_window",
    "kind": "architecture",
    "scene_id": "old_workshop",
    "position": [
      -1.8,
      0.98,
      1.25
    ],
    "parts": 10
  },
  {
    "id": "workbench",
    "kind": "architecture",
    "scene_id": "old_workshop",
    "position": [
      -1.5,
      0.0,
      1.2
    ],
    "parts": 11
  },
  {
    "id": "old_workshop_shell",
    "kind": "architecture",
    "scene_id": "old_workshop",
    "position": [
      0.0,
      0.0,
      1.9
    ],
    "parts": 26
  },
  {
    "id": "courtyard_threshold",
    "kind": "prop",
    "scene_id": "coastal_courtyard",
    "position": [
      0.0,
      0.0,
      -0.26
    ],
    "parts": 3
  },
  {
    "id": "porch_pillar",
    "kind": "prop",
    "scene_id": "coastal_courtyard",
    "position": [
      1.52,
      0.0,
      -1.42
    ],
    "parts": 3
  },
  {
    "id": "porch_eaves",
    "kind": "prop",
    "scene_id": "coastal_courtyard",
    "position": [
      0.0,
      2.5,
      -0.92
    ],
    "parts": 7
  },
  {
    "id": "left_courtyard_wall",
    "kind": "prop",
    "scene_id": "coastal_courtyard",
    "position": [
      -1.8,
      0.0,
      -2.4
    ],
    "parts": 2
  },
  {
    "id": "courtyard_bench",
    "kind": "prop",
    "scene_id": "coastal_courtyard",
    "position": [
      -1.45,
      0.0,
      -2.25
    ],
    "parts": 20
  },
  {
    "id": "low_courtyard_wall",
    "kind": "prop",
    "scene_id": "coastal_courtyard",
    "position": [
      0.0,
      0.0,
      -4.6
    ],
    "parts": 3
  },
  {
    "id": "coastal_sea",
    "kind": "prop",
    "scene_id": "coastal_courtyard",
    "position": [
      0.0,
      -1.8,
      -24.8
    ],
    "parts": 3
  },
  {
    "id": "coastal_courtyard_extension_shell",
    "kind": "architecture",
    "scene_id": "coastal_courtyard",
    "position": [
      0.0,
      0.0,
      -2.4000000000000004
    ],
    "parts": 16
  }
];

export function shot_1_camera(frame) {
  // Scene: coastal_courtyard | Frames: [0..119]
  // Steady side-angle courtyard camera looking obliquely forward past the doorway toward the low brick wall and wide open se
  const startCamera = {"frame": 0, "position": [-0.6436594689057988, 1.7127943167469595, 3.563290556137394], "target": [-0.39696598222913504, 0.9504520576121441, -0.6287007457832292], "fov": 25.836};
  const endCamera = {"frame": 0, "position": [-0.6436594689057988, 1.7127943167469595, 3.563290556137394], "target": [-0.39696598222913504, 0.9504520576121441, -0.6287007457832292], "fov": 25.836};
  const tracked = ["woman", "wooden_box"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
