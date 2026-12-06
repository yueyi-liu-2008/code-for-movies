import * as THREE from './three.module.js';
import { makeWhiteModels } from './white-model.js';
import { guideLighting } from './lighting.js';
import { makeHandContacts } from './hand-contact.js';

const MOOD_PRESETS = {
  day: {
    mood: 'day',
    background: '#cfd9e0',
    hemiSky: 0xf7faff, hemiGround: 0x85817b, hemiIntensity: 1.30,
    keyColor: 0xfff1df, keyIntensity: 2.55,
    rimColor: 0xe2efff, rimIntensity: 1.00,
  },
  dusk: {
    mood: 'dusk',
    background: '#8b98a4',
    hemiSky: 0xd8e2ec, hemiGround: 0x62656a, hemiIntensity: 1.00,
    keyColor: 0xffe8cf, keyIntensity: 1.95,
    rimColor: 0xc7dcff, rimIntensity: 0.85,
  },
  interior: {
    mood: 'interior',
    background: '#525a64',
    hemiSky: 0xeff3f8, hemiGround: 0x6b6862, hemiIntensity: 1.10,
    keyColor: 0xfff0dc, keyIntensity: 2.05,
    rimColor: 0xd7e7ff, rimIntensity: 0.85,
  },
  night: {
    mood: 'night',
    background: '#1d2430',
    hemiSky: 0x6b82a3, hemiGround: 0x2b2f38, hemiIntensity: 0.62,
    keyColor: 0xdce8ff, keyIntensity: 1.35,
    rimColor: 0x9ab8e8, rimIntensity: 0.72,
  },
};

function surround(keys, frame) {
  if (!keys || !keys.length) return [null, null, 0];
  if (frame <= keys[0].frame) return [keys[0], keys[0], 0];
  const after = keys.findIndex((key) => key.frame > frame);
  if (after === -1) return [keys.at(-1), keys.at(-1), 0];
  const previous = keys[after - 1];
  const following = keys[after];
  const span = Math.max(1, following.frame - previous.frame);
  return [previous, following, (frame - previous.frame) / span];
}

function blendVector(start, end, weight) {
  return start.map((value, index) => THREE.MathUtils.lerp(value, end[index], weight));
}

function blendYaw(start, end, weight) {
  const smallestTurn = Math.atan2(Math.sin(end - start), Math.cos(end - start));
  return start + weight * smallestTurn;
}

