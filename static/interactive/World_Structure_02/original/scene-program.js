// Code for Movies — Closed-Loop Markov State Program (World_Structure_02)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 192;

export const IDENTITY_COLORS = {
  "house_plaque": "#e03460"
};

export const WORLD_SCENES = [
  {
    "id": "townhouse_facade",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "townhouse_main",
    "kind": "architecture",
    "scene_id": "townhouse_facade",
    "position": [
      0.0,
      0.0,
      -2.6
    ],
    "parts": 46
  },
  {
    "id": "front_doorway",
    "kind": "architecture",
    "scene_id": "townhouse_facade",
    "position": [
      0.0,
      0.0,
      0.0
    ],
    "parts": 15
  },
  {
    "id": "house_plaque",
    "kind": "prop",
    "scene_id": "townhouse_facade",
    "position": [
      0,
      2.15,
      1.19
    ],
    "parts": 3
  },
  {
    "id": "window_lower_left",
    "kind": "architecture",
    "scene_id": "townhouse_facade",
    "position": [
      -2.6,
      1.0,
      0.0
    ],
    "parts": 14
  },
  {
    "id": "window_lower_right",
    "kind": "architecture",
    "scene_id": "townhouse_facade",
    "position": [
      2.6,
      1.0,
      0.0
    ],
    "parts": 14
  },
  {
    "id": "window_upper_left",
    "kind": "architecture",
    "scene_id": "townhouse_facade",
    "position": [
      -2.6,
      3.55,
      0.0
    ],
    "parts": 14
  },
  {
    "id": "window_upper_right",
    "kind": "architecture",
    "scene_id": "townhouse_facade",
    "position": [
      2.6,
      3.55,
      0.0
    ],
    "parts": 14
  },
  {
    "id": "street_tree",
    "kind": "prop",
    "scene_id": "townhouse_facade",
    "position": [
      -1.35,
      0.0,
      0.55
    ],
    "parts": 21
  },
  {
    "id": "sidewalk_apron",
    "kind": "prop",
    "scene_id": "townhouse_facade",
    "position": [
      0.0,
      0.0,
      0.45
    ],
    "parts": 3
  },
  {
    "id": "neighbor_left",
    "kind": "architecture",
    "scene_id": "townhouse_facade",
    "position": [
      -8.8,
      0.0,
      -1.2
    ],
    "parts": 33
  },
  {
    "id": "neighbor_right",
    "kind": "architecture",
    "scene_id": "townhouse_facade",
    "position": [
      8.8,
      0.0,
      -0.8
    ],
    "parts": 33
  },
  {
    "id": "townhouse_facade_shell",
    "kind": "architecture",
    "scene_id": "townhouse_facade",
    "position": [
      0.0,
      0.0,
      1.0
    ],
    "parts": 16
  },
  {
    "id": "mature_sycamore",
    "kind": "architecture",
    "scene_id": "townhouse_facade",
    "position": [
      -1.4,
      0.0,
      1.2
    ],
    "parts": 33
  },
  {
    "id": "weathered_facade_blue_pane",
    "kind": "architecture",
    "scene_id": "townhouse_facade",
    "position": [
      2.6,
      3.55,
      0.0
    ],
    "parts": 18
  },
  {
    "id": "facade_scaffolding",
    "kind": "architecture",
    "scene_id": "townhouse_facade",
    "position": [
      0.0,
      0.0,
      0.65
    ],
    "parts": 68
  },
  {
    "id": "first_floor_green_net",
    "kind": "architecture",
    "scene_id": "townhouse_facade",
    "position": [
      0.0,
      0.05,
      1.14
    ],
    "parts": 13
  }
];

export function shot_1_camera(frame) {
  // Scene: townhouse_facade | Frames: [0..95]
  // Hard cut twenty years later from the exact same locked-off camera position; the walls are yellowed with rainwater stains
  const startCamera = {"frame": 0, "position": [0, 2, 8.8], "target": [0, 2.9, 0], "fov": 50};
  const endCamera = {"frame": 0, "position": [0, 2, 8.8], "target": [0, 2.9, 0], "fov": 50};
  const tracked = ["house_plaque"];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: townhouse_facade | Frames: [96..191]
  // Hard cut ten years later from the exact same locked-off camera position; full steel scaffolding surrounds the aged townh
  const startCamera = {"frame": 96, "position": [0.10742251314249843, 1.8577360072970723, 9.467795591886649], "target": [-0.030118720154161366, 2.679754768401298, 1.1637085782311516], "fov": 44.597};
  const endCamera = {"frame": 96, "position": [0.10742251314249843, 1.8577360072970723, 9.467795591886649], "target": [-0.030118720154161366, 2.679754768401298, 1.1637085782311516], "fov": 44.597};
  const tracked = ["house_plaque"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
