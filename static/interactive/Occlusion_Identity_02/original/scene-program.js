// Code for Movies — Closed-Loop Markov State Program (Occlusion_Identity_02)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 144;

export const IDENTITY_COLORS = {
  "woman": "#e03460",
  "messenger_bag": "#338bed",
  "umbrella": "#30b771",
  "postman": "#e9a02b"
};

export const WORLD_SCENES = [
  {
    "id": "post_office_exterior",
    "kind": "scene"
  },
  {
    "id": "post_office_interior",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "facade_pier_left",
    "kind": "prop",
    "scene_id": "post_office_exterior",
    "position": [
      -1.8,
      0.0,
      0.22
    ],
    "parts": 2
  },
  {
    "id": "facade_pier_right",
    "kind": "prop",
    "scene_id": "post_office_exterior",
    "position": [
      1.8,
      0.0,
      0.22
    ],
    "parts": 2
  },
  {
    "id": "entrance_awning",
    "kind": "prop",
    "scene_id": "post_office_exterior",
    "position": [
      0.0,
      2.42,
      0.46
    ],
    "parts": 4
  },
  {
    "id": "postal_sign",
    "kind": "prop",
    "scene_id": "post_office_exterior",
    "position": [
      0.0,
      2.92,
      0.1
    ],
    "parts": 5
  },
  {
    "id": "street_mailbox",
    "kind": "prop",
    "scene_id": "post_office_exterior",
    "position": [
      -1.65,
      0.0,
      0.82
    ],
    "parts": 7
  },
  {
    "id": "woman",
    "kind": "person",
    "scene_id": "post_office_interior",
    "position": [
      -0.28,
      0.02,
      -0.95
    ],
    "parts": 27
  },
  {
    "id": "messenger_bag",
    "kind": "prop",
    "scene_id": "post_office_interior",
    "position": [
      -0.12,
      0.78,
      -1.05
    ],
    "parts": 6
  },
  {
    "id": "umbrella",
    "kind": "prop",
    "scene_id": "post_office_interior",
    "position": [
      -0.02,
      0.46,
      -0.7
    ],
    "parts": 4
  },
  {
    "id": "postman",
    "kind": "person",
    "scene_id": "post_office_exterior",
    "position": [
      -1.95,
      0.0,
      2.1
    ],
    "parts": 27
  },
  {
    "id": "vestibule_mat",
    "kind": "prop",
    "scene_id": "post_office_interior",
    "position": [
      0.0,
      0.0,
      -0.85
    ],
    "parts": 3
  },
  {
    "id": "notice_board",
    "kind": "prop",
    "scene_id": "post_office_interior",
    "position": [
      -2.14,
      1.3,
      -1.35
    ],
    "parts": 5
  },
  {
    "id": "vestibule_ceiling_light",
    "kind": "prop",
    "scene_id": "post_office_interior",
    "position": [
      0.0,
      3.08,
      -1.3
    ],
    "parts": 2
  },
  {
    "id": "service_counter",
    "kind": "prop",
    "scene_id": "post_office_interior",
    "position": [
      0.0,
      0.0,
      -3.75
    ],
    "parts": 5
  },
  {
    "id": "entrance_doors",
    "kind": "architecture",
    "scene_id": "post_office_exterior",
    "position": [
      0.0,
      0.0,
      0.0
    ],
    "parts": 15
  },
  {
    "id": "post_office_exterior_extension_shell",
    "kind": "architecture",
    "scene_id": "post_office_exterior",
    "position": [
      0.0,
      0.0,
      2.5
    ],
    "parts": 16
  },
  {
    "id": "post_office_interior_extension_shell",
    "kind": "architecture",
    "scene_id": "post_office_interior",
    "position": [
      0.0,
      0.0,
      -2.5
    ],
    "parts": 21
  }
];

export function shot_1_camera(frame) {
  // Scene: post_office_exterior | Frames: [0..71]
  // Fixed medium shot outside the rainy post office entrance; the woman in a burgundy trench coat stands centered facing sli
  const startCamera = {"frame": 0, "position": [0.021130363951379794, 1.8166642050414255, 5.954059136566316], "target": [-0.010403197301472038, 1.1670672897467722, 1.8369127925666957], "fov": 27.685};
  const endCamera = {"frame": 0, "position": [0.021130363951379794, 1.8166642050414255, 5.954059136566316], "target": [-0.010403197301472038, 1.1670672897467722, 1.8369127925666957], "fov": 27.685};
  const tracked = ["postman", "woman", "messenger_bag", "umbrella"];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: post_office_interior | Frames: [72..143]
  // Hard cut at 3.00s to a steady over-the-shoulder angle inside the post office doorway looking diagonally past the woman t
  const startCamera = {"frame": 72, "position": [0.85, 1.46, -2.3], "target": [-0.1, 1.18, -0.1], "fov": 38};
  const endCamera = {"frame": 72, "position": [0.85, 1.46, -2.3], "target": [-0.1, 1.18, -0.1], "fov": 38};
  const tracked = ["woman", "messenger_bag", "umbrella"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