export async function mountWhiteModelRuntime(sceneUrl = './scene.json') {
  const data = await fetch(sceneUrl).then((response) => {
    if (!response.ok) throw new Error(`HTTP ${response.status} loading ${sceneUrl}`);
    return response.json();
  });

  const width = data.width || 960;
  const height = data.height || 540;
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, logarithmicDepthBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.9;
  renderer.domElement.id = 'reconstruction-canvas';
  document.body.appendChild(renderer.domElement);

  const worldScenesById = new Map((data.world.scenes ?? []).map((s) => [s.id, s]));

  function inferShotMood(shot) {
    const sceneMeta = shot ? worldScenesById.get(shot.scene_id) : null;
    const enc = sceneMeta?.enclosure;
    const hasEncParts = Boolean(enc && ((enc.ceiling?.length ?? 0) > 0 || (enc.walls?.length ?? 0) >= 3));
    const hasShellEntity = Boolean(shot) && (data.world.entities ?? []).some((e) =>
      e.scene_id === shot.scene_id &&
      e.kind === 'architecture' &&
      (e.parts ?? []).some((p) => p.id === 'ceiling'));
    const enclosed = hasEncParts || hasShellEntity;
    const nightRe = /\b(?:night|nighttime|midnight|moonlight|moonlit|after dark|pitch[- ]dark|darkness|streetlamp)\b|夜里|夜晚|夜间|深夜|黑夜|月光|路灯亮/i;
    const duskRe = /\b(?:dusk|twilight|dawn|sunrise|sunset|overcast|rain|rainy|drizzle|storm|fog|mist|dim|gloomy|cloudy)\b|黄昏|傍晚|黎明|清晨|阴天|阴雨|小雨|微光|薄雾/i;
    const dayRe = /\b(?:day|daytime|daylight|sunny|noon|midday|afternoon|bright sun)\b|白天|晴天|正午|日光/i;
    const matchMood = (text) => {
      if (!text) return null;
      if (nightRe.test(text)) return MOOD_PRESETS.night;
      if (duskRe.test(text)) return MOOD_PRESETS.dusk;
      if (dayRe.test(text)) return enclosed ? MOOD_PRESETS.interior : MOOD_PRESETS.day;
      return null;
    };
    return (
      matchMood(shot?.description) ??
      matchMood(sceneMeta?.description) ??
      matchMood(data.look) ??
      (enclosed ? MOOD_PRESETS.interior : MOOD_PRESETS.day)
    );
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#cfd9e0');

  let fallbackGround = null;
  if (!Array.isArray(data.world.connections)) {
    fallbackGround = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 100),
      new THREE.MeshStandardMaterial({ color: '#dcdad2', roughness: 0.95 }),
    );
    fallbackGround.receiveShadow = true;
    fallbackGround.rotation.x = -Math.PI / 2;
    fallbackGround.position.y = -0.002;
    scene.add(fallbackGround);
  }

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.12, 160);
  const propColors = new Map(Object.entries(data.prop_colors ?? {}));
  const identityColors = new Map(Object.entries(data.identity_colors ?? {}));
  const entities = makeWhiteModels(THREE, data.world, propColors, identityColors);
  const poseHands = makeHandContacts(THREE, entities);

  const floorOwners = new Set((data.world.scenes ?? []).flatMap((s) =>
    (s.enclosure?.floor ?? []).map((ref) => ref.entity_id)));
  const modeledGround = entities.filter(({ entity }) => floorOwners.has(entity.id) ||
    (entity.kind === 'architecture' && entity.parts.some((part) =>
      /(?:^|[_ -])(?:floor|ground|paving|pavement|roadbed)(?:$|[_ -](?:slab|surface|plane)$)/i.test(part.id) &&
      part.shape === 'box' && part.size[1] < Math.min(part.size[0], part.size[2]))));

  if (entities.length) {
    scene.add(...entities.map(({ root }) => root));
  }
  const lightAt = guideLighting(THREE, renderer, scene, entities);

  const shots = (data.shots ?? []).map((shot) => ({
    ...shot,
    tracks: new Map((shot.tracks ?? []).map((track) => [track.entity_id, track])),
    visibleScenes: new Set(shot.visible_scene_ids ?? [shot.scene_id]),
    heldPoses: new Map(Object.entries(shot.held_poses ?? {})),
    hiddenIds: new Set(shot.hidden_entity_ids ?? []),
  }));

  let cameraState = null;

  function seek(time) {
    const fps = data.fps || 24;
    const totalFrames = data.frames || 1;
    const frame = THREE.MathUtils.clamp(Math.round((Number(time) || 0) * fps), 0, totalFrames - 1);
    const found = shots.find((s) => frame >= s.start_frame && frame < s.end_frame);
    const shot = found || shots.at(-1);
    if (!shot) return;

    if (shot.code_line) window.__bfTrace?.add(shot.code_line);
    if (data.seek_line) window.__bfTrace?.add(data.seek_line);

    const [previousCamera, followingCamera, cameraWeight] = surround(shot.camera, frame);
    const pos = previousCamera ? blendVector(previousCamera.position, followingCamera.position, cameraWeight) : [0, 1.5, 4];
    const target = previousCamera ? blendVector(previousCamera.target, followingCamera.target, cameraWeight) : [0, 1, 0];
    const fov = previousCamera ? THREE.MathUtils.lerp(previousCamera.fov, followingCamera.fov, cameraWeight) : 45;

    camera.position.fromArray(pos);
    camera.lookAt(...target);
    camera.fov = fov;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(true);

    for (const { entity, root } of entities) {
      if (shot.hiddenIds.has(entity.id)) {
        root.visible = false;
        continue;
      }
      const track = shot.tracks.get(entity.id);
      const resting = shot.heldPoses.get(entity.id) ?? entity;
      root.visible = Boolean(track) || shot.visibleScenes.has(resting.scene_id);
      if (!root.visible) continue;
      const [previous, next, weight] = track ? surround(track.keys, frame) : [resting, resting, 0];
      if (previous && next) {
        root.position.fromArray(blendVector(previous.position, next.position, weight));
        root.rotation.y = blendYaw(previous.yaw, next.yaw, weight);
      }
    }

    poseHands(shot, frame);
    if (fallbackGround) fallbackGround.visible = !modeledGround.some(({ root }) => root.visible);
    const moodState = inferShotMood(shot);
    scene.background.set(moodState.background);
    lightAt(...target, moodState);

    cameraState = {
      frame,
      time: frame / fps,
      scene_id: shot.scene_id,
      visible_scene_ids: [...shot.visibleScenes],
      hard_cut: frame !== 0 && frame === shot.start_frame,
      position: camera.position.toArray(),
      target,
      quaternion: camera.quaternion.toArray(),
      fov: camera.fov,
    };

    if (!window.__bfSampling) {
      renderer.render(scene, camera);
    }
  }

  window.__bfCapture = { THREE, scene, camera, renderer };
  window.reconstruction = {
    seek,
    pause() {},
    getCameraState: () => cameraState,
  };
  seek(0);
}
