// Code for Movies — Closed-Loop Markov State Program (Occlusion_Identity_01)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 192;

export const IDENTITY_COLORS = {
  "shen_li": "#e03460",
  "bread_peel": "#338bed",
  "fresh_loaf": "#30b771",
  "paper_bag": "#e9a02b"
};

export const WORLD_SCENES = [
  {
    "id": "bakery_kitchen",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "brick_oven",
    "kind": "prop",
    "scene_id": "bakery_kitchen",
    "position": [
      -0.6,
      0.0,
      -1.55
    ],
    "parts": 12
  },
  {
    "id": "workbench",
    "kind": "architecture",
    "scene_id": "bakery_kitchen",
    "position": [
      1.5,
      0.0,
      -0.1
    ],
    "parts": 11
  },
  {
    "id": "shen_li",
    "kind": "person",
    "scene_id": "bakery_kitchen",
    "position": [
      1.24,
      0,
      -1.25
    ],
    "parts": 27
  },
  {
    "id": "bread_peel",
    "kind": "prop",
    "scene_id": "bakery_kitchen",
    "position": [
      0.72,
      1.02,
      -0.2
    ],
    "parts": 4
  },
  {
    "id": "fresh_loaf",
    "kind": "prop",
    "scene_id": "bakery_kitchen",
    "position": [
      1.34,
      0.9,
      -0.82
    ],
    "parts": 2
  },
  {
    "id": "paper_bag",
    "kind": "prop",
    "scene_id": "bakery_kitchen",
    "position": [
      1.34,
      0.88,
      -0.82
    ],
    "parts": 2
  },
  {
    "id": "paper_bag_stack",
    "kind": "prop",
    "scene_id": "bakery_kitchen",
    "position": [
      1.58,
      0.88,
      -0.58
    ],
    "parts": 2
  },
  {
    "id": "cooling_racks",
    "kind": "prop",
    "scene_id": "bakery_kitchen",
    "position": [
      1.65,
      0.88,
      0.28
    ],
    "parts": 3
  },
  {
    "id": "wall_shelves",
    "kind": "prop",
    "scene_id": "bakery_kitchen",
    "position": [
      1.92,
      1.18,
      -0.2
    ],
    "parts": 14
  },
  {
    "id": "high_window",
    "kind": "prop",
    "scene_id": "bakery_kitchen",
    "position": [
      2.05,
      2.04,
      -0.3
    ],
    "parts": 7
  },
  {
    "id": "left_rack",
    "kind": "prop",
    "scene_id": "bakery_kitchen",
    "position": [
      -1.88,
      0.0,
      -1.25
    ],
    "parts": 10
  },
  {
    "id": "left_prep_table",
    "kind": "architecture",
    "scene_id": "bakery_kitchen",
    "position": [
      -1.8,
      0.0,
      0.3
    ],
    "parts": 11
  },
  {
    "id": "flour_sacks",
    "kind": "prop",
    "scene_id": "bakery_kitchen",
    "position": [
      1.52,
      0.0,
      0.12
    ],
    "parts": 2
  },
  {
    "id": "bakery_kitchen_extension_shell",
    "kind": "architecture",
    "scene_id": "bakery_kitchen",
    "position": [
      0.0,
      0.0,
      0.0
    ],
    "parts": 21
  }
];

export function shot_1_camera(frame) {
  // Scene: bakery_kitchen | Frames: [0..71]
  // Static rear three-quarter medium shot behind Shen Li as she faces the brick oven, her cream apron's back double-loop bow
  const startCamera = {"frame": 0, "position": [-1.6471239560585778, 1.1523042429659127, 0.7113837496502924], "target": [0.16598312061204346, 1.0436822378022637, -1.6054443552518618], "fov": 34.559};
  const endCamera = {"frame": 0, "position": [-1.6471239560585778, 1.1523042429659127, 0.7113837496502924], "target": [0.16598312061204346, 1.0436822378022637, -1.6054443552518618], "fov": 34.559};
  const tracked = ["shen_li", "bread_peel", "fresh_loaf"];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: bakery_kitchen | Frames: [72..191]
  // Hard cut at 3.00s to a steady front medium close-up at the wooden workbench as Shen Li opens the brown kraft paper bag w
  const startCamera = {"frame": 72, "position": [1.1869561732911809, 1.2475, -0.22374764498729116], "target": [1.12, 0.9715, -0.82], "fov": 44};
  const endCamera = {"frame": 72, "position": [1.1869561732911809, 1.2475, -0.22374764498729116], "target": [1.12, 0.9715, -0.82], "fov": 44};
  const tracked = ["shen_li", "paper_bag", "fresh_loaf"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
