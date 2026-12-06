// Code for Movies — Closed-Loop Markov State Program (Time_Span_03)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 289;

export const IDENTITY_COLORS = {
  "stone_bridge": "#e03460",
  "lamp_post_1": "#338bed",
  "lamp_post_2": "#30b771",
  "willow_tree": "#e9a02b"
};

export const WORLD_SCENES = [
  {
    "id": "stone_bridge_bank",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "ground_bed",
    "kind": "architecture",
    "scene_id": "stone_bridge_bank",
    "position": [
      0.0,
      0.0,
      -15.5
    ],
    "parts": 40
  },
  {
    "id": "canal_water",
    "kind": "architecture",
    "scene_id": "stone_bridge_bank",
    "position": [
      0.0,
      0.0,
      -15.5
    ],
    "parts": 40
  },
  {
    "id": "canal_banks",
    "kind": "architecture",
    "scene_id": "stone_bridge_bank",
    "position": [
      -5.61,
      0.0,
      -8.65
    ],
    "parts": 36
  },
  {
    "id": "bridge_abutments",
    "kind": "architecture",
    "scene_id": "stone_bridge_bank",
    "position": [
      -0.11,
      0.0,
      -1.28
    ],
    "parts": 14
  },
  {
    "id": "stone_bridge",
    "kind": "prop",
    "scene_id": "stone_bridge_bank",
    "position": [
      -0.11,
      0.36,
      -1.28
    ],
    "parts": 43
  },
  {
    "id": "lamp_post_1",
    "kind": "prop",
    "scene_id": "stone_bridge_bank",
    "position": [
      0.23,
      0.48,
      -2.68
    ],
    "parts": 14
  },
  {
    "id": "lamp_post_2",
    "kind": "prop",
    "scene_id": "stone_bridge_bank",
    "position": [
      -3.5,
      0.48,
      -8.0
    ],
    "parts": 13
  },
  {
    "id": "lamp_post_3",
    "kind": "prop",
    "scene_id": "stone_bridge_bank",
    "position": [
      -7.23,
      0.48,
      -13.33
    ],
    "parts": 13
  },
  {
    "id": "lamp_post_4",
    "kind": "prop",
    "scene_id": "stone_bridge_bank",
    "position": [
      -10.96,
      0.48,
      -18.65
    ],
    "parts": 13
  },
  {
    "id": "willow_tree",
    "kind": "prop",
    "scene_id": "stone_bridge_bank",
    "position": [
      0.88,
      0.48,
      -3.13
    ],
    "parts": 40
  },
  {
    "id": "far_shore_bank",
    "kind": "architecture",
    "scene_id": "stone_bridge_bank",
    "position": [
      1.0,
      0.0,
      -34.0
    ],
    "parts": 3
  },
  {
    "id": "far_shore_foliage",
    "kind": "architecture",
    "scene_id": "stone_bridge_bank",
    "position": [
      1.0,
      0.54,
      -34.0
    ],
    "parts": 12
  },
  {
    "id": "stone_bridge_bank_shell",
    "kind": "architecture",
    "scene_id": "stone_bridge_bank",
    "position": [
      0.0,
      0.0,
      -15.5
    ],
    "parts": 40
  }
];

export function shot_1_camera(frame) {
  // Scene: stone_bridge_bank | Frames: [0..144]
  // Observed shot
  const startCamera = {"frame": 0, "position": [0.11627866513542764, 2.067754242636792, 3.2585513415785172], "target": [0.004325494267248943, 0.9787552169190538, -1.4027715909329224], "fov": 38};
  const endCamera = {"frame": 0, "position": [0.11627866513542764, 2.067754242636792, 3.2585513415785172], "target": [0.004325494267248943, 0.9787552169190538, -1.4027715909329224], "fov": 38};
  const tracked = [];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: stone_bridge_bank | Frames: [145..288]
  // Locked-off camera in the exact same 16:9 medium-wide eye-level framing at night after the rain has stopped. The third st
  const startCamera = {"frame": 145, "position": [-0.5059119122171598, 1.5190454127572994, 2.9624085129738624], "target": [-0.16096170200230708, 1.0535629758216714, -1.4609605922593802], "fov": 43.217};
  const endCamera = {"frame": 145, "position": [-0.5059119122171598, 1.5190454127572994, 2.9624085129738624], "target": [-0.16096170200230708, 1.0535629758216714, -1.4609605922593802], "fov": 43.217};
  const tracked = [];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
