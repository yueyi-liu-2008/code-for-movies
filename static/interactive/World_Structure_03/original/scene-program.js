// Code for Movies — Closed-Loop Markov State Program (World_Structure_03)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 192;

export const IDENTITY_COLORS = {
  "green_bench": "#e03460"
};

export const WORLD_SCENES = [
  {
    "id": "street_corner",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "green_bench",
    "kind": "prop",
    "scene_id": "street_corner",
    "position": [
      0.0,
      0.0,
      0.0
    ],
    "parts": 16
  },
  {
    "id": "sidewalk_curb",
    "kind": "prop",
    "scene_id": "street_corner",
    "position": [
      0.0,
      0.0,
      -1.9
    ],
    "parts": 3
  },
  {
    "id": "newsstand",
    "kind": "prop",
    "scene_id": "street_corner",
    "position": [
      -0.63,
      0.14,
      -1.85
    ],
    "parts": 5
  },
  {
    "id": "street_tree",
    "kind": "prop",
    "scene_id": "street_corner",
    "position": [
      1.35,
      0.14,
      -1.05
    ],
    "parts": 21
  },
  {
    "id": "storefront_facade",
    "kind": "prop",
    "scene_id": "street_corner",
    "position": [
      0.0,
      0.14,
      -4.0
    ],
    "parts": 6
  },
  {
    "id": "street_corner_shell",
    "kind": "architecture",
    "scene_id": "street_corner",
    "position": [
      0.0,
      0.0,
      0.0
    ],
    "parts": 16
  },
  {
    "id": "autumn_leaf_carpet",
    "kind": "architecture",
    "scene_id": "street_corner",
    "position": [
      0.2,
      0.0,
      -0.1
    ],
    "parts": 30
  },
  {
    "id": "closed_newsstand_shutter",
    "kind": "architecture",
    "scene_id": "street_corner",
    "position": [
      -0.6,
      0.88,
      -1.45
    ],
    "parts": 20
  },
  {
    "id": "winter_snow_cover",
    "kind": "architecture",
    "scene_id": "street_corner",
    "position": [
      0.0,
      0.0,
      0.0
    ],
    "parts": 16
  }
];

export function shot_1_camera(frame) {
  // Scene: street_corner | Frames: [0..95]
  // Hard cut at the exact same locked-off camera height, framing, and orientation into deep autumn: the ginkgo tree glows so
  const startCamera = {"frame": 0, "position": [-0.13132229604267168, 0.9173593377302939, 3.3416819461500484], "target": [0.04734546985268406, 0.8070334680242603, 0.2372829649138395], "fov": 33.47};
  const endCamera = {"frame": 0, "position": [-0.13132229604267168, 0.9173593377302939, 3.3416819461500484], "target": [0.04734546985268406, 0.8070334680242603, 0.2372829649138395], "fov": 33.47};
  const tracked = ["green_bench"];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: street_corner | Frames: [96..191]
  // Hard cut at the exact same locked-off camera height, framing, and orientation into a still winter dawn: fresh snow cover
  const startCamera = {"frame": 96, "position": [-0.09868766951036996, 1.2326649440247799, 2.732739533716844], "target": [0.00816497664702455, 0.9252774926981713, -1.1901962721467374], "fov": 49.241};
  const endCamera = {"frame": 96, "position": [-0.09868766951036996, 1.2326649440247799, 2.732739533716844], "target": [0.00816497664702455, 0.9252774926981713, -1.1901962721467374], "fov": 49.241};
  const tracked = ["green_bench"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
