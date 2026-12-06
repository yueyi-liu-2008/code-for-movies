// Code for Movies — Closed-Loop Markov State Program (Occlusion_Identity_02)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 217;

export const IDENTITY_COLORS = {
  "zhou_ning": "#e03460",
  "umbrella_customer": "#338bed",
  "customer_umbrella": "#ab55db",
  "brass_awl": "#30b771",
  "old_leather_shoe": "#e9a02b",
  "workbench_table": "#23aab0",
  "sewing_machine": "#df5940",
  "bench_tools": "#9cb62d",
  "stall_tool_rack": "#6549e7"
};

export const WORLD_SCENES = [
  {
    "id": "shoe_repair_stall",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "zhou_ning",
    "kind": "person",
    "scene_id": "shoe_repair_stall",
    "position": [
      0.0,
      0.0,
      -0.18
    ],
    "parts": 49
  },
  {
    "id": "umbrella_customer",
    "kind": "person",
    "scene_id": "shoe_repair_stall",
    "position": [
      0.7,
      0.0,
      -0.65
    ],
    "parts": 49
  },
  {
    "id": "customer_umbrella",
    "kind": "prop",
    "scene_id": "shoe_repair_stall",
    "position": [
      0.6,
      0.95,
      -0.65
    ],
    "parts": 14
  },
  {
    "id": "brass_awl",
    "kind": "prop",
    "scene_id": "shoe_repair_stall",
    "position": [
      0.115,
      1.07,
      -0.065
    ],
    "parts": 8
  },
  {
    "id": "old_leather_shoe",
    "kind": "prop",
    "scene_id": "shoe_repair_stall",
    "position": [
      0.07,
      0.9,
      0.18
    ],
    "parts": 24
  },
  {
    "id": "workbench_table",
    "kind": "prop",
    "scene_id": "shoe_repair_stall",
    "position": [
      -0.16,
      0.0,
      0.24
    ],
    "parts": 14
  },
  {
    "id": "sewing_machine",
    "kind": "prop",
    "scene_id": "shoe_repair_stall",
    "position": [
      -0.5,
      0.9,
      0.12
    ],
    "parts": 16
  },
  {
    "id": "bench_tools",
    "kind": "prop",
    "scene_id": "shoe_repair_stall",
    "position": [
      -0.36,
      0.9,
      0.32
    ],
    "parts": 14
  },
  {
    "id": "stall_tool_rack",
    "kind": "prop",
    "scene_id": "shoe_repair_stall",
    "position": [
      -0.7,
      0.0,
      0.18
    ],
    "parts": 12
  },
  {
    "id": "stall_canopy",
    "kind": "architecture",
    "scene_id": "shoe_repair_stall",
    "position": [
      -0.1,
      0.0,
      -0.3
    ],
    "parts": 11
  },
  {
    "id": "stall_left_shopfront",
    "kind": "architecture",
    "scene_id": "shoe_repair_stall",
    "position": [
      -1.4,
      0.0,
      -2.0
    ],
    "parts": 10
  },
  {
    "id": "street_ground",
    "kind": "architecture",
    "scene_id": "shoe_repair_stall",
    "position": [
      0.0,
      0.0,
      -2.0
    ],
    "parts": 6
  },
  {
    "id": "street_buildings_right",
    "kind": "architecture",
    "scene_id": "shoe_repair_stall",
    "position": [
      4.2,
      0.0,
      -6.2
    ],
    "parts": 13
  },
  {
    "id": "shoe_repair_stall_shell",
    "kind": "architecture",
    "scene_id": "shoe_repair_stall",
    "position": [
      0.0,
      0.0,
      -2.0
    ],
    "parts": 40
  }
];

export function shot_1_camera(frame) {
  // Scene: shoe_repair_stall | Frames: [0..96]
  // Observed shot
  const startCamera = {"frame": 0, "position": [0.0, 1.5690216508701214, 3.4938104532125696], "target": [0.0, 1.2312, -0.18], "fov": 14};
  const endCamera = {"frame": 0, "position": [0.0, 1.5690216508701214, 3.4938104532125696], "target": [0.0, 1.2312, -0.18], "fov": 14};
  const tracked = [];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: shoe_repair_stall | Frames: [97..216]
  // Locked-off camera in a tight tabletop-and-chest close-up angled slightly downward over the weathered wooden workbench un
  const startCamera = {"frame": 97, "position": [0.552867448235818, 1.3863159812471553, 0.882355384799842], "target": [-0.023447886303123222, 0.9023567218540554, 0.04702790919949329], "fov": 38.247};
  const endCamera = {"frame": 97, "position": [0.552867448235818, 1.3863159812471553, 0.882355384799842], "target": [-0.023447886303123222, 0.9023567218540554, 0.04702790919949329], "fov": 38.247};
  const tracked = ["old_leather_shoe", "zhou_ning", "brass_awl"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
