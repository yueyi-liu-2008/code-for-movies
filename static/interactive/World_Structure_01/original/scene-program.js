// Code for Movies — Closed-Loop Markov State Program (World_Structure_01)
import { mountWhiteModelRuntime } from '../../vendors/code-for-movies/runtime-driver.js';

export const FPS = 24;
export const FRAMES = 144;

export const IDENTITY_COLORS = {
  "rally_car": "#e03460"
};

export const WORLD_SCENES = [
  {
    "id": "foothill_course",
    "kind": "scene"
  }
];

export const WORLD_ENTITIES = [
  {
    "id": "rally_car",
    "kind": "prop",
    "scene_id": "foothill_course",
    "position": [
      -0.5,
      0.0,
      0.0
    ],
    "parts": 70
  },
  {
    "id": "foothill_course_shell",
    "kind": "architecture",
    "scene_id": "foothill_course",
    "position": [
      0.0,
      0.0,
      -9.0
    ],
    "parts": 30
  }
];

export function shot_1_camera(frame) {
  // Scene: foothill_course | Frames: [0..143]
  // Documentary footage of the same rally car moving along the gravel course. In one continuous shot follow the white guide 
  const startCamera = {"frame": 0, "position": [-1.51637624856243, 0.9633331830118339, -10.463298367687448], "target": [-0.3579436020950568, 0.522865413073867, -12.913044075438618], "fov": 46};
  const endCamera = {"frame": 143, "position": [-4.233979895597447, 0.9633331830118339, -5.41347696434186], "target": [-2.1372523266614474, 0.522865413073867, -3.6968075929396624], "fov": 46.0};
  const tracked = ["rally_car"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
