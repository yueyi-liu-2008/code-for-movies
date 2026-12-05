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
    "id": "trex_skeleton",
    "kind": "prop",
    "scene_id": "museum_atrium",
    "position": [
      0.24,
      1.48,
      0.12
    ],
    "parts": 146
  },
  {
    "id": "brass_plaque",
    "kind": "prop",
    "scene_id": "museum_atrium",
    "position": [
      0.0,
      0.0,
      2.05
    ],
    "parts": 6
  },
  {
    "id": "display_plinth",
    "kind": "architecture",
    "scene_id": "museum_atrium",
    "position": [
      0.42,
      0.0,
      0.15
    ],
    "parts": 8
  },
  {
    "id": "atrium_floor",
    "kind": "architecture",
    "scene_id": "museum_atrium",
    "position": [
      0.0,
      -0.1,
      0.0
    ],
    "parts": 5
  },
  {
    "id": "left_colonnade",
    "kind": "architecture",
    "scene_id": "museum_atrium",
    "position": [
      -9.7,
      0.0,
      0.0
    ],
    "parts": 64
  },
  {
    "id": "right_colonnade",
    "kind": "architecture",
    "scene_id": "museum_atrium",
    "position": [
      9.7,
      0.0,
      0.0
    ],
    "parts": 64
  },
  {
    "id": "rear_gallery",
    "kind": "architecture",
    "scene_id": "museum_atrium",
    "position": [
      0.0,
      0.0,
      -13.4
    ],
    "parts": 26
  },
  {
    "id": "front_gallery",
    "kind": "architecture",
    "scene_id": "museum_atrium",
    "position": [
      0.0,
      0.0,
      13.4
    ],
    "parts": 16
  },
  {
    "id": "skylight_vault",
    "kind": "architecture",
    "scene_id": "museum_atrium",
    "position": [
      0.0,
      12.4,
      0.0
    ],
    "parts": 14
  },
  {
    "id": "museum_atrium_shell",
    "kind": "architecture",
    "scene_id": "museum_atrium",
    "position": [
      0.0,
      0.0,
      0.0
    ],
    "parts": 16
  }
];

export function shot_1_camera(frame) {
  // Scene: museum_atrium | Frames: [0..47]
  // Observed shot
  const startCamera = {"frame": 0, "position": [-0.25419936889488715, 1.0988279955067473, 8.833867349846788], "target": [0.06957025438245992, 3.3868, 0.11367216291023985], "fov": 56};
  const endCamera = {"frame": 0, "position": [-0.25419936889488715, 1.0988279955067473, 8.833867349846788], "target": [0.06957025438245992, 3.3868, 0.11367216291023985], "fov": 56};
  const tracked = [];
  return { startCamera, endCamera, tracked };
}

export function shot_2_camera(frame) {
  // Scene: museum_atrium | Frames: [48..95]
  // Observed shot
  const startCamera = {"frame": 48, "position": [-0.13038642001685166, 0.4986791456875883, 8.36727095237523], "target": [0.24394817176330394, 3.5058336996548385, 0.03208737540376526], "fov": 52};
  const endCamera = {"frame": 48, "position": [-0.13038642001685166, 0.4986791456875883, 8.36727095237523], "target": [0.24394817176330394, 3.5058336996548385, 0.03208737540376526], "fov": 52};
  const tracked = [];
  return { startCamera, endCamera, tracked };
}

export function shot_3_camera(frame) {
  // Scene: museum_atrium | Frames: [96..96]
  // Observed shot
  const startCamera = {"frame": 96, "position": [-0.02166463203687269, 0.45, 7.384284341169035], "target": [0.38440676959909137, 3.6305950691886535, -0.03328659538124226], "fov": 50};
  const endCamera = {"frame": 96, "position": [-0.02166463203687269, 0.45, 7.384284341169035], "target": [0.38440676959909137, 3.6305950691886535, -0.03328659538124226], "fov": 50};
  const tracked = [];
  return { startCamera, endCamera, tracked };
}

export function shot_4_camera(frame) {
  // Scene: museum_atrium | Frames: [97..192]
  // Orthogonal 90-degree lateral side profile tracking smoothly along the right flank of the Tyrannosaurus rex skeleton, gli
  const startCamera = {"frame": 97, "position": [-1.8, 4.0, 4.8], "target": [-1.8, 4.2, 0.4], "fov": 34};
  const endCamera = {"frame": 192, "position": [2.4, 3.2, 4.25], "target": [2.4, 3.4, -0.15], "fov": 34};
  const tracked = ["trex_skeleton"];
  return { startCamera, endCamera, tracked };
}

export function shot_5_camera(frame) {
  // Scene: museum_atrium | Frames: [193..288]
  // High-angle mezzanine three-quarter rear-left reverse shot looking down across the sweeping tail vertebrae, hip girdle, a
  const startCamera = {"frame": 193, "position": [-6.940453481565739, 8.215841065726176, -7.632907371849437], "target": [-0.7559065396075217, 2.9844269828818666, -0.3820016082189701], "fov": 32.913};
  const endCamera = {"frame": 288, "position": [-4.8665736583129915, 9.017695217080483, -8.822155907310993], "target": [-0.42631422362322535, 2.916709771731499, -0.4351446352496495], "fov": 34.42912607829151};
  const tracked = ["trex_skeleton", "brass_plaque"];
  return { startCamera, endCamera, tracked };
}

export function shot_6_camera(frame) {
  // Scene: museum_atrium | Frames: [289..384]
  // Tight dramatic low-angle close-up starting on the weathered fossilized skull and serrated teeth of the Tyrannosaurus rex
  const startCamera = {"frame": 289, "position": [-2.1588563670783127, 3.156217275529891, 4.053951979476998], "target": [0.1210610826807419, 10.44078523458432, -11.738654882588314], "fov": 34.745};
  const endCamera = {"frame": 384, "position": [-1.9678665418209194, 3.3400579356380287, 4.230353972850492], "target": [1.2356809396376873, 8.907324811080302, -12.579658334802026], "fov": 36.78290954835448};
  const tracked = ["trex_skeleton"];
  return { startCamera, endCamera, tracked };
}

export function shot_7_camera(frame) {
  // Scene: museum_atrium | Frames: [385..480]
  // Symmetrical dead-center frontal wide pull-back down the grand hall's central axis, receding smoothly to frame the entire
  const startCamera = {"frame": 385, "position": [-0.06952691660795735, 2.077471654350983, 7.398866095022788], "target": [-0.032578523471216335, 2.702524660896625, 2.6798193640119177], "fov": 60.577};
  const endCamera = {"frame": 480, "position": [-0.1062687831080974, 2.4720081391273028, 11.245421348490115], "target": [-0.04976539516110633, 3.312664149286733, 4.028811760206257], "fov": 60.577000000000005};
  const tracked = ["trex_skeleton", "brass_plaque"];
  return { startCamera, endCamera, tracked };
}

export function seek(time) {
  return mountWhiteModelRuntime('./scene.json');
}
