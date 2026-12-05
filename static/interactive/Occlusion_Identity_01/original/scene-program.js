// Code for Movies — Closed-Loop Markov State Program (Occlusion_Identity_01)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 192;

export const IDENTITY_COLORS = {
  "zhou_ning": "#e03460",
  "lao_xu": "#338bed",
  "music_box": "#30b771"
};

export const WORLD_SCENES = [
  {
    "id": "repair_shop",
    "kind": "scene"
  },
  {
    "id": "rain_walkway",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "zhou_ning",
    "kind": "person",
    "scene_id": "rain_walkway",
    "position": [
      -1.73,
      0,
      -2.95
    ],
    "parts": 17
  },
  {
    "id": "lao_xu",
    "kind": "person",
    "scene_id": "repair_shop",
    "position": [
      0.56,
      0.0,
      -0.4
    ],
    "parts": 17
  },
  {
    "id": "workbench",
    "kind": "architecture",
    "scene_id": "repair_shop",
    "position": [
      0.04,
      0.0,
      0.23
    ],
    "parts": 7
  },
  {
    "id": "green_drawers",
    "kind": "architecture",
    "scene_id": "repair_shop",
    "position": [
      -0.76,
      0.0,
      -1.77
    ],
    "parts": 49
  },
  {
    "id": "shop_window",
    "kind": "architecture",
    "scene_id": "repair_shop",
    "position": [
      -0.76,
      1.05,
      -2.1
    ],
    "parts": 8
  },
  {
    "id": "tool_board",
    "kind": "architecture",
    "scene_id": "repair_shop",
    "position": [
      0.65,
      1.23,
      -1.97
    ],
    "parts": 9
  },
  {
    "id": "desk_lamp",
    "kind": "prop",
    "scene_id": "repair_shop",
    "position": [
      0.525,
      0.87,
      0.46
    ],
    "parts": 4
  },
  {
    "id": "shop_door",
    "kind": "architecture",
    "scene_id": "repair_shop",
    "position": [
      1.63,
      0.0,
      -2.1
    ],
    "parts": 6
  },
  {
    "id": "music_box",
    "kind": "prop",
    "scene_id": "rain_walkway",
    "position": [
      -1.9299999365863667,
      1.21,
      -2.9498407346578537
    ],
    "parts": 2
  },
  {
    "id": "repair_shop_shell",
    "kind": "architecture",
    "scene_id": "repair_shop",
    "position": [
      0.0,
      0.0,
      0.0
    ],
    "parts": 11
  },
  {
    "id": "rain_walkway_extension_shell",
    "kind": "architecture",
    "scene_id": "rain_walkway",
    "position": [
      0.0,
      0.0,
      -3.1
    ],
    "parts": 6
  }
];

export function shot_1_camera(frame) {
  // Scene: repair_shop | Frames: [0..77]
  // In a tight workbench close-up, 周宁 supports the base with her left hand and turns the winding key exactly two full revolu
  const startCamera = {"frame": 0, "position": [0.18414058399868294, 1.239, -0.06347056123438999], "target": [-0.37, 0.9745, 0.09], "fov": 44};
  const endCamera = {"frame": 0, "position": [0.18414058399868294, 1.239, -0.06347056123438999], "target": [-0.37, 0.9745, 0.09], "fov": 44};
  const tracked = ["zhou_ning", "music_box"];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: rain_walkway | Frames: [78..191]
  // Hard cut to a lateral tracking shot along the covered walkway. 周宁 walks briskly under the eaves with the closed box hugg
  const startCamera = {"frame": 78, "position": [1.6300000000000001, 1.5498, -5.022], "target": [1.63, 1.2956, -2.48], "fov": 44};
  const endCamera = {"frame": 191, "position": [-1.7299999999999995, 1.5498, -5.492], "target": [-1.7299999999999998, 1.2956, -2.95], "fov": 44};
  const tracked = ["zhou_ning", "music_box"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
