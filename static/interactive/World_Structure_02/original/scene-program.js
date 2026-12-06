// Code for Movies — Closed-Loop Markov State Program (World_Structure_02)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 289;

export const IDENTITY_COLORS = {
  "mooring_bollard": "#30b771",
  "mooring_rope": "#e9a02b",
  "traveler": "#e03460",
  "canvas_backpack": "#338bed",
  "buoy_left": "#ab55db",
  "buoy_mid": "#23aab0",
  "boat_left_front": "#df5940",
  "boat_left_trawler": "#9cb62d",
  "boat_left_rear": "#6549e7",
  "boat_center_mid": "#a4683e",
  "boat_right_trawler": "#1bdf34",
  "boat_right_front": "#b38723",
  "boat_right_rear": "#4b2f12"
};

export const WORLD_SCENES = [
  {
    "id": "fishing_harbor_pier",
    "kind": "scene"
  },
  {
    "id": "mountain_town_steps",
    "kind": "scene"
  },
  {
    "id": "night_bus_stop",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "pier",
    "kind": "architecture",
    "scene_id": "fishing_harbor_pier",
    "position": [
      2.5,
      -2.5,
      0.0
    ],
    "parts": 28
  },
  {
    "id": "pier_edge_curb",
    "kind": "architecture",
    "scene_id": "fishing_harbor_pier",
    "position": [
      -0.43,
      -8.326672684688674e-17,
      0.0
    ],
    "parts": 6
  },
  {
    "id": "mooring_bollard",
    "kind": "prop",
    "scene_id": "fishing_harbor_pier",
    "position": [
      -0.2,
      -8.326672684688674e-17,
      0.28
    ],
    "parts": 16
  },
  {
    "id": "mooring_rope",
    "kind": "prop",
    "scene_id": "fishing_harbor_pier",
    "position": [
      -0.36,
      -8.326672684688674e-17,
      2.28
    ],
    "parts": 9
  },
  {
    "id": "traveler",
    "kind": "person",
    "scene_id": "night_bus_stop",
    "position": [
      399.3,
      0,
      0.6
    ],
    "parts": 49
  },
  {
    "id": "canvas_backpack",
    "kind": "prop",
    "scene_id": "night_bus_stop",
    "position": [
      399.4054736184929,
      1.15,
      0.406931836384118
    ],
    "parts": 27
  },
  {
    "id": "harbor_water",
    "kind": "architecture",
    "scene_id": "fishing_harbor_pier",
    "position": [
      -70.22,
      -1.4,
      0.0
    ],
    "parts": 7
  },
  {
    "id": "harbor_breakwater",
    "kind": "architecture",
    "scene_id": "fishing_harbor_pier",
    "position": [
      -130.0,
      -1.0,
      5.0
    ],
    "parts": 7
  },
  {
    "id": "harbor_building",
    "kind": "architecture",
    "scene_id": "fishing_harbor_pier",
    "position": [
      -130.0,
      1.4,
      85.0
    ],
    "parts": 5
  },
  {
    "id": "buoy_left",
    "kind": "prop",
    "scene_id": "fishing_harbor_pier",
    "position": [
      -6.08,
      -1.05,
      5.05
    ],
    "parts": 3
  },
  {
    "id": "buoy_mid",
    "kind": "prop",
    "scene_id": "fishing_harbor_pier",
    "position": [
      -5.05,
      -1.04,
      2.59
    ],
    "parts": 3
  },
  {
    "id": "boat_left_front",
    "kind": "prop",
    "scene_id": "fishing_harbor_pier",
    "position": [
      -30.5,
      -1.0,
      20.1
    ],
    "parts": 30
  },
  {
    "id": "boat_left_trawler",
    "kind": "prop",
    "scene_id": "fishing_harbor_pier",
    "position": [
      -47.3,
      -1.0,
      21.6
    ],
    "parts": 30
  },
  {
    "id": "boat_left_rear",
    "kind": "prop",
    "scene_id": "fishing_harbor_pier",
    "position": [
      -61.0,
      -1.0,
      29.0
    ],
    "parts": 30
  },
  {
    "id": "boat_center_mid",
    "kind": "prop",
    "scene_id": "fishing_harbor_pier",
    "position": [
      -64.5,
      -1.0,
      13.0
    ],
    "parts": 30
  },
  {
    "id": "boat_right_trawler",
    "kind": "prop",
    "scene_id": "fishing_harbor_pier",
    "position": [
      -37.6,
      -1.0,
      -8.05
    ],
    "parts": 30
  },
  {
    "id": "boat_right_front",
    "kind": "prop",
    "scene_id": "fishing_harbor_pier",
    "position": [
      -32.0,
      -1.0,
      -10.6
    ],
    "parts": 30
  },
  {
    "id": "boat_right_rear",
    "kind": "prop",
    "scene_id": "fishing_harbor_pier",
    "position": [
      -51.0,
      -1.0,
      -18.5
    ],
    "parts": 30
  },
  {
    "id": "fishing_harbor_pier_shell",
    "kind": "architecture",
    "scene_id": "fishing_harbor_pier",
    "position": [
      -65.0,
      0.0,
      0.0
    ],
    "parts": 40
  },
  {
    "id": "stone_steps",
    "kind": "architecture",
    "scene_id": "mountain_town_steps",
    "position": [
      200.0,
      0.0,
      0.0
    ],
    "parts": 19
  },
  {
    "id": "step_wall_left",
    "kind": "prop",
    "scene_id": "mountain_town_steps",
    "position": [
      198.45,
      0.0,
      0.0
    ],
    "parts": 3
  },
  {
    "id": "step_wall_right",
    "kind": "prop",
    "scene_id": "mountain_town_steps",
    "position": [
      201.55,
      0.0,
      0.0
    ],
    "parts": 3
  },
  {
    "id": "stilted_house_left_lower",
    "kind": "prop",
    "scene_id": "mountain_town_steps",
    "position": [
      196.0,
      0.0,
      -4.5
    ],
    "parts": 8
  },
  {
    "id": "stilted_house_left_upper",
    "kind": "prop",
    "scene_id": "mountain_town_steps",
    "position": [
      196.0,
      3.2,
      3.5
    ],
    "parts": 8
  }
];

