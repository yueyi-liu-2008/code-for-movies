// Code for Movies — Closed-Loop Markov State Program (Time_Span_01)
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
    "parts": 13
  },
  {
    "id": "street_tree",
    "kind": "prop",
    "scene_id": "street_corner",
    "position": [
      0.65,
      0.0,
      -1.8
    ],
    "parts": 10
  },
  {
    "id": "kiosk",
    "kind": "prop",
    "scene_id": "street_corner",
    "position": [
      -2.6,
      0.0,
      -5.2
    ],
    "parts": 3
  },
  {
    "id": "street_pole",
    "kind": "prop",
    "scene_id": "street_corner",
    "position": [
      3.4,
      0.0,
      -4.8
    ],
    "parts": 2
  },
  {
    "id": "street_corner_shell",
    "kind": "architecture",
    "scene_id": "street_corner",
    "position": [
      0.0,
      0.0,
      -3.0
    ],
    "parts": 16
  }
];

export function shot_1_camera(frame) {
  // Scene: street_corner | Frames: [0..95]
  // Locked-off camera at the exact same eye-level height and orientation in warm late-autumn afternoon light. The ginkgo tre
  const startCamera = {"frame": 0, "position": [0.021901976068716703, 1.0233276184852658, 2.2650572071021946], "target": [-0.07434334198598204, 0.41194023259250545, -4.53375140014442], "fov": 34.58};
  const endCamera = {"frame": 0, "position": [0.021901976068716703, 1.0233276184852658, 2.2650572071021946], "target": [-0.07434334198598204, 0.41194023259250545, -4.53375140014442], "fov": 34.58};
  const tracked = ["green_bench"];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: street_corner | Frames: [96..191]
  // Locked-off camera at the exact same eye-level height and orientation in cool, pale winter early-morning light. Fresh sno
  const startCamera = {"frame": 96, "position": [-0.5448190689870968, 0.9199194209758297, 6.3863140854308496], "target": [-0.1203322026420961, 0.5145672152951402, -4.500894517057721], "fov": 21.961};
  const endCamera = {"frame": 96, "position": [-0.5448190689870968, 0.9199194209758297, 6.3863140854308496], "target": [-0.1203322026420961, 0.5145672152951402, -4.500894517057721], "fov": 21.961};
  const tracked = ["green_bench"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
