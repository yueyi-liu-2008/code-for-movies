// Code for Movies — Closed-Loop Markov State Program (Time_Span_04)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 289;

export const IDENTITY_COLORS = {
  "green_bench": "#e03460",
  "ginkgo_tree": "#338bed",
  "trash_bin": "#30b771",
  "far_left_tree": "#e9a02b"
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
    "parts": 73
  },
  {
    "id": "street_sidewalk",
    "kind": "architecture",
    "scene_id": "street_corner",
    "position": [
      0.0,
      -0.16,
      -2.4
    ],
    "parts": 11
  },
  {
    "id": "roadway_surface",
    "kind": "architecture",
    "scene_id": "street_corner",
    "position": [
      0.0,
      -0.16,
      -17.2
    ],
    "parts": 4
  },
  {
    "id": "ginkgo_tree",
    "kind": "prop",
    "scene_id": "street_corner",
    "position": [
      0.52,
      0.0,
      -0.35
    ],
    "parts": 39
  },
  {
    "id": "newsstand_kiosk",
    "kind": "architecture",
    "scene_id": "street_corner",
    "position": [
      -1.81,
      0.0,
      -6.58
    ],
    "parts": 35
  },
  {
    "id": "trash_bin",
    "kind": "prop",
    "scene_id": "street_corner",
    "position": [
      -5.9,
      0.0,
      -12.4
    ],
    "parts": 7
  },
  {
    "id": "across_street_buildings",
    "kind": "architecture",
    "scene_id": "street_corner",
    "position": [
      -1.0,
      -0.14,
      -27.5
    ],
    "parts": 20
  },
  {
    "id": "far_left_tree",
    "kind": "prop",
    "scene_id": "street_corner",
    "position": [
      -7.5,
      0.0,
      -15.2
    ],
    "parts": 24
  },
  {
    "id": "street_corner_shell",
    "kind": "architecture",
    "scene_id": "street_corner",
    "position": [
      0.0,
      0.0,
      -9.0
    ],
    "parts": 40
  }
];

export function shot_1_camera(frame) {
  // Scene: street_corner | Frames: [0..96]
  // Observed shot
  const startCamera = {"frame": 0, "position": [0.29856557093300684, 1.0891875501648753, 3.8095523590652682], "target": [0.13559993323325223, 0.7632562747653662, -0.031780529571805397], "fov": 28};
  const endCamera = {"frame": 0, "position": [0.29856557093300684, 1.0891875501648753, 3.8095523590652682], "target": [0.13559993323325223, 0.7632562747653662, -0.031780529571805397], "fov": 28};
  const tracked = [];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: street_corner | Frames: [97..192]
  // Locked-off camera at the exact same eye-level height, orientation, and medium-wide framing in crisp deep autumn afternoo
  const startCamera = {"frame": 97, "position": [0.387572530650068, 0.7491512944207895, 3.40958781201684], "target": [0.1813618436091503, 0.7274736509671178, -0.6848986033672051], "fov": 26.203};
  const endCamera = {"frame": 97, "position": [0.387572530650068, 0.7491512944207895, 3.40958781201684], "target": [0.1813618436091503, 0.7274736509671178, -0.6848986033672051], "fov": 26.203};
  const tracked = ["green_bench"];
  return { startCamera, endCamera, tracked };
}

export function shot_3_camera(frame) {
  // Scene: street_corner | Frames: [193..288]
  // Locked-off camera at the exact same eye-level height, orientation, and medium-wide framing in pale cold winter morning l
  const startCamera = {"frame": 193, "position": [0.3096144594723673, 0.8608981319652733, 3.2882306776674564], "target": [-0.04674582139699218, 0.7209483769502114, -5.3019971574709235], "fov": 26.203};
  const endCamera = {"frame": 193, "position": [0.3096144594723673, 0.8608981319652733, 3.2882306776674564], "target": [-0.04674582139699218, 0.7209483769502114, -5.3019971574709235], "fov": 26.203};
  const tracked = ["green_bench"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
