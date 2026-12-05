// Code for Movies — Closed-Loop Markov State Program (World_Structure_03)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 192;

export const IDENTITY_COLORS = {
  "green_iron_bench": "#e03460"
};

export const WORLD_SCENES = [
  {
    "id": "street_corner",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "green_iron_bench",
    "kind": "prop",
    "scene_id": "street_corner",
    "position": [
      0.22,
      0.0,
      0.0
    ],
    "parts": 15
  },
  {
    "id": "newsstand_kiosk",
    "kind": "prop",
    "scene_id": "street_corner",
    "position": [
      -1.65,
      0.0,
      -2.6
    ],
    "parts": 5
  },
  {
    "id": "street_tree",
    "kind": "prop",
    "scene_id": "street_corner",
    "position": [
      1.62,
      0.0,
      -1.87
    ],
    "parts": 12
  },
  {
    "id": "tree_pit_curb",
    "kind": "prop",
    "scene_id": "street_corner",
    "position": [
      1.62,
      0.0,
      -1.87
    ],
    "parts": 4
  },
  {
    "id": "left_building",
    "kind": "architecture",
    "scene_id": "street_corner",
    "position": [
      -2.1,
      0.0,
      -5.2
    ],
    "parts": 28
  },
  {
    "id": "right_building",
    "kind": "architecture",
    "scene_id": "street_corner",
    "position": [
      3.2,
      0.0,
      -6.8
    ],
    "parts": 28
  },
  {
    "id": "street_corner_shell",
    "kind": "architecture",
    "scene_id": "street_corner",
    "position": [
      0.0,
      0.0,
      -2.0
    ],
    "parts": 16
  },
  {
    "id": "late_autumn_foliage",
    "kind": "architecture",
    "scene_id": "street_corner",
    "position": [
      0.7,
      0.0,
      -0.5
    ],
    "parts": 25
  },
  {
    "id": "winter_snow_closed_kiosk",
    "kind": "architecture",
    "scene_id": "street_corner",
    "position": [
      0.0,
      0.0,
      -1.2
    ],
    "parts": 27
  }
];

export function shot_1_camera(frame) {
  // Scene: street_corner | Frames: [0..95]
  // Locked-off camera at the exact same eye-level height, position, and frontal heading facing the street corner in crisp la
  const startCamera = {"frame": 0, "position": [-0.059515656388612226, 1.5786757826165276, 3.752221733873841], "target": [-0.00301930855285875, 1.0754271854299455, -3.243798014411355], "fov": 47.17};
  const endCamera = {"frame": 0, "position": [-0.059515656388612226, 1.5786757826165276, 3.752221733873841], "target": [-0.00301930855285875, 1.0754271854299455, -3.243798014411355], "fov": 47.17};
  const tracked = ["green_iron_bench"];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: street_corner | Frames: [96..191]
  // Locked-off camera at the exact same eye-level height, position, and frontal heading facing the street corner in pale blu
  const startCamera = {"frame": 96, "position": [0.11247036399682564, 1.5773893120637563, 3.7770557723243154], "target": [0.006364433205979084, 1.0369817712578142, -3.413752240031207], "fov": 45.537};
  const endCamera = {"frame": 96, "position": [0.11247036399682564, 1.5773893120637563, 3.7770557723243154], "target": [0.006364433205979084, 1.0369817712578142, -3.413752240031207], "fov": 45.537};
  const tracked = ["green_iron_bench"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
