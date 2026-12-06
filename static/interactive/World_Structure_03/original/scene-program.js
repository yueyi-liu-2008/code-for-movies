// Code for Movies — Closed-Loop Markov State Program (World_Structure_03)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 241;

export const IDENTITY_COLORS = {
  "man": "#e03460",
  "silver_suitcase": "#338bed",
  "enamel_mug": "#30b771"
};

export const WORLD_SCENES = [
  {
    "id": "convenience_store_exterior",
    "kind": "scene"
  },
  {
    "id": "convenience_store_checkout",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "man",
    "kind": "person",
    "scene_id": "convenience_store_checkout",
    "position": [
      -0.95,
      0,
      -1.8
    ],
    "parts": 49
  },
  {
    "id": "silver_suitcase",
    "kind": "prop",
    "scene_id": "convenience_store_exterior",
    "position": [
      0.34,
      0.0,
      0.16
    ],
    "parts": 58
  },
  {
    "id": "sidewalk",
    "kind": "architecture",
    "scene_id": "convenience_store_exterior",
    "position": [
      1.27,
      -0.04,
      -0.14
    ],
    "parts": 21
  },
  {
    "id": "storefront_facade",
    "kind": "architecture",
    "scene_id": "convenience_store_exterior",
    "position": [
      0.5,
      0.0,
      -0.92
    ],
    "parts": 63
  },
  {
    "id": "store_interior",
    "kind": "architecture",
    "scene_id": "convenience_store_exterior",
    "position": [
      -0.63,
      0.0,
      -2.05
    ],
    "parts": 31
  },
  {
    "id": "convenience_store_exterior_shell",
    "kind": "architecture",
    "scene_id": "convenience_store_exterior",
    "position": [
      0.4,
      0.0,
      -0.2
    ],
    "parts": 40
  },
  {
    "id": "storefront_glass_door",
    "kind": "architecture",
    "scene_id": "convenience_store_exterior",
    "position": [
      1.7500000000000004,
      0.0,
      3.6999999999999997
    ],
    "parts": 15
  },
  {
    "id": "checkout_counter",
    "kind": "prop",
    "scene_id": "convenience_store_checkout",
    "position": [
      -1.7,
      0.0,
      -2.05
    ],
    "parts": 6
  },
  {
    "id": "overhead_fluorescent_fixture",
    "kind": "prop",
    "scene_id": "convenience_store_checkout",
    "position": [
      -1.1,
      2.75,
      -2.05
    ],
    "parts": 10
  },
  {
    "id": "checkout_back_shelving",
    "kind": "prop",
    "scene_id": "convenience_store_checkout",
    "position": [
      -3.05,
      0.0,
      -2.05
    ],
    "parts": 7
  },
  {
    "id": "convenience_store_checkout_extension_shell",
    "kind": "architecture",
    "scene_id": "convenience_store_checkout",
    "position": [
      -0.44999999999999973,
      0.0,
      5.0
    ],
    "parts": 39
  },
  {
    "id": "enamel_mug",
    "kind": "prop",
    "scene_id": "convenience_store_checkout",
    "position": [
      0.64999,
      1.05,
      -0.70283
    ],
    "parts": 3
  }
];

export function shot_1_camera(frame) {
  // Scene: convenience_store_exterior | Frames: [0..120]
  // Observed shot
  const startCamera = {"frame": 0, "position": [0.32508711341085883, 1.5788975756363364, 4.0395890441979825], "target": [0.05600072457753799, 0.9917999999999999, 0.1011428076375595], "fov": 36};
  const endCamera = {"frame": 0, "position": [0.32508711341085883, 1.5788975756363364, 4.0395890441979825], "target": [0.05600072457753799, 0.9917999999999999, 0.1011428076375595], "fov": 36};
  const tracked = [];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: convenience_store_checkout | Frames: [121..240]
  // Locked-off camera at eye level in a medium side-angle view of the convenience store checkout counter, with the glass ent
  const startCamera = {"frame": 121, "position": [0.494848356932834, 0.8082094124814853, 1.5433974806458992], "target": [-0.22987179761267618, 1.0980251028454764, -0.06969930130234836], "fov": 41.885};
  const endCamera = {"frame": 121, "position": [0.494848356932834, 0.8082094124814853, 1.5433974806458992], "target": [-0.22987179761267618, 1.0980251028454764, -0.06969930130234836], "fov": 41.885};
  const tracked = ["man", "enamel_mug"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
