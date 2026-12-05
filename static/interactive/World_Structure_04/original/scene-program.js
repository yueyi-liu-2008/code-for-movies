// Code for Movies — Closed-Loop Markov State Program (World_Structure_04)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 144;

export const IDENTITY_COLORS = {};

export const WORLD_SCENES = [
  {
    "id": "stone_bridge_bank",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "stone_bridge",
    "kind": "architecture",
    "scene_id": "stone_bridge_bank",
    "position": [
      -0.65,
      0.0,
      -0.85
    ],
    "parts": 39
  },
  {
    "id": "stone_embankment",
    "kind": "prop",
    "scene_id": "stone_bridge_bank",
    "position": [
      -3.8,
      0.0,
      -9.0
    ],
    "parts": 5
  },
  {
    "id": "canal_water",
    "kind": "architecture",
    "scene_id": "stone_bridge_bank",
    "position": [
      1.2,
      0.0,
      -8.0
    ],
    "parts": 16
  },
  {
    "id": "lamp_post_1",
    "kind": "prop",
    "scene_id": "stone_bridge_bank",
    "position": [
      -0.35,
      0.52,
      -2.6
    ],
    "parts": 10
  },
  {
    "id": "lamp_post_2",
    "kind": "prop",
    "scene_id": "stone_bridge_bank",
    "position": [
      -2.38,
      0.52,
      -7.17
    ],
    "parts": 10
  },
  {
    "id": "lamp_post_3",
    "kind": "prop",
    "scene_id": "stone_bridge_bank",
    "position": [
      -4.42,
      0.52,
      -11.74
    ],
    "parts": 10
  },
  {
    "id": "lamp_post_4",
    "kind": "prop",
    "scene_id": "stone_bridge_bank",
    "position": [
      -6.45,
      0.52,
      -16.31
    ],
    "parts": 10
  },
  {
    "id": "willow_tree",
    "kind": "prop",
    "scene_id": "stone_bridge_bank",
    "position": [
      -0.05,
      0.52,
      -3.45
    ],
    "parts": 22
  },
  {
    "id": "far_bank",
    "kind": "prop",
    "scene_id": "stone_bridge_bank",
    "position": [
      2.2,
      0.0,
      -10.5
    ],
    "parts": 3
  },
  {
    "id": "stone_bridge_bank_shell",
    "kind": "architecture",
    "scene_id": "stone_bridge_bank",
    "position": [
      0.0,
      0.0,
      -6.0
    ],
    "parts": 16
  }
];

export function shot_1_camera(frame) {
  // Scene: stone_bridge_bank | Frames: [0..143]
  // Hard cut to the exact same locked-off camera position, framing, and unchanged bridge and willow orientation at night aft
  const startCamera = {"frame": 0, "position": [0.33550535855123625, 1.463971974811275, 2.584254774606533], "target": [-0.8252662590153796, 1.2276937312487224, -1.628941432580823], "fov": 46.186};
  const endCamera = {"frame": 0, "position": [0.33550535855123625, 1.463971974811275, 2.584254774606533], "target": [-0.8252662590153796, 1.2276937312487224, -1.628941432580823], "fov": 46.186};
  const tracked = [];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