export function shot_1_camera(frame) {
  // Scene: fishing_harbor_pier | Frames: [0..96]
  // Observed shot
  const startCamera = {"frame": 0, "position": [3.842411764405815, 1.3913214871909738, 0.5396863529883115], "target": [0.026092445177633046, 0.9287373272845275, 0.5396863529883115], "fov": 31.5};
  const endCamera = {"frame": 0, "position": [3.842411764405815, 1.3913214871909738, 0.5396863529883115], "target": [0.026092445177633046, 0.9287373272845275, 0.5396863529883115], "fov": 31.5};
  const tracked = [];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: mountain_town_steps | Frames: [97..192]
  // Locked-off camera positioned partway up the steep mountain town stone steps in soft diffused daylight, framing a medium-
  const startCamera = {"frame": 97, "position": [195.1720679325126, 6.2, -7.242409176682474], "target": [200.0, 3.4, -3.2], "fov": 36};
  const endCamera = {"frame": 97, "position": [195.1720679325126, 6.2, -7.242409176682474], "target": [200.0, 3.4, -3.2], "fov": 36};
  const tracked = ["traveler", "canvas_backpack"];
  return { startCamera, endCamera, tracked };
}

export function shot_3_camera(frame) {
  // Scene: night_bus_stop | Frames: [193..288]
  // Locked-off camera at eye level along the quiet night sidewalk under cool-white streetlights, framing a medium-wide three
  const startCamera = {"frame": 193, "position": [399.56041250514966, 1.3802296449529305, -3.421158111915179], "target": [399.02802367293486, 0.7837846716786768, 5.698428262467573], "fov": 32.521};
  const endCamera = {"frame": 193, "position": [399.56041250514966, 1.3802296449529305, -3.421158111915179], "target": [399.02802367293486, 0.7837846716786768, 5.698428262467573], "fov": 32.521};
  const tracked = ["traveler", "canvas_backpack"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
