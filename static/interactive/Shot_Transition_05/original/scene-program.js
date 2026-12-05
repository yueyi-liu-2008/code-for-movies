// Code for Movies — Closed-Loop Markov State Program (Shot_Transition_05)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 144;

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
    "parts": 11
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
    "scene_id": "watch_shop",
    "position": [
      1.18,
      0,
      -0.19
    ],
    "parts": 19
  },
  {
    "id": "fern_music_box",
    "kind": "prop",
    "scene_id": "watch_shop",
    "position": [
      0.64,
      0.94,
      -0.21
    ],
    "parts": 23
  },
  {
    "id": "walkway_paving",
    "kind": "architecture",
    "scene_id": "rain_walkway",
    "position": [
      -1.2,
      -0.14,
      -3.51
    ],
    "parts": 8
  },
  {
    "id": "walkway_west_pillar",
    "kind": "architecture",
    "scene_id": "rain_walkway",
    "position": [
      -3.62,
      0,
      -4.69
    ],
    "parts": 3
  },
  {
    "id": "walkway_middle_pillar",
    "kind": "architecture",
    "scene_id": "rain_walkway",
    "position": [
      -0.92,
      0,
      -4.69
    ],
    "parts": 3
  },
  {
    "id": "walkway_east_pillar",
    "kind": "architecture",
    "scene_id": "rain_walkway",
    "position": [
      1.78,
      0,
      -4.69
    ],
    "parts": 3
  },
  {
    "id": "courtyard_planting_strip",
    "kind": "architecture",
    "scene_id": "rain_walkway",
    "position": [
      -1.2,
      -0.07,
      -11.76
    ],
    "parts": 13
  },
  {
    "id": "courtyard_far_building",
    "kind": "architecture",
    "scene_id": "rain_walkway",
    "position": [
      -1.2,
      0.07,
      -13.42
    ],
    "parts": 17
  },
  {
    "id": "window_side_case_clock",
    "kind": "prop",
    "scene_id": "watch_shop",
    "position": [
      0.23,
      1.14,
      -1.83
    ],
    "parts": 6
  }
];

export function shot_1_camera(frame) {
  // Scene: rain_walkway | Frames: [0..47]
  // From the west end of the sheltered walkway, hold a waist-up three-quarter view that reveals the other side of Zhou Ning'
  const startCamera = {"frame": 0, "position": [-4.16, 1.43, -2.37], "target": [-3.43, 1.27, -3.89], "fov": 33};
  const endCamera = {"frame": 0, "position": [-4.16, 1.43, -2.37], "target": [-3.43, 1.27, -3.89], "fov": 33};
  const tracked = ["zhou_ning", "fern_music_box"];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: watch_shop | Frames: [48..143]
  // Hard cut at 2.00 seconds to just inside the shop door, looking diagonally across the room from the jamb. Pick up Zhou Ni
  const startCamera = {"frame": 48, "position": [2.17, 1.49, -1.91], "target": [0.78, 1.29, -0.99], "fov": 53};
  const endCamera = {"frame": 118, "position": [2.17, 1.49, -1.91], "target": [0.34, 1.17, -0.36], "fov": 43};
  const tracked = ["zhou_ning", "old_xu", "fern_music_box"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
