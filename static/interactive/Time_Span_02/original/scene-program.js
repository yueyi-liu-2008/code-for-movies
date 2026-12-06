// Code for Movies — Closed-Loop Markov State Program (Time_Span_02)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 289;

export const IDENTITY_COLORS = {
  "house_plaque": "#e03460",
  "street_tree": "#338bed",
  "utility_pole": "#30b771"
};

export const WORLD_SCENES = [
  {
    "id": "brick_timber_house",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "sidewalk_street",
    "kind": "architecture",
    "scene_id": "brick_timber_house",
    "position": [
      0.0,
      0.0,
      -1.0
    ],
    "parts": 2
  },
  {
    "id": "brick_house",
    "kind": "architecture",
    "scene_id": "brick_timber_house",
    "position": [
      0.0,
      0.02,
      -2.4
    ],
    "parts": 81
  },
  {
    "id": "front_door",
    "kind": "architecture",
    "scene_id": "brick_timber_house",
    "position": [
      -0.49,
      0.08,
      -0.12
    ],
    "parts": 19
  },
  {
    "id": "window_ground_left",
    "kind": "architecture",
    "scene_id": "brick_timber_house",
    "position": [
      -2.26,
      1.08,
      -0.1
    ],
    "parts": 29
  },
  {
    "id": "window_ground_right",
    "kind": "architecture",
    "scene_id": "brick_timber_house",
    "position": [
      1.875,
      1.08,
      -0.1
    ],
    "parts": 29
  },
  {
    "id": "window_upper_left",
    "kind": "architecture",
    "scene_id": "brick_timber_house",
    "position": [
      -2.0,
      3.4800000000000004,
      -0.1
    ],
    "parts": 26
  },
  {
    "id": "window_upper_right",
    "kind": "architecture",
    "scene_id": "brick_timber_house",
    "position": [
      1.98,
      3.4800000000000004,
      -0.1
    ],
    "parts": 26
  },
  {
    "id": "house_plaque",
    "kind": "prop",
    "scene_id": "brick_timber_house",
    "position": [
      -0.5,
      2.31,
      0.84
    ],
    "parts": 5
  },
  {
    "id": "street_tree",
    "kind": "prop",
    "scene_id": "brick_timber_house",
    "position": [
      0.22,
      0.02,
      0.92
    ],
    "parts": 32
  },
  {
    "id": "left_alley_building",
    "kind": "architecture",
    "scene_id": "brick_timber_house",
    "position": [
      -8.0,
      0.02,
      -6.2
    ],
    "parts": 6
  },
  {
    "id": "right_alley_wall",
    "kind": "architecture",
    "scene_id": "brick_timber_house",
    "position": [
      8.0,
      0.02,
      -6.2
    ],
    "parts": 6
  },
  {
    "id": "utility_pole",
    "kind": "prop",
    "scene_id": "brick_timber_house",
    "position": [
      6.4,
      0.02,
      -5.6
    ],
    "parts": 4
  },
  {
    "id": "brick_timber_house_shell",
    "kind": "architecture",
    "scene_id": "brick_timber_house",
    "position": [
      0.0,
      0.0,
      0.0
    ],
    "parts": 40
  },
  {
    "id": "weathered_facade_20y",
    "kind": "architecture",
    "scene_id": "brick_timber_house",
    "position": [
      1.2,
      4.2,
      0.36
    ],
    "parts": 4
  },
  {
    "id": "renovation_scaffolding_30y",
    "kind": "architecture",
    "scene_id": "brick_timber_house",
    "position": [
      0.0,
      0.02,
      0.42
    ],
    "parts": 35
  }
];

export function shot_1_camera(frame) {
  // Scene: brick_timber_house | Frames: [0..96]
  // Observed shot
  const startCamera = {"frame": 0, "position": [0.0, 2.380065308142195, 5.811052784519305], "target": [0.0, 2.44, -2.4], "fov": 48.6};
  const endCamera = {"frame": 0, "position": [0.0, 2.380065308142195, 5.811052784519305], "target": [0.0, 2.44, -2.4], "fov": 48.6};
  const tracked = [];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: brick_timber_house | Frames: [97..192]
  // Locked-off camera from the exact same front elevation twenty years later in soft overcast afternoon light; the limewashe
  const startCamera = {"frame": 97, "position": [0.0, 2.380065308142195, 5.811052784519305], "target": [0.0, 2.44, -2.4], "fov": 48.6};
  const endCamera = {"frame": 97, "position": [0.0, 2.380065308142195, 5.811052784519305], "target": [0.0, 2.44, -2.4], "fov": 48.6};
  const tracked = ["house_plaque"];
  return { startCamera, endCamera, tracked };
}

export function shot_3_camera(frame) {
  // Scene: brick_timber_house | Frames: [193..288]
  // Locked-off camera from the exact same front elevation another ten years later under diffused daylight; steel-tube scaffo
  const startCamera = {"frame": 193, "position": [0.0557164890197565, 2.4923248663451383, 5.888640993860172], "target": [0.03129290008601454, 2.4133092686535353, 0.4150053147812436], "fov": 49.068};
  const endCamera = {"frame": 193, "position": [0.0557164890197565, 2.4923248663451383, 5.888640993860172], "target": [0.03129290008601454, 2.4133092686535353, 0.4150053147812436], "fov": 49.068};
  const tracked = ["house_plaque"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
