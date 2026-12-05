// Code for Movies — Closed-Loop Markov State Program (Shot_Transition_01)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 144;

export const IDENTITY_COLORS = {
  "linzhou": "#e03460",
  "glove": "#30b771",
  "ferry": "#e9a02b",
  "mooring": "#ab55db",
  "shelter": "#23aab0",
  "fenders": "#df5940",
  "crates": "#9cb62d",
  "boy": "#338bed"
};

export const WORLD_SCENES = [
  {
    "id": "dock",
    "kind": "scene"
  },
  {
    "id": "hullside",
    "kind": "scene"
  },
  {
    "id": "deck",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "linzhou",
    "kind": "person",
    "scene_id": "dock",
    "position": [
      -0.45,
      0.0,
      -0.2
    ],
    "parts": 59
  },
  {
    "id": "glove",
    "kind": "prop",
    "scene_id": "dock",
    "position": [
      -0.2,
      0.0,
      0.95
    ],
    "parts": 3
  },
  {
    "id": "ferry",
    "kind": "prop",
    "scene_id": "hullside",
    "position": [
      -4.1,
      -0.75,
      0.0
    ],
    "parts": 25
  },
  {
    "id": "landing",
    "kind": "architecture",
    "scene_id": "dock",
    "position": [
      -0.25,
      -0.3,
      -1.2
    ],
    "parts": 1
  },
  {
    "id": "mooring",
    "kind": "prop",
    "scene_id": "dock",
    "position": [
      1.11,
      0.0,
      0.34
    ],
    "parts": 6
  },
  {
    "id": "shelter",
    "kind": "prop",
    "scene_id": "dock",
    "position": [
      -1.45,
      0.0,
      -1.55
    ],
    "parts": 5
  },
  {
    "id": "fenders",
    "kind": "prop",
    "scene_id": "hullside",
    "position": [
      1.62,
      -0.64,
      0.0
    ],
    "parts": 8
  },
  {
    "id": "crates",
    "kind": "prop",
    "scene_id": "hullside",
    "position": [
      -0.15,
      0.0,
      -3.48
    ],
    "parts": 3
  },
  {
    "id": "dock_shell",
    "kind": "architecture",
    "scene_id": "dock",
    "position": [
      -0.25,
      0.0,
      -1.2
    ],
    "parts": 1
  },
  {
    "id": "hullside_shell",
    "kind": "architecture",
    "scene_id": "hullside",
    "position": [
      -2.75,
      0.0,
      0.0
    ],
    "parts": 1
  },
  {
    "id": "deck_railing",
    "kind": "architecture",
    "scene_id": "deck",
    "position": [
      -2.05,
      0.45,
      -1.2
    ],
    "parts": 9
  },
  {
    "id": "boy",
    "kind": "person",
    "scene_id": "deck",
    "position": [
      -2.39,
      0.45,
      -1.2
    ],
    "parts": 59
  },
  {
    "id": "deck_extension_shell",
    "kind": "architecture",
    "scene_id": "deck",
    "position": [
      -3.65,
      0.45,
      -1.2
    ],
    "parts": 1
  }
];

export function shot_1_camera(frame) {
  // Scene: deck | Frames: [0..100]
  // Cut to a reverse on deck, 40mm at chest height three steps behind the boy: he stands at the white railing in his navy un
  const startCamera = {"frame": 0, "position": [-2.1720058900281294, 1.7898295255742847, -3.5506671306447326], "target": [-1.7700840537550109, 1.4391828507450635, -1.3496969332298159], "fov": 33.4};
  const endCamera = {"frame": 0, "position": [-2.1720058900281294, 1.7898295255742847, -3.5506671306447326], "target": [-1.7700840537550109, 1.4391828507450635, -1.3496969332298159], "fov": 33.4};
  const tracked = ["linzhou", "glove", "boy"];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: deck | Frames: [101..143]
  // Cut tight, 85mm on his hands and face over the rail: the boy nods once, firmly, and tucks the red glove into his blazer 
  const startCamera = {"frame": 101, "position": [0.23, 1.65, -0.35], "target": [-2.29, 1.5, -1.18], "fov": 16.1};
  const endCamera = {"frame": 101, "position": [0.23, 1.65, -0.35], "target": [-2.29, 1.5, -1.18], "fov": 16.1};
  const tracked = ["glove", "boy"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
