// Code for Movies — Closed-Loop Markov State Program (Museum_Dino_01)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 481;

export const IDENTITY_COLORS = {
  "trex_skeleton": "#e03460",
  "brass_plaque": "#338bed"
};

export const WORLD_SCENES = [
  {
    "id": "museum_atrium",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "plinth",
    "kind": "prop",
    "scene_id": "museum_atrium",
    "position": [
      0.15,
      0.0,
      -0.5
    ],
    "parts": 3
  },
  {
    "id": "trex_skeleton",
    "kind": "prop",
    "scene_id": "museum_atrium",
    "position": [
      0.15,
      1.0,
      -0.5
    ],
    "parts": 7
  },
  {
    "id": "brass_plaque",
    "kind": "prop",
    "scene_id": "museum_atrium",
    "position": [
      0.0,
      1.0,
      0.42499999999999993
    ],
    "parts": 3
  },
  {
    "id": "museum_atrium_shell",
    "kind": "architecture",
    "scene_id": "museum_atrium",
    "position": [
      0.0,
      0.0,
      -2.0
    ],
    "parts": 21
  }
];

export function shot_1_camera(frame) {
  // Scene: museum_atrium | Frames: [0..96]
  // Observed shot
  const startCamera = {"frame": 0, "position": [0.15, 2.988507481352791, 4.80743333235881], "target": [0.15, 2.346699952327445, -0.4874787821002963], "fov": 52};
  const endCamera = {"frame": 0, "position": [0.15, 2.988507481352791, 4.80743333235881], "target": [0.15, 2.346699952327445, -0.4874787821002963], "fov": 52};
  const tracked = [];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: museum_atrium | Frames: [97..192]
  // Orthogonal 90-degree lateral side-profile frame on the right flank of the fossilized Tyrannosaurus rex skeleton against 
  const startCamera = {"frame": 97, "position": [1.65, 2.8, 3.3], "target": [1.65, 2.85, -0.5], "fov": 38};
  const endCamera = {"frame": 192, "position": [0.15, 2.35, 6.3], "target": [0.15, 2.35, -0.5], "fov": 40};
  const tracked = ["trex_skeleton"];
  return { startCamera, endCamera, tracked };
}

export function shot_3_camera(frame) {
  // Scene: museum_atrium | Frames: [193..288]
  // High-angle mezzanine three-quarter rear-left reverse frame looking down across the sweeping tail vertebrae, hip girdle, 
  const startCamera = {"frame": 193, "position": [-4.2, 5.2, -4.6], "target": [0.1, 1.7, 0.1], "fov": 42};
  const endCamera = {"frame": 288, "position": [-2.6, 5.2, -5.2], "target": [0.1, 1.65, 0.25], "fov": 42};
  const tracked = ["trex_skeleton", "brass_plaque"];
  return { startCamera, endCamera, tracked };
}

export function shot_4_camera(frame) {
  // Scene: museum_atrium | Frames: [289..384]
  // Tight dramatic low-angle close-up framed on the weathered fossilized Tyrannosaurus rex skull against softly lit arched s
  const startCamera = {"frame": 289, "position": [-1.126510051900698, 1.6408490541683975, 1.146677414724558], "target": [-1.528904520653644, 2.8544589810304504, -0.32469357551832245], "fov": 38.494};
  const endCamera = {"frame": 384, "position": [-1.126510051900698, 1.6408490541683975, 1.146677414724558], "target": [-1.0345094889756337, 3.08413877798636, -0.3094216427427954], "fov": 38.49400000000001};
  const tracked = ["trex_skeleton"];
  return { startCamera, endCamera, tracked };
}

export function shot_5_camera(frame) {
  // Scene: museum_atrium | Frames: [385..480]
  // Symmetrical dead-center frontal wide frame along the grand hall's central axis centering the mounted fossilized Tyrannos
  const startCamera = {"frame": 385, "position": [0.15, 2.7470000000000003, 2.47], "target": [0.15, 2.45, -0.5], "fov": 44};
  const endCamera = {"frame": 480, "position": [0.15, 2.7470000000000003, 4.0], "target": [0.15, 2.45, -0.5], "fov": 44};
  const tracked = ["trex_skeleton", "brass_plaque"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
