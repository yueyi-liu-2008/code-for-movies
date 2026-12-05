// Code for Movies — Closed-Loop Markov State Program (Museum_Dino_01)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 480;

export const IDENTITY_COLORS = {
  "dinosaur_skeleton": "#e03460",
  "specimen_plaque": "#338bed"
};

export const WORLD_SCENES = [
  {
    "id": "museum_hall",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "museum_hall_shell",
    "kind": "architecture",
    "scene_id": "museum_hall",
    "position": [
      0.0,
      0.0,
      0.0
    ],
    "parts": 41
  },
  {
    "id": "display_plinth",
    "kind": "architecture",
    "scene_id": "museum_hall",
    "position": [
      0.0,
      0.0,
      0.0
    ],
    "parts": 6
  },
  {
    "id": "dinosaur_skeleton",
    "kind": "prop",
    "scene_id": "museum_hall",
    "position": [
      0.0,
      0.0,
      0.0
    ],
    "parts": 155
  },
  {
    "id": "specimen_plaque",
    "kind": "prop",
    "scene_id": "museum_hall",
    "position": [
      0.0,
      0.0,
      5.45
    ],
    "parts": 3
  }
];

export function shot_1_camera(frame) {
  // Scene: museum_hall | Frames: [0..95]
  // Low-angle 3/4 front-left hero push-in from gallery floor looking up at the towering Tyrannosaurus rex skeleton rearing o
  const startCamera = {"frame": 0, "position": [-4.45, 1.48, 7.15], "target": [0.05, 2.1, 1.05], "fov": 41.0};
  const endCamera = {"frame": 95, "position": [-3.85, 1.62, 6.2], "target": [0.02, 2.2, 1.15], "fov": 39.0};
  const tracked = ["dinosaur_skeleton", "specimen_plaque"];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: museum_hall | Frames: [96..191]
  // Orthogonal 90-degree lateral profile tracking smoothly alongside the right flank of the mounted T. rex skeleton, framing
  const startCamera = {"frame": 96, "position": [7.55, 2.35, 0.15], "target": [0.0, 2.3, -0.35], "fov": 44.0};
  const endCamera = {"frame": 191, "position": [7.45, 2.45, -0.75], "target": [0.0, 2.3, -0.55], "fov": 44.0};
  const tracked = ["dinosaur_skeleton"];
  return { startCamera, endCamera, tracked };
}

export function shot_3_camera(frame) {
  // Scene: museum_hall | Frames: [192..287]
  // High-angle mezzanine reverse shot from rear-left looking down along the S-curved caudal spine ridge, pelvic girdle, ribc
  const startCamera = {"frame": 192, "position": [-5.65, 5.05, -6.1], "target": [0.05, 2.1, 0.6], "fov": 40.0};
  const endCamera = {"frame": 287, "position": [-4.95, 4.75, -6.45], "target": [0.05, 2.2, 0.8], "fov": 39.0};
  const tracked = ["dinosaur_skeleton", "specimen_plaque"];
  return { startCamera, endCamera, tracked };
}

export function shot_4_camera(frame) {
  // Scene: museum_hall | Frames: [288..383]
  // Intimate tight close-up tilting upward along the fossilized Tyrannosaurus rex cranium, brow ridges, hollow eye orbits, s
  const startCamera = {"frame": 288, "position": [2.2, 2.82, 4.55], "target": [0.0, 3.22, 2.95], "fov": 27.0};
  const endCamera = {"frame": 383, "position": [1.85, 3.08, 4.15], "target": [0.0, 3.28, 3.0], "fov": 25.5};
  const tracked = ["dinosaur_skeleton"];
  return { startCamera, endCamera, tracked };
}

export function shot_5_camera(frame) {
  // Scene: museum_hall | Frames: [384..479]
  // Grand dead-center symmetrical architectural pull-back down the museum central axis, framing the full Tyrannosaurus rex s
  const startCamera = {"frame": 384, "position": [0.0, 2.2, 8.65], "target": [0.0, 2.15, 0.4], "fov": 46.0};
  const endCamera = {"frame": 479, "position": [0.0, 2.55, 10.15], "target": [0.0, 2.25, 0.15], "fov": 46.0};
  const tracked = ["dinosaur_skeleton", "specimen_plaque"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
