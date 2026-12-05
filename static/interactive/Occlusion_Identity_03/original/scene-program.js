// Code for Movies — Closed-Loop Markov State Program (Occlusion_Identity_03)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 192;

export const IDENTITY_COLORS = {
  "old_xu": "#B7536B",
  "zhou_ning": "#4166D1",
  "fern_music_box": "#23A58B"
};

export const WORLD_SCENES = [
  {
    "id": "watch_shop",
    "kind": "scene"
  },
  {
    "id": "rain_walkway",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "shop_shell",
    "kind": "architecture",
    "scene_id": "watch_shop",
    "position": [
      0,
      -0.1,
      -0.25
    ],
    "parts": 6
  },
  {
    "id": "rear_window",
    "kind": "architecture",
    "scene_id": "watch_shop",
    "position": [
      -0.67,
      1.12,
      -2.07
    ],
    "parts": 10
  },
  {
    "id": "green_drawer_cabinet",
    "kind": "architecture",
    "scene_id": "watch_shop",
    "position": [
      -0.32,
      0,
      -1.76
    ],
    "parts": 18
  },
  {
    "id": "shop_door",
    "kind": "architecture",
    "scene_id": "watch_shop",
    "position": [
      1.82,
      0,
      -2.08
    ],
    "parts": 10
  },
  {
    "id": "tool_board",
    "kind": "architecture",
    "scene_id": "watch_shop",
    "position": [
      1.03,
      1.15,
      -1.976
    ],
    "parts": 10
  },
  {
    "id": "left_shop_shelving",
    "kind": "architecture",
    "scene_id": "watch_shop",
    "position": [
      -2.04,
      0,
      -1.29
    ],
    "parts": 4
  },
  {
    "id": "workbench",
    "kind": "architecture",
    "scene_id": "watch_shop",
    "position": [
      -0.35,
      0,
      0
    ],
    "parts": 7
  },
  {
    "id": "ivory_desk_lamp",
    "kind": "prop",
    "scene_id": "watch_shop",
    "position": [
      -1.14,
      0.94,
      0.17
    ],
    "parts": 7
  },
  {
    "id": "rear_watch_display",
    "kind": "prop",
    "scene_id": "watch_shop",
    "position": [
      -0.15,
      1.14,
      -1.75
    ],
    "parts": 9
  },
  {
    "id": "rear_counter_clock",
    "kind": "prop",
    "scene_id": "watch_shop",
    "position": [
      0.49,
      1.14,
      -1.7
    ],
    "parts": 3
  },
  {
    "id": "bench_glass_dome",
    "kind": "prop",
    "scene_id": "watch_shop",
    "position": [
      -1.39,
      0.94,
      0.23
    ],
    "parts": 4
  },
  {
    "id": "old_xu",
    "kind": "person",
    "scene_id": "watch_shop",
    "position": [
      -0.53,
      0,
      -0.66
    ],
    "parts": 19
  },
  {
    "id": "zhou_ning",
    "kind": "person",
    "scene_id": "rain_walkway",
    "position": [
      -3.54,
      0,
      -3.44
    ],
    "parts": 19
  },
  {
    "id": "fern_music_box",
    "kind": "prop",
    "scene_id": "rain_walkway",
    "position": [
      -3.84,
      0.965,
      -3.4
    ],
    "parts": 23
  },
  {
    "id": "shop_shell_completion",
    "kind": "architecture",
    "scene_id": "watch_shop",
    "position": [
      0,
      0,
      -0.25
    ],
    "parts": 5
  },
  {
    "id": "walkway_paving",
    "kind": "architecture",
    "scene_id": "rain_walkway",
    "position": [
      -1.36,
      -0.12,
      -3.59
    ],
    "parts": 2
  },
  {
    "id": "walkway_canopy",
    "kind": "architecture",
    "scene_id": "rain_walkway",
    "position": [
      -1.36,
      0,
      -3.57
    ],
    "parts": 5
  },
  {
    "id": "walkway_brick_pillars",
    "kind": "architecture",
    "scene_id": "rain_walkway",
    "position": [
      0,
      0,
      -4.5
    ],
    "parts": 10
  },
  {
    "id": "rain_courtyard",
    "kind": "architecture",
    "scene_id": "rain_walkway",
    "position": [
      -1.5,
      -0.18,
      -8.7
    ],
    "parts": 3
  },
  {
    "id": "courtyard_low_building",
    "kind": "architecture",
    "scene_id": "rain_walkway",
    "position": [
      -1.8,
      -0.03,
      -14.1
    ],
    "parts": 10
  },
  {
    "id": "courtyard_autumn_trees",
    "kind": "prop",
    "scene_id": "rain_walkway",
    "position": [
      -1.6,
      -0.03,
      -10.9
    ],
    "parts": 11
  }
];

export function shot_1_camera(frame) {
  // Scene: watch_shop | Frames: [0..97]
  // Hold a steady oblique close-up over the workbench. The open Fern Music Box is centered, Zhou Ning's cropped navy torso i
  const startCamera = {"frame": 0, "position": [1.13, 1.39, 0.41], "target": [0.48, 1.13, 0.045], "fov": 35};
  const endCamera = {"frame": 0, "position": [1.13, 1.39, 0.41], "target": [0.48, 1.13, 0.045], "fov": 35};
  const tracked = ["zhou_ning", "fern_music_box"];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: rain_walkway | Frames: [98..191]
  // Hard cut at frame 98 (4.083 s) from the warm close-up to a blue-dusk side track under the eaves. Frame Zhou Ning from he
  const startCamera = {"frame": 98, "position": [1.01, 1.33, -2.29], "target": [1.55, 1.12, -3.42], "fov": 51};
  const endCamera = {"frame": 191, "position": [-4.15, 1.33, -2.3], "target": [-3.65, 1.12, -3.45], "fov": 51};
  const tracked = ["zhou_ning", "fern_music_box"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
